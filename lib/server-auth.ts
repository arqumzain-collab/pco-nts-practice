import { createClient, type User } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";
import { ApiError } from "@/lib/api-error";
import { getSupabaseAdminClient } from "@/lib/server-supabase";

const sessionCookieName = "pco_access_token";

export async function getUserFromAccessToken(token: string): Promise<User | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new ApiError("Supabase is not configured.", 503);

  const authClient = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await authClient.auth.getUser(token);
  return error ? null : data.user;
}

export async function requireUser(request: NextRequest): Promise<User> {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) throw new ApiError("Sign in is required to continue.", 401);
  const user = await getUserFromAccessToken(token);
  if (!user) throw new ApiError("Your session has expired. Sign in again.", 401);
  return user;
}

export async function requireTestContentUser(request: NextRequest): Promise<User> {
  const token =
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ??
    request.cookies.get(sessionCookieName)?.value;
  if (!token) throw new ApiError("Sign in is required to continue.", 401);
  const user = await getUserFromAccessToken(token);
  if (!user) throw new ApiError("Your session has expired. Sign in again.", 401);
  return user;
}

export async function requireAdmin(userId: string) {
  const admin = getSupabaseAdminClient();
  const { data, error } = await admin
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();
  if (error) throw new ApiError("Could not verify the administrator role.", 500);
  if (data.role !== "admin") throw new ApiError("Administrator access is required.", 403);
  return admin;
}
