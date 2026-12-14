import { socialCard } from "../SocialCard";

export const dynamic = "force-static";

export function GET() {
  return socialCard();
}
