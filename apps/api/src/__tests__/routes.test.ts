import { describe, it, expect } from "vitest";
import type { ApiResponse, HelloResponse } from "@worker-monorepo/types";
import app from "../index";

describe("GET /", () => {
  it("should return hello message", async () => {
    const res = await app.request("/");

    expect(res.status).toBe(200);

    const json = (await res.json()) as ApiResponse<HelloResponse>;
    expect(json.success).toBe(true);
    expect(json.data?.message).toBe("Hello from the API!");
    expect(json.data?.timestamp).toBeDefined();
  });
});
