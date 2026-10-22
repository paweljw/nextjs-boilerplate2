import { trace } from "@opentelemetry/api";
import { parseQaRunId } from "../../../lib/qa-run-id.ts";

export function GET(request: Request) {
  const qaRunId = parseQaRunId(request);
  if (!qaRunId) {
    return Response.json({ error: "Invalid qa_run_id" }, { status: 400 });
  }

  return trace.getTracer("vercel-drains-qa").startActiveSpan(
    "GET /api/qa",
    (span) => {
      span.setAttribute("qa.run_id", qaRunId);
      console.log(JSON.stringify({ message: "vercel-drains-qa", qa_run_id: qaRunId }));
      span.end();

      return Response.json({ ok: true, qa_run_id: qaRunId });
    },
  );
}
