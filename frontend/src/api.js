const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002/api";
export const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

// Small fetch helper: sends the login cookie and throws a readable error
export const request = async (path, body) => {
  let res;
  try {
    res = await fetch(API_URL + path, {
      method: body ? "POST" : "GET",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Could not reach the server. Please try again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || "Something went wrong");
    error.status = res.status;
    throw error;
  }
  return data;
};
