# AI Schemes of Work Generator ⚡

A professional curriculum planning platform and standalone Python desktop application designed for educators, instructional designers, and department heads. It automates the generation of official, ministry-standard **Schemes of Work** matrices by mapping timeline configurations against curriculum syllabus objectives and textbook resources.

---

## ✨ Features

- **Timeline Configuration**: Customize subject, grade/form levels, terms/semesters, academic year, total teaching weeks, and weekly lesson periods.
- **Curriculum & Textbook Parsing**: Intelligently extracts topics, specific learning objectives, chapter references, and classroom equipment requirements.
- **Dual Generation Engines**:
  - **Sequential Timeline Algorithm**: Mathematically distributes topics, Bloom's Taxonomy-aligned learning objectives, student-centered learning activities, and formative assessment methods across every lesson period ($Weeks \times Lessons$).
  - **Gemini AI Integration**: Server-side Google Gemini 2.5 Flash API for advanced pedagogical coherence and contextual lesson alignment.
- **Interactive Spreadsheet Matrix**: Filter by week, search across all columns, edit individual lesson cells, add custom lesson slots, and delete rows with real-time stats.
- **Multi-Format Export**:
  - 💾 **Microsoft Word (.docx)**: Generates official landscape documents with institutional headers, metadata summary boxes, styled table borders, alternating row fills, and administrative sign-off blocks.
  - 📊 **CSV Spreadsheet**: Raw tabular data export for Google Sheets or Excel.
  - 🖨️ **Print & PDF View**: Clean, styled print layout ready for submission.
  - 🐍 **Standalone Python Desktop Application**: Single-file Tkinter + `python-docx` GUI application.

---

## 🚀 Quick Start (Web Application)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
npm start
```

---

## 🐍 Standalone Python Desktop Application

The project includes a standalone desktop GUI application that runs offline without any web dependencies.

### Requirements
- Python 3.8+
- `python-docx` (for Word export)
- `tkinter` (included with standard Python installations)

### Installation & Execution
```bash
pip install python-docx
python ai_schemes_of_work_generator.py
```

---

## 📁 Project Architecture

```
├── ai_schemes_of_work_generator.py  # Standalone Python Tkinter desktop application
├── server.ts                        # Express backend with Gemini API proxy
├── src/
│   ├── components/
│   │   ├── Header.tsx               # Top navigation & quick actions
│   │   ├── InputWizardPanel.tsx     # Curriculum & timeline input panel
│   │   ├── MatrixGrid.tsx           # Interactive spreadsheet table
│   │   ├── EditRowModal.tsx         # In-place lesson editor modal
│   │   ├── PythonScriptModal.tsx    # Python code viewer & copy/download
│   │   └── PrintView.tsx            # Printable official document format
│   ├── data/
│   │   ├── templates.ts             # Pre-built curriculum templates (Biology, Math, CS, Chemistry)
│   │   └── pythonScript.ts          # Embedded Python source for client downloads
│   ├── utils/
│   │   ├── docxExporter.ts          # Word (.docx) document generator
│   │   └── schemeGenerator.ts       # Algorithmic curriculum mapping engine
│   ├── types.ts                     # TypeScript definitions
│   ├── App.tsx                      # Primary application controller
│   └── main.tsx                     # React root entry point
└── package.json
```

---

## 📄 License
MIT License
