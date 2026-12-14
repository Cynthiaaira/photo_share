# Photo Share

## Deploy
1. Put this folder in a GitHub repository (unzip first; `package.json` must be at the top level).
2. On vercel.com: Add New > Project > import the repository > Deploy. Leave the settings as they are.
3. In the project: Storage > Create Storage > Blob > Continue.
   - Access: **Public** (cannot be changed later)
   - Tick **Add a read-write token env var to this connection** (uploads fail without it)
4. Project Settings > Environment Variables: add `UPLOAD_PASSCODE` with a long passcode of your choice.
5. Deployments > latest > Redeploy, so the new settings take effect.

Open the site address on your phone and tap **Upload photos**. Send the same address to the other person.

## Good to know
- Anyone with the address can view and download. Only people with the passcode can upload or delete.
- Free (Hobby) plan, per month: 1 GB storage, 10 GB data transfer, 2,000 upload/list operations
  (each photo uses 2, each page load 1). If you exceed a limit, storage is blocked for up to 30 days.
- The Hobby plan is for personal, non-commercial use.
