import { NextRequest } from "next/server";

import { experiences } from "../../../../constants/constants";
import { withRateLimit } from "../../../../lib/api";

export const GET = (req: NextRequest) =>
  withRateLimit(req, () => ({ body: { count: experiences.length, data: experiences } }));
