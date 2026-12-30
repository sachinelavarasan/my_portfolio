import { NextRequest } from "next/server";

import { profile } from "../../../../constants/constants";
import { withRateLimit } from "../../../../lib/api";

export const GET = (req: NextRequest) => withRateLimit(req, () => ({ body: { data: profile } }));
