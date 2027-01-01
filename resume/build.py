"""Generate the one-page portfolio résumé. Requires Python and ReportLab."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = A4
MARGIN = 48
TEXT_WIDTH = WIDTH - MARGIN * 2

INK = colors.HexColor("#22201e")
MUTED = colors.HexColor("#5a524a")
ACCENT = colors.HexColor("#977748")
RULE = colors.HexColor("#d8cbb5")
LINK = "#594326"

BODY = ParagraphStyle("body", fontName="Helvetica", fontSize=10.25, leading=14.15, textColor=INK)
META = ParagraphStyle("meta", parent=BODY, fontSize=9.3, leading=13, textColor=MUTED)
PROJECT_HEADING = ParagraphStyle("heading", parent=BODY, fontSize=10.4, leading=14.3)

def link(url, label):
    return f'<a href="{escape(url)}" color="{LINK}"><u>{escape(label)}</u></a>'

def line(pdf, markup, y, style=BODY):
    text = Paragraph(markup, style)
    _, height = text.wrap(TEXT_WIDTH, HEIGHT)
    text.drawOn(pdf, MARGIN, y - height)
    return y - height

def section(pdf, title, y):
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica-Bold", 9.6)
    pdf.drawString(MARGIN, y, title)
    x = MARGIN + pdf.stringWidth(title, "Helvetica-Bold", 9.6) + 12
    pdf.setStrokeColor(RULE)
    pdf.setLineWidth(.64)
    pdf.line(x, y + 3, WIDTH - MARGIN, y + 3)
    return y - 12

def project(pdf, y, title, stack, description, url=None):
    heading = f'<b>{escape(title)}</b> &nbsp; <font color="#5a524a">{escape(stack)}</font>'
    if url:
        heading += ' &nbsp; | &nbsp; ' + link(url, 'Code')
    y = line(pdf, heading, y, PROJECT_HEADING)
    return line(pdf, escape(description), y - 1.4) - 7

def build(path):
    pdf = canvas.Canvas(str(path), pagesize=A4, pageCompression=1, invariant=1)
    pdf.setTitle("Anant Arora - Resume")
    pdf.setAuthor("Anant Arora")
    pdf.setSubject("Software engineering and applied AI internships")
    top = HEIGHT - 43
    pdf.setFillColor(ACCENT)
    pdf.rect(MARGIN, top, 30, 2, fill=1, stroke=0)
    pdf.setFillColor(INK)
    pdf.setFont("Times-Roman", 42)
    pdf.drawString(MARGIN, top - 46, "Anant Arora")
    y = line(pdf, "<b>Computing student</b> &nbsp; | &nbsp; Software engineering and applied AI &nbsp; | &nbsp; Hong Kong", top - 58)
    y = line(pdf, " &nbsp; | &nbsp; ".join([
        link("mailto:anantarorax@gmail.com", "anantarorax@gmail.com"),
        link("https://github.com/anant-x", "github.com/anant-x"),
        link("https://www.linkedin.com/in/anant-arora-b3aab6269", "LinkedIn"),
    ]), y - 4, META)

    y = section(pdf, "EDUCATION", y - 23)
    y = line(pdf, "<b>The Hong Kong Polytechnic University</b> &nbsp; | &nbsp; Aug 2026 - Present", y)
    y = line(pdf, "Computing studies, Hong Kong", y - 1, META)
    y = line(pdf, "<b>Silver Line Prestige School</b>, India &nbsp; | &nbsp; Class XII, 2026: 90.25% (best four subjects)", y - 4)

    y = section(pdf, "LEADERSHIP & PROJECT EXPERIENCE", y - 22)
    y = line(pdf, "<b>Boundary Battle / TPL 2026</b> &nbsp; | &nbsp; Organizer and Full-Stack Developer", y)
    y = line(pdf, "Organized a cricket tournament for 40+ participants and generated INR 12,000+ in event revenue. Managed registrations, scheduling, and event operations.", y - 1)
    y = line(pdf, "Co-built " + link("https://github.com/mayank20222/tplfanprediction", "TPL Fan Prediction") + " with Mayank: fans predict the next ball and a match operator advances play.", y - 2)

    y = section(pdf, "SELECTED PROJECTS", y - 22)
    y = project(pdf,y,"Operator","JavaScript, Mac app and Chrome extension | v18.1",
        "AI assistant that runs browser, research, and development tasks in parallel and asks before it sends, buys, or deletes. Checks or asks after a lost reply instead of repeating the action.",
        "https://github.com/anant-x/operator")
    y = project(pdf,y,"BoundaryBench","Node.js",
        "Test environment that scores AI agents on recorded effects, not their reports. A rule-based agent passes; 12 cheating or idle agents fail. Its approval gate blocks 14 of 14 attacks.",
        "https://github.com/anant-x/boundarybench")
    y = project(pdf,y,"AgentPay Guard","Python",
        "Ran 100 synthetic payment requests with and without a spending policy. Unsafe automatic approvals fell from 68 to 0.",
        "https://github.com/anant-x/agentpay-guard")
    y = project(pdf,y,"PrepSetu","TypeScript, Next.js, PostgreSQL",
        "Interview practice for engineering students with a curated question bank, a 0-5 feedback rubric, and session summaries. Documented a reproducible scoring-fallback limitation.",
        "https://github.com/anant-x/placement-prep-ai")
    y = project(pdf,y,"SolverPlug","JavaScript, Chrome Manifest V3",
        "Chrome extension for supported forms with a local economics calculator that evaluates cost tables. Flags ambiguous results for review and never submits forms.",
        "https://github.com/anant-x/solverplug")
    y = project(pdf,y,"Sports Arena","Next.js",
        "Web app for tournament registration, fixtures, results, and organizer scorecards.",
        "https://github.com/anant-x/sports-arena-tournaments")
    y = project(pdf,y,"VaultView","JavaScript, Chrome Manifest V3",
        "Read-only net-worth dashboard that combines manual balances, approved sites, and public Ethereum addresses without signing transactions.",
        "https://github.com/anant-x/vaultview")

    y = section(pdf,"TECHNICAL SKILLS",y - 12)
    y = line(pdf,"<b>Languages:</b> TypeScript, JavaScript, Python, SQL &nbsp; | &nbsp; <b>Web:</b> React, Next.js, HTML, CSS",y)
    y = line(pdf,"<b>Data and tools:</b> PostgreSQL, Supabase, Git, GitHub Actions, Vercel, Chrome Extensions",y - 1)
    y = section(pdf,"ADDITIONAL EXPERIENCE",y - 21)
    y = line(pdf,"Produced 150+ short-form videos with 15,000+ total views. &nbsp; | &nbsp; Duolingo English Test: 125.",y)
    if y < 48:
        raise ValueError(f"Résumé exceeds its single-page layout: bottom={y:.1f}")
    pdf.showPage()
    pdf.save()

if __name__ == "__main__":
    output = ROOT / "dist" / "resume.pdf"
    output.parent.mkdir(parents=True, exist_ok=True)
    build(output)
