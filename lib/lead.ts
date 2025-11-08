import { dlog } from "./leadDebug";
import { LEAD_DEBUG } from "./leadDebug";

export const WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwqKUBnxK9kQ7ZUdyVe8oHGPk8A1K6Bp3l5DPJhNaBgOe7Ws9q-h4oWALw-Z1FTPF7-/exec";

export async function submitLead(payload: Record<string, any>) {
  try {
    if (LEAD_DEBUG) {
      const keys = Object.keys(payload);
      dlog("POST ->", WEB_APP_URL);
      dlog("payload keys:", keys);
    }

    // Create FormData for the request
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      formData.append(key, String(value ?? ''));
    });

    // Use fetch with no-cors mode to avoid CORS issues
    const response = await fetch(WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    });

    dlog("form submitted successfully via fetch");
    return true;
  } catch (err) {
    dlog("network error:", err);
    return false;
  }
}