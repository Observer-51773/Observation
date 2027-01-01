OBSERVATION — SHARED ARTICLE ARCHIVE
====================================

This package keeps the existing Observation website interface and adds shared
article storage for the GitHub Pages site using Cloudflare Workers + D1.
No Supabase account is required. No destructive reset script is included.

FILES IN THIS PACKAGE
---------------------
- index.html   Existing website with shared-archive sync configuration.
- worker.js    Cloudflare Worker API used by the website.
- schema.sql   Safe D1 table creation (does not delete accounts or records).

WHY NOT USE THE LAPTOP AS THE SHARED DATABASE?
----------------------------------------------
GitHub Pages is static hosting and cannot write to a database on your laptop.
A laptop-hosted server would only be reachable while the laptop is switched on,
connected to the internet, and configured for secure public access. Cloudflare
D1 is a better fit: articles remain online when your laptop is off.

SETUP (ONE-TIME)
----------------
1. Create a free Cloudflare account at https://dash.cloudflare.com/.
2. In Workers & Pages, create a D1 database named observation-archive.
3. Open the D1 database SQL console and run the complete contents of schema.sql.
4. Create a Worker (Workers & Pages -> Create -> Worker).
5. Replace the Worker starter code with the complete contents of worker.js and deploy.
6. Open the Worker Settings -> Bindings. Add a D1 database binding:
      Variable name: OBS_DB
      D1 database: observation-archive
   Save and deploy the Worker again if prompted.
7. Copy the Worker URL. It will look like:
      https://your-worker-name.your-subdomain.workers.dev
8. Open your GitHub Pages website and choose Account & Registration.
9. In Shared Archive Sync, paste the Worker URL and press Save & Sync Now.
10. Repeat step 9 on each device/browser that needs to use the shared archive.

HOW IT WORKS
------------
- Published articles are uploaded to the shared D1 database.
- Visitors on other devices download the shared articles automatically.
- The website checks for new articles about every 15 seconds while open and
  also checks when the page receives focus.
- Existing local articles are uploaded on the first successful sync if their
  IDs are not already present in the shared archive.
- Article deletion tombstones are synchronized so a deleted article does not
  reappear on another device.
- The current website's interface is retained.

IMPORTANT LIMITATIONS
--------------------
- Accounts, passwords, sessions, private chats, friend lists, and saved-article
  lists remain local to each browser. Only public articles and their attachments
  are shared. This package does not delete or reset local accounts.
- The Worker accepts public article writes and deletes. Anyone who knows the
  Worker URL can submit or delete public article records. Do not use this public
  endpoint for private or sensitive content. Add write authentication or abuse
  protection before using it for a high-traffic public service.
- Article attachments are stored as part of the article payload. A single
  article payload is limited to approximately 900 KB by the Worker. Large
  videos/files should be hosted separately and linked from the article.
- Keep a backup of browser data before changing or clearing browser storage.

NO ACCOUNT-DELETION SCRIPT
-------------------------
The destructive Supabase reset script is intentionally not included. The
schema.sql file only creates the shared article table and index if they do not
already exist; it does not drop tables, delete accounts, or clear data.
