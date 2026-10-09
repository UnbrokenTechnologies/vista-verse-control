<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Public site reads content with the browser client + TanStack Query hooks in src/lib/cms.ts; RLS allows anon reads of active rows only. Why: keeps all content database-driven and editable from admin.
- Admin panel lives under src/routes/_authenticated/admin.*, gated by has_role('admin'); content tables use CrudTable, while company settings use a dedicated grouped editor. Why: singleton company settings need branding previews and file uploads.
- Company branding is shared through CompanyBrand and CompanyFavicon, backed by site_settings and signed company-assets storage URLs. Why: consistent identity across public and admin pages without requiring public storage buckets.
- Company maps accept validated Google Maps embed URLs and location links rather than automatic address lookups. Why: preserve user-chosen location without introducing billable map searches.
- First account to sign up becomes admin (handle_new_user trigger). Why: bootstraps the owner without manual setup.
- The floating WhatsApp chat pill is rendered once from SiteLayout (src/components/site/WhatsAppFloat.tsx) and reads its number from site_settings; WhatsApp brand colours live as --whatsapp/--presence tokens in src/styles.css. Why: one shared entry point keeps the pill on every public page, and the brand green stays themeable instead of a hardcoded hex.
