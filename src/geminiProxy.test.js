import { afterEach, beforeEach, expect, test, vi } from "vitest";
import handler from "../api/gemini";

const KEY = "secret-key";

const call = async (query, method = "POST") => {
  const res = {
    status(code) {
      this.code = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
  await handler({ method, query, body: { contents: "ignored" } }, res);
  return res;
};

beforeEach(() => {
  process.env.GEMINI_API_KEY = KEY;
  globalThis.fetch = vi.fn(async () => ({
    ok: true,
    json: async () => "data",
  }));
});

afterEach(() => {
  delete process.env.GEMINI_API_KEY;
  vi.restoreAllMocks();
});

test("rejects anything other than a known mode and kind", async () => {
  expect((await call({})).code).toBe(400);
  expect((await call({ mode: "poem", kind: "batch" })).code).toBe(400);
  expect((await call({ mode: "movie", kind: "constructor" })).code).toBe(400);
  expect((await call({ mode: "movie", kind: "batch" }, "GET")).code).toBe(405);
  expect(globalThis.fetch).not.toHaveBeenCalled();
});

test("sends its own prompt and keeps the key out of the URL", async () => {
  const res = await call({ mode: "book", kind: "single" });
  const [url, options] = globalThis.fetch.mock.calls[0];

  expect(res.code).toBe(200);
  expect(url).not.toContain(KEY);
  expect(options.headers["x-goog-api-key"]).toBe(KEY);
  expect(options.body).toContain("Give me a book title");
  expect(options.body).not.toContain("ignored");
});

test("never logs the key or returns upstream details on failure", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  globalThis.fetch.mockResolvedValue({ ok: false, status: 429 });
  const res = await call({ mode: "movie", kind: "batch" });

  expect(res.code).toBe(502);
  expect(res.body).toEqual({ error: "Failed to call Gemini API" });
  expect(JSON.stringify(log.mock.calls)).not.toContain(KEY);
});
