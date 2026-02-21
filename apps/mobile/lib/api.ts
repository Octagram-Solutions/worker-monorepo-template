import type { ApiResponse, HelloResponse } from "@worker-monorepo/types";

const API_URL = __DEV__
  ? "http://192.168.1.37:8787"
  : "https://your-api.workers.dev";

export async function fetchHello(): Promise<HelloResponse> {
  const response = await fetch(API_URL);
  const json: ApiResponse<HelloResponse> = await response.json();
  if (!json.success || !json.data) {
    throw new Error(json.error || "Unknown error");
  }
  return json.data;
}
