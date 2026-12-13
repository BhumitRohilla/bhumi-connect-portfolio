"""Generate public/resume.pdf.

Usage (from the repo root):
    pip install reportlab
    python scripts/resume.py
"""
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

OUT = Path(__file__).resolve().parent.parent / "public" / "resume.pdf"
MARGIN = 57
GREY = colors.HexColor("#555555")
BODY = 10

# ---------------------------------------------------------------- content
NAME = "Bhumit Rohilla"
TITLE = "Full-Stack Product Engineer"
CONTACT = [
    ["Panchkula, Haryana, India", "bhumit73rohilla@gmail.com", "bhumitrohilla.in"],
    ["linkedin.com/in/bhumitrohilla", "github.com/bhumitrohilla"],
]
SUMMARY = "Full-stack engineer building complete products, from interface and APIs to infrastructure and AI."

EXPERIENCE = [
    {
        "org": "CodeQuotient, Panchkula",
        "dates": "Jan 2024 – Present",
        "role": "Software Development Engineer",
        "bullets": [
            "Lead development of the desktop exam app I originally built, now used by <b>10,000+ students</b>.",
            "Built proctoring and suspicious-activity detection for live exams.",
            "Scaled live-exam infrastructure to support <b>4,000 concurrent students</b>.",
            "Extended the compiler that runs and grades student code across <b>12 programming languages</b>.",
            "Added assignments to the LMS used by <b>10,000+ students</b>; leading its migration to React.",
        ],
    },
    {
        "org": "CodeQuotient, Panchkula",
        "dates": "Jun 2023 – Jan 2024",
        "role": "SDE Trainee",
        "bullets": [
            "Built REST APIs and real-time monitoring for the exam platform with Node.js and Express.",
        ],
    },
]

PROJECTS = [
    {
        "name": "Business Email &amp; Workspace Suite",
        "sub": "Designed and built solo · live product used by <b>3 organizations</b>",
        "bullets": [
            "Mail on custom domains with chat, meetings, calendar, contacts and Drive in one app.",
            "DKIM, SPF and DMARC health checks that pause sending if a domain's reputation drops.",
            "Email API with SMTP, a Node SDK and webhooks; AI drafts that never act alone.",
        ],
    },
    {
        "name": "Vidhan Sabha Digital Knowledge Repository",
        "sub": "AI archive for the Haryana Legislative Assembly · designed and built solo",
        "bullets": [
            "Transcribes sessions in Hindi and English with speaker names, topics and summaries.",
            "AI assistant answers with citations to the exact moment in the source video.",
            "Automatic speaker identification using voice embeddings; role-based staff workspace.",
        ],
    },
    {
        "name": "Urban Vision",
        "sub": "AI city-monitoring platform for a municipal corporation · designed and built solo",
        "bullets": [
            "Custom models detect potholes, garbage, open manholes, stagnant water, fire and more.",
            "Edge devices run models on <b>700+ CCTV cameras</b>; staff review detections and raise complaints.",
            "Tracks each issue to confirmed clearance on a live map, with a mobile field-reporting app.",
        ],
    },
]

SKILLS = [
    ("Product", "React, Next.js, TypeScript, JavaScript, Node.js, Express, MongoDB, PostgreSQL, Redis, "
                "BullMQ, Electron, Tailwind CSS"),
    ("AI", "Computer vision, model training, speech-to-text, speaker recognition, retrieval with citations, "
           "LLM integration, LangChain, LangGraph"),
    ("Infrastructure", "Auto-scaling, edge devices, Docker, CI/CD, Nginx, monitoring, Linux, Cloudflare"),
]

EDUCATION = [
    ("MSc Computer Science, MDU Rohtak", "2021 – 2023"),
    ("BSc Mathematics, MDU Rohtak", "2018 – 2021"),
]

# ---------------------------------------------------------------- styles
S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, leading=24, alignment=TA_CENTER),
    "title": ParagraphStyle("title", fontName="Helvetica", fontSize=10.5, leading=14, alignment=TA_CENTER,
                            textColor=GREY),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=9, leading=12, alignment=TA_CENTER),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=11, leading=14),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=BODY, leading=14.5),
    "bold": ParagraphStyle("bold", fontName="Helvetica-Bold", fontSize=BODY, leading=14.5),
    "date": ParagraphStyle("date", fontName="Helvetica", fontSize=BODY, leading=14.5, alignment=TA_RIGHT,
                           textColor=GREY),
    "sub": ParagraphStyle("sub", fontName="Helvetica-Oblique", fontSize=BODY, leading=14.5, textColor=GREY),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=BODY, leading=14.5, leftIndent=14,
                             bulletIndent=2, bulletFontSize=BODY),
}

WIDTH = A4[0] - 2 * MARGIN - 12  # frame has 6pt padding each side


def section(title):
    return [
        Spacer(1, 12),
        Paragraph(title.upper(), S["h"]),
        HRFlowable(width="100%", thickness=0.7, color=colors.black, spaceBefore=2, spaceAfter=6),
    ]


def row(left, right):
    t = Table([[Paragraph(left, S["bold"]), Paragraph(right, S["date"])]],
              colWidths=[WIDTH * 0.7, WIDTH * 0.3])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
                           ("VALIGN", (0, 0), (-1, -1), "TOP")]))
    return t


def bullets(items):
    return [Paragraph(b, S["bullet"], bulletText="•") for b in items]


def build():
    sep = "&nbsp;&nbsp;|&nbsp;&nbsp;"
    story = [
        Paragraph(NAME, S["name"]),
        Paragraph(TITLE, S["title"]),
        Spacer(1, 3),
        *[Paragraph(sep.join(line), S["contact"]) for line in CONTACT],
    ]

    story += section("Summary")
    story.append(Paragraph(SUMMARY, S["body"]))

    story += section("Experience")
    for i, job in enumerate(EXPERIENCE):
        if i:
            story.append(Spacer(1, 7))
        story += [row(job["org"], job["dates"]), Paragraph(job["role"], S["sub"]), *bullets(job["bullets"])]

    story += section("Projects")
    for i, p in enumerate(PROJECTS):
        if i:
            story.append(Spacer(1, 7))
        story += [Paragraph(p["name"], S["bold"]), Paragraph(p["sub"], S["sub"]), *bullets(p["bullets"])]

    story += section("Skills")
    for label, text in SKILLS:
        story.append(Paragraph(f"<b>{label}:</b> {text}", S["body"]))

    story += section("Education")
    for degree, years in EDUCATION:
        story.append(row(degree, years))

    doc = SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=MARGIN, rightMargin=MARGIN,
                            topMargin=40, bottomMargin=36, title=f"{NAME} - CV", author=NAME)
    doc.build(story)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    build()
