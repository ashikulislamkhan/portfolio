# Ashikul Islam Khan — Portfolio & Curriculum Vitae

> **Final-Year Economics Undergraduate | Development Economics & Policy Research | Business & Data Analytics | Content & Media | Climate Activist**  
> *Department of Economics, University of Dhaka*  
> **Live Site:** [https://ashikulislamkhan.github.io/portfolio/](https://ashikulislamkhan.github.io/portfolio/)  
> **Curriculum Vitae:** [https://ashikulislamkhan.github.io/portfolio/cv.html](https://ashikulislamkhan.github.io/portfolio/cv.html)

---

## 🎨 Theme & Architecture (Tomasz Gajda Design System)

Built based on the iconic **Tomasz Gajda Figma Community Portfolio Template** (`node-id: 7-4`):
- **Live Google Drive DP & Cover Auto-Sync (`drive-sync.js`)**: Automatically scans the linked Google Drive folder (`1FuAj4eRImQEsglTggJXU5qlPPM1onbFq`) on every visit for `cover.png` and `dp.png` (case-insensitive), resolving freshly signed Google CDN URLs so replacing either image immediately reflects on the live site without editing code or committing to GitHub. Includes emergency local fallbacks (`images/cover.jpg`, `images/profile.jpg`) when offline.
- **Dedicated Curriculum Vitae Subpage (`cv.html`)**: Complete, official CV formatted as a clean printable document with quick "Print Direct" and "Download PDF (Drive)" buttons.
- **Direct Form Email Delivery to `inboxashikulislam@gmail.com`**: Integrated via FormSubmit AJAX service so inquiries sent through the contact form are dispatched immediately to Ashikul's primary email address with mailto fallback.
- **Top-Right Dark/Light Mode Switcher**: Dedicated theme switcher icon that smoothly transitions between Daylight and Dusk (dark) modes with persistent state in `localStorage`.
- **Categorized Skills Matrix**: Clean grouped competency cards for *Research & Economics*, *Technical Skills*, *Creative & Design Skills*, and *Professional Skills*.
- **Interactive Portfolio Showcase**: Filter tabs for *All Works*, *Research Papers*, *Software & Code*, and *Creative & Media* with working links to ResearchGate, live web platforms, GitHub, YouTube videos, and Google Drive conference assets.
- **100% Dynamic & Editable from GitHub**: All content is separated into [`portfolio-data.js`](portfolio-data.js).

---

## 📝 How to Edit Content from GitHub Anytime

1. Open your repository on GitHub: **[github.com/ashikulislamkhan/portfolio](https://github.com/ashikulislamkhan/portfolio)**
2. Click on **`portfolio-data.js`**.
3. Press the **Pencil icon** (or press the `.` key on your keyboard to open the GitHub web editor).
4. Update or add items:
   - **Update Contact Info or Bio**: Modify `profile: { ... }`.
   - **Add Workplaces or Internships**: Add an entry inside `workExperience: [ ... ]`.
   - **Add Research Papers**: Add an entry inside `researchWorks: [ ... ]`.
   - **Add Software Projects**: Add an entry inside `projects: [ ... ]`.
   - **Add Videos or Branding**: Add an entry inside `creativeWorks: [ ... ]`.
   - **Update Certifications / Volunteering**: Update `certifications` or `volunteering`.
5. Click **"Commit changes..."** and save.
6. GitHub Pages will build and deploy your updates live within 30–60 seconds!
