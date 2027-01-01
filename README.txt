7ASO PERSONAL WEBSITE
=====================

A lightweight bilingual (Arabic/English) personal portfolio starter.
No build step or package installation is required.

EDIT YOUR LINKS
---------------
Open index.html and replace the # values in the GitHub, YouTube and Discord
anchor tags with your real profile URLs.

EDIT PROJECTS
-------------
Project cards are in index.html under the section with id="projects".
You can change their names and descriptions directly.

ADD DOWNLOADABLE FILES
----------------------
Create a folder named "downloads" beside index.html, put your files inside it,
then add links in the Files section, for example:
<a class="link-row" href="downloads/example.zip" download>Download example.zip</a>

DEPLOY TO CLOUDFLARE PAGES
--------------------------
1. Sign in to Cloudflare.
2. Open Workers & Pages.
3. Choose Create application, then Pages.
4. Choose Upload assets / Direct Upload.
5. Upload the extracted contents of this folder (index.html, style.css,
   script.js, and README.txt). Do not upload the ZIP itself as the site.
6. Deploy. Cloudflare will provide a *.pages.dev address.

This first version is static, so it does not need Workers, a database,
an API key, or a paid service.
