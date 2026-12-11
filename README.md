# Raja Rajeswari Javvadi — Freelance Software Developer

A responsive, single-page portfolio for showcasing software engineering work and inviting freelance enquiries. Built with **HTML, CSS and vanilla JavaScript** and deployed as a static GitHub Pages site — no build tools or package installation required.

## What the website showcases

### Services
- Full-stack websites and web applications
- AI and Generative AI applications
- Python development and workflow automation
- Data analytics and dashboards
- Custom software and monitoring interfaces

### Selected work

**Professional robotics and software experience — STRATOM Solutions**
- **PULSE:** An underwater ROV monitoring workspace bringing video, AI-assisted enhancement, sonar visualisation and vehicle telemetry into one desktop interface.
- **AquaPULSE:** An aquaculture data workflow that processes fish and shrimp analytics, aggregates observations and presents useful summaries.
- **Autonomous Navigation:** Software workflows for pond-boundary-aware route planning and ROV mission tracking, exercised in Gazebo simulation.
- **ROV Mobile App:** A mobile companion experience focused on making key ROV and mission information easier to access.

These are professional work examples. The portfolio uses original illustrative visuals rather than confidential product screenshots. The navigation description distinguishes simulation testing from real-world field validation.

**Independent projects**
- Career Path Recommender
- Smart Document Question Answering using RAG
- RentalFinder property platform

Project descriptions are written for both technical readers and prospective clients. Where a live demo or public source repository exists, the website links to it.

## Website features

- Responsive desktop, tablet and mobile layouts
- Animated hero background and project cover illustrations
- Robotics project visuals built with lightweight CSS and inline SVG
- Project category filters, including a Robotics filter
- Mobile navigation and scroll-aware navigation states
- Scroll reveal effects with reduced-motion support
- Freelance enquiry form with INR budget ranges from under ₹10,000 to above ₹1,00,000, validation and delivery fallback
- Project brief builder and WhatsApp handoff
- Resume, certifications, LinkedIn, GitHub and contact links
- SEO metadata, social preview metadata and sitemap
- No external JavaScript framework or build step

## Run locally

1. Extract the ZIP.
2. Open PowerShell in the `rajarajeswari-main` folder.
3. Run:

   ```powershell
   py -m http.server 8000
   ```

4. Visit <http://localhost:8000>.

## Deploy to GitHub Pages

The repository is a static site. Keep `index.html`, `css/`, `js/` and `assets/` at the repository root.

1. Push the updated files to the branch configured in **GitHub → Settings → Pages**.
2. Select **Deploy from a branch** and the `/ (root)` folder if that is your current setup.
3. Wait for the Pages deployment to finish.

## Enquiry form

The enquiry form uses FormSubmit's AJAX endpoint configured in `js/main.js` and is addressed to `rajarajeswarijavvadi@gmail.com`.

- The first submission may require confirming FormSubmit's activation email.
- After deployment, send a test enquiry and confirm it reaches the inbox.
- If delivery fails, the form presents email and WhatsApp alternatives.
- Email delivery cannot be guaranteed from a local preview.

## Project structure

```text
rajarajeswari-main/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── profile and project visuals
│   ├── resume
│   └── certs/
├── README.md
├── robots.txt
└── sitemap.xml
```

## Before publishing

- Confirm the resume PDF is the latest version.
- Confirm the profile image and contact details are correct.
- Test every project demo and social link.
- Submit a test enquiry after FormSubmit activation.
- Preview the site on mobile and desktop.
