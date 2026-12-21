---
source: "Based on the Clarix implementation and saved evaluation results."
---

## What it is

Clarix is an AI study tutor for individual learners and educational institutions. Students can ask questions about their own notes and past papers, and the tutor uses that material to answer and show supporting sources. Teachers can also manage classroom resources and create quizzes for their students.

I co-built Clarix with two teammates. My work includes the document retrieval pipeline, classroom resources, evaluations and the Learn layer. The classroom was our starting point, and I have also implemented individual accounts with a personal library in development.

## How the tutor finds its answers

When a file is uploaded, Clarix extracts the text, using OCR for scanned pages when needed. Past papers are split by question so the tutor can retrieve complete questions. The text is indexed for search within the learner's library or classroom. The backend originally used Chroma Cloud. The current development version uses PostgreSQL with pgvector.

When the student asks a question, the tutor retrieves relevant passages and uses them to generate a response. The sources are shown beneath the answer, so the student can go back to the material. I wanted to understand how often the retrieval step actually finds the right information.

## Evaluating retrieval

I designed an evaluation set of 150 questions based on the textbook *Operating Systems: Three Easy Pieces*. I ran the retrieval comparisons on the 75-question development split, changing embedding models, chunk sizes and search methods. A combination of stronger embeddings, larger chunks and removing repeating page headers and footers improved Hit@5 from **55% to 77%**, and Recall@5 from **37% to 59%** on that split. Hit@5 measures how often the correct passage appears in the top five results. A later run with Qwen embeddings reached 88% Hit@5 and 69% Recall@5 on the same development split.

## The Learn layer

Searching the notes on every student message wastes time and money. I built and tested a router using Jev 1.14 that decides whether the tutor should skip retrieval, search all notes, or search specific files. A second model call selects the files when needed.

On 214 held-out messages, the router achieved **94.4% route accuracy**, with zero wrong skips and 12 out of 12 multi-file requests routed to exactly the right files. These results are from offline evaluations.

I wrote about the router's design, decision models and evaluation in [Clarix Learn Layer: Routing Before Retrieval](/blog/clarix-learn-layer/).

## Stack

React, Vite, Tailwind CSS, FastAPI, SQLAlchemy, PostgreSQL with pgvector on Supabase, PyMuPDF, OCR and OpenRouter. The app has been deployed through Vercel. Newer features are still being developed and tested.
