import { env } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";
import app from "./app.ts";

const request = (path: string, init?: RequestInit) => app.request(path, init, env);

describe("app", () => {
  it("トップページを表示できる", async () => {
    const res = await request("/");
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("会社概要");
  });

  it("存在しないページは 404 のエラーページ", async () => {
    const res = await request("/no/such/page");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("ページが見つかりません");
  });

  it("セキュリティヘッダーを付ける", async () => {
    const res = await request("/");
    expect(res.headers.get("Content-Security-Policy")).toContain("script-src 'none'");
  });

  it("同じ IP からのリクエストが多すぎると 429 を返す", async () => {
    const headers = { "CF-Connecting-IP": "203.0.113.1" };
    for (let i = 0; i < 60; i++) {
      expect((await request("/", { headers })).status).toBe(200);
    }
    const res = await request("/", { headers });
    expect(res.status).toBe(429);

    const other = await request("/", { headers: { "CF-Connecting-IP": "203.0.113.2" } });
    expect(other.status).toBe(200);
  });
});
