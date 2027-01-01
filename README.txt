7ASO PERSONAL WEBSITE — V2
===========================

IMPORTANT: You now manage the website content from ONE file:
data.json

You do not need to edit index.html to change projects, social accounts,
descriptions, statuses, or downloadable files.

EDIT CONTENT
------------
Open data.json in VS Code or any text editor.

PROJECTS
--------
Find "projects". Each project has:
- name
- category (en/ar)
- description (en/ar)
- status (en/ar)
- icon
- url
- featured

To add a project, copy one project object and edit its values.
To remove a project, remove its object from the projects array.

SOCIAL LINKS
------------
Find "socials". Change name, handle, url, icon and note.
Use full URLs starting with https://.

FILES
-----
1. Create a folder named "downloads" beside index.html.
2. Put your downloadable files inside it.
3. In data.json, add an object to the "files" array, for example:

{
  "name": "My Bot Starter",
  "description": {
    "en": "Starter files for my Discord bot",
    "ar": "ملفات بداية لبوت ديسكورد"
  },
  "url": "downloads/my-bot.zip",
  "type": "ZIP",
  "size": "2 MB",
  "icon": "lucide:package",
  "download": true
}

ICONS
-----
The site uses Iconify icon names:
- lucide:layers
- lucide:folder-down
- lucide:link
- lucide:user-round
- simple-icons:discord
- simple-icons:github
- simple-icons:cloudflare
- simple-icons:youtube
- simple-icons:tiktok

Browse icons at https://icon-sets.iconify.design/
Use the icon name exactly as shown, including its prefix.

ARABIC / ENGLISH
----------------
Text fields can have "en" and "ar" values. The language switch updates the page.
Keep the JSON valid: use double quotes, and do not leave a comma after the last item.

CLOUDFLARE PAGES
----------------
Upload the contents of this folder to Cloudflare Pages Direct Upload.
Keep index.html, style.css, script.js and data.json together in the same folder.
Keep the downloads folder beside them if you add downloadable files.

This is a static site. No database, account, server or paid plan is required.
