import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { AdminField, EntityConfig } from "@/lib/admin/registry";

type FormAction = (formData: FormData) => void | Promise<void>;

type AdminFormProps = {
  config: EntityConfig;
  action: FormAction;
  values: Record<string, string>;
  options: Record<string, { value: string; label: string }[]>;
  recordId?: string;
  submitLabel: string;
};

const inputClass =
  "mt-2 h-11 w-full border border-stone bg-ivory px-3 text-sm text-charcoal outline-none transition-colors focus:border-maroon";
const labelClass =
  "text-[10px] font-medium uppercase tracking-[0.18em] text-charcoal/60";

function Field({
  field,
  value,
  options,
  isEdit,
}: {
  field: AdminField;
  value: string;
  options: { value: string; label: string }[];
  isEdit: boolean;
}) {
  if (field.type === "checkbox") {
    return (
      <div className="border border-stone bg-ivory px-4 py-3">
        <input type="hidden" name={field.name} value="false" />
        <label className="flex cursor-pointer items-center gap-3 text-sm text-charcoal">
          <input
            type="checkbox"
            name={field.name}
            value="true"
            defaultChecked={value === "true" || value === "on"}
            className="size-4 accent-[#591C1D]"
          />
          {field.label}
        </label>
      </div>
    );
  }

  if (field.type === "textarea") {
    return (
      <div>
        <label htmlFor={field.name} className={labelClass}>
          {field.label}
          {field.required ? " *" : ""}
        </label>
        <textarea
          id={field.name}
          name={field.name}
          rows={field.name === "content" || field.name === "story" ? 10 : 4}
          required={field.required}
          defaultValue={value}
          className="mt-2 w-full border border-stone bg-ivory px-3 py-3 text-sm text-charcoal outline-none transition-colors focus:border-maroon"
        />
        {field.help ? (
          <p className="mt-1 text-xs text-charcoal/55">{field.help}</p>
        ) : null}
      </div>
    );
  }

  if (field.type === "multiRelation") {
    const selected = value ? value.split(",").filter(Boolean) : [];
    return (
      <div>
        <label htmlFor={field.name} className={labelClass}>
          {field.label}
        </label>
        <select
          id={field.name}
          name={field.name}
          multiple
          size={Math.min(Math.max(options.length, 3), 6)}
          defaultValue={selected}
          className="mt-2 w-full border border-stone bg-ivory px-2 py-2 text-sm text-charcoal outline-none focus:border-maroon"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {field.help ? (
          <p className="mt-1 text-xs text-charcoal/55">{field.help}</p>
        ) : null}
      </div>
    );
  }

  if (field.type === "relation" || field.type === "enum") {
    return (
      <div>
        <label htmlFor={field.name} className={labelClass}>
          {field.label}
          {field.required ? " *" : ""}
        </label>
        <select
          id={field.name}
          name={field.name}
          required={field.required}
          defaultValue={value}
          className={inputClass}
        >
          {field.type === "enum" || !field.required ? (
            <option value="">— None —</option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  const inputType =
    field.type === "number"
      ? "number"
      : field.type === "password"
        ? "password"
        : field.type === "date"
          ? "date"
          : field.type === "datetime"
            ? "datetime-local"
            : "text";

  return (
    <div>
      <label htmlFor={field.name} className={labelClass}>
        {field.type === "password" && isEdit
          ? `New ${field.label}`
          : field.label}
        {field.required && !(field.type === "password" && isEdit) ? " *" : ""}
      </label>
      <input
        id={field.name}
        name={field.name}
        type={inputType}
        step={field.type === "number" ? "any" : undefined}
        required={field.required && !(field.type === "password" && isEdit)}
        defaultValue={value}
        autoComplete={field.type === "password" ? "new-password" : undefined}
        className={inputClass}
      />
      {field.help ? (
        <p className="mt-1 text-xs text-charcoal/55">{field.help}</p>
      ) : null}
    </div>
  );
}

export function AdminForm({
  config,
  action,
  values,
  options,
  recordId,
  submitLabel,
}: AdminFormProps) {
  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="_entity" value={config.key} />
      {recordId ? <input type="hidden" name="_id" value={recordId} /> : null}

      <div className="grid gap-6 md:grid-cols-2">
        {config.fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            value={values[field.name] ?? ""}
            options={options[field.name] ?? []}
            isEdit={Boolean(recordId)}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-stone pt-6">
        <Button
          type="submit"
          className="h-11 rounded-none bg-maroon px-7 text-[11px] uppercase tracking-[0.16em] text-ivory hover:bg-maroon-dark"
        >
          {submitLabel}
        </Button>
        <Link
          href={`/admin/${config.key}`}
          className="text-[11px] uppercase tracking-[0.16em] text-charcoal/60 hover:text-maroon"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
