export const PYTHON_SCRIPT_SOURCE = `#!/usr/bin/env python3
"""
================================================================================
AI Schemes of Work Generator - Standalone Python Desktop Application
================================================================================
A complete, object-oriented desktop application built with Tkinter & ttk.
Automates the creation of official educational Schemes of Work by matching
timeline configurations against curriculum syllabi and textbook resources,
with live spreadsheet preview and Microsoft Word (.docx) export.

Requirements:
    pip install python-docx

To run:
    python ai_schemes_of_work_generator.py
================================================================================
"""

import sys
import os
import math
import threading
import tkinter as tk
from tkinter import ttk, messagebox, filedialog, scrolledtext

# Safe import for python-docx
try:
    import docx
    from docx import Document
    from docx.shared import Inches, Pt, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.enum.section import WD_SECTION_START, WD_ORIENTATION
    from docx.oxml import OxmlElement, parse_xml
    from docx.oxml.ns import nsdecls, qn
    DOCX_AVAILABLE = True
except ImportError:
    DOCX_AVAILABLE = False


class SchemeOfWorkGeneratorApp(tk.Tk):
    """
    Main Application Window for AI Schemes of Work Generator.
    Built with clean Object-Oriented Architecture and themed ttk widgets.
    """

    COLOR_PRIMARY = "#1E3A8A"      # Deep Navy Blue
    COLOR_PRIMARY_HOVER = "#1E40AF"# Blue Hover
    COLOR_ACCENT = "#2563EB"       # Bright Royal Blue
    COLOR_BG = "#F8FAFC"           # Soft Light Gray
    COLOR_CARD = "#FFFFFF"         # Pure White
    COLOR_TEXT = "#0F172A"         # Dark Slate
    COLOR_MUTED = "#64748B"        # Cool Slate Muted
    COLOR_BORDER = "#CBD5E1"       # Light Slate Border
    COLOR_SUCCESS = "#10B981"      # Emerald Green
    COLOR_DANGER = "#EF4444"       # Rose Red

    def __init__(self):
        super().__init__()

        self.title("AI Schemes of Work Generator — Professional Curriculum Planner")
        self.geometry("1280x820")
        self.minsize(1050, 700)
        self.configure(bg=self.COLOR_BG)

        # Set app icon if available
        try:
            # Cross-platform window configuration
            self.attributes('-topmost', False)
        except Exception:
            pass

        self._init_data_structures()
        self._setup_styles()
        self._build_ui()
        self._load_default_sample_data()

    def _init_data_structures(self):
        """Initialize state variables."""
        self.generated_rows = []
        self.is_generating = False

        # Activity & Assessment generation pools
        self.activity_templates = [
            "Teacher introduces key concept using board diagrams; learners take notes and ask clarifying questions.",
            "Learners work in collaborative pairs to solve worksheet problems; teacher facilitates and probes understanding.",
            "Practical laboratory/hands-on inquiry activity; learners record experimental observations and deduce conclusions.",
            "Teacher demonstrates worked examples step-by-step; learners complete individual guided practice drills.",
            "Think-Pair-Share discussion exploring real-world applications; learners compile visual summary mind maps.",
            "Interactive demonstration & digital simulation; learners answer structured inquiry questions.",
            "Small-group carousel task addressing problem scenarios with whole-class plenary wrap-up."
        ]

        self.assessment_templates = [
            "Oral questioning & exit ticket concept check",
            "Formative worksheet evaluation with peer grading",
            "Observation rubric during practical tasks / drills",
            "Short 5-minute diagnostic recap quiz",
            "Structured homework problem set & error review",
            "Group presentation & board demonstration check",
            "End-of-subtopic revision quiz"
        ]

    def _setup_styles(self):
        """Configure modern TTK widget styling."""
        self.style = ttk.Style(self)
        try:
            self.style.theme_use("clam")
        except Exception:
            pass

        # Global Frame and Label styling
        self.style.configure(".", background=self.COLOR_BG, foreground=self.COLOR_TEXT, font=("Segoe UI", 10))
        
        self.style.configure("Card.TFrame", background=self.COLOR_CARD, relief="flat")
        self.style.configure("Header.TFrame", background=self.COLOR_PRIMARY)
        
        # Labels
        self.style.configure("HeaderTitle.TLabel", background=self.COLOR_PRIMARY, foreground="#FFFFFF", font=("Segoe UI", 15, "bold"))
        self.style.configure("HeaderSubtitle.TLabel", background=self.COLOR_PRIMARY, foreground="#93C5FD", font=("Segoe UI", 9))
        self.style.configure("SectionHeader.TLabel", background=self.COLOR_CARD, foreground=self.COLOR_PRIMARY, font=("Segoe UI", 11, "bold"))
        self.style.configure("FieldLabel.TLabel", background=self.COLOR_CARD, foreground=self.COLOR_TEXT, font=("Segoe UI", 9, "bold"))
        self.style.configure("Muted.TLabel", background=self.COLOR_CARD, foreground=self.COLOR_MUTED, font=("Segoe UI", 8))

        # Buttons
        self.style.configure(
            "Primary.TButton",
            font=("Segoe UI", 10, "bold"),
            background=self.COLOR_PRIMARY,
            foreground="#FFFFFF",
            padding=(12, 8),
            borderwidth=0
        )
        self.style.map("Primary.TButton",
            background=[("active", self.COLOR_PRIMARY_HOVER), ("pressed", "#172554")],
            foreground=[("active", "#FFFFFF")]
        )

        self.style.configure(
            "Success.TButton",
            font=("Segoe UI", 10, "bold"),
            background=self.COLOR_SUCCESS,
            foreground="#FFFFFF",
            padding=(12, 8),
            borderwidth=0
        )
        self.style.map("Success.TButton",
            background=[("active", "#059669"), ("pressed", "#047857")],
            foreground=[("active", "#FFFFFF")]
        )

        self.style.configure(
            "Danger.TButton",
            font=("Segoe UI", 9),
            background=self.COLOR_DANGER,
            foreground="#FFFFFF",
            padding=(8, 5),
            borderwidth=0
        )
        self.style.map("Danger.TButton",
            background=[("active", "#DC2626"), ("pressed", "#B91C1C")],
            foreground=[("active", "#FFFFFF")]
        )

        self.style.configure(
            "Outline.TButton",
            font=("Segoe UI", 9),
            background=self.COLOR_CARD,
            foreground=self.COLOR_PRIMARY,
            padding=(8, 5)
        )

        # Treeview styling
        self.style.configure(
            "Treeview.Heading",
            font=("Segoe UI", 9, "bold"),
            background=self.COLOR_PRIMARY,
            foreground="#FFFFFF",
            padding=(6, 6)
        )
        self.style.map("Treeview.Heading",
            background=[("active", self.COLOR_PRIMARY_HOVER)]
        )
        self.style.configure(
            "Treeview",
            font=("Segoe UI", 9),
            rowheight=32,
            background="#FFFFFF",
            fieldbackground="#FFFFFF",
            foreground=self.COLOR_TEXT
        )
        self.style.map("Treeview",
            background=[("selected", "#DBEAFE")],
            foreground=[("selected", "#1E3A8A")]
        )

    def _build_ui(self):
        """Construct the split desktop layout."""
        # Top App Bar
        top_bar = tk.Frame(self, bg=self.COLOR_PRIMARY, height=60)
        top_bar.pack(side=tk.TOP, fill=tk.X)

        title_box = tk.Frame(top_bar, bg=self.COLOR_PRIMARY, padx=20, pady=10)
        title_box.pack(side=tk.LEFT, fill=tk.Y)
        
        lbl_title = ttk.Label(title_box, text="⚡ AI Schemes of Work Generator", style="HeaderTitle.TLabel")
        lbl_title.pack(anchor="w")
        lbl_subtitle = ttk.Label(title_box, text="Automated Educational Syllabus & Textbook Mapping Engine with Word Export", style="HeaderSubtitle.TLabel")
        lbl_subtitle.pack(anchor="w")

        btn_sample = tk.Button(
            top_bar,
            text="🔄 Load Preset Template",
            bg="#2563EB",
            fg="#FFFFFF",
            activebackground="#1D4ED8",
            activeforeground="#FFFFFF",
            relief="flat",
            font=("Segoe UI", 9, "bold"),
            padx=12,
            pady=6,
            command=self._show_preset_dialog
        )
        btn_sample.pack(side=tk.RIGHT, padx=20, pady=14)

        # Main Paned Workspace
        main_paned = ttk.PanedWindow(self, orient=tk.HORIZONTAL)
        main_paned.pack(fill=tk.BOTH, expand=True, padx=12, pady=12)

        # =====================================================================
        # LEFT PANEL: Configuration & Resource Inputs
        # =====================================================================
        left_container = tk.Frame(main_paned, bg=self.COLOR_CARD, padx=12, pady=12, relief="solid", bd=1)
        main_paned.add(left_container, weight=4)

        # Canvas & Scrollbar for Left Panel to support small screens smoothly
        left_canvas = tk.Canvas(left_container, bg=self.COLOR_CARD, highlightthickness=0)
        left_scrollbar = ttk.Scrollbar(left_container, orient=tk.VERTICAL, command=left_canvas.yview)
        self.left_scrollable_frame = tk.Frame(left_canvas, bg=self.COLOR_CARD)

        self.left_scrollable_frame.bind(
            "<Configure>",
            lambda e: left_canvas.configure(scrollregion=left_canvas.bbox("all"))
        )
        left_canvas.create_window((0, 0), window=self.left_scrollable_frame, anchor="nw")
        left_canvas.configure(yscrollcommand=left_scrollbar.set)

        left_canvas.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)
        left_scrollbar.pack(side=tk.RIGHT, fill=tk.Y)

        # --- Section 1: Timeline Configuration ---
        sec1_title = ttk.Label(self.left_scrollable_frame, text="1. Timeline & Course Configuration", style="SectionHeader.TLabel")
        sec1_title.pack(anchor="w", pady=(0, 8))

        grid_frame = tk.Frame(self.left_scrollable_frame, bg=self.COLOR_CARD)
        grid_frame.pack(fill=tk.X, pady=(0, 10))

        # Subject Name
        ttk.Label(grid_frame, text="Subject Name:", style="FieldLabel.TLabel").grid(row=0, column=0, sticky="w", pady=3)
        self.ent_subject = ttk.Entry(grid_frame, width=22, font=("Segoe UI", 9))
        self.ent_subject.grid(row=0, column=1, sticky="ew", padx=(6, 0), pady=3)
        self.ent_subject.insert(0, "Biology")

        # Grade / Form Level
        ttk.Label(grid_frame, text="Grade / Form:", style="FieldLabel.TLabel").grid(row=1, column=0, sticky="w", pady=3)
        self.cbo_grade = ttk.Combobox(grid_frame, width=20, font=("Segoe UI", 9), state="readonly")
        self.cbo_grade["values"] = (
            "Grade 7 / Form 1",
            "Grade 8 / Form 1",
            "Grade 9 / Form 2",
            "Grade 10 / Form 2",
            "Grade 11 / Form 3",
            "Grade 12 / Form 4",
            "A-Level / Year 12",
            "A-Level / Year 13"
        )
        self.cbo_grade.current(4)
        self.cbo_grade.grid(row=1, column=1, sticky="ew", padx=(6, 0), pady=3)

        # Term / Semester
        ttk.Label(grid_frame, text="Term / Semester:", style="FieldLabel.TLabel").grid(row=2, column=0, sticky="w", pady=3)
        self.cbo_term = ttk.Combobox(grid_frame, width=20, font=("Segoe UI", 9), state="readonly")
        self.cbo_term["values"] = ("Term 1", "Term 2", "Term 3", "Semester 1", "Semester 2")
        self.cbo_term.current(0)
        self.cbo_term.grid(row=2, column=1, sticky="ew", padx=(6, 0), pady=3)

        # Number of Weeks
        ttk.Label(grid_frame, text="Number of Weeks:", style="FieldLabel.TLabel").grid(row=3, column=0, sticky="w", pady=3)
        self.spn_weeks = ttk.Spinbox(grid_frame, from_=1, to=20, width=8, font=("Segoe UI", 9))
        self.spn_weeks.set(10)
        self.spn_weeks.grid(row=3, column=1, sticky="w", padx=(6, 0), pady=3)

        # Lessons per Week
        ttk.Label(grid_frame, text="Lessons per Week:", style="FieldLabel.TLabel").grid(row=4, column=0, sticky="w", pady=3)
        self.spn_lessons = ttk.Spinbox(grid_frame, from_=1, to=10, width=8, font=("Segoe UI", 9))
        self.spn_lessons.set(3)
        self.spn_lessons.grid(row=4, column=1, sticky="w", padx=(6, 0), pady=3)

        grid_frame.columnconfigure(1, weight=1)

        ttk.Separator(self.left_scrollable_frame, orient="horizontal").pack(fill=tk.X, pady=8)

        # --- Section 2: Resource Management ---
        sec2_title = ttk.Label(self.left_scrollable_frame, text="2. Resource & Curriculum Data", style="SectionHeader.TLabel")
        sec2_title.pack(anchor="w", pady=(0, 4))

        # Syllabus Text Area
        lbl_syl = ttk.Label(self.left_scrollable_frame, text="Load Syllabus Data (Paste Curriculum / Objectives):", style="FieldLabel.TLabel")
        lbl_syl.pack(anchor="w", pady=(4, 2))
        self.txt_syllabus = scrolledtext.ScrolledText(self.left_scrollable_frame, height=7, font=("Consolas", 9), wrap=tk.WORD, bd=1, relief="solid")
        self.txt_syllabus.pack(fill=tk.X, pady=(0, 8))

        # Textbook Text Area
        lbl_tb = ttk.Label(self.left_scrollable_frame, text="Load Textbook Data (Paste Table of Contents / Index):", style="FieldLabel.TLabel")
        lbl_tb.pack(anchor="w", pady=(4, 2))
        self.txt_textbook = scrolledtext.ScrolledText(self.left_scrollable_frame, height=6, font=("Consolas", 9), wrap=tk.WORD, bd=1, relief="solid")
        self.txt_textbook.pack(fill=tk.X, pady=(0, 8))

        # Classroom Resources
        lbl_res = ttk.Label(self.left_scrollable_frame, text="Available Classroom Resources (Optional):", style="FieldLabel.TLabel")
        lbl_res.pack(anchor="w", pady=(2, 2))
        self.ent_resources = ttk.Entry(self.left_scrollable_frame, font=("Segoe UI", 9))
        self.ent_resources.pack(fill=tk.X, pady=(0, 12))
        self.ent_resources.insert(0, "Light microscopes, prepared slides, petri dishes, projector, digital simulations.")

        # Action Buttons on Left Panel
        self.btn_generate = tk.Button(
            self.left_scrollable_frame,
            text="⚡ Generate Schemes of Work Matrix",
            bg=self.COLOR_PRIMARY,
            fg="#FFFFFF",
            activebackground=self.COLOR_PRIMARY_HOVER,
            activeforeground="#FFFFFF",
            relief="flat",
            font=("Segoe UI", 11, "bold"),
            padx=10,
            pady=10,
            cursor="hand2",
            command=self.generate_matrix
        )
        self.btn_generate.pack(fill=tk.X, pady=(4, 8))

        # =====================================================================
        # RIGHT PANEL: Preview & Output Spreadsheet Grid
        # =====================================================================
        right_container = tk.Frame(main_paned, bg=self.COLOR_CARD, padx=12, pady=12, relief="solid", bd=1)
        main_paned.add(right_container, weight=8)

        # Right Panel Header Bar
        right_top = tk.Frame(right_container, bg=self.COLOR_CARD)
        right_top.pack(fill=tk.X, pady=(0, 10))

        lbl_grid_title = ttk.Label(right_top, text="3. Live Schemes of Work Preview Matrix", style="SectionHeader.TLabel")
        lbl_grid_title.pack(side=tk.LEFT, anchor="w")

        self.lbl_stats = ttk.Label(right_top, text="0 Lessons Generated", style="Muted.TLabel")
        self.lbl_stats.pack(side=tk.LEFT, padx=(12, 0))

        # Action buttons on right top
        btn_clear = tk.Button(
            right_top,
            text="🗑️ Clear Matrix",
            bg="#EF4444",
            fg="#FFFFFF",
            activebackground="#DC2626",
            activeforeground="#FFFFFF",
            relief="flat",
            font=("Segoe UI", 9, "bold"),
            padx=10,
            pady=4,
            cursor="hand2",
            command=self.clear_matrix
        )
        btn_clear.pack(side=tk.RIGHT, padx=(6, 0))

        self.btn_export = tk.Button(
            right_top,
            text="💾 Export to Microsoft Word (.docx)",
            bg=self.COLOR_SUCCESS,
            fg="#FFFFFF",
            activebackground="#059669",
            activeforeground="#FFFFFF",
            relief="flat",
            font=("Segoe UI", 9, "bold"),
            padx=12,
            pady=4,
            cursor="hand2",
            command=self.export_to_docx
        )
        self.btn_export.pack(side=tk.RIGHT)

        # Treeview Spreadsheet Grid Container
        tree_frame = tk.Frame(right_container, bg=self.COLOR_CARD, relief="solid", bd=1)
        tree_frame.pack(fill=tk.BOTH, expand=True)

        columns = ("week_lesson", "topic", "objectives", "references", "activities", "assessment")
        self.tree = ttk.Treeview(tree_frame, columns=columns, show="headings", selectmode="browse")

        # Define Columns
        self.tree.heading("week_lesson", text="Week & Lesson")
        self.tree.heading("topic", text="Topic / Subtopic")
        self.tree.heading("objectives", text="Specific Learning Objectives")
        self.tree.heading("references", text="Textbook & Resource Reference")
        self.tree.heading("activities", text="Learning Activities")
        self.tree.heading("assessment", text="Assessment Method")

        self.tree.column("week_lesson", width=95, minwidth=80, anchor="center")
        self.tree.column("topic", width=140, minwidth=110, anchor="w")
        self.tree.column("objectives", width=260, minwidth=180, anchor="w")
        self.tree.column("references", width=170, minwidth=120, anchor="w")
        self.tree.column("activities", width=200, minwidth=140, anchor="w")
        self.tree.column("assessment", width=150, minwidth=110, anchor="w")

        # Scrollbars for Treeview
        v_scroll = ttk.Scrollbar(tree_frame, orient=tk.VERTICAL, command=self.tree.yview)
        h_scroll = ttk.Scrollbar(tree_frame, orient=tk.HORIZONTAL, command=self.tree.xview)
        self.tree.configure(yscrollcommand=v_scroll.set, xscrollcommand=h_scroll.set)

        self.tree.grid(row=0, column=0, sticky="nsew")
        v_scroll.grid(row=0, column=1, sticky="ns")
        h_scroll.grid(row=1, column=0, sticky="ew")

        tree_frame.rowconfigure(0, weight=1)
        tree_frame.columnconfigure(0, weight=1)

        # Zebra striping tags
        self.tree.tag_configure("evenrow", background="#FFFFFF")
        self.tree.tag_configure("oddrow", background="#F8FAFC")

        # Bottom Status Bar
        self.status_bar = tk.Label(
            self,
            text="Ready. Configure timeline parameters and click '⚡ Generate Schemes of Work Matrix'.",
            bd=1,
            relief=tk.SUNKEN,
            anchor=tk.W,
            bg="#E2E8F0",
            fg="#334155",
            font=("Segoe UI", 9),
            padx=10,
            pady=4
        )
        self.status_bar.pack(side=tk.BOTTOM, fill=tk.X)

    # =========================================================================
    # LOGIC & PARSING ALGORITHMS
    # =========================================================================

    def _parse_syllabus(self, text):
        """Parse raw syllabus text into structured topic blocks with objectives."""
        if not text or not text.strip():
            return []

        lines = [line.strip() for line in text.splitlines() if line.strip()]
        blocks = []
        current_topic = "General Subject Core"
        current_objectives = []

        for line in lines:
            lower = line.lower()
            is_header = (
                lower.startswith("unit") or
                lower.startswith("topic") or
                lower.startswith("module") or
                lower.startswith("chapter") or
                line.endswith(":") or
                (len(line) > 2 and line[0].isdigit() and line[1] in ".:)")
            )

            if is_header:
                if current_objectives:
                    blocks.append({"topic": current_topic, "objectives": current_objectives})
                    current_objectives = []
                current_topic = line.strip(":#*- ")
            else:
                # Clean leading bullet markers
                cleaned = line.lstrip("-*•0123456789.) ").strip()
                if cleaned:
                    current_objectives.append(cleaned)

        if current_objectives:
            blocks.append({"topic": current_topic, "objectives": current_objectives})

        return blocks

    def _parse_textbook(self, text):
        """Parse raw textbook index / TOC text into reference lines."""
        if not text or not text.strip():
            return []
        lines = [line.strip() for line in text.splitlines() if line.strip()]
        return [l.lstrip("-*• ").strip() for l in lines if l.strip()]

    def generate_matrix(self):
        """
        Calculates total lessons and sequentially distributes parsed objectives
        and references across the entire matrix timeline.
        """
        try:
            weeks = int(self.spn_weeks.get())
            lessons_per_week = int(self.spn_lessons.get())
            if weeks <= 0 or lessons_per_week <= 0:
                raise ValueError("Weeks and lessons per week must be greater than 0.")
        except ValueError as err:
            messagebox.showwarning("Invalid Parameters", f"Please enter valid numeric timeline values.\\n\\nError: {err}")
            return

        subject = self.ent_subject.get().strip() or "General Subject"
        syllabus_raw = self.txt_syllabus.get("1.0", tk.END).strip()
        textbook_raw = self.txt_textbook.get("1.0", tk.END).strip()
        resources_raw = self.ent_resources.get().strip()

        self.status_bar.config(text="⏳ Processing syllabus and generating lesson distribution...")
        self.update_idletasks()

        total_lessons = weeks * lessons_per_week
        parsed_blocks = self._parse_syllabus(syllabus_raw)
        parsed_refs = self._parse_textbook(textbook_raw)

        # Flatten syllabus objectives with their parent topic
        flat_objectives = []
        for block in parsed_blocks:
            for obj in block["objectives"]:
                flat_objectives.append({"topic": block["topic"], "objective": obj})

        # Realistic fallback data if user inputs were empty
        if not flat_objectives:
            flat_objectives = [
                {"topic": f"{subject} Foundations", "objective": f"Explain foundational definitions, terminology, and principles of {subject}."},
                {"topic": f"{subject} Foundations", "objective": f"Identify core models, scientific apparatus, and fundamental formulas."},
                {"topic": "Core Analytical Methods", "objective": "Apply theoretical frameworks to solve standard structured problems."},
                {"topic": "Core Analytical Methods", "objective": "Analyze empirical datasets and draw evidence-based conclusions."},
                {"topic": "Advanced Applications", "objective": "Synthesize practical applications and evaluate real-world case scenarios."},
                {"topic": "Revision & Consolidation", "objective": "Consolidate term topics through comprehensive practice tests and review."}
            ]

        if not parsed_refs:
            parsed_refs = [
                "Course Textbook Chapter 1 (pp. 1-25)",
                "Course Textbook Chapter 2 (pp. 26-55)",
                "Course Textbook Chapter 3 (pp. 56-85)",
                "Course Textbook Chapter 4 (pp. 86-120)",
                "Supplementary Study Guides & Curriculum Notes"
            ]

        # Parse classroom resources list
        resource_items = [r.strip() for r in resources_raw.split(",") if r.strip()] if resources_raw else []

        # Clear existing Treeview items
        for item in self.tree.get_children():
            self.tree.delete(item)

        self.generated_rows.clear()
        lesson_counter = 1

        for w in range(1, weeks + 1):
            for l in range(1, lessons_per_week + 1):
                idx = lesson_counter - 1
                
                # Mathematical sequential distribution across total slots
                obj_idx = math.floor((idx / total_lessons) * len(flat_objectives)) % len(flat_objectives)
                ref_idx = math.floor((idx / total_lessons) * len(parsed_refs)) % len(parsed_refs)

                curr_obj = flat_objectives[obj_idx]
                curr_ref = parsed_refs[ref_idx]

                if resource_items:
                    res_picked = resource_items[idx % len(resource_items)]
                    curr_ref = f"{curr_ref} | Equip: {res_picked}"

                # Pedagogical activities and assessments based on lesson context
                if l == lessons_per_week and w % 3 == 0:
                    act = "Consolidation & review session: timed problem solving, error analysis, and targeted group remediation."
                    asm = "Graded diagnostic mini-test and student self-assessment checklist."
                elif l == 1:
                    act = "Diagnostic introductory hook & overview; brainstorm prior knowledge followed by teacher exposition."
                    asm = "Formative Q&A probe and key terminology inventory."
                else:
                    act = self.activity_templates[idx % len(self.activity_templates)]
                    asm = self.assessment_templates[idx % len(self.assessment_templates)]

                # Standardize objective phrasing with Bloom's Taxonomy
                obj_text = curr_obj["objective"]
                if not obj_text.lower().startswith("by the end"):
                    obj_text = f"By the end of the lesson, learners should be able to: {obj_text[0].lower() + obj_text[1:]}"

                row_data = {
                    "week_lesson": f"W{w} L{l}",
                    "topic": curr_obj["topic"],
                    "objectives": obj_text,
                    "references": curr_ref,
                    "activities": act,
                    "assessment": asm
                }
                self.generated_rows.append(row_data)

                # Insert into Treeview
                tag = "evenrow" if lesson_counter % 2 == 0 else "oddrow"
                self.tree.insert(
                    "",
                    tk.END,
                    values=(
                        row_data["week_lesson"],
                        row_data["topic"],
                        row_data["objectives"],
                        row_data["references"],
                        row_data["activities"],
                        row_data["assessment"]
                    ),
                    tags=(tag,)
                )

                lesson_counter += 1

        self.lbl_stats.config(text=f"✅ {len(self.generated_rows)} Lessons Generated ({weeks} Wks × {lessons_per_week} L/Wk)")
        self.status_bar.config(text=f"Successfully generated {len(self.generated_rows)} lesson entries in the Schemes of Work matrix.")
        messagebox.showinfo("Generation Complete", f"Successfully generated {len(self.generated_rows)} lessons for {subject}!\\n\\nYou can now preview or export directly to Microsoft Word (.docx).")

    def clear_matrix(self):
        """Clear all rows from the Treeview grid."""
        if not self.generated_rows:
            return
        if messagebox.askyesno("Confirm Clear", "Are you sure you want to clear the entire Schemes of Work matrix?"):
            for item in self.tree.get_children():
                self.tree.delete(item)
            self.generated_rows.clear()
            self.lbl_stats.config(text="0 Lessons Generated")
            self.status_bar.config(text="Matrix cleared.")

    # =========================================================================
    # WORD (.DOCX) EXPORT ENGINE
    # =========================================================================

    def export_to_docx(self):
        """Generates a beautifully formatted Microsoft Word Document."""
        if not self.generated_rows:
            messagebox.showwarning("No Data", "Please generate the Schemes of Work matrix first before exporting.")
            return

        if not DOCX_AVAILABLE:
            messagebox.showerror(
                "Missing Library",
                "The 'python-docx' library is not installed.\\n\\nPlease install it by running:\\npip install python-docx"
            )
            return

        subject = self.ent_subject.get().strip() or "Subject"
        grade = self.cbo_grade.get().strip() or "Grade"
        term = self.cbo_term.get().strip() or "Term 1"
        weeks = self.spn_weeks.get().strip()
        lessons = self.spn_lessons.get().strip()

        default_filename = f"Scheme_of_Work_{subject.replace(' ', '_')}_{grade.replace(' ', '_')}_{term.replace(' ', '_')}.docx"
        file_path = filedialog.asksaveasfilename(
            defaultextension=".docx",
            filetypes=[("Microsoft Word Document", "*.docx")],
            initialfile=default_filename,
            title="Save Scheme of Work as Word Document"
        )

        if not file_path:
            return

        try:
            self.status_bar.config(text="⏳ Building Word Document (.docx)...")
            self.update_idletasks()

            doc = Document()

            # Set Landscape orientation and 0.5 inch margins for wide educational matrix
            section = doc.sections[0]
            section.orientation = WD_ORIENTATION.LANDSCAPE
            section.page_width = Inches(11.69)   # A4 Landscape or Letter
            section.page_height = Inches(8.27)
            section.top_margin = Inches(0.5)
            section.bottom_margin = Inches(0.5)
            section.left_margin = Inches(0.5)
            section.right_margin = Inches(0.5)

            # Document Title
            p_title = doc.add_paragraph()
            p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
            run_title = p_title.add_run("OFFICIAL SCHEME OF WORK")
            run_title.bold = True
            run_title.font.size = Pt(16)
            run_title.font.color.rgb = RGBColor(30, 58, 138) # Deep Navy

            p_sub = doc.add_paragraph()
            p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
            run_sub = p_sub.add_run(f"DEPARTMENT OF ACADEMICS — TEACHING & LEARNING PLAN")
            run_sub.bold = True
            run_sub.font.size = Pt(11)
            run_sub.font.color.rgb = RGBColor(71, 85, 105)

            # Info Summary Box Table
            info_table = doc.add_table(rows=2, cols=4)
            info_table.alignment = WD_TABLE_ALIGNMENT.CENTER
            info_data = [
                [f"Subject: {subject}", f"Grade/Form: {grade}", f"Term: {term}", f"Academic Year: 2026/2027"],
                [f"Total Weeks: {weeks}", f"Lessons/Week: {lessons}", f"Total Lessons: {len(self.generated_rows)}", "Status: Approved"]
            ]
            for r_idx, row in enumerate(info_table.rows):
                for c_idx, cell in enumerate(row.cells):
                    cell.text = info_data[r_idx][c_idx]
                    for p in cell.paragraphs:
                        p.runs[0].font.size = Pt(9.5)
                        p.runs[0].font.name = "Segoe UI"
                    self._set_cell_background(cell, "F1F5F9")

            doc.add_paragraph() # Spacing

            # Main Matrix Table
            table = doc.add_table(rows=1, cols=6)
            table.alignment = WD_TABLE_ALIGNMENT.CENTER

            headers = [
                "Week & Lesson",
                "Topic / Subtopic",
                "Specific Learning Objectives",
                "Textbook & Resources",
                "Learning Activities",
                "Assessment Method"
            ]

            # Configure Header Row
            hdr_cells = table.rows[0].cells
            col_widths = [Inches(1.0), Inches(1.8), Inches(2.8), Inches(1.8), Inches(2.0), Inches(1.4)]

            for i, title in enumerate(headers):
                hdr_cells[i].text = title
                self._set_cell_background(hdr_cells[i], "1E3A8A") # Navy Blue
                p = hdr_cells[i].paragraphs[0]
                p.runs[0].font.bold = True
                p.runs[0].font.size = Pt(9.5)
                p.runs[0].font.color.rgb = RGBColor(255, 255, 255)
                p.runs[0].font.name = "Segoe UI"

            # Populate Table Data Rows
            for idx, r_data in enumerate(self.generated_rows):
                row_cells = table.add_row().cells
                values = [
                    r_data["week_lesson"],
                    r_data["topic"],
                    r_data["objectives"],
                    r_data["references"],
                    r_data["activities"],
                    r_data["assessment"]
                ]
                bg_color = "F8FAFC" if idx % 2 == 1 else "FFFFFF"

                for i, val in enumerate(values):
                    row_cells[i].text = str(val)
                    self._set_cell_background(row_cells[i], bg_color)
                    p = row_cells[i].paragraphs[0]
                    p.runs[0].font.size = Pt(9)
                    p.runs[0].font.name = "Segoe UI"
                    if i == 0:
                        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                        p.runs[0].font.bold = True

            doc.add_paragraph() # Spacing

            # Sign-off Approval Table
            doc.add_paragraph("ADMINISTRATIVE VERIFICATION & SIGN-OFF").runs[0].font.bold = True
            sign_table = doc.add_table(rows=1, cols=3)
            sign_table.alignment = WD_TABLE_ALIGNMENT.CENTER
            sign_cells = sign_table.rows[0].cells
            sign_cells[0].text = "Subject Teacher:\\n\\nSign: ........................ Date: ..............."
            sign_cells[1].text = "Head of Department (HOD):\\n\\nSign: ........................ Date: ..............."
            sign_cells[2].text = "Principal / Dean:\\n\\nSign: ........................ Date: ..............."

            for cell in sign_cells:
                for p in cell.paragraphs:
                    p.runs[0].font.size = Pt(9)
                    p.runs[0].font.name = "Segoe UI"

            doc.save(file_path)

            self.status_bar.config(text=f"✅ Successfully exported Word document to {os.path.basename(file_path)}")
            messagebox.showinfo("Export Successful", f"Your Scheme of Work has been exported successfully!\\n\\nSaved to:\\n{file_path}")

        except Exception as ex:
            messagebox.showerror("Export Error", f"An unexpected error occurred while saving the Word document:\\n\\n{ex}")
            self.status_bar.config(text="Export failed.")

    def _set_cell_background(self, cell, fill_hex):
        """Helper to inject XML background color shading into docx table cell."""
        try:
            tcPr = cell._element.get_or_add_tcPr()
            shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
            tcPr.append(shd)
        except Exception:
            pass

    # =========================================================================
    # SAMPLE DATA & PRESETS
    # =========================================================================

    def _load_default_sample_data(self):
        """Load default Biology sample curriculum on launch."""
        sample_syl = """Unit 1: Cell Structure & Microscopy
- Identify parts and optical functions of light microscopes
- Prepare temporary wet mounts of plant and animal tissues
- Compare ultrastructure of eukaryotic and prokaryotic cells
- Calculate magnification, actual specimen size, and drawing scale
- Explain specialized functions of cell organelles (mitochondria, chloroplasts, ribosomes)

Unit 2: Cell Physiology & Transport Mechanisms
- Explain the physical principles and factors affecting simple diffusion
- Demonstrate osmosis using living tissue (potato osmometer)
- Distinguish between active transport and passive carrier transport
- Describe plasmolysis, turgor pressure, and crenation in cells
- Apply principles of water potential to plant transpiration

Unit 3: Nucleic Acids & Protein Synthesis
- Describe the double helix chemical structure of DNA
- Explain semi-conservative DNA replication and base-pairing rules (A-T, G-C)
- Outline transcription of nuclear DNA into messenger RNA (mRNA)
- Describe translation of mRNA codons at ribosomes into polypeptide chains
- Explain genetic mutations and their phenotypic consequences"""

        sample_tb = """Chapter 1: The Microscopic World of Cells (pp. 12-38)
- 1.1 Types of Microscopes & Lens Systems (pp. 12-18)
- 1.2 Preparing Slide Mounts & Staining Techniques (pp. 19-25)
- 1.3 Organelles: Structure and Specialization (pp. 26-38)

Chapter 2: Transport Across Cell Membranes (pp. 42-70)
- 2.1 Diffusion Principles & Surface Area Ratios (pp. 42-50)
- 2.2 Osmosis in Living Systems & Plant Turgor (pp. 51-62)
- 2.3 Active Transport Mechanisms & ATP Utilization (pp. 63-70)

Chapter 3: Molecular Biology & Genetic Code (pp. 74-105)
- 3.1 DNA & RNA Chemical Structure (pp. 74-84)
- 3.2 DNA Replication & Repair (pp. 85-92)
- 3.3 The Central Dogma: Transcription & Translation (pp. 93-105)"""

        self.txt_syllabus.delete("1.0", tk.END)
        self.txt_syllabus.insert("1.0", sample_syl)

        self.txt_textbook.delete("1.0", tk.END)
        self.txt_textbook.insert("1.0", sample_tb)

    def _show_preset_dialog(self):
        """Dialog to select pre-packaged curriculum presets."""
        dlg = tk.Toplevel(self)
        dlg.title("Select Curriculum Preset")
        dlg.geometry("450x320")
        dlg.configure(bg=self.COLOR_BG)
        dlg.transient(self)
        dlg.grab_set()

        ttk.Label(dlg, text="Choose a Subject Curriculum Template:", font=("Segoe UI", 11, "bold")).pack(pady=(16, 8))

        presets = [
            ("🧬 High School Biology (Cell Biology & Genetics)", "Biology", "Grade 11 / Form 3", "Term 1", 10, 3),
            ("📐 Grade 9 Mathematics (Algebra & Geometry)", "Mathematics", "Grade 9 / Form 2", "Term 1", 10, 4),
            ("💻 Computer Science (Python & Computational Logic)", "Computer Science", "Grade 10 / Form 2", "Term 2", 10, 3),
            ("⚗️ Chemistry (Stoichiometry & Bonding)", "Chemistry", "Grade 11 / Form 3", "Term 1", 10, 3)
        ]

        preset_var = tk.IntVar(value=0)
        for i, (label, _, _, _, _, _) in enumerate(presets):
            rb = ttk.Radiobutton(dlg, text=label, variable=preset_var, value=i)
            rb.pack(anchor="w", padx=30, pady=4)

        def apply_preset():
            choice = preset_var.get()
            _, subj, grade, term, wks, les = presets[choice]
            self.ent_subject.delete(0, tk.END)
            self.ent_subject.insert(0, subj)
            self.cbo_grade.set(grade)
            self.cbo_term.set(term)
            self.spn_weeks.set(wks)
            self.spn_lessons.set(les)
            dlg.destroy()
            self.generate_matrix()

        btn_apply = tk.Button(
            dlg,
            text="Load & Generate",
            bg=self.COLOR_PRIMARY,
            fg="#FFFFFF",
            font=("Segoe UI", 10, "bold"),
            relief="flat",
            padx=12,
            pady=6,
            command=apply_preset
        )
        btn_apply.pack(pady=(16, 0))


if __name__ == "__main__":
    app = SchemeOfWorkGeneratorApp()
    app.mainloop()
`;
