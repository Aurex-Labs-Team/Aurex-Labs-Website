# AUREX LABS — Website

Official website for Aurex Labs, an independent game and technology studio.

## Files
- `index.html` — public website
- `admin.html` — Supabase Auth admin sign-in
- `LICENSE` — Apache License 2.0

## Deploy with GitHub Pages
1. Upload the files to the root of your repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then Save.
5. Wait for GitHub Pages to finish deploying.

## Supabase
The frontend uses the Supabase project URL and publishable key configured in the HTML files. A publishable key is intended for browser use; never put a `service_role` or secret key in frontend code.

The public website expects these columns:
- `projects`: `name`, `status`, `type`, `description`, `link`, `published`, `sort_order`
- `news`: `title`, `summary`, `content`, `published`, `sort_order`

The admin page currently verifies Supabase email/password authentication and checks membership in `public.admins`. It is a sign-in foundation, not yet a full content editor.

If your database was created with different column names, update the frontend queries or apply a migration before publishing.
