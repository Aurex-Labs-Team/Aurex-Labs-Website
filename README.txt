AUREX LABS — Supabase-connected website files

Files:
- index.html: public website connected to your Supabase project.
- admin.html: admin login and content manager.

Setup:
1. Upload BOTH index.html and admin.html to the root of your GitHub Pages repository, replacing the old files.
2. Commit the changes and wait for GitHub Pages to deploy.
3. Open https://mavsad26-del.github.io/Aurex-Labs/admin.html
4. Sign in with the email/password of the Supabase Auth user whose UUID was inserted into public.admins.

The Supabase Project URL and publishable key are already filled in. The publishable key is intended for browser use. Never place a secret/service_role key in these files.

Important:
- The files are configured for the tables created by the SQL setup shared in this chat: admins, news, projects, team.
- News fields: title, summary, content, image_url, published, sort_order.
- Projects fields: name, image, status, type, description, link, published, sort_order.
- Team fields: name, role, image, description, published, sort_order.
- This package has not been deployed or tested against your live Supabase project. If the admin shows a database error, send the exact error text (do not send passwords or secret keys).
