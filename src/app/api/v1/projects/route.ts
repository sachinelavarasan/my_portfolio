import { NextRequest } from "next/server";

import { projects } from "../../../../constants/constants";
import { toApiProject, withRateLimit } from "../../../../lib/api";

// GET /api/v1/projects?tag=nestjs
export const GET = (req: NextRequest) =>
  withRateLimit(req, () => {
    const tag = req.nextUrl.searchParams.get("tag")?.trim().toLowerCase();
    const found = tag
      ? projects.filter((p) => p.tags.some((t) => t.toLowerCase() === tag))
      : projects;
    return { body: { count: found.length, data: found.map(toApiProject) } };
  });
