import { parseQaRunId } from "../../../lib/qa-run-id.ts";

export function GET(request: Request) {
  const qaRunId = parseQaRunId(request);
  if (qaRunId) {
    console.log(JSON.stringify({ message: "vercel-drains-qa-boom", qa_run_id: qaRunId }));
  }

  throw new Error(qaRunId ? `boom: intentional 500 for QA run ${qaRunId}` : "boom: intentional 500 for QA");
}
