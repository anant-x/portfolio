"""Generate dist/resume.pdf with Python 3 and ReportLab."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = A4
MARGIN = 52
TEXT_WIDTH = WIDTH - 2 * MARGIN

INK = colors.HexColor("#252320")
STONE = colors.HexColor("#514a43")
CHAMPAGNE = colors.HexColor("#9c8158")
RULE = colors.HexColor("#d9cdbb")
LINK = "#554028"

BODY = ParagraphStyle(
    "Body", fontName="Helvetica", fontSize=10.6, leading=16.5,
    textColor=INK, alignment=TA_LEFT,
)
CONTACT = ParagraphStyle(
    "Contact", parent=BODY, fontSize=9.5, leading=15, textColor=STONE,
)
META = ParagraphStyle(
    "Metadata", parent=BODY, fontSize=9.5, leading=15, textColor=STONE,
)

def link(href, label):
    return f'<a href="{escape(href)}" color="{LINK}"><u>{escape(label)}</u></a>'

def paragraph(pdf, markup, top, style=BODY):
    block = Paragraph(markup, style)
    _, height = block.wrap(TEXT_WIDTH, HEIGHT)
    block.drawOn(pdf, MARGIN, top - height)
    return top - height

def section(pdf, title, top):
    pdf.setFont("Helvetica-Bold", 10)
    pdf.setFillColor(STONE)
    pdf.drawString(MARGIN, top, title)
    offset = pdf.stringWidth(title, "Helvetica-Bold", 10) + 12
    pdf.setStrokeColor(RULE)
    pdf.setLineWidth(0.6)
    pdf.line(MARGIN + offset, top + 3.5, WIDTH - MARGIN, top + 3.5)
    return top - 15

def project(pdf, top, title, technology, summary, url):
    heading = f'<b>{escape(title)}</b> &nbsp; | &nbsp; {link(url, "GitHub")}'
    y = paragraph(pdf, heading, top)
    y = paragraph(pdf, escape(technology), y - 1, META)
    return paragraph(pdf, escape(summary), y - 3) - 10

def build(destination):
    pdf = canvas.Canvas(str(destination), pagesize=A4, pageCompression=1, invariant=1)
    pdf.setTitle("Anant Arora | Resume")
    pdf.setAuthor("Anant Arora")
    pdf.setSubject("Computing student | Selected software projects")

    top = HEIGHT - 49
    pdf.setFillColor(CHAMPAGNE)
    pdf.rect(MARGIN, top, 34, 2, fill=1, stroke=0)

    pdf.setFillColor(INK)
    pdf.setFont("Times-Roman", 43)
    pdf.drawString(MARGIN, top - 49, "Anant Arora")
    pdf.setFillColor(STONE)
    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(MARGIN, top - 73, "Computing student | Hong Kong")

    contact = " &nbsp; | &nbsp; ".join([
        link("mailto:anantarora1003@gmail.com", "anantarora1003@gmail.com"),
        link("https://github.com/anant-x", "github.com/anant-x"),
        link("https://www.linkedin.com/in/anant-arora-b3aab6269", "LinkedIn"),
    ])
    y = paragraph(pdf, contact, top - 83, CONTACT)
    y = paragraph(
        pdf, "I build full-stack web apps and browser extensions, with an interest "
             "in practical AI and data science.", y - 10,
    )

    y = section(pdf, "Education", y - 27)
    y = paragraph(pdf, "<b>The Hong Kong Polytechnic University (PolyU)</b>", y)
    y = paragraph(pdf, "Computing studies | Hong Kong | 2026 - Present", y - 1, META)

    y = section(pdf, "Selected Projects", y - 27)
    y = project(
        pdf, y, "PrepSetu", "TypeScript, Next.js, PostgreSQL",
        "Interview practice for Indian engineering students. A curated question bank and shared scoring rubric feed session summaries that show students what to practise next.",
        "https://github.com/anant-x/placement-prep-ai",
    )
    y = project(
        pdf, y, "Sports Arena", "Next.js, PostgreSQL, Razorpay",
        "Tournament platform that connects player registration and checkout to fixtures, results, and an organizer console for managing entries and scorecards.",
        "https://github.com/anant-x/sports-arena-tournaments",
    )
    y = project(
        pdf, y, "VaultView", "JavaScript, Chrome Extensions (Manifest V3)",
        "Read-only net worth dashboard for manual balances, approved sites, and public Ethereum addresses. It does not connect to wallets or sign transactions.",
        "https://github.com/anant-x/vaultview",
    )
    y = project(
        pdf, y, "TPL Fan Prediction", "JavaScript, Supabase | Built with Mayank",
        "Ball-by-ball cricket prediction prototype. Fans pick the next outcome while an operator manages the current ball and records results.",
        "https://github.com/mayank20222/tplfanprediction",
    )
    y = section(pdf, "Technical Skills", y - 17)
    y = paragraph(pdf, "TypeScript, JavaScript, React, Next.js, PostgreSQL, Supabase, Chrome Extensions, Git", y)
    if y < MARGIN:
        raise ValueError("Resume content exceeds the supported single-page layout.")
    pdf.showPage()
    pdf.save()

if __name__ == "__main__":
    output = ROOT / "dist" / "resume.pdf"
    output.parent.mkdir(parents=True, exist_ok=True)
    build(output)
