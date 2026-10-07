import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Building2, Image, MapPin, Phone, Save, Upload, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSiteSettings } from "@/lib/cms";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { useCompanyAsset, validMapEmbed } from "@/components/site/CompanyBrand";

type Settings = Tables<"site_settings">;
type Field = { key: keyof Settings; label: string; type?: string; wide?: boolean; placeholder?: string };
const sections = [
  { title: "Company identity", icon: Building2, fields: [
    { key: "company_name", label: "Company name" }, { key: "legal_name", label: "Registered company name" },
    { key: "tagline", label: "Tagline", wide: true }, { key: "website_url", label: "Website", type: "url" },
    { key: "footer_about", label: "Company introduction", type: "textarea", wide: true },
  ] },
  { title: "Contact details", icon: Phone, fields: [
    { key: "helpline", label: "Primary phone", type: "tel" }, { key: "secondary_phone", label: "Secondary phone", type: "tel" },
    { key: "email", label: "Primary email", type: "email" }, { key: "secondary_email", label: "Secondary email", type: "email" },
    { key: "whatsapp", label: "WhatsApp number", type: "tel" }, { key: "office_hours", label: "Office hours" },
  ] },
  { title: "Office & location", icon: MapPin, fields: [
    { key: "address", label: "Office address", type: "textarea", wide: true },
    { key: "city", label: "City" }, { key: "state", label: "State / region" },
    { key: "postal_code", label: "Postal code" }, { key: "country", label: "Country" },
    { key: "map_link", label: "Google Maps location link", type: "url", wide: true },
    { key: "map_embed_url", label: "Google Maps embed URL", type: "url", wide: true, placeholder: "https://www.google.com/maps/embed?pb=…" },
  ] },
  { title: "Business registration", icon: Building2, fields: [
    { key: "gst_number", label: "GSTIN", placeholder: "15-character GST identification number" },
    { key: "cin_number", label: "CIN", placeholder: "21-character corporate identification number" },
    { key: "pan_number", label: "PAN", placeholder: "10-character permanent account number" },
  ] },
] satisfies { title: string; icon: typeof Building2; fields: Field[] }[];

export function CompanySettings() {
  const { data, isPending, isError, refetch } = useSiteSettings();
  if (isPending) return <p className="text-muted-foreground">Loading company settings…</p>;
  if (isError) return <div><p>Company settings could not be loaded.</p><Button onClick={() => refetch()}>Try again</Button></div>;
  if (!data) return <p>No company settings found.</p>;
  return <SettingsEditor key={data.updated_at} initial={data} />;
}

function SettingsEditor({ initial }: { initial: Settings }) {
  const [draft, setDraft] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const qc = useQueryClient();
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);
  const map = validMapEmbed(draft.map_embed_url);
  function set(key: keyof Settings, value: string | boolean | null) { setDraft(prev => ({ ...prev, [key]: value })); }

  async function upload(file: File | undefined, key: "logo_url" | "favicon_url") {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/vnd.microsoft.icon"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast.error("Choose a PNG, JPG, WebP or ICO image under 5 MB."); return;
    }
    setUploading(key);
    try {
      const bitmap = await createImageBitmap(file);
      const size = key === "favicon_url" ? 64 : 640;
      const ratio = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = key === "favicon_url" ? 64 : Math.max(1, Math.round(bitmap.width * ratio));
      canvas.height = key === "favicon_url" ? 64 : Math.max(1, Math.round(bitmap.height * ratio));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Image processing is unavailable.");
      const width = bitmap.width * ratio, height = bitmap.height * ratio;
      ctx.drawImage(bitmap, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      bitmap.close();
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(result => result ? resolve(result) : reject(new Error("Image processing failed.")), "image/png"));
      const path = `${key}/${crypto.randomUUID()}.png`;
      const { error } = await supabase.storage.from("company-assets").upload(path, blob, { contentType: "image/png" });
      if (error) throw error;
      set(key, path);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Upload failed"); }
    finally { setUploading(null); }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (draft.map_embed_url && !map) { toast.error("Enter a Google Maps embed URL, not a sharing link."); return; }
    const checks: [string | null, RegExp, string][] = [
      [draft.gst_number, /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, "GSTIN"],
      [draft.pan_number, /^[A-Z]{5}[0-9]{4}[A-Z]$/, "PAN"],
      [draft.cin_number, /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/, "CIN"],
    ];
    for (const [value, pattern, label] of checks) if (value && !pattern.test(value.trim().toUpperCase())) { toast.error(`Enter a valid ${label}.`); return; }
    setSaving(true);
    try {
      const { id, updated_at, ...values } = draft;
      const { error, data } = await supabase.from("site_settings").update({ ...values, company_name: draft.company_name.trim(), gst_number: draft.gst_number?.trim().toUpperCase() || null, pan_number: draft.pan_number?.trim().toUpperCase() || null, cin_number: draft.cin_number?.trim().toUpperCase() || null, updated_at: new Date().toISOString() }).eq("id", id).select().single();
      if (error) throw error;
      qc.setQueryData(["site_settings"], data);
      await qc.invalidateQueries({ queryKey: ["admin", "site_settings"] });
      toast.success("Company settings saved");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Settings could not be saved"); }
    finally { setSaving(false); }
  }

  return <form onSubmit={save} className="mx-auto max-w-4xl space-y-8">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
      <div><p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Settings</p><h1 className="text-3xl">Company & website</h1></div>
      <Button disabled={saving || Boolean(uploading) || !dirty} type="submit">{saving ? <Loader2 className="animate-spin" /> : <Save />} Save changes</Button>
    </div>
    <section className="border-b border-border pb-8"><h2 className="mb-5 flex items-center gap-2 text-xl"><Image className="size-5 text-muted-foreground" /> Brand assets</h2>
      <div className="grid gap-6 sm:grid-cols-2">{(["logo_url", "favicon_url"] as const).map(key => <AssetEditor key={key} label={key === "logo_url" ? "Company logo" : "Favicon"} value={draft[key]} uploading={uploading === key} disabled={Boolean(uploading)} onUpload={file => upload(file, key)} onRemove={() => set(key, null)} />)}</div>
    </section>
    {sections.map(section => <section key={section.title} className="border-b border-border pb-8">
      <h2 className="mb-5 flex items-center gap-2 text-xl"><section.icon className="size-5 text-muted-foreground" />{section.title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">{section.fields.map((field: Field) => <label key={field.key} className={`block text-sm ${field.wide ? "sm:col-span-2" : ""}`}><span className="mb-2 block">{field.label}</span>
        {field.type === "textarea" ? <Textarea value={String(draft[field.key] ?? "")} onChange={e => set(field.key, e.target.value || null)} rows={3} /> : <Input type={field.type || "text"} placeholder={field.placeholder} required={field.key === "company_name"} value={String(draft[field.key] ?? "")} onChange={e => set(field.key, e.target.value || (field.key === "company_name" ? "" : null))} />}
      </label>)}</div>
      {section.title === "Office & location" && map && <iframe title="Office location preview" src={map} loading="lazy" referrerPolicy="no-referrer" className="mt-5 h-64 w-full rounded-md border border-border" />}
    </section>)}
    <section><h2 className="mb-5 text-xl">Website announcement</h2><label className="mb-5 flex items-center gap-3 text-sm"><input type="checkbox" className="size-4 accent-primary" checked={draft.topbar_enabled ?? true} onChange={e => set("topbar_enabled", e.target.checked)} />Show top bar</label><label className="block text-sm"><span className="mb-2 block">Top bar message</span><Input value={draft.topbar_message || ""} onChange={e => set("topbar_message", e.target.value)} /></label></section>
    <div className="flex items-center justify-end gap-3 border-t border-border pt-6"><Button type="button" variant="outline" disabled={!dirty || saving || Boolean(uploading)} onClick={() => setDraft(initial)}>Discard changes</Button><Button type="submit" disabled={!dirty || saving || Boolean(uploading)}><Save />Save changes</Button></div>
  </form>;
}

function AssetEditor({ label, value, uploading, disabled, onUpload, onRemove }: { label: string; value: string | null; uploading: boolean; disabled: boolean; onUpload: (file?: File) => void; onRemove: () => void }) {
  const { data: url } = useCompanyAsset(value);
  return <div><p className="mb-2 text-sm">{label}</p><div className="flex h-28 items-center justify-center rounded-md border border-dashed border-border bg-card">{url ? <img src={url} alt={`${label} preview`} className="max-h-20 max-w-[85%] object-contain" /> : <Image className="size-7 text-muted-foreground" />}</div>
    <div className="mt-3 flex items-center gap-2"><Button asChild variant="outline" size="sm"><label className={disabled ? "pointer-events-none opacity-50" : "cursor-pointer"}>{uploading ? <Loader2 className="animate-spin" /> : <Upload />}{uploading ? "Uploading…" : "Upload image"}<input aria-label={`Upload ${label.toLowerCase()}`} type="file" accept="image/png,image/jpeg,image/webp,image/x-icon,image/vnd.microsoft.icon" disabled={disabled} className="sr-only" onChange={e => { onUpload(e.target.files?.[0]); e.target.value = ""; }} /></label></Button>{value && <Button type="button" variant="ghost" size="icon" title={`Remove ${label.toLowerCase()}`} aria-label={`Remove ${label.toLowerCase()}`} disabled={disabled} onClick={onRemove}><X /></Button>}</div>
  </div>;
}