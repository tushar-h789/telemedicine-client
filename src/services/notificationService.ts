export async function fetchNotifications(userId: string) {
  const token = localStorage.getItem("token");
  const url = userId
    ? `${process.env.NEXT_PUBLIC_API_URL}/notifications?userId=${userId}`
    : `${process.env.NEXT_PUBLIC_API_URL}/notifications`;

  console.log("Fetching notifications from:", url);
  console.log("Using token:", token);

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  console.log("Notification API response:", response.status, data);

  if (!Array.isArray(data) && !data.data) {
    throw new Error(data.message || "Failed to fetch notifications");
  }
  return data;
}

export async function patchNotificationAsRead(notificationId: string) {
  const token = localStorage.getItem("token");
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/notifications/${notificationId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        status: 2,
        read_at: new Date().toISOString(),
      }),
    }
  );
  if (!response.ok) {
    throw new Error("Failed to mark notification as read");
  }
  return response.json();
}
