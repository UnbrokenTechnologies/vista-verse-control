import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { storageImage } from "@/lib/images";

export type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "bool" | "list" | "date" | "select" | "image";
  options?: { value: string; label: string }[];
  required?: boolean;
  placeholder?: string;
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
                    {fields.find((f) => f.key === c)?.type === "image" && row[c] ? (
                      <img
                        src={storageImage(String(row[c])) ?? ""}
                        alt=""
                        className="h-10 w-14 rounded-lg object-cover"
                      />
                    ) : (
                      show(row[c])
                    )}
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
  const imageFields = fields.filter((f) => f.type === "image");
  const [images, setImages] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(imageFields.map((f) => [f.key, (row[f.key] as string | null) ?? null])),
  );

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const out: Record<string, unknown> = {};
    for (const field of fields) {
      if (field.type === "image") {
        out[field.key] = images[field.key] ?? null;
        continue;
      }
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
            const wide = field.type === "textarea" || field.type === "list" || field.type === "image";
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
                ) : field.type === "image" ? (
                  <ImageField
                    value={images[field.key] ?? null}
                    onChange={(next) => setImages((prev) => ({ ...prev, [field.key]: next }))}
                  />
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

function ImageField({ value, onChange }: { value: string | null; onChange: (next: string | null) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const src = storageImage(value);

  async function upload(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 20 * 1024 * 1024) {
      toast.error("Choose a PNG, JPG or WebP image under 20 MB.");
      return;
    }
    setBusy(true);
    setError(false);
    try {
      const bitmap = await createImageBitmap(file);
      const max = 1600;
      const ratio = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
      canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Image processing is unavailable.");
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((result) => (result ? resolve(result) : reject(new Error("Image processing failed."))), "image/jpeg", 0.85),
      );
      const path = `packages/${crypto.randomUUID()}.jpg`;
      const { error } = await supabase.storage.from("company-assets").upload(path, blob, { contentType: "image/jpeg" });
      if (error) throw error;
      onChange(path);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-background ring-1 ring-primary/15">
        {src && !error ? (
          <img src={src} alt="" onError={() => setError(true)} className="size-full object-cover" />
        ) : (
          <ImagePlus className="size-6 text-foreground/25" />
        )}
      </div>
      <div className="flex items-center gap-2">
        <label
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs ring-1 ring-primary/20 hover:bg-primary/5 ${busy ? "pointer-events-none opacity-60" : ""}`}
        >
          {busy ? <Loader2 className="size-3.5 animate-spin" /> : <ImagePlus className="size-3.5" />}
          {busy ? "Uploading…" : "Upload photo"}
          <input
            aria-label="Upload image"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }}
          />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="rounded-full px-2 py-1 text-xs text-destructive hover:bg-destructive/10"
          >
            Remove
          </button>
        )}
      </div>
      {value && <span className="w-full break-all text-[10px] text-foreground/40">{value}</span>}
    </div>
  );
}
