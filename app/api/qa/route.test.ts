import assert from "node:assert/strict";
import test from "node:test";
import { GET } from "./route.ts";

test("GET returns and logs the QA marker", async () => {
  const messages: string[] = [];
  const originalLog = console.log;
  console.log = (message) => messages.push(String(message));

  try {
    const response = await GET(
      new Request("https://example.com/api/qa?qa_run_id=vercel-drains-qa"),
    );

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      ok: true,
      qa_run_id: "vercel-drains-qa",
    });
    assert.deepEqual(messages.map((message) => JSON.parse(message)), [
      {
        message: "vercel-drains-qa",
        qa_run_id: "vercel-drains-qa",
      },
    ]);
  } finally {
    console.log = originalLog;
  }
});

test("GET rejects an unsafe or missing QA marker", async () => {
  for (const qaRunId of ["", "contains spaces", "x".repeat(81)]) {
    const response = await GET(
      new Request(`https://example.com/api/qa?qa_run_id=${qaRunId}`),
    );

    assert.equal(response.status, 400);
  }
});
