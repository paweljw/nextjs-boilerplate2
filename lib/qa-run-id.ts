const QA_RUN_ID = /^[A-Za-z0-9_-]{1,80}$/;

export function parseQaRunId(request: Request): string | null {
  const qaRunId = new URL(request.url).searchParams.get("qa_run_id");
  return qaRunId && QA_RUN_ID.test(qaRunId) ? qaRunId : null;
}
