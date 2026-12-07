import Link from "next/link";

import { deleteEntityAction } from "@/lib/admin/actions";
import { getNestedValue, type EntityConfig } from "@/lib/admin/registry";

function formatCell(value: unknown): React.ReactNode {
  if (value === null || value === undefined || value === "") {
    return <span className="text-charcoal/35">—</span>;
  }

  if (typeof value === "boolean") {
    return (
      <span
        className={
          value
            ? "bg-sand px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-maroon"
            : "bg-stone/40 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-charcoal/50"
        }
      >
        {value ? "Yes" : "No"}
      </span>
    );
  }

  if (value instanceof Date) {
    return value.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  if (typeof value === "object") return String(value);

  const text = String(value);
  const short = text.length > 80 ? `${text.slice(0, 77)}…` : text;
  return <span title={text.length > 80 ? text : undefined}>{short}</span>;
}

type AdminTableProps = {
  config: EntityConfig;
  rows: unknown[];
  canManage: boolean;
};

export function AdminTable({ config, rows, canManage }: AdminTableProps) {
  if (rows.length === 0) {
    return (
      <div className="border border-stone bg-ivory px-6 py-14 text-center">
        <p className="font-heading text-2xl text-maroon">
          No {config.label.toLowerCase()} yet.
        </p>
        <p className="mt-2 text-sm text-charcoal/60">
          Add the first record to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-stone bg-ivory">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-stone bg-sand/60">
            {config.listColumns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="px-4 py-3 text-[10px] uppercase tracking-[0.16em] text-charcoal/55"
              >
                {column.label}
              </th>
            ))}
            {canManage && !config.readOnly ? (
              <th
                scope="col"
                className="px-4 py-3 text-[10px] uppercase tracking-[0.16em] text-charcoal/55"
              >
                Actions
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const record = row as Record<string, unknown>;
            const id = String(record.id ?? "");

            return (
              <tr key={id || index} className="border-b border-stone/70 last:border-0">
                {config.listColumns.map((column) => (
                  <td
                    key={column.key}
                    className="max-w-[320px] px-4 py-3 align-top text-charcoal/75"
                  >
                    {formatCell(getNestedValue(row, column.key))}
                  </td>
                ))}
                {canManage && !config.readOnly ? (
                  <td className="whitespace-nowrap px-4 py-3 align-top">
                    <div className="flex items-center gap-3">
                      {config.fields.length > 0 ? (
                        <Link
                          href={`/admin/${config.key}/${id}/edit`}
                          className="text-[11px] uppercase tracking-[0.12em] text-maroon hover:underline"
                        >
                          Edit
                        </Link>
                      ) : null}
                      {config.key === "roles" ? (
                        <Link
                          href={`/admin/roles/${id}/permissions`}
                          className="text-[11px] uppercase tracking-[0.12em] text-maroon hover:underline"
                        >
                          Permissions
                        </Link>
                      ) : null}
                      <form action={deleteEntityAction}>
                        <input type="hidden" name="_entity" value={config.key} />
                        <input type="hidden" name="_id" value={id} />
                        <button
                          type="submit"
                          className="text-[11px] uppercase tracking-[0.12em] text-maroon/60 hover:text-maroon hover:underline"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                ) : null}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
