import { messaging } from "./firebaseClient";

export async function requestNotificationPermission() {
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      // Get FCM token
      const token = await messaging.getToken({
        vapidKey:
          "BG15GpYFF2hENJRPBMGnQNvlKi5B37gBiF142KKfeUlZcalU7O80aIjjkCb48a-bLVSkfXwq1o5qXUIo8ox6a4A",
      });
      return token;
    }
    return null;
  } catch (err) {
    console.error("Notification permission error:", err);
    return null;
  }
}
