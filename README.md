# SUB Assignment Cover Page Generator

A browser-only tool that helps Southern University Bangladesh students create a
professional A4 assignment cover page and download it as a PDF.

- React 18 + Vite, Tailwind CSS 3, Lucide React icons
- jsPDF + html2canvas for client-side PDF export (no backend, no database, no paid APIs)
- Personal details are saved in the browser's LocalStorage; assignment details are not

## Requirements

Node.js 18 or newer.

## Install

```bash
npm install
```

## Run the development server

```bash
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # optional: serve the production build locally
```

The static site is created in `dist/` and can be hosted anywhere (Netlify, Vercel,
GitHub Pages, a university server).

## Deploy to Cloudflare Workers

The Wrangler configuration publishes Vite's `dist/` output. In the Cloudflare
build settings, set the build command to `npm run build` and the deploy command
to `npx wrangler deploy`.

## Use the official university logo

The project ships with a simple placeholder logo. To use the real one:

1. Replace `src/assets/sub-logo.svg` with your logo. If it is a PNG, save it as
   `src/assets/sub-logo.png` and change the `import logo` line in
   `src/components/CoverPage.jsx` and `src/components/Header.jsx`.
2. Replace `public/sub-logo.svg` (the browser tab icon) the same way.

## Project structure

```
sub-cover-page-generator/
  index.html
  package.json
  vite.config.js
  tailwind.config.js
  postcss.config.js
  public/sub-logo.svg
  src/
    main.jsx
    App.jsx                    state, validation flow, download / print / clear
    index.css                  Tailwind, print rules, off-screen export sheet
    config.js                  university name, defaults, required fields
    assets/sub-logo.svg
    components/
      Header.jsx
      Footer.jsx
      StudentInfoForm.jsx      saved personal details
      AssignmentForm.jsx       per-assignment details
      FormCard.jsx
      FormField.jsx
      CoverPage.jsx            the A4 cover (794 x 1123 px)
      CoverPreview.jsx         scaled live preview
      ToastStack.jsx
      ConfirmDialog.jsx
    hooks/
      useLocalStorage.js
      useToasts.js
    utils/
      pdf.js                   html2canvas + jsPDF export
      validation.js
      format.js                date format and PDF filename
```

## How it works

- The preview and the PDF come from the same `CoverPage` component. The PDF is
  rendered from a hidden full-size copy, so it always matches the layout and is
  captured at 3x resolution for sharp text.
- File names look like `Assignment_Cover_StudentName_CourseTitle.pdf`.
- Required fields: department, student name, student ID, assignment title, course
  title, course code, teacher's name and submission date. Download and Print check
  them and highlight what is missing.
- Print uses the browser print dialog with an A4, zero-margin layout.
