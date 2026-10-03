import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "bool" | "list" | "date" | "select";
  options?: { value: string; label: string }[];
  required?: boolean;
};

type Row = Record<string, unknown> & { id: string };

// Generic admin editor for any content table. Tables are typed loosely here on purpose.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

export function CrudTable({
  table,
  title,
  fields,
  columns,
  orderBy = "display_order",
  ascending = true,
  canCreate = true,
}: {
  table: string;
  title: string;
  fields: Field[];
  columns: string[];
  orderBy?: string;
  ascending?: boolean;
  canCreate?: boolean;
}) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Partial<Row> | null>(null);

  const { data: rows, isLoading } = useQuery({
    queryKey: ["admin", table],
    queryFn: async () => {
      const { data, error } = await db.from(table).select("*").order(orderBy, { ascending });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  async function save(values: Record<string, unknown>) {
    const id = editing?.id;
    const { error } = id
      ? await db.from(table).update(values).eq("id", id)
      : await db.from(table).insert(values);
    if (error) { toast.error(error.message); return; }
    toast.success("Saved");
    setEditing(null);
    qc.invalidateQueries();
  }

  async function remove(id: string) {
    if (!confirm("Delete this item?")) return;
    const { error } = await db.from(table).delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries();
  }

  const label = (key: string) => fields.find((f) => f.key === key)?.label ?? key;
  const show = (v: unknown) =>
    typeof v === "boolean" ? (v ? "Yes" : "No") : Array.isArray(v) ? v.join(", ") : String(v ?? "—");

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl">{title}</h1>
        {canCreate && (
          <button
            onClick={() => setEditing({})}
            className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
          >
            <Plus className="size-4" /> Add new
          </button>
        )}
      </div>
      <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-black/5">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-primary/10 text-left text-[11px] tracking-wider text-foreground/45 uppercase">
              {columns.map((c) => (
                <th key={c} className="px-5 py-3 font-medium">
                  {label(c)}
                </th>
              ))}
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/10">
            {isLoading && (
              <tr>
                <td className="px-5 py-4 text-foreground/50">Loading…</td>
              </tr>
            )}
            {(rows ?? []).map((row) => (
              <tr key={row.id} className="hover:bg-primary/5">
                {columns.map((c) => (
                  <td key={c} className="max-w-xs truncate px-5 py-3">
                    {show(row[c])}
                  </td>
                ))}
                <td className="px-5 py-3 text-right whitespace-nowrap">
                  <button aria-label="Edit" onClick={() => setEditing(row)} className="p-1 text-primary">
                    <Pencil className="size-4" />
                  </button>
                  <button aria-label="Delete" onClick={() => remove(row.id)} className="p-1 text-destructive">
                    <Trash2 className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
            {!isLoading && (rows ?? []).length === 0 && (
              <tr>
                <td className="px-5 py-4 text-foreground/50">Nothing here yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <EditDialog fields={fields} row={editing} onCancel={() => setEditing(null)} onSave={save} />
      )}
    </div>
  );
}

function EditDialog({
  fields,
  row,
  onCancel,
  onSave,
}: {
  fields: Field[];
  row: Partial<Row>;
  onCancel: () => void;
  onSave: (v: Record<string, unknown>) => void;
}) {
  const input =
    "w-full rounded-xl bg-background px-3 py-2 text-sm ring-1 ring-primary/15 outline-none focus:ring-2 focus:ring-ring";

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const out: Record<string, unknown> = {};
    for (const field of fields) {
      const raw = f.get(field.key);
      switch (field.type) {
        case "bool":
          out[field.key] = raw === "on";
          break;
        case "number":
          out[field.key] = raw === "" || raw == null ? null : Number(raw);
          break;
        case "list":
          out[field.key] = String(raw ?? "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          break;
        default:
          out[field.key] = raw === "" ? null : raw;
      }
    }
    onSave(out);
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4">
      <form onSubmit={submit} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-card p-6">
        <h2 className="mb-4 text-2xl">{row.id ? "Edit" : "Add new"}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => {
            const value = row[field.key];
            const wide = field.type === "textarea" || field.type === "list";
            return (
              <label key={field.key} className={`text-xs text-foreground/60 ${wide ? "sm:col-span-2" : ""}`}>
                <span className="mb-1 block">{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea name={field.key} rows={4} defaultValue={String(value ?? "")} className={input} />
                ) : field.type === "bool" ? (
                  <input
                    type="checkbox"
                    name={field.key}
                    defaultChecked={row.id ? Boolean(value) : true}
                    className="size-4 accent-primary"
                  />
                ) : field.type === "select" ? (
                  <select name={field.key} defaultValue={String(value ?? "")} className={input}>
                    <option value="">—</option>
                    {field.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.key}
                    required={field.required}
                    type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                    step="any"
                    defaultValue={
                      Array.isArray(value)
                        ? value.join(", ")
                        : field.type === "date" && value
                          ? String(value).slice(0, 10)
                          : String(value ?? "")
                    }
                    className={input}
                  />
                )}
                {field.type === "list" && <span className="mt-1 block text-[10px]">Separate with commas</span>}
              </label>
            );
          })}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="rounded-full px-4 py-2 text-sm ring-1 ring-primary/20">
            Cancel
          </button>
          <button className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground">Save</button>
        </div>
      </form>
    </div>
  );
}
