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
- **Animated clips:** every topic has a short explainer (what you will learn, the key idea, a worked example played step by step), and every model answer has a “Play the steps” button. The phone's own voice reads it aloud, with captions. No video files, so it uses almost no data and works offline.
- **Accounts (optional):** teachers sign up with email and password, create classes and add learners. Learners sign in with a class code, username and 4-digit PIN (no email needed). Five wrong PINs lock the account for 15 minutes.
- **First mark, retries and average:** the first attempt at an assessment gives the first mark. Learners can then retry up to 5 times with new questions. The final mark is the average of all attempts. The database enforces the limit.
- **Teacher dashboard:** results per learner (first mark, attempts, average), every attempt's working, method marks and comments (learners see them), PIN resets, printable login slips and CSV export.
- Learners without an account can still practise. Their work stays in the browser, and they can send report files to a teacher.
- Works offline once loaded. Signed-in learners' attempts are sent when the phone is back online.

## Run
Static site. Serve the folder with any web server, e.g. `python3 -m http.server`.

While `js/config.js` is empty, Hatua runs in **test mode**: accounts work, but they are kept in this browser only.

## Connect the server (Supabase)
1. Create a Supabase project (free plan).
2. Open **SQL Editor**, paste all of `supabase/setup.sql` and run it. It is safe to run again later.
3. In **Authentication → Sign In / Providers**, keep Email on. For **Authentication → URL Configuration**, set the Site URL to the address of the site.
4. Copy the **Project URL** and the **publishable key** from **Project Settings → API Keys** into `js/config.js`. Never put the secret (service role) key in this repo.

How the data is protected: Row Level Security is on for every table with no policies, so nobody can read the tables directly. Every action goes through a database function that checks who is asking (a teacher only reaches their own classes, a learner only their own attempts).

## Tests
```
node test/run.js 400          # every generator (Maths, Science, challenge), model answers and the working checker
./test/sql-test.sh             # database rules on a throwaway Postgres in Docker
node test/plan-test.js         # study plan: timetable slots, weak-subject weighting, daily targets and carry-over
node test/e2e-plan.js <playwright-core> <url> <shots>   # study plan in a browser (test mode), a faked school week
node test/e2e-roles.js <playwright-core> <url> <shots>  # teacher and supervisor sign-up, class schools
node test/e2e-challenge.js <playwright-core> <url> <shots>  # challenge questions and Grade 8 Science
node test/e2e-taste.js <playwright-core> <url> <shots>  # free taste: 2 questions, 3 chances, everything else locked
node test/e2e.js <playwright-core path> http://127.0.0.1:8765/ <screenshot dir>   # browser test of accounts, retries, clips
```
The test generates 400 questions from every generator and checks the following:
- every model step passes the working checker
- every stated answer passes its own marking rule
- deliberately wrong answers are rejected
- corrupted working lines are caught

## Not official
Hatua is an independent learning tool, not an official KICD or KNEC product. The mobile-money and postal tariff tables are samples for practice.
