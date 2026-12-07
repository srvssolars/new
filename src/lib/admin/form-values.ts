import {
  getFieldOptions,
  type AdminField,
} from "@/lib/admin/registry";

export async function initialValues(
  fields: AdminField[],
): Promise<Record<string, string>> {
  const values: Record<string, string> = {};

  for (const field of fields) {
    if (field.defaultValue !== undefined) {
      values[field.name] = String(field.defaultValue);
      continue;
    }

    const options = field.source
      ? await getFieldOptions(field.source)
      : field.options;

    values[field.name] = options?.[0]?.value ?? "";
  }

  return values;
}
