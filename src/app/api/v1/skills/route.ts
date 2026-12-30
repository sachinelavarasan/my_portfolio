import { NextRequest } from "next/server";

import { skillGroups } from "../../../../constants/constants";
import { withRateLimit } from "../../../../lib/api";

export const GET = (req: NextRequest) =>
  withRateLimit(req, () => ({
    body: {
      data: Object.fromEntries(skillGroups.map((g) => [g.category, g.skills.map((s) => s.name)])),
    },
  }));
