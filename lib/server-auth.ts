import { createClient, type User } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";
import { ApiError } from "@/lib/api-error";
import { getSupabaseAdminClient } from "@/lib/server-supabase";

export async function requireUser(request: NextRequest): Promise<User> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!url || !key) throw new ApiError("Supabase is not configured.", 503);
  if (!token) throw new ApiError("Sign in is required to continue.", 401);

  const authClient = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await authClient.auth.getUser(token);
  if (error || !data.user) throw new ApiError("Your session has expired. Sign in again.", 401);
  return data.user;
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
