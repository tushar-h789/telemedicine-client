"use client";

import { useState, useEffect, useRef } from "react";
import { Info, Mic, MicOff, Video, VideoOff } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { webRTCService } from "@/src/services/webrtc-service";
import { DevicePreferencesService } from "@/src/services/device-preferences-service";

interface Device {
  deviceId: string;
  label: string;
  kind: MediaDeviceKind;
}

interface SettingsPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPopup({ isOpen, onClose }: SettingsPopupProps) {
  // State
  const [devices, setDevices] = useState<{
    audioInput: Device[];
    videoInput: Device[];
    audioOutput: Device[];
  }>({
    audioInput: [],
    videoInput: [],
    audioOutput: [],
  });
  const [selectedDevices, setSelectedDevices] = useState({
    audioInput: "",
    videoInput: "",
    audioOutput: "",
  });
  const [isTesting, setIsTesting] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [isNoiseCancellation, setIsNoiseCancellation] = useState(true);
  const [volume, setVolume] = useState(9);

  // Refs
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const devicePreferencesService = DevicePreferencesService.getInstance();

  // Load devices and preferences on mount
  useEffect(() => {
    if (isOpen) {
      loadDevices();
      loadSavedPreferences();
    }
    return () => {
      stopTesting();
    };
  }, [isOpen]);

  // Load saved preferences
  const loadSavedPreferences = () => {
    const savedPreferences = devicePreferencesService.getPreferences();
    if (savedPreferences) {
      setSelectedDevices({
        audioInput: savedPreferences.audioInput,
        videoInput: savedPreferences.videoInput,
        audioOutput: savedPreferences.audioOutput,
      });
      setIsNoiseCancellation(savedPreferences.noiseCancellation);
      setVolume(savedPreferences.volume);
    }
  };

  // Load available devices
  const loadDevices = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioInput = devices.filter((d) => d.kind === "audioinput");
      const videoInput = devices.filter((d) => d.kind === "videoinput");
      const audioOutput = devices.filter((d) => d.kind === "audiooutput");

      setDevices({
        audioInput,
        videoInput,
        audioOutput,
      });

      // Only set default devices if no preferences are saved
      const savedPreferences = devicePreferencesService.getPreferences();
      if (!savedPreferences) {
        if (audioInput.length > 0) {
          setSelectedDevices((prev) => ({
            ...prev,
            audioInput: audioInput[0].deviceId,
          }));
        }
        if (videoInput.length > 0) {
          setSelectedDevices((prev) => ({
            ...prev,
            videoInput: videoInput[0].deviceId,
          }));
        }
        if (audioOutput.length > 0) {
          setSelectedDevices((prev) => ({
            ...prev,
            audioOutput: audioOutput[0].deviceId,
          }));
        }
      }
    } catch (error) {
      toast.error("Failed to load devices");
      console.error("Error loading devices:", error);
    }
  };

  // Test selected devices
  const startTesting = async () => {
    try {
      setIsTesting(true);

      // Test video
      if (selectedDevices.videoInput && previewVideoRef.current) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: selectedDevices.videoInput } },
        });
        previewVideoRef.current.srcObject = stream;
        mediaStreamRef.current = stream;
      }

      // Test audio
      if (selectedDevices.audioInput) {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { deviceId: { exact: selectedDevices.audioInput } },
        });

        // Set up audio analysis
        audioContextRef.current = new AudioContext();
        const source = audioContextRef.current.createMediaStreamSource(stream);
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        source.connect(analyserRef.current);

        // Start monitoring audio levels
        monitorAudioLevel();
      }
    } catch (error) {
      toast.error("Failed to start device testing");
      console.error("Error testing devices:", error);
      stopTesting();
    }
  };

  // Stop testing
  const stopTesting = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (previewVideoRef.current) {
      previewVideoRef.current.srcObject = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsTesting(false);
    setAudioLevel(0);
  };

  // Monitor audio levels
  const monitorAudioLevel = () => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    const updateLevel = () => {
      if (!analyserRef.current) return;

      analyserRef.current.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      setAudioLevel(average);

      if (isTesting) {
        requestAnimationFrame(updateLevel);
      }
    };

    updateLevel();
  };

  // Apply settings
  const applySettings = async () => {
    try {
      await webRTCService.updateDevices({
        audioInput: selectedDevices.audioInput,
        videoInput: selectedDevices.videoInput,
        audioOutput: selectedDevices.audioOutput,
        noiseCancellation: isNoiseCancellation,
        volume: volume,
      });
      toast.success("Settings applied successfully");
      onClose();
    } catch (error) {
      toast.error("Failed to apply settings");
      console.error("Error applying settings:", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md p-3 gap-0 bg-white">
        <DialogHeader className="p-4 border-b">
          <DialogTitle className="inter-medium text-xl font-semibold text-[#070707] leading-[30px]">
            Audio & Video Settings
          </DialogTitle>
        </DialogHeader>

        <div className="p-4 space-y-6">
          {/* Camera Section */}
          <div>
            <h3 className="inter-medium text-xl font-semibold text-[#070707] leading-[30px] mb-2">
              Camera
            </h3>
            <Select
              value={selectedDevices.videoInput}
              onValueChange={(value) =>
                setSelectedDevices((prev) => ({ ...prev, videoInput: value }))
              }
            >
              <SelectTrigger className="w-full mb-4">
                <SelectValue placeholder="Select camera" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                {devices.videoInput.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId}>
                    {device.label || `Camera ${device.deviceId.slice(0, 5)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Camera Preview */}
            <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden mb-4">
              <video
                ref={previewVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Microphone Section */}
          <div>
            <h3 className="inter-medium text-base font-semibold text-[#070707] leading-[22px] mb-3">
              Microphone
            </h3>
            <Select
              value={selectedDevices.audioInput}
              onValueChange={(value) =>
                setSelectedDevices((prev) => ({ ...prev, audioInput: value }))
              }
            >
              <SelectTrigger className="w-full mb-4">
                <SelectValue placeholder="Select microphone" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                {devices.audioInput.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId}>
                    {device.label ||
                      `Microphone ${device.deviceId.slice(0, 5)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Audio Level Indicators */}
            <div className="flex space-x-1 mb-3">
              {[1, 2, 3, 4, 5, 6, 7].map((level) => (
                <div
                  key={level}
                  className={`h-2 w-2 rounded-full ${
                    level <= Math.ceil(audioLevel / 36)
                      ? "bg-teal-700"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Noise Cancellation */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="inter-medium text-xl font-semibold text-[#070707] leading-[30px]">
                Noise cancellation
              </h3>
              <Switch
                checked={isNoiseCancellation}
                onCheckedChange={setIsNoiseCancellation}
              />
            </div>
          </div>

          {/* Speakers */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="inter-medium text-xl font-semibold text-[#070707] leading-[30px]">
                Speakers
              </h3>
              <Select
                value={selectedDevices.audioOutput}
                onValueChange={(value) =>
                  setSelectedDevices((prev) => ({
                    ...prev,
                    audioOutput: value,
                  }))
                }
              >
                <SelectTrigger className="flex items-center">
                  <SelectValue placeholder="Select speaker" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {devices.audioOutput.map((device) => (
                    <SelectItem key={device.deviceId} value={device.deviceId}>
                      {device.label || `Speaker ${device.deviceId.slice(0, 5)}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Volume Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-500">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <span key={num}>{num}</span>
                ))}
              </div>
              <Slider
                value={[volume]}
                onValueChange={([value]) => setVolume(value)}
                max={10}
                step={1}
                className="h-2"
              />
            </div>
          </div>

          {/* Test Controls */}
          <div className="flex justify-end space-x-4">
            <Button
              variant="outline"
              onClick={isTesting ? stopTesting : startTesting}
            >
              {isTesting ? "Stop Testing" : "Test Devices"}
            </Button>
            <Button onClick={applySettings}>Apply Settings</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
