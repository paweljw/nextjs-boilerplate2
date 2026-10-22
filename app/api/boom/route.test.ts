import assert from "node:assert/strict";
import test from "node:test";
import { GET } from "./route.ts";

test("GET logs the QA marker before throwing", () => {
  const messages: string[] = [];
  const originalLog = console.log;
  console.log = (message) => messages.push(String(message));

  try {
    assert.throws(
      () => GET(new Request("https://example.com/api/boom?qa_run_id=run-1")),
      /boom: intentional 500 for QA run run-1/,
    );
    assert.deepEqual(messages.map((message) => JSON.parse(message)), [
      { message: "vercel-drains-qa-boom", qa_run_id: "run-1" },
    ]);
  } finally {
    console.log = originalLog;
  }
});

test("GET ignores an invalid qa_run_id", () => {
  const messages: string[] = [];
  const originalLog = console.log;
  console.log = (message) => messages.push(String(message));

  try {
    assert.throws(
      () => GET(new Request("https://example.com/api/boom?qa_run_id=not%20valid")),
      /^Error: boom: intentional 500 for QA$/,
    );
    assert.deepEqual(messages, []);
  } finally {
    console.log = originalLog;
  }
});
