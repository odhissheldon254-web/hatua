# Hatua — Junior School Maths, step by step

An interactive platform for **Grade 7 and Grade 8 Mathematics** (Kenya CBC, Junior School). It follows the KICD curriculum designs (2024), with every sub-strand of all five strands: Numbers, Algebra, Measurements, Geometry, and Data Handling & Probability.

Learners **learn** a topic, **practise** with instant feedback, then sit **assessments** where they must **show their working**. A built-in working checker tests every line of working and points to the exact step with a mistake.

## Features
- 34 topics (18 in Grade 7, 16 in Grade 8). Each has a lesson with worked examples and 151 question generators, so questions never run out.
- Every answer and every model solution is computed by code, never typed by hand.
- Working checker: exact fractions, mixed numbers, decimals, percentages, units and unit conversions, π, square roots, balanced equations, simultaneous equations, inequalities (including sign reversal) and algebraic simplification.
- Topic assessments (8 questions) and a mixed test per grade. Working is required for every question, and drafts autosave.
- Sketch pad for constructions and diagrams.
- Results with line-by-line working checks and model working; print or save as PDF.
- Learners download a report file and send it to their teacher. The teacher page re-marks every answer by regenerating each question from its seed, so edited scores and injected content in a file have no effect. Teachers award method marks and export class results as CSV.
- Works offline once loaded. No accounts, no server, and all data stays in the browser.

## Run
Static site. Serve the folder with any web server, e.g. `python3 -m http.server`.

## Tests
```
node test/run.js 400
```
The test generates 400 questions from every generator and checks the following:
- every model step passes the working checker
- every stated answer passes its own marking rule
- deliberately wrong answers are rejected
- corrupted working lines are caught

## Not official
Hatua is an independent learning tool, not an official KICD or KNEC product. The mobile-money and postal tariff tables are samples for practice.
