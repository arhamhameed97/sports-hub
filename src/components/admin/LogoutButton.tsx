"use client";

export function LogoutButton() {
  return (
    <button
      type="button"
      className="text-sm font-medium text-ink-muted hover:text-ink"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        window.location.href = "/admin/login";
      }}
    >
      Log out
    </button>
  );
}
