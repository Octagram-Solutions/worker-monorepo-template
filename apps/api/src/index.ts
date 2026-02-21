import { Hono } from "hono";
import { cors } from "hono/cors";
import type { HelloResponse, ApiResponse } from "@worker-monorepo/types";

const app = new Hono();

app.use("/*", cors());

app.get("/", (c) => {
  const response: ApiResponse<HelloResponse> = {
    success: true,
    data: {
      message: "Hello from the API!",
      timestamp: new Date().toISOString(),
    },
  };
  return c.json(response);
});

export default app;
