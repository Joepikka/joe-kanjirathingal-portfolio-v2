// Canonical project families with evidence from their source repositories.
window.portfolioProjects = [
  {
    "id": "nyc-tlc-backlog",
    "shortTitle": "NYC TLC Backlog",
    "featuredSummary": "I reconciled 90 days of backlog metrics and built a Power BI report and Excel review list.",
    "resultSummary": "9,685 requests in the TLC cohort remained open on March 31, 2025. Taxi Complaint added 412 open cases during the quarter, the largest increase of any category. The review list identifies the 20 oldest open Taxi Complaint records in the cohort.",
    "title": "NYC TLC Backlog",
    "category": "analysis",
    "discipline": "Business Intelligence & Operations Analytics",
    "year": "2026",
    "image": "assets/nyc-tlc-queue-health.png",
    "mediaWidth": 2330,
    "mediaHeight": 1512,
    "imageAlt": "Power BI queue health report showing 9,685 open requests at the end of Q1 and the 412-case increase in Taxi Complaint",
    "imageKind": "screenshot",
    "imageCaption": "Queue health page from the Power BI Desktop report, using public NYC 311 data.",
    "color": "#e1ece8",
    "status": "Public data case study",
    "technologies": ["Power BI", "SQL", "Python", "Excel", "DAX", "Power Query", "DuckDB"],
    "summary": "A Power BI dashboard, Excel worklist, and interactive web report for reviewing the Q1 2025 Taxi and Limousine Commission service request backlog.",
    "features": [
      "Processed 4.34 million NYC 311 requests to derive a 17,341-record TLC cohort",
      "Reconciled daily arrivals, closures, open cases, and aging across all 90 days and 58 problem-by-borough combinations",
      "Built a Power BI queue report and an Excel review list with editable action and follow-up fields"
    ],
    "note": "Student project using public NYC 311 data. Recorded closure may reflect agency action before the issue is resolved. A missing closure timestamp can overstate the open backlog.",
    "source": "https://github.com/Joepikka/nyc-tlc-backlog",
    "demo": "https://nyc-tlc-backlog.vercel.app/",
    "evidence": "https://github.com/Joepikka/nyc-tlc-backlog/blob/main/report/validation.json",
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "How did the TLC backlog change during Q1 2025, and which old requests should a supervisor review first? The cohort includes requests created from January 1, 2024 through March 31, 2025, including requests carried into the quarter from 2024."
      },
      {
        "heading": "Project work",
        "text": "I processed 4.34 million citywide NYC 311 records and derived a TLC cohort of 17,341 requests. All eight fields matched an independent filtered API pull for every request in the cohort."
      },
      {
        "heading": "Architecture",
        "text": "DuckDB SQL calculates arrivals, closures, end-of-day backlog, and aging. A Python check validates daily totals and the March 31 worklist against the source. Power BI DAX and Excel agree on the 20 prioritized request IDs."
      },
      {
        "heading": "Results and limits",
        "text": "The cohort backlog rose from 9,335 to 9,685 during the quarter. Taxi Complaint gained 412 open cases, while For Hire Vehicle Complaint fell by 389. These are recorded request statuses from a public snapshot, and the worklist is intended for case review."
      }
    ],
    "flow": ["NYC 311 records", "Validate TLC cohort", "Track queue health", "Review oldest cases"]
  },
  {
    "id": "kerala-veg-prices",
    "featuredSummary": "I cleaned 26.5M wholesale records and tested an early warning model for price spikes.",
    "resultSummary": "26.5M wholesale records analyzed. The model flagged 4 of 5 held-out spikes a median of 16 days before their peaks.",
    "powerBiReport": "https://github.com/Joepikka/kerala-veg-prices/blob/main/reports/kerala_veg_prices_powerbi.pdf",
    "title": "Kerala Vegetable Prices",
    "category": "analysis ml",
    "discipline": "Data Analysis, Web Scraping & ML",
    "year": "2026",
    "image": "assets/kerala-veg-prices.webp",
    "imageSmall": "assets/kerala-veg-prices-small.webp",
    "imageWidth": 1440,
    "imageSmallWidth": 640,
    "mediaWidth": 1440,
    "mediaHeight": 900,
    "imageAlt": "Kerala Vegetable Prices case-study site: the headline 'Kerala pays more, and pays later.' beside a table of Kerala and all-India wholesale prices for tomato, onion and potato",
    "color": "#e3d7de",
    "status": "Live case study",
    "technologies": [
      "Python",
      "SQL",
      "DuckDB",
      "scikit-learn",
      "statsmodels",
      "Scrapling",
      "Power BI",
      "Excel",
      "Flourish"
    ],
    "summary": "An analysis of what Kerala pays for tomato, onion and potato, how price shocks travel between wholesale markets, and whether a model can warn of a spike.",
    "paragraphs": [
      "Kerala buys most of its tomato, onion and potato from markets in other states. Using Agmarknet wholesale records from 2021 to May 2026, answer three questions a buyer, cooperative or planner asks: how much more Kerala pays, how far apart nearby Kerala markets price the same crop, and whether a price spike can be seen coming.",
      "A resumable parallel download of 5 GB from the India Data Portal, typed Parquet staging and a DuckDB warehouse. Two overlapping market-code systems were double-counting markets; 3,860 codes were resolved to 2,007 markets. A market-day more than 3× off its state's median is dropped, which removes a market that reported a flat ₹270/kg for weeks. Scrapling collects GDELT news volume and Open-Meteo weather at the supplying hubs; CAPTCHA-gated portals and sites whose robots.txt blocks AI crawlers were not scraped.",
      "Thirteen data tests guard row counts, units, duplicates and outliers. Shock transmission uses cross-correlation, Granger tests and an asymmetric pass-through regression with HAC errors. The spike model is trained on a chronological split with a 14-day purge; the model and threshold are chosen on validation and the test is reported once. Outputs: an editorial case-study site with interactive Flourish charts, a three-page Power BI report (star schema, DAX measures, crop and year slicers), an Excel workbook whose 12 headline formulas are checked against Python, and a literature review of 13 papers.",
      "Over the last year Kerala paid 1.9× the all-India price for tomato, 2.6× for onion and 3.3× for potato. Tomato markets within 40 km differ by 20% or more on half of all days, and north Kerala sits 26% below the state median. The supplying hub spiked first in 22 of 28 Kerala spikes. On the held-out test, a logistic model scored 0.33 PR-AUC against 0.04 chance and 0.10 for trader rules, and warned of 4 of 5 spikes a median 16 days before the peak. Scraped news volume made the model worse and was left out. Wholesale prices only, and five test spikes is a small sample."
    ],
    "features": [
      "26.5M Agmarknet records in a DuckDB warehouse",
      "13 data tests, including a market-identity fix",
      "Hub-to-Kerala shock transmission and pass-through",
      "Spike warning: 4 of 5 test spikes, 16 days early",
      "Power BI report (DAX star schema) and an Excel workbook with a PivotTable"
    ],
    "note": "Student portfolio project developed with AI coding assistance, on public Agmarknet data (India Data Portal, ODC-By). Wholesale prices, not retail; correlation does not establish where a shock started.",
    "source": "https://github.com/Joepikka/kerala-veg-prices",
    "demo": "https://kerala-veg-prices.vercel.app",
    "evidence": "https://github.com/Joepikka/kerala-veg-prices/blob/main/docs/literature.md",
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Kerala buys most of its tomato, onion and potato from markets in other states. Using Agmarknet wholesale records from 2021 to May 2026, answer three questions a buyer, cooperative or planner asks: how much more Kerala pays, how far apart nearby Kerala markets price the same crop, and whether a price spike can be seen coming."
      },
      {
        "heading": "Project work",
        "text": "A resumable parallel download of 5 GB from the India Data Portal, typed Parquet staging and a DuckDB warehouse. Two overlapping market-code systems were double-counting markets; 3,860 codes were resolved to 2,007 markets. A market-day more than 3× off its state's median is dropped, which removes a market that reported a flat ₹270/kg for weeks. Scrapling collects GDELT news volume and Open-Meteo weather at the supplying hubs; CAPTCHA-gated portals and sites whose robots.txt blocks AI crawlers were not scraped."
      },
      {
        "heading": "Architecture",
        "text": "Thirteen data tests guard row counts, units, duplicates and outliers. Shock transmission uses cross-correlation, Granger tests and an asymmetric pass-through regression with HAC errors. The spike model is trained on a chronological split with a 14-day purge; the model and threshold are chosen on validation and the test is reported once. Outputs: an editorial case-study site with interactive Flourish charts, a three-page Power BI report (star schema, DAX measures, crop and year slicers), an Excel workbook whose 12 headline formulas are checked against Python, and a literature review of 13 papers."
      },
      {
        "heading": "Results and limits",
        "text": "Over the last year Kerala paid 1.9× the all-India price for tomato, 2.6× for onion and 3.3× for potato. Tomato markets within 40 km differ by 20% or more on half of all days, and north Kerala sits 26% below the state median. The supplying hub spiked first in 22 of 28 Kerala spikes. On the held-out test, a logistic model scored 0.33 PR-AUC against 0.04 chance and 0.10 for trader rules, and warned of 4 of 5 spikes a median 16 days before the peak. Scraped news volume made the model worse and was left out. Wholesale prices only, and five test spikes is a small sample."
      }
    ],
    "flow": [
      "Mandi records",
      "Clean warehouse",
      "Shocks traced",
      "16-day warning"
    ],
    "imageKind": "screenshot",
    "imageCaption": "Live case-study site, public Agmarknet data"
  },
  {
    "id": "retail-analytics",
    "featuredSummary": "I built a SQL warehouse and caught a 48-hour gap in purchase tracking.",
    "resultSummary": "110M e-commerce events analyzed. Finding a 48-hour tracking outage removed a false 53% weekend effect from the conversion analysis.",
    "explainer": "assets/explainer-retail-analytics.mp4",
    "explainerPoster": "assets/explainer-retail-analytics-poster.webp",
    "title": "Retail Analytics Lab",
    "category": "analysis",
    "discipline": "Data Analytics & SQL Warehousing",
    "year": "2026",
    "image": "assets/retail-analytics.webp",
    "imageSmall": "assets/retail-analytics-small.webp",
    "imageWidth": 1440,
    "imageSmallWidth": 640,
    "mediaWidth": 1440,
    "mediaHeight": 900,
    "imageAlt": "Retail Analytics Lab case-study site: the 61 days of revenue drawn as particle columns, with the 17 November tracking catch-up spike standing out",
    "color": "#dcd6ea",
    "status": "Live case study",
    "technologies": [
      "Python",
      "SQL",
      "DuckDB",
      "Parquet",
      "NumPy",
      "SciPy",
      "Excel",
      "Three.js"
    ],
    "summary": "An end-to-end analysis of 110 million e-commerce events: a tested SQL warehouse, a caught tracking outage, a forecast, an A/B test design and a decision memo.",
    "paragraphs": [
      "Turn two months of raw clickstream from a multi-category online store (REES46 Open CDP, Oct–Nov 2019, 4.6 GB compressed) into numbers a business can trust and act on: where revenue comes from, who buys again, and what to change next.",
      "A resumable parallel download, typed Parquet staging with a SHA-256 manifest, and a DuckDB star schema with event and session facts plus product, user and date dimensions. SQL marts use window functions for rolling averages, weekly cohort retention, Pareto concentration and repurchase gaps. An hourly check found 48 hours on 14–17 November with normal traffic but no purchases logged; those days are excluded from conversion, which removes a false 53% weekend effect.",
      "Python runs the pipeline; DuckDB holds the warehouse, capped at 4 GB so it runs on an 8 GB laptop. Fourteen data tests reconcile rows and $505.1M of revenue from the raw files to every output to the cent. Outputs: a Three.js and Motion case-study site, an Excel workbook whose formulas are checked against SQL, Power BI-ready CSVs and a written memo.",
      "Electronics is 75.6% of revenue, Apple and Samsung 67.4%, and 42% of buyers produce 78.7% of it. A trend-plus-weekday regression scored 5.6% MAPE against 5.9% for a seasonal-naive baseline on the 12 normal test days, a small edge reported as such; it missed Black Friday by 24% because it has no promotion feature. The A/B test (101,365 sessions per arm, at least 14 days) is a simulation that demonstrates the method; it is not a result about the store. Public 2019 data from one store, with no costs or margins."
    ],
    "features": [
      "110M events in a DuckDB star schema",
      "14 data tests reconciling $505.1M to the cent",
      "Automatic detection of a 48-hour tracking outage",
      "Forecast compared against three baselines",
      "Decision memo, Excel workbook and Power BI-ready CSVs"
    ],
    "note": "Student portfolio project developed with AI coding assistance, on public REES46 Open CDP data. The A/B test is simulated to demonstrate the design; no claim is made about the real store's experiments.",
    "source": "https://github.com/Joepikka/retail-analytics-lab",
    "demo": "https://retail-analytics-lab.vercel.app",
    "evidence": "https://github.com/Joepikka/retail-analytics-lab/blob/main/reports/decision_memo.md",
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Turn two months of raw clickstream from a multi-category online store (REES46 Open CDP, Oct–Nov 2019, 4.6 GB compressed) into numbers a business can trust and act on: where revenue comes from, who buys again, and what to change next."
      },
      {
        "heading": "Project work",
        "text": "A resumable parallel download, typed Parquet staging with a SHA-256 manifest, and a DuckDB star schema with event and session facts plus product, user and date dimensions. SQL marts use window functions for rolling averages, weekly cohort retention, Pareto concentration and repurchase gaps. An hourly check found 48 hours on 14–17 November with normal traffic but no purchases logged; those days are excluded from conversion, which removes a false 53% weekend effect."
      },
      {
        "heading": "Architecture",
        "text": "Python runs the pipeline; DuckDB holds the warehouse, capped at 4 GB so it runs on an 8 GB laptop. Fourteen data tests reconcile rows and $505.1M of revenue from the raw files to every output to the cent. Outputs: a Three.js and Motion case-study site, an Excel workbook whose formulas are checked against SQL, Power BI-ready CSVs and a written memo."
      },
      {
        "heading": "Results and limits",
        "text": "Electronics is 75.6% of revenue, Apple and Samsung 67.4%, and 42% of buyers produce 78.7% of it. A trend-plus-weekday regression scored 5.6% MAPE against 5.9% for a seasonal-naive baseline on the 12 normal test days, a small edge reported as such; it missed Black Friday by 24% because it has no promotion feature. The A/B test (101,365 sessions per arm, at least 14 days) is a simulation that demonstrates the method; it is not a result about the store. Public 2019 data from one store, with no costs or margins."
      }
    ],
    "flow": [
      "Raw clickstream",
      "Tested star schema",
      "Tracking gap caught",
      "Decisions"
    ],
    "imageKind": "screenshot",
    "imageCaption": "Live case-study site, public 2019 data"
  },
  {
    "id": "quotecheck",
    "featuredSummary": "I built a system to match supplier products and trace prices back to their quotes.",
    "resultSummary": "MiniLM reached 64.7% F1 on a 4,500-pair benchmark, compared with 43.4% for the baseline. It ranks suggestions for human review.",
    "explainer": "assets/explainer-quotecheck.mp4",
    "explainerPoster": "assets/explainer-quotecheck-poster.webp",
    "title": "QuoteCheck",
    "category": "ml",
    "discipline": "Product Matching & Full-Stack ML",
    "year": "2026",
    "image": "assets/quotecheck.webp",
    "imageSmall": "assets/quotecheck-small.webp",
    "imageWidth": 1440,
    "imageSmallWidth": 640,
    "mediaWidth": 1440,
    "mediaHeight": 900,
    "imageAlt": "QuoteCheck comparison screen for a synthetic black toner request, showing three supplier offers with MiniLM ranking scores",
    "color": "#d6e3e1",
    "status": "Deployed review prototype",
    "technologies": [
      "Python",
      "FastAPI",
      "PyTorch",
      "ONNX",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Vercel"
    ],
    "summary": "A quotation-review app that extracts supplier offers, ranks product matches with a fine-tuned MiniLM model and keeps every price traceable to its source.",
    "paragraphs": [
      "Compare supplier quotations for printer cartridges without hiding uncertainty: every price, pack size, freight term and product match should trace back to the original PDF or spreadsheet before a buyer approves it.",
      "The app extracts PDF/XLSX offers with printed-scan OCR, keeps original boxes and cells for source review, and records revision-checked edits in append-only history. It handles pack/MOQ/tier arithmetic with Decimal rounding, unique allocations, hard product conflicts and complete supplier baskets, then produces immutable Excel/PDF exports and verified backups.",
      "FastAPI with SQLAlchemy/Alembic on SQLite locally or PostgreSQL in the cloud; React, TypeScript, Tailwind and PDF.js in the browser. A fine-tuned MiniLM cross-encoder, exported to ONNX for CPU inference on the server, orders lexical shortlists of candidates. Exact part numbers and confirmed conflicts take priority over model rank, and model scores can never approve a match or change prices.",
      "MiniLM was fine-tuned on 19,835 labelled WDC product pairs and selected on a separate validation split: 74.3% validation average precision and 64.7% F1 on a 4,500-pair regression benchmark, versus 43.4% for the original logistic baseline. Neither model met the predeclared 98% precision gate, so it ranks candidates for human review only. 247 automated tests and three browser workflows passed; 473 cartridge pairs still await independent human labels, and no real-supplier accuracy is claimed."
    ],
    "features": [
      "PDF/XLSX extraction with OCR and source-linked review",
      "Fine-tuned MiniLM ranking served through ONNX",
      "Decimal pack, MOQ, tier and freight arithmetic",
      "Append-only review history and immutable exports",
      "Local Windows app and password-protected cloud workspace"
    ],
    "note": "Student portfolio prototype developed with AI coding assistance, evaluated on synthetic quotations and a public product-matching benchmark. Not a validated purchasing service. Source private; the cloud workspace is password-protected.",
    "source": null,
    "demo": null,
    "evidence": null,
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Compare supplier quotations for printer cartridges without hiding uncertainty: every price, pack size, freight term and product match should trace back to the original PDF or spreadsheet before a buyer approves it."
      },
      {
        "heading": "Project work",
        "text": "The app extracts PDF/XLSX offers with printed-scan OCR, keeps original boxes and cells for source review, and records revision-checked edits in append-only history. It handles pack/MOQ/tier arithmetic with Decimal rounding, unique allocations, hard product conflicts and complete supplier baskets, then produces immutable Excel/PDF exports and verified backups."
      },
      {
        "heading": "Architecture",
        "text": "FastAPI with SQLAlchemy/Alembic on SQLite locally or PostgreSQL in the cloud; React, TypeScript, Tailwind and PDF.js in the browser. A fine-tuned MiniLM cross-encoder, exported to ONNX for CPU inference on the server, orders lexical shortlists of candidates. Exact part numbers and confirmed conflicts take priority over model rank, and model scores can never approve a match or change prices."
      },
      {
        "heading": "Results and limits",
        "text": "MiniLM was fine-tuned on 19,835 labelled WDC product pairs and selected on a separate validation split: 74.3% validation average precision and 64.7% F1 on a 4,500-pair regression benchmark, versus 43.4% for the original logistic baseline. Neither model met the predeclared 98% precision gate, so it ranks candidates for human review only. 247 automated tests and three browser workflows passed; 473 cartridge pairs still await independent human labels, and no real-supplier accuracy is claimed."
      }
    ],
    "flow": [
      "Supplier documents",
      "Source-linked extraction",
      "MiniLM ranking",
      "Human approval"
    ],
    "imageKind": "screenshot",
    "imageCaption": "Application screenshot with synthetic data"
  },
  {
    "id": "intentdesk",
    "featuredSummary": "I tested an NLP model for routing support requests and built a review workflow.",
    "resultSummary": "96.24% accuracy on 4,500 known-intent requests. The proposed unsupported-request rule failed its check and stays disabled.",
    "explainer": "assets/explainer-intentdesk.mp4",
    "explainerPoster": "assets/explainer-intentdesk-poster.webp",
    "title": "IntentDesk",
    "category": "ml",
    "discipline": "NLP & Model Evaluation",
    "year": "2026",
    "image": "assets/intentdesk.jpg",
    "mediaWidth": 1269,
    "mediaHeight": 1625,
    "color": "#e0ddeb",
    "status": "Live demo",
    "technologies": [
      "Python",
      "FastAPI",
      "SQLite",
      "scikit-learn",
      "PyTorch",
      "MPNet",
      "BM25"
    ],
    "summary": "A local NLP workspace for human-reviewed intent handoffs, with separate large-data review-rating and retrieval experiments.",
    "paragraphs": [
      "Help a reviewer identify the subject of a request and prepare a team handoff while keeping uncertainty visible. Separate research tasks explore product-review ratings and passage retrieval; neither supplies verified support answers or automatic decisions.",
      "The application includes intent suggestions, scope advice, review queues and versioned decisions. A six-category card-support pilot uses fictional tickets. The same project also contains an updated hybrid card desk, a product-disjoint feedback ML lab and a disk-based BM25 passage-search experiment; these are subsystems rather than duplicate portfolio entries.",
      "The main intent workflow combines a frozen MPNet encoder, trained classifier, temperature calibration and human review through FastAPI/SQLite. The separate feedback lab compares sparse word/character models, numeric regression, clustering and compact transformers trained from random initialization. Checksums and consumed-evaluation markers preserve fixed comparisons.",
      "The main intent benchmark records 96.24% accuracy on 4,500 known-intent requests, while the original unsupported-request rule failed and stays disabled. In a separate 20,000-review rating check, preselected V2 reached 69.13% accuracy and 0.5591 macro-F1 versus the original at 67.955% and 0.5487 on the same sample. A later bounded IDF experiment failed its development promotion rule, so V2 remains selected. BM25 records MRR@10 of 0.2195 over a fixed 100-query development sample. No completed human-benefit comparison or production reliability is established."
    ],
    "features": [
      "Human review with versioned decision history",
      "Calibrated 150-category intent benchmark",
      "Separate product-disjoint feedback ML lab",
      "Word/character, scratch-transformer and clustering comparisons",
      "Disk-based BM25 retrieval research",
      "Frozen comparisons and explicit unsuccessful experiments"
    ],
    "note": "Student project developed with AI coding assistance. Intent accuracy, rating accuracy and retrieval scores measure different tasks. Public reviews are subjective; pilot tickets are fictional. All published final checks are consumed.",
    "source": "https://github.com/Joepikka/intentdesk",
    "demo": "https://intentdesk.vercel.app",
    "evidence": "https://github.com/Joepikka/intentdesk/blob/main/reports/Milestone_05.md",
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Help a reviewer identify the subject of a request and prepare a team handoff while keeping uncertainty visible. Separate research tasks explore product-review ratings and passage retrieval; neither supplies verified support answers or automatic decisions."
      },
      {
        "heading": "Project work",
        "text": "The application includes intent suggestions, scope advice, review queues and versioned decisions. A six-category card-support pilot uses fictional tickets. The same project also contains an updated hybrid card desk, a product-disjoint feedback ML lab and a disk-based BM25 passage-search experiment; these are subsystems rather than duplicate portfolio entries."
      },
      {
        "heading": "Architecture",
        "text": "The main intent workflow combines a frozen MPNet encoder, trained classifier, temperature calibration and human review through FastAPI/SQLite. The separate feedback lab compares sparse word/character models, numeric regression, clustering and compact transformers trained from random initialization. Checksums and consumed-evaluation markers preserve fixed comparisons."
      },
      {
        "heading": "Results and limits",
        "text": "The main intent benchmark records 96.24% accuracy on 4,500 known-intent requests, while the original unsupported-request rule failed and stays disabled. In a separate 20,000-review rating check, preselected V2 reached 69.13% accuracy and 0.5591 macro-F1 versus the original at 67.955% and 0.5487 on the same sample. A later bounded IDF experiment failed its development promotion rule, so V2 remains selected. BM25 records MRR@10 of 0.2195 over a fixed 100-query development sample. No completed human-benefit comparison or production reliability is established."
      }
    ],
    "video": {
      "src": "assets/intentdesk-walkthrough.mp4",
      "poster": "assets/intentdesk.jpg",
      "captions": "assets/intentdesk-walkthrough.vtt",
      "transcript": "assets/intentdesk-walkthrough.txt",
      "label": "36-second screenshot walkthrough",
      "description": "A captioned walkthrough using genuine repository screenshots and published evaluation results. Screenshots came from automated interface verification; this is not a human performance study."
    },
    "flow": [
      "Request",
      "Frozen embeddings",
      "Calibrated suggestion",
      "Human decision"
    ],
    "imageKind": "screenshot",
    "imageCaption": "Application screenshot"
  },
  {
    "id": "laliga-ml",
    "resultSummary": "On 86 reserved historical fixtures, the new model scored 47.67% accuracy against 50.00% for the frozen baseline.",
    "explainer": "assets/explainer-laliga-ml.mp4",
    "explainerPoster": "assets/explainer-laliga-ml-poster.webp",
    "title": "La Liga ML Forecasting",
    "shortTitle": "La Liga ML",
    "category": "ml",
    "year": "2026",
    "status": "Research prototype",
    "technologies": [
      "Python",
      "PyTorch",
      "NumPy",
      "SQLite",
      "scikit-learn"
    ],
    "summary": "A football forecasting research pipeline that compares player-history neural models with simpler baselines using chronological evaluation.",
    "features": [
      "Resumable collection and fixture reconciliation",
      "Source hashes and explicit missing evidence",
      "Independent player-history modelling",
      "Chronological calibration and held-out comparison"
    ],
    "note": "Research prototype. The 86-fixture final test is consumed; new changes require a new untouched evaluation. No live forecast or betting-profit claim. The source repository is private.",
    "source": null,
    "demo": null,
    "discipline": "ML Forecasting & Sports Analytics",
    "image": "assets/laliga-cover.webp",
    "mediaWidth": 1536,
    "mediaHeight": 1024,
    "imageSmall": "assets/laliga-cover-small.webp",
    "imageWidth": 1536,
    "imageSmallWidth": 640,
    "imageAlt": "AI-generated concept illustration for La Liga ML Forecasting, not an application screenshot",
    "imageCaption": "AI-generated concept illustration",
    "color": "#d9e0df",
    "evidence": null,
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Estimate home-win, draw and away-win probabilities while keeping historical match evidence, player identities and evaluation dates consistent. Large feature catalogues are useful only when actual observations and their availability are known."
      },
      {
        "heading": "Project work",
        "text": "The project collects and reconciles public football archives, retains source hashes, derives player summaries with missingness masks, and compares fixed-seed models. A separate player-history experiment adds memory and team attention while preserving frozen comparison rules."
      },
      {
        "heading": "Architecture",
        "text": "Python collectors feed SQLite and training-only encoders. A 33-layer PyTorch backbone processes players independently, then pools team representations. The newer workflow adds a 64-state GRU, four-head team attention and direct/goal outcome heads, with separate train, validation, calibration and final-test blocks."
      },
      {
        "heading": "Results and limits",
        "text": "Across 86 reserved historical fixtures, the validation-selected v4 release recorded 47.67% accuracy and 1.0861 log loss, compared with the frozen v3 release at 50.00% and 1.0220. The richer workflow did not improve the benchmark. Neither correctly classified the 18 draws. Historical availability uses explicit assumptions; current-season forecasting remains unvalidated."
      }
    ],
    "paragraphs": [
      "Estimate home-win, draw and away-win probabilities while keeping historical match evidence, player identities and evaluation dates consistent. Large feature catalogues are useful only when actual observations and their availability are known.",
      "The project collects and reconciles public football archives, retains source hashes, derives player summaries with missingness masks, and compares fixed-seed models. A separate player-history experiment adds memory and team attention while preserving frozen comparison rules.",
      "Python collectors feed SQLite and training-only encoders. A 33-layer PyTorch backbone processes players independently, then pools team representations. The newer workflow adds a 64-state GRU, four-head team attention and direct/goal outcome heads, with separate train, validation, calibration and final-test blocks.",
      "Across 86 reserved historical fixtures, the validation-selected v4 release recorded 47.67% accuracy and 1.0861 log loss, compared with the frozen v3 release at 50.00% and 1.0220. The richer workflow did not improve the benchmark. Neither correctly classified the 18 draws. Historical availability uses explicit assumptions; current-season forecasting remains unvalidated."
    ],
    "flow": [
      "Historical archives",
      "Identity & missingness checks",
      "Chronological splits",
      "Frozen comparison"
    ],
    "imageKind": "concept"
  },
  {
    "id": "lillys-pos",
    "resultSummary": "The guest landing page, menu, item customization, and sign-in entry were verified. Staff ordering and cash workflows were reviewed in source.",
    "explainer": "assets/explainer-lillys-pos.mp4",
    "explainerPoster": "assets/explainer-lillys-pos-poster.webp",
    "title": "Lilly's POS",
    "category": "web",
    "discipline": "Full-Stack Development",
    "year": "2026",
    "image": "assets/lillys-pos.webp",
    "mediaWidth": 1440,
    "mediaHeight": 900,
    "color": "#dad2bf",
    "status": "Café POS prototype",
    "technologies": [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "PostgreSQL"
    ],
    "summary": "A café operations prototype connecting guest ordering, kitchen workspaces, cash receipts and daily reporting.",
    "paragraphs": [
      "Keep a customised guest order, counter activity and the kitchen’s view connected, with clear responsibility for confirmations and later corrections.",
      "The prototype combines menu search, diet filters, sizes, extras and notes with customer, owner and kitchen workspaces. Counter orders, receipts, menu management, reports and driver operations extend the guest flow.",
      "React and TypeScript render the guest and staff views. Google sign-in and database-assigned roles connect to Supabase/PostgreSQL RPCs. Shared snapshots keep the workspaces aligned; confirmed cash records use reasoned corrections rather than silent edits.",
      "The anonymous guest landing, menu, item customisation and Google sign-in entry were verified after restoring the paused backend. Staff ordering, cash handling and reports were reviewed in source rather than exercised against live records. Prices are demo values and payments are cash-only."
    ],
    "features": [
      "Menu search, diet filters and order customisation",
      "Dine-in, pickup and delivery flows",
      "Customer, owner and kitchen workspaces",
      "Counter orders, kitchen tracking and cash receipts",
      "Reasoned confirmation corrections and daily reports"
    ],
    "note": "Student restaurant-management prototype. The older Lillys ordering preview is grouped into this project. No online payment gateway, commercial operation or production-reliability claim. Source private.",
    "source": null,
    "demo": "https://lillys-pos.vercel.app/",
    "evidence": null,
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Keep a customised guest order, counter activity and the kitchen’s view connected, with clear responsibility for confirmations and later corrections."
      },
      {
        "heading": "Project work",
        "text": "The prototype combines menu search, diet filters, sizes, extras and notes with customer, owner and kitchen workspaces. Counter orders, receipts, menu management, reports and driver operations extend the guest flow."
      },
      {
        "heading": "Architecture",
        "text": "React and TypeScript render the guest and staff views. Google sign-in and database-assigned roles connect to Supabase/PostgreSQL RPCs. Shared snapshots keep the workspaces aligned; confirmed cash records use reasoned corrections rather than silent edits."
      },
      {
        "heading": "Results and limits",
        "text": "The anonymous guest landing, menu, item customisation and Google sign-in entry were verified after restoring the paused backend. Staff ordering, cash handling and reports were reviewed in source rather than exercised against live records. Prices are demo values and payments are cash-only."
      }
    ],
    "video": {
      "src": "assets/lillys-walkthrough.mp4",
      "poster": "assets/lillys-pos.webp",
      "captions": "assets/lillys-walkthrough.vtt",
      "transcript": "assets/lillys-walkthrough.txt",
      "label": "36-second screenshot walkthrough",
      "description": "A captioned introduction using captures of the restored guest landing page, menu and item options. No customer orders or payments were created for this video."
    },
    "flow": [
      "Guest customisation",
      "Role-based workspace",
      "Shared order state",
      "Kitchen & receipts"
    ],
    "imageKind": "screenshot",
    "imageCaption": "Application screenshot"
  },
  {
    "id": "cooksmart",
    "resultSummary": "Visitors can discover and save recipes with source attribution. Favorites are stored locally on each device.",
    "explainer": "assets/explainer-cooksmart.mp4",
    "explainerPoster": "assets/explainer-cooksmart-poster.webp",
    "title": "CookSmart",
    "category": "web",
    "discipline": "Web Design & Development",
    "year": "2026",
    "image": "assets/cooksmart.webp",
    "mediaWidth": 1440,
    "mediaHeight": 960,
    "color": "#d5c8b2",
    "status": "Recipe discovery web application",
    "technologies": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS"
    ],
    "summary": "A recipe collection built for finding something good to cook and saving the dishes worth coming back to.",
    "paragraphs": [
      "Move from recipe inspiration to useful cooking instructions without losing the original publisher or the dishes a visitor wants to save.",
      "A recipe-library website with dish and ingredient search, category filters, native detail dialogs and local favourites. The two ApplePie repositories explore cinematic hero alternatives within this same product family.",
      "React and TypeScript run the interface, built with Vite and Tailwind CSS. Complete recipe details load in chunks; browser storage keeps favourites on the visitor’s device. The alternate hero studies use GSAP/ScrollTrigger and canvas frame sequences with fallback posters.",
      "The web project provides a complete discovery and saved-recipe flow with source attribution. Local favourites do not sync between devices. Hero variants are grouped here rather than counted as separate projects; the separate Flutter/Gemini application is not represented by the reviewed web source."
    ],
    "features": [
      "Dish and ingredient search with category filters",
      "Native recipe dialogs with publisher attribution",
      "Lazy-loaded complete recipe details",
      "Browser-local favourites",
      "Responsive controls and reduced-motion handling"
    ],
    "note": "One CookSmart project family, including the ApplePie and Scroll visual studies. Recipe content and photography retain publisher attribution. No live AI recipe generation is claimed for this website.",
    "source": "https://github.com/Joepikka/CookSmart",
    "demo": "https://cook-smart-omega.vercel.app/",
    "evidence": null,
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Move from recipe inspiration to useful cooking instructions without losing the original publisher or the dishes a visitor wants to save."
      },
      {
        "heading": "Project work",
        "text": "A recipe-library website with dish and ingredient search, category filters, native detail dialogs and local favourites. The two ApplePie repositories explore cinematic hero alternatives within this same product family."
      },
      {
        "heading": "Architecture",
        "text": "React and TypeScript run the interface, built with Vite and Tailwind CSS. Complete recipe details load in chunks; browser storage keeps favourites on the visitor’s device. The alternate hero studies use GSAP/ScrollTrigger and canvas frame sequences with fallback posters."
      },
      {
        "heading": "Results and limits",
        "text": "The web project provides a complete discovery and saved-recipe flow with source attribution. Local favourites do not sync between devices. Hero variants are grouped here rather than counted as separate projects; the separate Flutter/Gemini application is not represented by the reviewed web source."
      }
    ],
    "flow": [
      "Recipe collection",
      "Search & filters",
      "Attributed instructions",
      "Local favourites"
    ],
    "imageKind": "screenshot",
    "imageCaption": "Application screenshot"
  },
  {
    "id": "smile-dental",
    "resultSummary": "The public interface and booking implementation are available as a student prototype. Appointment and delivery workflows still need live verification.",
    "explainer": "assets/explainer-smile-dental.mp4",
    "explainerPoster": "assets/explainer-smile-dental-poster.webp",
    "title": "Smile Dental",
    "category": "web",
    "discipline": "Full-Stack Development",
    "year": "2026",
    "image": "assets/dental.webp",
    "mediaWidth": 1440,
    "mediaHeight": 900,
    "color": "#d7e0df",
    "status": "Appointment-booking project",
    "technologies": [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "PostgreSQL"
    ],
    "summary": "A dental appointment project that connects patient booking with an administration workflow.",
    "paragraphs": [
      "Connect a patient’s appointment request and status view with the clinic’s scheduling and service-management workflow.",
      "The application includes services pages, authenticated booking, a patient portal and an administration portal. Staff can filter appointments, confirm or reject requests, reschedule, cancel and edit services.",
      "React and TypeScript provide the public site and role-based portal. Supabase backs authentication and application data. A separate automation worker uses retry and effect-ledger logic to track follow-up work.",
      "The public interface and underlying booking/administration implementation are available as a student prototype. This portfolio review did not exercise authenticated appointments or verify email/calendar delivery. No real patient records or clinical outcomes are presented."
    ],
    "features": [
      "Responsive treatment and services pages",
      "Google sign-in with patient and administration views",
      "Appointment requests and personal status tracking",
      "Confirmation, rejection, rescheduling and cancellation",
      "Service editing and appointment filters",
      "Backend automation-event retries"
    ],
    "note": "Student appointment-management prototype, not an operating clinical service. Source private. Patient and administration features are supported by source review; external automation delivery was not independently verified.",
    "source": null,
    "demo": "https://dental-nine-eta.vercel.app/",
    "evidence": null,
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Connect a patient’s appointment request and status view with the clinic’s scheduling and service-management workflow."
      },
      {
        "heading": "Project work",
        "text": "The application includes services pages, authenticated booking, a patient portal and an administration portal. Staff can filter appointments, confirm or reject requests, reschedule, cancel and edit services."
      },
      {
        "heading": "Architecture",
        "text": "React and TypeScript provide the public site and role-based portal. Supabase backs authentication and application data. A separate automation worker uses retry and effect-ledger logic to track follow-up work."
      },
      {
        "heading": "Results and limits",
        "text": "The public interface and underlying booking/administration implementation are available as a student prototype. This portfolio review did not exercise authenticated appointments or verify email/calendar delivery. No real patient records or clinical outcomes are presented."
      }
    ],
    "flow": [
      "Visit request",
      "Patient sign-in",
      "Appointment state",
      "Administration & retries"
    ],
    "imageKind": "screenshot",
    "imageCaption": "Application screenshot"
  },
  {
    "id": "meme-coin-lab",
    "resultSummary": "The prototype passed documented backend and interface checks, including a local scheduler run. Publication remains in draft mode.",
    "explainer": "assets/explainer-meme-coin-lab.mp4",
    "explainerPoster": "assets/explainer-meme-coin-lab-poster.webp",
    "title": "Meme Coin Lab",
    "shortTitle": "Meme Coin Lab",
    "category": "automation",
    "year": "2026",
    "status": "Research and concept preparation",
    "technologies": [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Python",
      "SQLite",
      "Supabase",
      "n8n"
    ],
    "summary": "A trend research system that gathers public-source evidence, explains deterministic scores and prepares fictional coin concepts and artwork packages.",
    "features": [
      "Public-source evidence and topic deduplication",
      "Versioned heuristic scoring with missing-data coverage",
      "Read-only public headlines and fictional concept cards",
      "Original artwork and protected draft export"
    ],
    "note": "Research and draft preparation only. Concepts are fictional; scores do not predict token returns. Mainnet publishing and paid integrations are outside the implemented workflow. The source repository is private.",
    "source": null,
    "demo": null,
    "discipline": "Data Pipelines & Creative Tools",
    "image": "assets/meme-cover.webp",
    "mediaWidth": 1536,
    "mediaHeight": 1024,
    "imageSmall": "assets/meme-cover-small.webp",
    "imageWidth": 1536,
    "imageSmallWidth": 640,
    "imageAlt": "AI-generated concept illustration for Meme Coin Lab, not an application screenshot",
    "imageCaption": "AI-generated concept illustration",
    "color": "#e8e0ed",
    "evidence": null,
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Explore emerging internet topics without confusing duplicated stories, missing measurements or fictional concepts with genuine evidence."
      },
      {
        "heading": "Project work",
        "text": "The lab normalizes public headlines and observations, groups related topics, preserves source history and computes transparent heuristic scores with separate coverage. Public news and fictional concept views stay read-only, while owner-only preparation creates draft fields, artwork and a launch package."
      },
      {
        "heading": "Architecture",
        "text": "A Next.js interface sits above a local Node worker and isolated Python collectors. SQLite keeps the authoritative evidence and run history, with idempotent Supabase synchronization. Scheduling, cancellation generations and quotas bound repeated work. A separate cloud Selenium job supplies a sanitized public headline snapshot."
      },
      {
        "heading": "Results and limits",
        "text": "The documented delivery includes backend, collector-boundary, UI and access-isolation checks, plus a real local scheduler interval test. Scores represent research interest rather than predicted returns. Default mode prepares drafts only; no mainnet publication or completed live mint is claimed. Some shared n8n runtime checks remained blocked by database contention."
      }
    ],
    "paragraphs": [
      "Explore emerging internet topics without confusing duplicated stories, missing measurements or fictional concepts with genuine evidence.",
      "The lab normalizes public headlines and observations, groups related topics, preserves source history and computes transparent heuristic scores with separate coverage. Public news and fictional concept views stay read-only, while owner-only preparation creates draft fields, artwork and a launch package.",
      "A Next.js interface sits above a local Node worker and isolated Python collectors. SQLite keeps the authoritative evidence and run history, with idempotent Supabase synchronization. Scheduling, cancellation generations and quotas bound repeated work. A separate cloud Selenium job supplies a sanitized public headline snapshot.",
      "The documented delivery includes backend, collector-boundary, UI and access-isolation checks, plus a real local scheduler interval test. Scores represent research interest rather than predicted returns. Default mode prepares drafts only; no mainnet publication or completed live mint is claimed. Some shared n8n runtime checks remained blocked by database contention."
    ],
    "flow": [
      "Public evidence",
      "Topic deduplication",
      "Scores & coverage",
      "Fictional drafts"
    ],
    "imageKind": "concept"
  },
  {
    "id": "forex-demo",
    "resultSummary": "The repository records 25 chart, status, and viewport checks. Models are evaluated against baselines in a demo environment.",
    "explainer": "assets/explainer-forex-demo.mp4",
    "explainerPoster": "assets/explainer-forex-demo-poster.webp",
    "title": "Forex Demo Research Platform",
    "shortTitle": "Forex Demo",
    "category": "automation",
    "year": "2026",
    "status": "Demo-only research",
    "technologies": [
      "Python",
      "React",
      "Vite",
      "MetaTrader 5",
      "Supabase",
      "n8n"
    ],
    "summary": "A demo-only market research workspace combining broker charts, explainable signal history and guarded local execution controls.",
    "features": [
      "Ten-market, five-timeframe chart workspace",
      "Keyboard chart zoom, pan and latest-view controls",
      "Stale-data labels and rejection explanations",
      "Chronological research screens with constant baselines"
    ],
    "note": "Demo account research only. Private owner dashboard; market data can become stale when the local bridge is offline. No demonstrated trading edge. The source repository is private.",
    "source": null,
    "demo": null,
    "discipline": "Research Systems & Automation",
    "image": "assets/forex-cover.webp",
    "mediaWidth": 1536,
    "mediaHeight": 1024,
    "imageSmall": "assets/forex-cover-small.webp",
    "imageWidth": 1536,
    "imageSmallWidth": 640,
    "imageAlt": "AI-generated concept illustration for Forex Demo Research Platform, not an application screenshot",
    "imageCaption": "AI-generated concept illustration",
    "color": "#d9dfe4",
    "evidence": null,
    "caseStudy": [
      {
        "heading": "The problem",
        "text": "Bring charts, research signals, news and execution status into one clear workspace while making stale information and blocked actions visible."
      },
      {
        "heading": "Project work",
        "text": "The platform includes a ten-market watchlist, five chart timeframes, searchable instruments, chart navigation and an eight-hour decision history. Directional setups that fail a check remain visible with their rejection reason, and research commentary remains advisory."
      },
      {
        "heading": "Architecture",
        "text": "A React/Vite dashboard reads authenticated Supabase records. Local Python services collect MetaTrader 5 data and handle demo requests; n8n supports the news pipeline. Durable account-bound limits, fresh-data checks and broker reconciliation guard the demo executor."
      },
      {
        "heading": "Results and limits",
        "text": "The repository documents a production build and 25 chart/status/viewport checks, including desktop and mobile browser checks. Separate chronological model reviews compare probability screens with constant baselines; no model is approved to authorize orders. Charts depend on the local workstation and broker connection. No profitable-strategy claim is made."
      }
    ],
    "paragraphs": [
      "Bring charts, research signals, news and execution status into one clear workspace while making stale information and blocked actions visible.",
      "The platform includes a ten-market watchlist, five chart timeframes, searchable instruments, chart navigation and an eight-hour decision history. Directional setups that fail a check remain visible with their rejection reason, and research commentary remains advisory.",
      "A React/Vite dashboard reads authenticated Supabase records. Local Python services collect MetaTrader 5 data and handle demo requests; n8n supports the news pipeline. Durable account-bound limits, fresh-data checks and broker reconciliation guard the demo executor.",
      "The repository documents a production build and 25 chart/status/viewport checks, including desktop and mobile browser checks. Separate chronological model reviews compare probability screens with constant baselines; no model is approved to authorize orders. Charts depend on the local workstation and broker connection. No profitable-strategy claim is made."
    ],
    "flow": [
      "Broker observations",
      "Freshness & risk checks",
      "Decision history",
      "Guarded demo controls"
    ],
    "imageKind": "concept"
  }
];
