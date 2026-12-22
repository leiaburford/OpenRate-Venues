"use client";

import { FormEvent, useState } from "react";

export function AdminLogin() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: form.get("token") }),
    });
    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setPending(false);
      setError(data.error || "Could not sign in.");
      return;
    }
    window.location.reload();
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Admin</p>
      <h1 className="serif mt-2 text-4xl">Directory desk</h1>
      <p className="mt-3 text-sm leading-6 text-ink-soft">
        Enter the admin token to review tour inquiries, sponsorship tiers, CSV imports, and outreach exports.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-3 rounded-3xl border border-line bg-paper p-6">
        <input
          name="token"
          type="password"
          required
          placeholder="Admin token"
          className="w-full rounded-2xl border border-line bg-alabaster px-3 py-2"
        />
        {error ? <p className="text-sm text-rose">{error}</p> : null}
        <button disabled={pending} className="w-full rounded-full bg-ink px-4 py-3 text-sm text-paper">
          {pending ? "Checking…" : "Open dashboard"}
        </button>
      </form>
    </div>
  );
}
