import { NextRequest } from "next/server";

import { projects } from "../../../../../constants/constants";
import { errorResult, toApiProject, withRateLimit } from "../../../../../lib/api";

export const GET = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  withRateLimit(req, async () => {
    const { id } = await params;
    const project = projects.find((p) => String(p.id) === id);
    return project
      ? { body: { data: toApiProject(project) } }
      : errorResult(404, "Project not found.");
  });
