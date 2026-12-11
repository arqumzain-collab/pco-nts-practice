export async function syncServerSessionCookie(accessToken: string | null) {
  const response = await fetch("/api/auth/session", {
    method: accessToken ? "POST" : "DELETE",
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
  });

  if (!response.ok) {
    const payload = (await response.json()) as { error?: unknown };
    throw new Error(
      typeof payload.error === "string"
        ? payload.error
        : "Unable to update the server-side sign-in session.",
    );
  }
}
