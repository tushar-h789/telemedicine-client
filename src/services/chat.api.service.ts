// API service for chat reliability features
class ApiService {
  private baseUrl: string
  private token: string | null = null

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  }

  setToken(token: string) {
    this.token = token
  }

  private getHeaders() {
    return {
      "Content-Type": "application/json",
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
    }
  }

  // Update message status (PENDING, SENT, DELIVERED, READ)
  async updateMessageStatus(messageId: string, status: "PENDING" | "SENT" | "DELIVERED" | "READ") {
    try {
      const response = await fetch(`${this.baseUrl}/chat/message/${messageId}/status`, {
        method: "PATCH",
        headers: this.getHeaders(),
        body: JSON.stringify({ status }),
      })

      const data = await response.json()
      if (!data.success) {
        throw new Error(data.message || "Failed to update message status")
      }
      return data
    } catch (error) {
      console.error("Failed to update message status:", error)
      throw error
    }
  }

  // Mark message as read
  async markMessageAsRead(messageId: string) {
    try {
      const response = await fetch(`${this.baseUrl}/chat/message/${messageId}/read`, {
        method: "POST",
        headers: this.getHeaders(),
      })

      const data = await response.json()
      if (!data.success) {
        throw new Error(data.message || "Failed to mark message as read")
      }
      return data
    } catch (error) {
      console.error("Failed to mark message as read:", error)
      throw error
    }
  }

  // Update user status (online, offline, busy)
  async updateUserStatus(userId: string, status: "online" | "offline" | "busy") {
    try {
      const response = await fetch(`${this.baseUrl}/chat/message/user/${userId}/status`, {
        method: "PATCH",
        headers: this.getHeaders(),
        body: JSON.stringify({ status }),
      })

      const data = await response.json()
      if (!data.success) {
        throw new Error(data.message || "Failed to update user status")
      }
      return data
    } catch (error) {
      console.error("Failed to update user status:", error)
      throw error
    }
  }
}

export const apiService = new ApiService()
