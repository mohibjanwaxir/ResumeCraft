# ResumeCraft
A React + Express + PDFKit resume builder for the Intern Resume Builder assignment.

## Features
- Dynamic personal details, summary, skills, experience and education editor
- Three templates: Modern, Classic and Minimal
- Live preview and one-click PDF export
- Add/remove experience and education entries
- PDF generated server-side using PDFKit
- Responsive interface, sample data and health endpoint

## Run
Backend terminal:
```bash
cd backend
npm install
copy .env.example .env
npm run dev
```
Frontend terminal:
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```
Open http://localhost:5173. Backend health: http://localhost:5000/api/health.

No database is required by the supplied assignment. Resume data is edited in the browser and sent to the PDF API when exporting.
