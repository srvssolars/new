type FlashParams = Record<string, string | string[] | undefined>;

function first(value?: string | string[]): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export function AdminFlash({ params }: { params: FlashParams }) {
  const successMap: Record<string, string> = {
    created: "Record created successfully.",
    updated: "Record updated successfully.",
    deleted: "Record deleted successfully.",
    saved: "Settings saved successfully.",
    welcome: "Signed in successfully.",
    "logged-out": "Signed out successfully.",
  };

  const successKey = Object.keys(successMap).find((key) => first(params[key]));
  const error = first(params.error);
  const denied = first(params.denied);

  if (!successKey && !error && !denied) return null;

  return (
    <div className="space-y-2" role="status" aria-live="polite">
      {successKey ? (
        <p className="border border-maroon/20 bg-maroon/5 px-4 py-3 text-sm text-maroon">
          {successMap[successKey]}
        </p>
      ) : null}
      {error ? (
        <p className="border border-maroon/30 bg-maroon/10 px-4 py-3 text-sm text-maroon">
          {error === "duplicate"
            ? "A record with that unique value already exists."
            : error === "rate-limit"
              ? "Too many attempts. Please wait a few minutes."
              : error === "invalid"
                ? "Invalid email or password."
                : error === "permission"
                  ? "You do not have permission to manage that role or account."
                  : error}
        </p>
      ) : null}
      {denied ? (
        <p className="border border-maroon/30 bg-maroon/10 px-4 py-3 text-sm text-maroon">
          You do not have permission to view that module.
        </p>
      ) : null}
    </div>
  );
}
