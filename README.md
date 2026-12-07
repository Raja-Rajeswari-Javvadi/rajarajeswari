# Raja Rajeswari Javvadi — Freelance Developer Portfolio

A static portfolio built with HTML, CSS and vanilla JavaScript. It is compatible with GitHub Pages and does not require a build step or package installation.

## Run locally

1. Extract this project.
2. Open a terminal in the `rajarajeswari-main` folder.
3. Start a local web server:

   ```powershell
   py -m http.server 8000
   ```

4. Open <http://localhost:8000>.

You can also use `python -m http.server 8000` if `py` is not available.

## Deploy to GitHub Pages

1. Commit and push the contents of this folder to the repository's publishing branch.
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose the correct branch and `/ (root)` folder, then save.
4. Wait for the Pages deployment to finish and open the published URL.

Keep `index.html`, `css/`, `js/`, and `assets/` at the repository root.

## Enquiry form

The contact form uses FormSubmit's AJAX endpoint in `js/main.js` and sends enquiries to `rajarajeswarijavvadi@gmail.com`.

- The first submission may require confirming the activation email sent by FormSubmit.
- After deployment, submit a real test enquiry using an email address you control and confirm it arrives in the inbox.
- If FormSubmit is not activated or blocks a request, the form displays an email/WhatsApp fallback.
- The form's live delivery could not be verified in this build environment; do not treat a local visual test as proof of email delivery.

## Project structure

- `index.html` — page content and metadata
- `css/style.css` — responsive styling
- `js/main.js` — navigation, filters, project brief builder, contact form and UI interactions
- `assets/` — profile, project previews, resume, certificates and social preview image
- `robots.txt`, `sitemap.xml` — search engine discovery

## Update notes

- Added a dedicated **Data Analytics & Dashboards** service.
- Improved the page title and keyword metadata for freelance web, Python and AI development.
- Fixed enquiry-form field lookup to avoid the browser's built-in `form.name` property collision, which could prevent validation and submission.
- Updated project-brief handoff to use explicit form field lookup.
- Preserved the existing static architecture, project content, images, contact links, and GitHub Pages setup.
