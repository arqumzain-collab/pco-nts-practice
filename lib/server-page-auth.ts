import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserFromAccessToken } from "@/lib/server-auth";

export async function requirePageUser(returnPath: string) {
  const token = cookies().get("pco_access_token")?.value;
  const loginUrl = `/login?next=${encodeURIComponent(returnPath)}`;
  if (!token) redirect(loginUrl);

  const user = await getUserFromAccessToken(token);
  if (!user) redirect(loginUrl);
  return user;
}
