import { trace } from "@opentelemetry/api";

const QA_RUN_ID = /^[A-Za-z0-9_-]{1,80}$/;

export function GET(request: Request) {
  const qaRunId = new URL(request.url).searchParams.get("qa_run_id");
  if (!qaRunId || !QA_RUN_ID.test(qaRunId)) {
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
