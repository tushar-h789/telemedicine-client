// This service handles the WebRTC connection logic
// It's used by the useWebRTC hook

import { type Socket } from "socket.io-client";
import {
  ICE_SERVERS,
  RECORDING_MIME_TYPES,
  RECORDING_OPTIONS,
} from "@/src/utils/constants";

let socket: Socket | null = null;
import { toast } from "sonner";
import { socketService } from "./socketService";
import { DevicePreferencesService } from "./device-preferences-service";

interface DeviceSettings {
  audioInput: string;
  videoInput: string;
  audioOutput: string;
  noiseCancellation: boolean;
  volume: number;
}
export class WebRTCService {
  public debugRole: "Sender" | "Receiver" = "Sender"; // Set this appropriately in your call logic
  // 1. Socket and connection variables
  // private socket: Socket | null = null;
  private peerConnection: RTCPeerConnection | null = null;
  // private localStream: MediaStream | null = null;
  public localStream: MediaStream | null = null;
  private remoteStream: MediaStream | null = null;
  private selfSocketId: string | null = null;

  // 2. Call state variables
  private callId: string | null = null;
  private currentReceiver: string | null = null;
  private currentAppointment: string | null = null;
  private remoteDescSet = false;
  private candidateQueue: RTCIceCandidate[] = [];
  private callInProgress = false;
  private callRejected = false;

  // 3. Media state variables
  private isVideoCall = false;
  private micMuted = false;
  // private camOff = false;
  public camOff = false;

  // 4. Recording variables
  private isRecording = false;
  private mediaRecorder: MediaRecorder | null = null;
  private recordingId: string | null = null;
  private recordedChunks: Blob[] = [];
  private chunkSequence = 0;
  private audioContext: AudioContext | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private canvasContext: CanvasRenderingContext2D | null = null;
  private recordingFinalized = false;

  // 5. Video elements references
  private localVideoElement: HTMLVideoElement | null = null;
  private remoteVideoElement: HTMLVideoElement | null = null;

  // 6. Callback handlers
  private onCallStatusChange:
    | ((status: string, data?: unknown) => void)
    | null = null;
  private onIncomingCall: ((data: unknown) => void) | null = null;
  private onCallEnded: (() => void) | null = null;
  private onRecordingStatusChange: ((isRecording: boolean) => void) | null =
    null;

  private devicePreferencesService: DevicePreferencesService;

  constructor() {
    this.devicePreferencesService = DevicePreferencesService.getInstance();
  }

  // 7. Initialize socket connection with authentication token
  async initialize(token: string) {
    try {
      // Ensure socket is connected before proceeding
      const isConnected = await socketService.ensureConnection();
      if (!isConnected) {
        throw new Error("Failed to establish socket connection");
      }

      // Get socket from socketService and assign to global socket
      const socketInstance = socketService.getSocket();
      if (!socketInstance) {
        throw new Error("Socket not available");
      }

      // Assign to global socket variable
      socket = socketInstance;

      // Set up listeners immediately
      this.setupSocketListeners();

      // Register call-specific event listeners
      socketService.registerCallListener((socketInstance) => {
         console.log("Socket updated, reinitializing listeners");
        // Update global socket when it changes
        socket = socketInstance;
        this.setupSocketListeners();
      });

      console.log("WebRTC service initialized with socket:", socket.id);
      return socket;
    } catch (error) {
      console.error("Failed to initialize WebRTC service:", error);
      throw error;
    }
  }

  // 8. Set up all socket event listeners
  setupSocketListeners() {
    if (!socket) return;

    // Clean up previous listeners to avoid duplicates!
    socket.off("callAccepted");
    socket.off("incomingCall");
    socket.off("callEnded");
    socket.off("callCancelled");
    socket.off("rejectCall");
    socket.off("iceCandidate");
    // ...add off() for any other events you listen for

    // // 8.1. Connection events
    // socket.on("connect", () => {
    //   console.log("Socket connected:", socket?.id);
    //   this.selfSocketId = socket?.id || null;

    //   if (this.onCallStatusChange) {
    //     this.onCallStatusChange("connected");
    //   }
    // });

    // console.log("sojeb test", test);

    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });

    socket.on("connect_timeout", () => {
      console.error("Socket connection timed out");
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected", reason);
      if (this.onCallStatusChange) {
        this.onCallStatusChange("disconnected");
      }
    });

    // 8.2. Call signaling events
    socket.on("incomingCall", async (data) => {
      console.log("Incoming call:", data);

      // Skip if this is our own call or if a call is already in progress
      if (data.caller === this.selfSocketId || this.callInProgress) return;

      // Reset call rejected flag for new calls
      this.callRejected = false;

      // Store call details
      this.callId = data.callId;
      this.currentReceiver = data.caller;
      this.currentAppointment = data.appointmentId;
      this.isVideoCall = data.offer?.sdp?.includes("m=video") || false;

      // Store the call data for when user accepts/rejects
      if (this.onIncomingCall) {
        this.onIncomingCall(data);
      }

      if (this.onCallStatusChange) {
        this.onCallStatusChange("ringing");
      }
    });

    // 8.3. Call accepted event
    socket.on("callAccepted", async (data) => {
      console.log("Call accepted:", data);

      if (this.peerConnection) {
        // Defensive: Only set remote description if not already stable
        if (this.peerConnection.signalingState === "stable") {
          console.warn(
            "PeerConnection already stable, skipping setRemoteDescription."
          );
          return;
        }
        try {
          await this.peerConnection.setRemoteDescription(
            new RTCSessionDescription(data.answer)
          );
          this.remoteDescSet = true;
          this.flushCandidates();
          this.callInProgress = true;
          if (this.onCallStatusChange) {
            this.onCallStatusChange("accepted");
          }
        } catch (error) {
          console.error("Error setting remote description:", error);
        }
      }
    });

    // 8.4. Call ended and error events
    socket.on("callEnded", (data) => {
      console.log("Call ended by other party", data);
      this.finalizeRecordingIfNeeded();
      this.handleCallCleanup();
      this.callInProgress = false;
      toast.error(data?.reason || "call ended");
      if (this.onCallEnded) {
        this.onCallEnded();
      }
    });

    socket.on("callCancelled", (data) => {
      console.log("Call cancelled:", data);
      toast.error(data?.reason || "call cancelled");
      this.finalizeRecordingIfNeeded();
      this.handleCallCleanup();
      this.callInProgress = false;

      if (this.onCallStatusChange) {
        this.onCallStatusChange("cancelled", data);
      }
    });

    socket.on("rejectCall", (data) => {
      console.log("Call rejected:", data);
      this.finalizeRecordingIfNeeded();
      this.handleCallCleanup();
      this.callInProgress = false;
      this.callRejected = true;

      if (this.onCallStatusChange) {
        this.onCallStatusChange("rejected", data);
      }
    });

    socket.on("callRejected", (data) => {
      console.log("Call was rejected by the receiver:", data);
      // Optionally show a toast or update UI
      toast.error("Call was rejected by the receiver.");
      // Optionally update call state, close modal, etc.
      if (this.onCallStatusChange) {
        this.onCallStatusChange("callRejected", data);
      }
    });

    socket.on("callError", (data) => {
      toast.error(data?.message || "Call error");
      console.error("Call error:", data);
      this.finalizeRecordingIfNeeded();
      this.handleCallCleanup();
      this.callInProgress = false;

      if (this.onCallStatusChange) {
        this.onCallStatusChange("error", data);
      }
    });

    // 8.5. ICE candidate events
    socket.on("iceCandidate", async (data) => {
      console.log("Received ICE candidate");

      if (!this.remoteDescSet) {
        this.candidateQueue.push(data.candidate);
      } else if (this.peerConnection) {
        try {
          await this.peerConnection.addIceCandidate(
            new RTCIceCandidate(data.candidate)
          );
        } catch (error) {
          console.error("Error adding ICE candidate:", error);
        }
      }
    });

    // 8.6. Recording events
    socket.on("recordingStarted", () => {
      console.log("Call recording has started");
      if (this.onCallStatusChange) {
        this.onCallStatusChange("recordingStarted");
      }
    });

    socket.on("recordingStopped", () => {
      console.log("Call recording has stopped");
      if (this.onCallStatusChange) {
        this.onCallStatusChange("recordingStopped");
      }
    });

    socket.on("recordingChunkReceived", (data) => {
      console.log("Received recording chunk confirmation:", data.sequence);
    });

    socket.on("recordingError", (error) => {
      console.error("Recording error:", error);
      if (this.isRecording) {
        this.stopRecording();
      }
    });
  }

  async setupMediaDevices(isVideo: boolean) {
    // 1.1
    console.log(
      `[${this.debugRole}][1.1] setupMediaDevices called. isVideo:`,
      isVideo
    );

    try {
      // Get stored preferences
      const preferences = this.devicePreferencesService.getPreferences();

      // Clean up existing streams
      if (this.localStream) {
        this.localStream.getTracks().forEach((track) => track.stop());
        this.localStream = null;
      }

      const audioConstraints = {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      };

      // Use stored preferences if available
      const constraints = {
        audio: preferences?.audioInput
          ? {
              deviceId: { exact: preferences.audioInput },
              ...audioConstraints,
              echoCancellation: preferences.noiseCancellation,
              noiseSuppression: preferences.noiseCancellation,
              autoGainControl: preferences.noiseCancellation,
            }
          : audioConstraints,
        video: isVideo
          ? preferences?.videoInput
            ? { deviceId: { exact: preferences.videoInput } }
            : {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                frameRate: { ideal: 30 },
              }
          : false,
      };

      // 1.2
      console.log(
        `[${this.debugRole}][1.2] Requesting user media with constraints:`,
        constraints
      );

      try {
        // First attempt with preferred devices
        this.localStream = await navigator.mediaDevices.getUserMedia(
          constraints
        );
        this.isVideoCall = isVideo;
        toast.success("Successfully connected to preferred devices");
      } catch (initialError) {
        // 1.4
        console.log(
          `[${this.debugRole}][1.4] Failed to get user media. Error:`,
          initialError
        );

        if (isVideo) {
          // Store the initial error for later use
          const videoError = initialError;

          try {
            // Second attempt: Try with basic video constraints
            const basicConstraints = {
              audio: preferences?.audioInput
                ? {
                    deviceId: { exact: preferences.audioInput },
                    ...audioConstraints,
                  }
                : audioConstraints,
              video: {
                facingMode: "user",
                width: { ideal: 640 },
                height: { ideal: 480 },
              },
            };

            this.localStream = await navigator.mediaDevices.getUserMedia(
              basicConstraints
            );
            this.isVideoCall = true;
            toast.warning(
              "Using basic video settings. Some features may be limited."
            );
            this.showDeviceError(videoError, true);
          } catch (basicError) {
            console.warn("Basic video setup failed:", basicError);
            toast.warning("Trying alternative camera...");

            try {
              // Third attempt: Try with any available camera
              const devices = await navigator.mediaDevices.enumerateDevices();
              const videoDevices = devices.filter(
                (device) => device.kind === "videoinput"
              );

              if (videoDevices.length > 1) {
                // Try the next available camera
                const alternativeCamera = videoDevices.find(
                  (device) => device.deviceId !== preferences?.videoInput
                );

                if (alternativeCamera) {
                  const alternativeConstraints = {
                    audio: preferences?.audioInput
                      ? {
                          deviceId: { exact: preferences.audioInput },
                          ...audioConstraints,
                        }
                      : audioConstraints,
                    video: {
                      deviceId: { exact: alternativeCamera.deviceId },
                      width: { ideal: 640 },
                      height: { ideal: 480 },
                    },
                  };

                  this.localStream = await navigator.mediaDevices.getUserMedia(
                    alternativeConstraints
                  );
                  this.isVideoCall = true;

                  // Update preferences with the alternative camera
                  if (preferences) {
                    this.devicePreferencesService.savePreferences({
                      ...preferences,
                      videoInput: alternativeCamera.deviceId,
                    });
                  }

                  toast.success(
                    `Switched to alternative camera: ${
                      alternativeCamera.label || "Camera"
                    }`
                  );
                  this.showDeviceError(videoError, true);
                } else {
                  throw new Error("No alternative camera available");
                }
              } else {
                throw new Error("No alternative camera available");
              }
            } catch (alternativeError) {
              console.warn(
                "Alternative camera setup failed:",
                alternativeError
              );
              toast.error(
                "Failed to switch to alternative camera. Falling back to audio only."
              );

              try {
                // Final attempt: Audio only
                const audioOnlyConstraints = {
                  audio: preferences?.audioInput
                    ? {
                        deviceId: { exact: preferences.audioInput },
                        ...audioConstraints,
                      }
                    : audioConstraints,
                  video: false,
                };

                this.localStream = await navigator.mediaDevices.getUserMedia(
                  audioOnlyConstraints
                );
                this.isVideoCall = false;
                this.camOff = true;

                toast.warning(
                  "Video unavailable. Call will continue with audio only."
                );
                this.showDeviceError(videoError, true);
              } catch (audioFallbackError) {
                // Complete failure - show the final error
                toast.error(
                  "Failed to establish media connection. Please check your device permissions."
                );
                this.showDeviceError(audioFallbackError, true);
                throw audioFallbackError;
              }
            }
          }
        } else {
          // For audio-only calls, try alternative microphone
          try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const audioDevices = devices.filter(
              (device) => device.kind === "audioinput"
            );

            if (audioDevices.length > 1) {
              // Try the next available microphone
              const alternativeMic = audioDevices.find(
                (device) => device.deviceId !== preferences?.audioInput
              );

              if (alternativeMic) {
                const alternativeConstraints = {
                  audio: {
                    deviceId: { exact: alternativeMic.deviceId },
                    ...audioConstraints,
                  },
                  video: false,
                };

                this.localStream = await navigator.mediaDevices.getUserMedia(
                  alternativeConstraints
                );

                // Update preferences with the alternative microphone
                if (preferences) {
                  this.devicePreferencesService.savePreferences({
                    ...preferences,
                    audioInput: alternativeMic.deviceId,
                  });
                }

                toast.success(
                  `Switched to alternative microphone: ${
                    alternativeMic.label || "Microphone"
                  }`
                );
              } else {
                throw new Error("No alternative microphone available");
              }
            } else {
              throw new Error("No alternative microphone available");
            }
          } catch (alternativeError) {
            console.error(
              "Alternative microphone setup failed:",
              alternativeError
            );
            toast.error(
              "Failed to access any microphone. Please check your device permissions."
            );
            this.showDeviceError(initialError, false);
            throw initialError;
          }
        }
      }

      // 1.5
      if (this.localStream) {
        console.log(
          `[${this.debugRole}][1.5] Final localStream tracks:`,
          this.localStream.getTracks().map((t) => t.kind)
        );
      }

      // Update video element if available
      if (this.localVideoElement) {
        this.localVideoElement.srcObject = this.localStream;
      }

      return this.localStream;
    } catch (finalError) {
      console.error("Media setup completely failed:", finalError);
      toast.error(
        "Failed to initialize media devices. Please check your device permissions and try again."
      );
      throw finalError;
    }
  }

  private showDeviceError(error: DOMException, wasVideoRequested: boolean) {
    let userMessage = "";
    let isError = true;

    switch (error.name) {
      case "NotFoundError":
        userMessage = wasVideoRequested
          ? "No camera found. Using audio only."
          : "No microphone found. Please connect a microphone.";
        isError = wasVideoRequested ? false : true;
        break;
      case "NotAllowedError":
        userMessage =
          "Permission denied. Please allow device access in browser settings.";
        break;
      case "OverconstrainedError":
        userMessage =
          "Could not match requested quality. Using available device.";
        isError = false;
        break;
      case "NotReadableError":
        userMessage =
          "Device is in use by another application. Trying alternative device...";
        isError = false;
        break;
      case "AbortError":
        userMessage = "Device access was aborted. Please try again.";
        break;
      case "SecurityError":
        userMessage = "Security error. Please check your browser settings.";
        break;
      default:
        userMessage = wasVideoRequested
          ? "Video unavailable. Using audio only."
          : "Could not access microphone.";
    }

    if (isError) {
      toast.error(userMessage);
    } else {
      toast.warning(userMessage);
    }

    console.warn(`Media Error (${error.name}):`, error.message);
  }

  // 10. Set video elements for displaying streams
  setVideoElements(local: HTMLVideoElement, remote: HTMLVideoElement) {
    this.localVideoElement = local;
    this.remoteVideoElement = remote;

    // Attach local stream if available
    if (this.localStream && this.localVideoElement) {
      this.localVideoElement.srcObject = this.localStream;
    }

    // Attach remote stream if available
    if (this.remoteStream && this.remoteVideoElement) {
      this.remoteVideoElement.srcObject = this.remoteStream;
      console.log(
        "[WebRTC] Set remoteVideoElement.srcObject (from setVideoElements)"
      );
    } else {
      console.log(
        "[WebRTC] setVideoElements called but remoteStream or remoteVideoElement missing",
        {
          remoteStream: !!this.remoteStream,
          remoteVideoElement: !!this.remoteVideoElement,
        }
      );
    }
  }

  // 11. Create WebRTC peer connection
  createPeerConnection() {
    // 2.1
    console.log(`[${this.debugRole}][2.1] Creating peer connection`);

    // 11.1. Close existing peer connection if any
    if (this.peerConnection) {
      this.peerConnection.close();
      this.peerConnection = null;
    }

    // 11.2. Initialize peer connection with ICE servers
    this.peerConnection = new RTCPeerConnection({
      iceServers: ICE_SERVERS,
    });

    // 2.2
    if (this.localStream) {
      this.localStream.getTracks().forEach((track) => {
        console.log(
          `[${this.debugRole}][2.2] Adding local track to peer connection:`,
          track.kind
        );
        this.peerConnection!.addTrack(track, this.localStream!);
      });
    } else {
      console.warn("[WebRTC] No localStream when creating peer connection!");
    }

    // 11.4. Set up ICE candidate handling
    this.peerConnection.onicecandidate = (event) => {
      if (event.candidate && socket) {
        console.log(
          `[${this.debugRole}][4.1] Sending ICE candidate:`,
          event.candidate
        );
        socket.emit("iceCandidate", {
          callId: this.callId,
          candidate: event.candidate,
          to: this.currentReceiver,
        });
      }
    };

    // 2.3
    this.peerConnection.ontrack = (event) => {
      console.log(
        `[${this.debugRole}][2.3] ontrack event. Track kind:`,
        event.track.kind,
        "Streams:",
        event.streams
      );

      this.remoteStream = event.streams[0];

      if (this.remoteVideoElement) {
        this.remoteVideoElement.srcObject = this.remoteStream;
        console.log(
          `[${this.debugRole}][2.4] Set remoteVideoElement.srcObject`
        );
      } else {
        console.warn("[WebRTC] remoteVideoElement not set!");
      }

      if (this.onCallStatusChange) {
        this.onCallStatusChange("remoteStreamReceived");
      }
    };

    // 11.6. Log connection state changes
    this.peerConnection.onconnectionstatechange = () => {
      console.log(
        "[WebRTC] Connection state:",
        this.peerConnection?.connectionState
      );
    };

    return this.peerConnection;
  }

  // 12. Initiate a call to another user with graceful fallback
  async initiateCall(
    receiverId: string,
    appointmentId: string,
    isVideo = false
  ) {
    try {
      // 12.1. Store call details
      this.currentReceiver = receiverId;
      this.currentAppointment = appointmentId;
      this.isVideoCall = isVideo;
      this.callRejected = false;

      // 12.2. Set up media and create peer connection
      try {
        await this.setupMediaDevices(isVideo);
      } catch (err) {
        console.error("Failed to set up media devices:", err);

        // If we can't set up media at all, we can't make the call
        if (!this.localStream) {
          throw new Error("Could not access any media devices");
        }

        // If we got here, we have audio but no video
        this.isVideoCall = false;
      }

      this.createPeerConnection();

      if (this.peerConnection) {
        // 12.3. Create and set local description (offer)
        const offer = await this.peerConnection.createOffer({
          offerToReceiveAudio: true,
          offerToReceiveVideo: this.isVideoCall,
        });

        // console.log("Offer SDP:", offer.sdp);

        await this.peerConnection.setLocalDescription(offer);

        // 12.4. Generate call ID and emit call event
        this.callId = `${appointmentId}-${Date.now()}`;

        console.log("socket", socket);
        socket?.emit("call", {
          appointmentId,
          receiver: receiverId,
          offer,
        });

        if (this.onCallStatusChange) {
          this.onCallStatusChange("calling", {
            receiver: receiverId,
            isVideo: this.isVideoCall,
          });
        }
      }
    } catch (error) {
      console.error("Error initiating call:", error);
      this.handleCallCleanup();
      throw error;
    }
  }

  // 13. Accept an incoming call with graceful fallback
  async acceptCall(callData) {
    try {
      // 13.1. Store call details
      this.callId = callData.callId;
      this.currentReceiver = callData.caller;
      this.currentAppointment = callData.appointmentId;
      this.isVideoCall = callData.offer?.sdp?.includes("m=video") || false;

      // 13.2. Set up media and create peer connection
      try {
        await this.setupMediaDevices(this.isVideoCall);
      } catch (err) {
        console.error("Failed to set up media devices:", err);

        // If we can't set up media at all, we need to reject the call
        if (!this.localStream) {
          this.rejectCall(callData);
          throw new Error("Could not access any media devices");
        }
      }

      this.createPeerConnection();

      if (this.peerConnection) {
        // 13.3. Set remote description (the offer)
        await this.peerConnection.setRemoteDescription(
          new RTCSessionDescription(callData.offer)
        );
        this.remoteDescSet = true;

        // 13.4. Create answer
        const answer = await this.peerConnection.createAnswer();
        // console.log("Answer SDP:", answer.sdp);
        await this.peerConnection.setLocalDescription(answer);

        // 13.5. Send answer to caller
        socket?.emit("answer", {
          callId: this.callId,
          caller: this.currentReceiver,
          appointmentId: this.currentAppointment,
          answer,
        });

        // 13.6. Process any queued ICE candidates
        this.flushCandidates();
        this.callInProgress = true;

        if (this.onCallStatusChange) {
          this.onCallStatusChange("connecting");
        }
      }
    } catch (error) {
      console.error("Error accepting call:", error);
      this.handleCallCleanup();
      throw error;
    }
  }

  // 14. Reject an incoming call
  rejectCall(callData) {
    if (socket) {
      // console.log("Attempting to reject call with data:", callData.callId);
      console.log("Current socket state:", socket.connected);

      socket.emit(
        "rejectCall",
        {
          callId: callData.callId,
        },
        (error) => {
          if (error) {
            console.error("Error rejecting call:", error);
          } else {
            console.log("Reject call event emitted successfully");
          }
        }
      );

      // Clear incoming call data
      this.callId = null;
      this.currentReceiver = null;
      this.currentAppointment = null;
      this.callRejected = true;

      if (this.onCallStatusChange) {
        this.onCallStatusChange("idle");
      }
    } else {
      console.error("Socket not available for call rejection");
    }
  }

  // 15. End an active call
  endCall() {
    // 15.1. Store current values before cleanup
    const currentCallId = this.callId;
    const currentReceiverId = this.currentReceiver;
    const currentAppointmentId = this.currentAppointment;

    // 15.2. Finalize recording if needed
    this.finalizeRecordingIfNeeded();

    // 15.3. Send end call event
    if (socket && currentCallId && currentReceiverId) {
      console.log("Sending end call event...");
      socket.emit("endCall", {
        callId: currentCallId,
        receiver: currentReceiverId,
        appointmentId: currentAppointmentId,
      });
    }

    // 15.4. Clean up resources
    this.handleCallCleanup();
    this.callInProgress = false;

    if (this.onCallStatusChange) {
      this.onCallStatusChange("ended");
    }
  }

  // 16. Clean up call resources
  handleCallCleanup() {
    // 16.1. Close peer connection
    if (this.peerConnection) {
      this.peerConnection.close();
      this.peerConnection = null;
    }

    // 16.2. Stop all tracks in the local stream
    if (this.localStream) {
      this.localStream.getTracks().forEach((track) => track.stop());
      this.localStream = null;
    }

    // 16.3. Clear video elements
    if (this.localVideoElement) {
      this.localVideoElement.srcObject = null;
    }

    if (this.remoteVideoElement) {
      this.remoteVideoElement.srcObject = null;
    }

    // 16.4. Reset properties
    this.callId = null;
    this.remoteDescSet = false;
    this.candidateQueue = [];
    this.remoteStream = null;
    this.callInProgress = false;
    this.recordingFinalized = false;
  }

  // 17. Process queued ICE candidates
  flushCandidates() {
    if (this.peerConnection) {
      this.candidateQueue.forEach(async (candidate) => {
        try {
          await this.peerConnection?.addIceCandidate(
            new RTCIceCandidate(candidate)
          );
        } catch (error) {
          console.error("Error adding ICE candidate from queue:", error);
        }
      });
      this.candidateQueue = [];
    }
  }

  // 18. Toggle microphone mute state
  toggleMute(muted: boolean) {
    if (this.localStream) {
      const audioTracks = this.localStream.getAudioTracks();
      audioTracks.forEach((track) => {
        track.enabled = !muted;
      });
      this.micMuted = muted;
    }
  }

  // 19. Toggle camera on/off state
  toggleCamera(disabled: boolean) {
    if (this.localStream) {
      const videoTracks = this.localStream.getVideoTracks();
      videoTracks.forEach((track) => {
        track.enabled = !disabled;
      });
      this.camOff = disabled;
    }
  }

  // 20. Check if recording is supported by the browser
  checkRecordingSupport() {
    const supportedType = RECORDING_MIME_TYPES.find((type) =>
      MediaRecorder.isTypeSupported(type)
    );

    if (!supportedType) {
      console.error("No supported video recording format found");
      return false;
    }

    // console.log("Supported recording format:", supportedType);
    return supportedType;
  }

  // 21. Split array buffer into chunks for sending
  splitArrayBuffer(arrayBuffer: ArrayBuffer, chunkSize: number) {
    // Reduce chunk size to 256KB
    const optimizedChunkSize = 256 * 1024; // 256KB
    const chunks = [];
    for (let i = 0; i < arrayBuffer.byteLength; i += optimizedChunkSize) {
      chunks.push(arrayBuffer.slice(i, i + optimizedChunkSize));
    }
    return chunks;
  }

  // 22. Start recording the call
  async startRecording() {
    if (!this.peerConnection || !this.localStream) {
      console.error("Cannot start recording without active call");
      return false;
    }

    try {
      // 22.1. Check recording support
      const supportedMimeType = this.checkRecordingSupport();
      if (!supportedMimeType) {
        console.error("No supported recording format found");
        return false;
      }

      // 22.2. Generate unique recording ID
      this.recordingId = crypto.randomUUID();
      this.chunkSequence = 0;
      this.recordedChunks = [];
      this.recordingFinalized = false;

      // 22.3. Create canvas for recording both streams
      this.canvas = document.createElement("canvas");
      this.canvas.width = 1280;
      this.canvas.height = 720;
      this.canvas.style.display = "none";
      document.body.appendChild(this.canvas);

      this.canvasContext = this.canvas.getContext("2d");

      if (!this.canvasContext) {
        throw new Error("Could not get canvas context");
      }

      // 22.4. Set up audio context for mixing
      this.audioContext = new AudioContext();
      const destination = this.audioContext.createMediaStreamDestination();

      // 22.5. Add local audio to mix
      if (this.localStream) {
        const localAudioSource = this.audioContext.createMediaStreamSource(
          this.localStream
        );
        localAudioSource.connect(destination);
        console.log("Local audio track added to mix");
      }

      // 22.6. Add remote audio to mix
      if (this.remoteStream) {
        const remoteAudioSource = this.audioContext.createMediaStreamSource(
          this.remoteStream
        );
        remoteAudioSource.connect(destination);
        console.log("Remote audio track added to mix");
      }

      // 22.7. Create canvas stream
      const canvasStream = this.canvas.captureStream(30); // 30 FPS

      // 22.8. Draw function to combine video streams
      //  ────────────────────────────────────────────────
      //  Picture-in-Picture "Reversed" for Coach-First
      //  ────────────────────────────────────────────────
      const drawVideoFrame = () => {
        if (!this.isRecording || !this.canvasContext) return;

        const cw = this.canvas!.width;
        const ch = this.canvas!.height;
        const padding = 10; // px margin from edges

        // 1) Clear previous frame
        this.canvasContext.clearRect(0, 0, cw, ch);

        // 2) Draw LOCAL (coach) full-screen
        if (this.localVideoElement?.readyState >= 2) {
          this.canvasContext.drawImage(this.localVideoElement, 0, 0, cw, ch);
        }

        // 3) Compute PIP size (30% of width, preserving aspect)
        if (this.remoteVideoElement?.readyState >= 2) {
          const aspect =
            this.remoteVideoElement.videoHeight /
            this.remoteVideoElement.videoWidth;

          const pipW = cw * 0.3;
          const pipH = pipW * aspect;
          const x = cw - pipW - padding;
          const y = padding;

          // 4) Backdrop for inset (optional shadow/border)
          this.canvasContext.fillStyle = "rgba(0, 0, 0, 0.3)";
          this.canvasContext.fillRect(x - 2, y - 2, pipW + 4, pipH + 4);

          // 5) Draw REMOTE (patient) inset
          this.canvasContext.drawImage(
            this.remoteVideoElement,
            x,
            y,
            pipW,
            pipH
          );
        }

        // 6) Loop while recording
        if (this.isRecording) {
          requestAnimationFrame(drawVideoFrame);
        }
      };

      // 22.9. Combine video and audio streams
      const combinedStream = new MediaStream([
        ...canvasStream.getVideoTracks(),
        ...destination.stream.getAudioTracks(),
      ]);

      // 22.10. Create MediaRecorder
      this.mediaRecorder = new MediaRecorder(combinedStream, {
        mimeType: supportedMimeType as string,
        audioBitsPerSecond: RECORDING_OPTIONS.audioBitsPerSecond,
        videoBitsPerSecond: this.isVideoCall
          ? RECORDING_OPTIONS.videoBitsPerSecond
          : undefined,
      });

      // 22.11. Handle data available event
      this.mediaRecorder.ondataavailable = async (event) => {
        if (event.data.size > 0) {
          try {
            console.log("[Recording] Processing chunk:", {
              size: event.data.size,
              type: event.data.type,
              sequence: this.chunkSequence,
            });

            const arrayBuffer = await event.data.arrayBuffer();
            const chunks = this.splitArrayBuffer(arrayBuffer, 256 * 1024);

            // Add delay between chunks
            for (const chunk of chunks) {
              const chunkData = {
                recordingId: this.recordingId,
                sequence: this.chunkSequence++,
                chunk: Array.from(new Uint8Array(chunk)),
                appointmentId: this.currentAppointment,
              };

              // Add delay between chunk sends
              await new Promise((resolve) => setTimeout(resolve, 100));

              socket?.emit("recordingChunk", chunkData, (error) => {
                if (error) {
                  console.error("[Recording] Error sending chunk:", error);
                }
              });
            }
          } catch (error) {
            console.error("[Recording] Error processing chunk:", error);
          }
        }
      };

      // 22.12. Handle recording stop
      this.mediaRecorder.onstop = () => {
        console.log("MediaRecorder stopped");

        // Create downloadable file for local use
        const blob = new Blob(this.recordedChunks, {
          type: supportedMimeType as string,
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `recording_${new Date().toISOString()}.webm`;
        a.click();
        URL.revokeObjectURL(url);

        // Send recordingEnded event to server if not already sent
        if (
          !this.recordingFinalized &&
          this.recordingId &&
          this.currentAppointment
        ) {
          console.log("Sending recordingEnded event to server");
          socket?.emit("recordingEnded", {
            recordingId: this.recordingId,
            appointmentId: this.currentAppointment,
          });
          this.recordingFinalized = true;
        }

        // Clean up recording resources
        this.cleanupRecordingResources();

        if (this.onRecordingStatusChange) {
          this.onRecordingStatusChange(false);
        }
      };

      // 22.13. Start recording with 1-second chunks
      this.mediaRecorder.start(1000);
      this.isRecording = true;

      // 22.14. Start drawing frames
      drawVideoFrame();

      // 22.15. Notify other participant
      socket?.emit("recordingStarted", {
        appointmentId: this.currentAppointment,
        receiver: this.currentReceiver,
      });

      if (this.onRecordingStatusChange) {
        this.onRecordingStatusChange(true);
      }

      return true;
    } catch (error) {
      console.error("Failed to start recording:", error);
      this.cleanupRecording();
      return false;
    }
  }

  // 23. Stop recording
  stopRecording() {
    if (this.mediaRecorder && this.isRecording) {
      console.log("Stopping recording...");

      // Stop the media recorder
      this.mediaRecorder.stop();
      this.isRecording = false;

      // Notify other participant
      socket?.emit("recordingStopped", {
        appointmentId: this.currentAppointment,
        receiver: this.currentReceiver,
      });
    }
  }

  // 24. Finalize recording if needed
  finalizeRecordingIfNeeded() {
    if (this.isRecording && !this.recordingFinalized) {
      console.log("Finalizing recording before call cleanup...");

      // Stop the media recorder if it's still recording
      if (this.mediaRecorder && this.mediaRecorder.state === "recording") {
        this.mediaRecorder.stop();
      }

      // Ensure recordingEnded event is sent
      if (this.recordingId && this.currentAppointment) {
        console.log("Sending recordingEnded event to server");
        socket?.emit("recordingEnded", {
          recordingId: this.recordingId,
          appointmentId: this.currentAppointment,
        });
        this.recordingFinalized = true;
      }

      // Clean up recording resources
      this.cleanupRecordingResources();
      this.isRecording = false;

      if (this.onRecordingStatusChange) {
        this.onRecordingStatusChange(false);
      }
    }
  }

  // 25. Clean up recording resources
  cleanupRecordingResources() {
    // Clean up audio context
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }

    // Clean up canvas
    if (this.canvas) {
      document.body.removeChild(this.canvas);
      this.canvas = null;
      this.canvasContext = null;
    }

    // Clear media recorder
    this.mediaRecorder = null;
  }

  // 26. Clean up recording
  cleanupRecording() {
    this.finalizeRecordingIfNeeded();
    this.cleanupRecordingResources();
    this.isRecording = false;
    this.recordingFinalized = false;

    if (this.onRecordingStatusChange) {
      this.onRecordingStatusChange(false);
    }
  }

  // 27. Set callback for call status changes
  setCallStatusCallback(callback: (status: string, data?: unknown) => void) {
    this.onCallStatusChange = callback;
  }

  // 28. Set callback for incoming calls
  setIncomingCallCallback(callback: (data: unknown) => void) {
    this.onIncomingCall = callback;
  }

  // 29. Set callback for call ended
  setCallEndedCallback(callback: () => void) {
    this.onCallEnded = callback;
  }

  // 30. Set callback for recording status changes
  setRecordingStatusCallback(callback: (isRecording: boolean) => void) {
    this.onRecordingStatusChange = callback;
  }

  // 31. Check if a call is in progress
  isCallInProgress() {
    return this.callInProgress;
  }

  // 32. Check if a call was rejected
  wasCallRejected() {
    return this.callRejected;
  }

  // 33. Disconnect and clean up
  disconnect() {
    this.finalizeRecordingIfNeeded();

    if (socket) {
      socket.disconnect();
      socket = null;
    }

    this.handleCallCleanup();
  }

  async updateDevices(settings: DeviceSettings) {
    try {
      // Save preferences first
      this.devicePreferencesService.savePreferences(settings);

      // Stop existing tracks
      if (this.localStream) {
        this.localStream.getTracks().forEach((track) => track.stop());
      }

      // Get new stream with selected devices
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: { exact: settings.audioInput },
          echoCancellation: settings.noiseCancellation,
          noiseSuppression: settings.noiseCancellation,
          autoGainControl: settings.noiseCancellation,
        },
        video: settings.videoInput
          ? {
              deviceId: { exact: settings.videoInput },
            }
          : false,
      });

      // Update local stream
      this.localStream = stream;

      // Update peer connection if it exists
      if (this.peerConnection) {
        // Remove old tracks
        this.peerConnection.getSenders().forEach((sender) => {
          this.peerConnection?.removeTrack(sender);
        });

        // Add new tracks
        stream.getTracks().forEach((track) => {
          this.peerConnection?.addTrack(track, stream);
        });
      }

      // Update video elements
      if (this.localVideoElement) {
        this.localVideoElement.srcObject = stream;
      }

      return true;
    } catch (error) {
      console.error("Error updating devices:", error);
      throw error;
    }
  }
}

export const webRTCService = new WebRTCService();
