import { API_BASE_URL } from "../lib/apiConfig";

const BASE_URL =
  API_BASE_URL.replace(/\/$/, "");

function findToken() {
  const directKeys = [
    "token",
    "accessToken",
    "access_token",
    "authToken",
  ];

  for (const key of directKeys) {
    const value =
      localStorage.getItem(key);

    if (value) {
      return value;
    }
  }

  const objectKeys = [
    "auth",
    "admin",
    "user",
    "account",
  ];

  for (const key of objectKeys) {
    const raw =
      localStorage.getItem(key);

    if (!raw) continue;

    try {
      const data =
        JSON.parse(raw);

      const token =
        data?.token ||
        data?.accessToken ||
        data?.access_token ||
        data?.authToken;

      if (token) {
        return token;
      }
    } catch {
      // Ignore invalid storage values.
    }
  }

  return "";
}

export async function getWebsiteAnalytics(
  days = 30,
) {
  const token = findToken();

  const response = await fetch(
    `${BASE_URL}/api/admin/analytics?days=${encodeURIComponent(
      days,
    )}`,
    {
      method: "GET",

      credentials: "include",

      headers: {
        Accept:
          "application/json",

        ...(token
          ? {
              Authorization:
                `Bearer ${token}`,
            }
          : {}),
      },
    },
  );

  const data =
    await response
      .json()
      .catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data?.message ||
        "Unable to load website analytics",
    );
  }

  return data;
}