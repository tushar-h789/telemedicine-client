import { io, Socket } from "socket.io-client";

class SocketService {
  private static instance: SocketService;
  private socket: Socket | null = null;
  private token: string | null = null;
  private isInitialized = false;
  private chatListeners: ((socket: Socket) => void)[] = [];
  private callListeners: ((socket: Socket) => void)[] = [];
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  private constructor() {}

  static getInstance(): SocketService {
    if (!SocketService.instance) {
      SocketService.instance = new SocketService();
    }
    return SocketService.instance;
  }

  initialize(token: string) {
    this.token = token;

    // If already initialized and connected, just update the token
    if (this.isInitialized && this.socket?.connected) {
      this.socket.auth = { token };
      return;
    }

    // If socket exists but not connected, try to reconnect
    if (this.socket && !this.socket.connected) {
      this.socket.auth = { token };
      this.socket.connect();
      return;
    }

    // Create new connection
    this.connect();
    this.isInitialized = true;
  }

  private connect() {
    if (!this.token) return;

    this.socket = io(
      process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000",
      {
        auth: { token: this.token },
        transports: ["websocket", "polling"],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 2000,
        timeout: 20000,
      }
    );

    this.setupBaseListeners();
    this.notifyListeners();
  }

  private setupBaseListeners() {
    if (!this.socket) return;

    this.socket.on("connect", () => {
      console.log("Socket connected:", this.socket?.id);
      this.reconnectAttempts = 0;
    });

    this.socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);

      // Handle reconnection for specific disconnect reasons
      if (reason === "io server disconnect" || reason === "transport close") {
        this.handleReconnect();
      }
    });

    this.socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
      this.handleReconnect();
    });
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(
        `Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})`
      );

      // Force reconnection
      if (this.socket) {
        this.socket.connect();
      }
    } else {
      console.error("Max reconnection attempts reached");
    }
  }

  private notifyListeners() {
    if (!this.socket) return;

    // Notify chat listeners
    this.chatListeners.forEach((listener) => listener(this.socket!));

    // Notify call listeners
    this.callListeners.forEach((listener) => listener(this.socket!));
  }

  registerChatListener(listener: (socket: Socket) => void) {
    this.chatListeners.push(listener);
    if (this.socket) {
      listener(this.socket);
    }
  }

  registerCallListener(listener: (socket: Socket) => void) {
    this.callListeners.push(listener);
    if (this.socket) {
      listener(this.socket);
    }
  }

  getSocket(): Socket | null {
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.isInitialized = false;
  }

  // Add method to check connection status
  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  public async waitForConnection(timeout = 5000): Promise<boolean> {
    if (this.socket?.connected) return true;

    return new Promise((resolve) => {
      const timeoutId = setTimeout(() => {
        resolve(false);
      }, timeout);

      this.socket?.once("connect", () => {
        clearTimeout(timeoutId);
        resolve(true);
      });
    });
  }

  public async ensureConnection(): Promise<boolean> {
    if (this.socket?.connected) return true;

    const token = localStorage.getItem("token");
    if (!token) return false;

    try {
      await this.initialize(token);
      return await this.waitForConnection();
    } catch (error) {
      console.error("Failed to ensure socket connection:", error);
      return false;
    }
  }
}

export const socketService = SocketService.getInstance();
