// src/services/device-preferences-service.ts
export interface DevicePreferences {
  audioInput: string;
  videoInput: string;
  audioOutput: string;
  noiseCancellation: boolean;
  volume: number;
}

export class DevicePreferencesService {
  private static instance: DevicePreferencesService;
  private readonly STORAGE_KEY = "telemedicine_device_preferences";

  private constructor() {}

  static getInstance(): DevicePreferencesService {
    if (!DevicePreferencesService.instance) {
      DevicePreferencesService.instance = new DevicePreferencesService();
    }
    return DevicePreferencesService.instance;
  }

  savePreferences(preferences: DevicePreferences) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(preferences));
    } catch (error) {
      console.error("Error saving device preferences:", error);
    }
  }

  getPreferences(): DevicePreferences | null {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error("Error reading device preferences:", error);
      return null;
    }
  }

  clearPreferences() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (error) {
      console.error("Error clearing device preferences:", error);
    }
  }
}
