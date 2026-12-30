"""Build the one-page resume PDF (assets/joe-kanjirathingal-resume.pdf).

Run: python scripts/build_resume.py        (data analyst version)
     python scripts/build_resume.py --ml   (machine learning version)
Needs reportlab and the Calibri fonts that ship with Windows (C:/Windows/Fonts).
Edit the CONTENT section below, rebuild, and check that it still fits one page.
"""
import sys
from pathlib import Path

from reportlab.lib.colors import black
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]
ML = "--ml" in sys.argv
OUT = ROOT / "assets" / ("joe-kanjirathingal-resume-ml.pdf" if ML else "joe-kanjirathingal-resume.pdf")
FONTS = Path("C:/Windows/Fonts")

pdfmetrics.registerFont(TTFont("Calibri", str(FONTS / "calibri.ttf")))
pdfmetrics.registerFont(TTFont("Calibri-Bold", str(FONTS / "calibrib.ttf")))
pdfmetrics.registerFont(TTFont("Calibri-Italic", str(FONTS / "calibrii.ttf")))
pdfmetrics.registerFontFamily("Calibri", normal="Calibri", bold="Calibri-Bold", italic="Calibri-Italic")

BODY = 10.1
name = ParagraphStyle("name", fontName="Calibri-Bold", fontSize=23, leading=26, alignment=TA_CENTER)
head = ParagraphStyle("head", fontName="Calibri", fontSize=10.8, leading=13.2, alignment=TA_CENTER)
section = ParagraphStyle("section", fontName="Calibri-Bold", fontSize=10.2, leading=12.4, spaceBefore=6, spaceAfter=2.5)
body = ParagraphStyle("body", fontName="Calibri", fontSize=BODY, leading=11.9)
title = ParagraphStyle("title", parent=body, fontName="Calibri-Bold", spaceBefore=2.5)
meta = ParagraphStyle("meta", parent=body, fontName="Calibri-Italic")
bullet = ParagraphStyle("bullet", parent=body, leftIndent=12, bulletIndent=0)


def link(url, text):
    return f'<a href="{url}"><u>{text}</u></a>'


PORTFOLIO = "https://joe-kanjirathingal-portfolio-v2.vercel.app"

# ---------------- CONTENT ----------------
HEADER = [
    "Data Analytics &amp; Business Intelligence | Power BI, SQL, Python, Excel",
    f"Thrissur, Kerala, India | +91 8075915694 | {link('mailto:joepikka5@gmail.com', 'joepikka5@gmail.com')} | "
    f"{link('https://github.com/Joepikka', 'github.com/Joepikka')}",
    f"{link('https://www.linkedin.com/in/joe-kanjirathingal-8b71a6360/', 'linkedin.com/in/joe-kanjirathingal-8b71a6360')} | "
    f"{link(PORTFOLIO, 'Portfolio')}",
]
SUMMARY = (
    "Final-year B.Tech Artificial Intelligence student (expected March 2027) seeking data analyst and BI internships "
    "or entry-level roles. Built Power BI dashboards, Excel worklists and tested SQL data models. Validated 90 days "
    "of NYC 311 backlog metrics and found a purchase-tracking outage in an e-commerce dataset."
)
ML_HEADLINE = "Machine Learning | Python, PyTorch, NLP | Data Analysis"
ML_SUMMARY = (
    "B.Tech Artificial Intelligence student (graduating March 2027) seeking machine learning, data science and data "
    "analyst internships. Fine-tuned MiniLM and served it with ONNX, built an MPNet-embedding classifier and compared "
    "every model with a baseline; built tested data pipelines over 110M+ records with Python, SQL and DuckDB."
)
EDUCATION = ("B.Tech in Artificial Intelligence | Sep 2023 - Mar 2027 (expected)",
             "Vidya Academy of Science and Technology, Thrissur, Kerala")
SKILLS = [
    ("BI and Reporting", "Power BI (DAX, Power Query, data modeling), Excel (PivotTables, slicers, XLOOKUP, SUMIFS), KPIs"),
    ("Programming and Data", "Python, SQL (window functions, CTEs), pandas, NumPy, DuckDB, ETL, data cleaning"),
    ("Statistics", "regression, hypothesis testing, time-series analysis, forecasting, cohort analysis"),
    ("Machine Learning", "scikit-learn, PyTorch, Hugging Face Transformers, ONNX, NLP, classification, model evaluation"),
    ("Visualization and Tools", "Flourish, web scraping (Scrapling), FastAPI, React, PostgreSQL, Git"),
]
PROJECTS = [
    ("Kerala Vegetable Prices - Power BI Dashboard, Price Analysis and Spike Warning", "https://kerala-veg-prices.vercel.app", "Live site",
     "Nov 2026 | Power BI, Excel, Python, SQL, DuckDB, scikit-learn, statsmodels, Scrapling",
     ["Built a 3-page Power BI dashboard on a star-schema data model (9 tables, Power Query, 20 DAX measures, KPI cards, "
      "slicers) and an Excel workbook with PivotTables whose 12 KPIs match Python.",
      "Cleaned 26.5M Agmarknet records (5 GB) in a tested ETL pipeline; found Kerala paid 1.9-3.3x the all-India "
      "wholesale price, with 20%+ gaps between markets 40 km apart.",
      "Trained a logistic regression spike-warning model on a chronological split: 0.33 PR-AUC versus 0.04 chance, "
      "warning of 4 of 5 held-out spikes a median 16 days early."]),
    ("Retail Analytics Lab - E-commerce Data Warehouse and Analysis", "https://retail-analytics-lab.vercel.app", "Live site",
     "Oct 2026 | Python, SQL, DuckDB, Parquet, NumPy, SciPy, Excel",
     ["Built a reproducible Python and DuckDB pipeline and star schema over 110M e-commerce events (4.6 GB); 14 data "
      "tests reconcile rows and $505.1M of revenue from raw files to every output.",
      "Detected a 48-hour purchase-tracking outage that created a false 53% weekend revenue effect; added automated "
      "gap detection and excluded the affected days from conversion analysis.",
      "Wrote SQL marts (window functions, cohorts, Pareto) and a business memo: 42% of buyers drive 79% of revenue; "
      "forecast beat a seasonal-naive baseline on normal days (5.6% vs 5.9% MAPE) but missed Black Friday by 24%."]),
    ("QuoteCheck - Supplier Quotation Review and Product Matching", f"{PORTFOLIO}/projects/quotecheck.html", "Project",
     "Oct 2026 - Present | Python, PyTorch, FastAPI, React, PostgreSQL, ONNX, Vercel",
     ["Built a quotation-review app with PDF/XLSX extraction, source-linked corrections, exact pricing and exports.",
      "Fine-tuned MiniLM on 19,835 product pairs; achieved 74.3% validation average precision and 64.7% F1 on a "
      "4,500-pair WDC Products benchmark, versus 43.4% F1 for the logistic baseline.",
      "Deployed ONNX CPU inference on Vercel with PostgreSQL; verified by 247 automated tests and 3 browser workflows."]),
    ("IntentDesk - NLP Classification and Evaluation", "https://intentdesk.vercel.app", "Live demo",
     "Oct 2026 | Python, scikit-learn, PyTorch, FastAPI, SQLite",
     ["Built an NLP workflow for 150 intent categories using frozen pretrained MPNet embeddings, a downstream "
      "classifier and probability calibration.",
      "96.24% accuracy on 4,500 CLINC150 test requests versus 91.96% for a lexical baseline; kept human review "
      "after unsupported-request detection failed."]),
]
TRAINING = ("Python Full-Stack Development | SMEClabs, Kochi | Jun 2026 - Dec 2026 (expected)",
            "Six-month programme covering Python, SQL, Django, HTML/CSS and JavaScript.")
# -----------------------------------------


kerala, retail, quotecheck, intentdesk = PROJECTS

if ML:
    HEADER[0], SUMMARY = ML_HEADLINE, ML_SUMMARY
    PROJECTS = [quotecheck, intentdesk, kerala, retail]
    SKILLS = [SKILLS[i] for i in (3, 1, 2, 0, 4)]
else:
    PROJECTS = [
        ("NYC TLC Service Request Backlog", f"{PORTFOLIO}/projects/nyc-tlc-backlog.html", "Case study",
         "Power BI, DAX, Power Query, SQL, Python, DuckDB, Excel",
         ["Processed 4.34M NYC 311 records and reconciled 90 days of TLC backlog metrics against source records.",
          "Built a Power BI report showing 9,685 open requests in the cohort at quarter-end and an Excel worklist for the 20 oldest open taxi complaints."]),
        retail,
        kerala,
        ("Ads Lab - Campaign Performance and A/B Test Analysis", None, None,
         "Python, SQL, DuckDB, Power BI",
         ["Analyzed 14.0M public experiment records and estimated 1.15 additional conversions per 1,000 users assigned to ad targeting.",
          "Built a dashboard for campaign CSV imports, CPA comparisons, order reconciliation and break-even spend."]),
    ]


def story():
    s = [Paragraph("Joe Kanjirathingal", name), Spacer(1, 2)]
    s += [Paragraph(line, head) for line in HEADER]
    s += [Paragraph("SUMMARY", section), Paragraph(SUMMARY, body)]
    s += [Paragraph("EDUCATION", section), Paragraph(f"<b>{EDUCATION[0]}</b>", body), Paragraph(EDUCATION[1], body)]
    s += [Paragraph("TECHNICAL SKILLS", section)]
    s += [Paragraph(f"<b>{label}:</b> {text}", body) for label, text in SKILLS]
    s += [Paragraph("SELECTED PROJECTS", section)]
    for heading, url, label, when, bullets in PROJECTS:
        s.append(Paragraph(f"{heading} | {link(url, label)}" if url else heading, title))
        s.append(Paragraph(when, meta))
        s += [Paragraph(b, bullet, bulletText="-") for b in bullets]
    s += [Paragraph("TRAINING", section), Paragraph(f"<b>{TRAINING[0]}</b>", body), Paragraph(TRAINING[1], body)]
    return s


def main():
    doc = SimpleDocTemplate(str(OUT), pagesize=LETTER, leftMargin=0.6 * inch, rightMargin=0.6 * inch,
                            topMargin=0.5 * inch, bottomMargin=0.4 * inch,
                            title="Joe Kanjirathingal - CV", author="Joe Kanjirathingal")
    doc.build(story())
    pages = doc.page
    print(f"wrote {OUT.relative_to(ROOT)} ({pages} page{'s' if pages != 1 else ''})")
    if pages != 1:
        raise SystemExit("resume must fit on one page: shorten the content")


if __name__ == "__main__":
    main()
