# Clarence Hope F. Lastrilla — BSIT-2E Portfolio

**Live Website:** https://clarencelastrilla06-cyber.github.io/PORTFOLIO/  
**GitHub Repository:** https://github.com/clarencelastrilla06-cyber/PORTFOLIO

A responsive, black-purple themed personal portfolio built with HTML5, CSS3, and Vanilla JavaScript.

## Included Features
- **Hero & Profile Card**: Custom cover photo (`images/profile-cover.jpg`), profile photo (`images/profile.jpg`) with live upload preview (`📷`), typing role animation, and quick email copy.
- **About Me & Passions**: Story, Quick Facts, personal motto, and 3 core pillars (Court Discipline, Visual Storytelling, Hands-On Building).
- **Animated Skills & Toolkit**: Scroll-triggered progress bars and tools list.
- **Projects & Detail Modal**: Category filter (`All`, `Web`, `Design`, `School`) + interactive Project Details modal.
- **Dark / Light Theme & Print-to-PDF**: Theme saved to `localStorage`, plus a print button (`🖨️`) formatted for PDF saving.
- **Real Contact Options**: One-click email copy + pre-filled `mailto:` draft + Copy Message fallback, plus optional Formspree / Web3Forms background submission.

## Optional: Enable Silent Form Submission (No Email App Popup)
Open `script.js` and edit `CONTACT_CONFIG` at the top of the file:
- **Formspree**:
  ```js
  const CONTACT_CONFIG = {
    recipientEmail: 'clarencelastrilla@gmail.com',
    endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
    accessKey: ''
  };
  ```
- **Web3Forms**:
  ```js
  const CONTACT_CONFIG = {
    recipientEmail: 'clarencelastrilla@gmail.com',
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: 'YOUR_WEB3FORMS_ACCESS_KEY'
  };
  ```

## Deployment Options (Free Static Hosting)
1. **Netlify Drop**: Go to https://app.netlify.com/drop and drag-and-drop the entire `portfolio` folder. (`netlify.toml` is already included.)
2. **GitHub Pages**: Push the contents of the `portfolio` folder to a GitHub repository, then enable **Settings → Pages → Deploy from branch (`main`, `/root`)**. (`.nojekyll` is already included.)
3. **Cloudflare Pages**: Connect your GitHub repo or upload the `portfolio` folder directly via Cloudflare Pages Dashboard.
