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
- Admin panel lives under src/routes/_authenticated/admin.*, gated by has_role('admin'); content tables are edited through the generic CrudTable component. Why: one consistent editor for every content table.
- First account to sign up becomes admin (handle_new_user trigger). Why: bootstraps the owner without manual setup.
