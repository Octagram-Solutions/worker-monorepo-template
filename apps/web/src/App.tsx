import { useEffect, useState } from "react";
import type { ApiResponse, HelloResponse } from "@worker-monorepo/types";

const API_URL = "http://localhost:8787";

export function App() {
  const [message, setMessage] = useState<string>("Loading...");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json() as Promise<ApiResponse<HelloResponse>>)
      .then((data) => {
        if (data.success && data.data) {
          setMessage(data.data.message);
        }
      })
      .catch(() => setMessage("Failed to connect to API"));
  }, []);

  return (
    <div>
      <h1>Worker Monorepo</h1>
      <p>{message}</p>
    </div>
  );
}
