/* Zero recruiter Explore, b2 data.
   Real: the GTM AI Engineer ladder (zero-curriculum zw-data.js, levels 1 to 10 with their scenario, company and tools),
   the first ten Business Analyst scenarios (zero-relief-v104/docs/scenarios-source.json, titles and briefs as written),
   the focus names (Zero staging published focuses), the level badges (zero-portfolio set 3).
   Prototype: the students are Zero's generated cast, their emails, places and progress are made up, and the ladders for
   Product Engineer, Data Scientist, Financial Analyst and Forward Deployed Engineer are written from each focus's own
   published categories and tools until the real scenario lists exist. No real learner data is on this page. */
window.ZX = (function () {
  const L = (co, title, brief, tools) => ({ co, title, brief, tools });
  const ladders = {
    'GTM AI Engineer': [
      L('spotify', 'Find where Spotify can raise prices next', 'Cleaned a raw pricing export with ten things wrong in it, modelled how far each market’s price can go, and brought one clear call, backed market by market.', ['claude', 'gsheets']),
      L('zendesk', 'Renewal risk agent', 'Built an agent that flags accounts about to churn and shows a CSM why each account is at risk.', ['claude', 'hubspot', 'n8n']),
      L('asana', 'Lead scoring model', 'Automated scoring, routing and handoffs so reps only work the leads that are ready.', ['claude', 'hubspot']),
      L('twilio', 'Enrichment pipeline', 'Built the enrichment waterfall reps use every day, so every account arrives with the fields sales needs.', ['clay', 'apollo', 'n8n']),
      L('okta', 'Meeting prep agent', 'Shipped an AI workflow that writes each rep a one page brief before every call.', ['claude', 'clay']),
      L('gusto', 'Outbound list builder', 'Owned an outbound problem start to finish: who to target, what to say, and the list that ships.', ['clay', 'apollo', 'instantly']),
      L('docusign', 'Lead routing rules', 'Rebuilt the routing rules behind hundreds of reps so no lead waits and none goes to the wrong team.', ['hubspot', 'n8n']),
      L('zoom', 'Pipeline health dashboard', 'Built the dashboard leadership reads every week, with the three numbers that move the forecast.', ['hubspot', 'gsheets']),
      L('datadog', 'Account research agent', 'Built the agent that researches every target account and tells the rep where to start.', ['claude', 'clay']),
      L('dropbox', 'Agent eval suite', 'Wrote the eval suite that decides whether a GTM agent is ready for real customers.', ['claude', 'n8n'])
    ],
    'Business Analyst': [
      L('notion', 'Find the leak in a signup funnel', 'Only 5.9% of visitors become accounts. Break the funnel into steps, find the one costing the most, and size what recovering it is worth.', ['gsheets', 'sql', 'claude']),
      L('spotify', 'Isolate an early-churn driver', 'Find the one behaviour in the first two weeks that predicts a user leaving, and prove it is the driver, not a symptom.', ['sql', 'gsheets', 'claude']),
      L('shopify', 'Price a support-ticket problem', 'Turn a pile of support tickets into one number the business can act on.', ['gsheets', 'claude']),
      L('netflix', 'Decompose a revenue slowdown', 'Split a revenue slowdown into price, volume and mix, and name the part that actually moved.', ['sql', 'excel', 'claude']),
      L('slack', 'Read an experiment and scope the rollout', 'Read an A/B test honestly and decide how far the winner should roll out.', ['sql', 'gsheets']),
      L('airbnb', 'Trace cancellations to a root cause', 'Trace host cancellations back to the one root cause worth fixing first.', ['sql', 'powerbi', 'claude']),
      L('amazon', 'Sequence a fix behind a pilot', 'Put a fulfillment fix behind a pilot, with the metric that decides whether it scales.', ['excel', 'sql']),
      L('microsoft', 'Design a retention KPI framework', 'Design the retention KPIs a product team will actually run the week on.', ['powerbi', 'sql', 'claude']),
      L('canva', 'Price a new tier against cannibalization', 'Price a new tier and show how much of it comes from customers who would have paid more.', ['excel', 'claude']),
      L('meta', 'Untangle blended KPIs', 'Pull apart KPIs that blend two audiences and show what each one is really doing.', ['sql', 'python', 'claude'])
    ],
    'Product Engineer': [
      L('linear', 'Ship an AI triage button', 'Added a one click triage that labels and routes new issues, measured on how often people keep its labels.', ['claude', 'supabase', 'vercel']),
      L('notion', 'Prototype a feature in a day', 'Turned a customer complaint into a working prototype users could try the same day.', ['claude', 'vercel', 'figma']),
      L('stripe', 'Fix a checkout that leaks revenue', 'Found where trials fail to convert at checkout and shipped the fix behind a flag.', ['stripe', 'supabase']),
      L('loom', 'Build the sharing flow end to end', 'Built a share flow from the database to the button, with analytics on every step.', ['supabase', 'vercel', 'github']),
      L('figma', 'Run an A/B test on onboarding', 'Shipped two onboarding versions and read the result without fooling yourself.', ['mixpanel', 'vercel']),
      L('webflow', 'Cut page load time in half', 'Found the three slowest things on the page and cut load time from 3.8s to 1.7s.', ['vercel', 'github']),
      L('intercom', 'Add RAG answers to a help widget', 'Gave a help widget answers grounded in the real docs, with a source on every reply.', ['claude', 'openai', 'supabase']),
      L('shopify', 'Launch usage based pricing', 'Wired metered billing so customers pay for what they use, and support can explain every bill.', ['stripe', 'supabase']),
      L('discord', 'Make a feature survive a traffic spike', 'Load tested a new feature and fixed what broke before launch day did.', ['github', 'vercel']),
      L('openai', 'Own a feature from idea to metrics', 'Took one feature from the first interview to the dashboard that proves it worked.', ['claude', 'mixpanel', 'vercel'])
    ],
    'Data Scientist': [
      L('spotify', 'Read a playlist experiment', 'Analysed an A/B test on playlist covers and said plainly what it can and cannot prove.', ['python', 'pandas']),
      L('duolingo', 'Predict who stops after day 3', 'Built a model that flags learners likely to quit after day three, and the reasons behind each flag.', ['python', 'scikitlearn', 'pandas']),
      L('uber', 'Forecast weekend demand', 'Forecast rider demand by hour for one city and showed where the forecast is weakest.', ['python', 'pandas']),
      L('airbnb', 'Spot pricing anomalies', 'Found listings priced far outside their market and split real outliers from data errors.', ['python', 'sql']),
      L('netflix', 'Score titles for a new market', 'Ranked catalogue titles for a new market launch with a model the content team could question.', ['python', 'scikitlearn']),
      L('reddit', 'Classify posts with an LLM', 'Labelled 20,000 posts with an LLM and measured where it disagrees with people.', ['python', 'openai']),
      L('instacart', 'Find the true driver of basket size', 'Separated what actually grows basket size from what only travels with it.', ['python', 'pandas', 'sql']),
      L('doordash', 'Detect delivery delays early', 'Built an early warning for late deliveries that dispatch can act on in time.', ['python', 'pytorch']),
      L('stripe', 'Model fraud without blocking good buyers', 'Tuned a fraud model on what a blocked good customer really costs.', ['python', 'scikitlearn']),
      L('openai', 'Put a model in production', 'Shipped a model with monitoring, so it is clear the day it starts to drift.', ['python', 'databricks'])
    ],
    'Financial Analyst': [
      L('netflix', 'Build a three statement model', 'Built a linked three statement model from public filings that balances.', ['gsheets', 'claude']),
      L('spotify', 'Price a family plan', 'Worked out what a family plan does to revenue per user and to churn.', ['gsheets', 'claude']),
      L('uber', 'Unit economics of one trip', 'Took one trip apart from fare to contribution margin, city by city.', ['excel', 'claude']),
      L('airbnb', 'Explain last quarter’s variance', 'Explained why last quarter missed plan in one page a CFO can read.', ['excel', 'powerbi']),
      L('shopify', 'Forecast merchant revenue', 'Forecast merchant revenue for the next four quarters with the assumptions in plain view.', ['python', 'pandas', 'gsheets']),
      L('stripe', 'Size a new market', 'Sized a new market top down and bottom up, and showed where the two disagree.', ['gsheets', 'claude']),
      L('tesla', 'Decide build or buy', 'Compared building a part in house with buying it, on cash, risk and time.', ['excel', 'claude']),
      L('amazon', 'Allocate capital across three bets', 'Ranked three investment bets on return and risk and argued for one.', ['excel', 'python']),
      L('robinhood', 'Stress test a revenue line', 'Stress tested interest income against three rate paths.', ['python', 'streamlit']),
      L('google', 'Run the quarterly close review', 'Led a quarterly review: the numbers, the story and the asks.', ['gsheets', 'powerbi', 'claude'])
    ],
    'Forward Deployed Engineer': [
      L('zendesk', 'Map a customer’s workflow', 'Sat with a support team, mapped the workflow, and named where an agent would save the most time.', ['claude', 'figma']),
      L('intercom', 'Demo an agent on real tickets', 'Built a working prototype that answers a customer’s own tickets, ready for their team to try.', ['claude', 'python']),
      L('okta', 'Pass a security review', 'Took an AI system through a customer’s security review: data paths, access and logs.', ['python', 'supabase']),
      L('datadog', 'Make an agent you can debug', 'Added traces and evals so every wrong answer can be found and explained.', ['python', 'langchain']),
      L('salesforce', 'Connect an agent to a CRM', 'Wired an agent into a customer’s CRM so it reads and writes the records it needs.', ['python', 'salesforce']),
      L('stripe', 'Deploy inside the customer’s cloud', 'Shipped the system into the customer’s own cloud account, where their data has to stay.', ['python', 'amazonaws']),
      L('coinbase', 'Add guardrails to a money agent', 'Put limits and checks on an agent that touches money, with a human on every edge case.', ['python', 'claude']),
      L('atlassian', 'Present the pilot to executives', 'Presented the pilot results to the customer’s leadership and asked for the rollout.', ['gslides', 'claude']),
      L('anthropic', 'Scale from one team to five', 'Took a working pilot from one team to five without breaking the first one.', ['python', 'claude']),
      L('openai', 'Lead a deployment end to end', 'Ran a deployment from kickoff to signed rollout, owning every step.', ['python', 'claude'])
    ]
  };


  /* Real, from zero-curriculum zw-data.js: what each GTM level pays, how many roles are open by then, what the manager wants
     to see, and the three things the learner showed. */
  const GTM = [["$58k",10,"Clear messages and quick follow ups",["Cleaned a raw pricing export with ten things wrong in it","Modelled how far each market’s price can go","Brought Eryn one clear call, backed market by market"]],["$86k",25,"Updates your manager can forward, and good questions",["Built an agent that flags accounts about to churn","Showed a CSM why each account is at risk","Asked clear questions, then made the small calls yourself"]],["$98k",50,"A plan with a test behind it",["Scored leads so reps call the best ones first","Tested the model on real past leads before shipping","Tied the score to pipeline, not clicks"]],["$114k",59,"Tools that hold up on real, messy data",["Built a pipeline that fills in missing lead data","Handled the mess: duplicates, bad emails, no company","Wrote it up so leadership got it without a call"]],["$121k",66,"AI output you would put your name on",["Built an agent that preps a rep before every call","Checked every fact it writes against the source","Shipped early, then improved it from rep feedback"]],["$123k",72,"Calls you made yourself, and why",["Built target lists from real signals, not guesses","Chose who not to email, and said why","Owned the result: reply rate, before and after"]],["$123k",78,"Every edge case covered on the first pass",["Designed routing rules for a large sales team","Covered every case: territories, leave, no match","Got sales ops to sign off on the first pass"]],["$139k",83,"The five numbers that matter, nothing else",["Built the dashboard leadership checks every Monday","Picked the five numbers that matter and cut the rest","Flagged a risk before anyone asked"]],["$170k",90,"Agents that are right, checked against the source",["Built an agent that writes the three things a rep needs before a call","Shipped AI output you would put your name on","Explained the system to someone new in two minutes"]],["$172k",99,"A bar other people build to",["Wrote the tests that catch a sales agent before it goes wrong","Set the bar other people build to","Brought the next project before anyone asked"]]];
  ladders['GTM AI Engineer'].forEach((s, i) => { s.pay = GTM[i][0]; s.roles = GTM[i][1]; s.want = GTM[i][2]; s.showed = GTM[i][3]; });

  /* Real: the first eight concepts in each focus's published map (Zero staging). */
  const CONCEPTS = {"Product Engineer": ["LLM Orchestration & RAG", "Prompt Engineering", "Rapid Prototyping", "Product Discovery", "Product Analytics", "A/B Testing", "Continuous Delivery & Feature Flags", "Full-Stack Architecture"], "Forward Deployed Engineer": ["Agentic Orchestration", "Requirement Gathering", "Retrieval-Augmented Generation (RAG)", "LLM Evaluation & Benchmarking", "AI Guardrails", "API Integration", "Prompt Engineering", "LLM Observability"], "Data Scientist": ["Large Language Models (LLMs)", "A/B Testing", "Statistical Significance", "Feature Engineering", "Model Evaluation Metrics", "Exploratory Data Analysis (EDA)", "Retrieval-Augmented Generation (RAG)", "Time Series Forecasting"], "Business Analyst": ["SQL Joins & Aggregations", "Agentic Workflow Design", "LLM Integration for BI", "User Story Creation", "Acceptance Criteria", "As-Is Process Mapping", "KPI Definition", "Semantic Layer Architecture"], "Financial Analyst": ["Three-Statement Modeling", "Discounted Cash Flow (DCF) Valuation", "Scenario & Sensitivity Analysis", "Unit Economics (LTV/CAC)", "Cash Flow Forecasting", "AI-Assisted Analysis & Verification", "AI Document Extraction", "Variance Analysis"], "GTM AI Engineer": ["AI Agents in Revenue Workflows", "Data Enrichment Waterfall", "Intent Signals", "AI Personalization", "Ideal Customer Profile (ICP)", "Cold Email Deliverability", "CRM Data Modeling", "Lead Scoring"]};
  const STAGES = ['Kickoff', 'Plan', 'Build', 'Present', 'Feedback'];

  /* What onboarding takes in, per student (the fields of zero-onboarding BoardProfile): student or working, school,
     degree, graduation, employer and title, years, past work, target role, other roles, company type, work mode,
     job type, timeline, where they live and where they want to be, what pulls them, strengths. Prototype values. */
  const O = {
    'Avery Brooks': { kind:'Working professional', school:'University of Texas at Austin', studied:'BBA, Marketing', grad:2022, employer:'Bazaarvoice', title:'Sales Development Representative', years:'3 years', past:['SDR at Bazaarvoice, 2023 to now','Marketing intern at Indeed, summer 2021'], related:['Revenue Operations Analyst','Growth Engineer'], company:'Series B to D startups', mode:'Hybrid', job:'Full time', timeline:'Within 3 months', next:'Austin or remote', pull:'Building the machine instead of working the phones', strengths:'Clay tables, writing that gets replies', langs:'English, Spanish', hours:9, streak:21, joined:'Aug 2026', rem:'$95k to $115k', auth:'US citizen' },
    'Diego Alvarez': { kind:'Working professional', school:'Florida International University', studied:'BS, Finance', grad:2021, employer:'Ryder', title:'Operations Analyst', years:'4 years', past:['Operations Analyst at Ryder, 2022 to now','Finance intern at Carnival, 2020'], related:['Product Analyst','Strategy Analyst'], company:'Big tech and late stage', mode:'Hybrid', job:'Full time', timeline:'Within 1 month', next:'Miami or New York', pull:'Answering the question behind the question', strengths:'SQL, sizing a problem in one number', langs:'English, Spanish', hours:11, streak:34, joined:'Jul 2026', rem:'$90k to $110k', auth:'US citizen' },
    'Elena Petrova': { kind:'Graduate', school:'University of Washington', studied:'MS, Statistics', grad:2026, employer:'', title:'', years:'Under 1 year', past:['Research assistant, UW Statistics, 2025 to 2026','Data science intern at Zillow, summer 2025'], related:['Machine Learning Engineer','Data Analyst'], company:'Any size, strong data team', mode:'On site', job:'Full time', timeline:'Now', next:'Seattle or San Francisco', pull:'Models that people actually trust', strengths:'Experiment design, Python', langs:'English, Russian', hours:16, streak:12, joined:'Sep 2026', rem:'$110k to $130k', auth:'F-1 OPT, STEM' },
    'Esther Kim': { kind:'Working professional', school:'UC Berkeley', studied:'BA, Computer Science', grad:2023, employer:'Brex', title:'Software Engineer', years:'2 years', past:['Software Engineer at Brex, 2023 to now','Frontend intern at Gusto, summer 2022'], related:['Full Stack Engineer','AI Engineer'], company:'Seed to Series B', mode:'On site', job:'Full time', timeline:'Within 3 months', next:'San Francisco', pull:'Owning a feature from the customer call to the metric', strengths:'Next.js, shipping fast', langs:'English, Korean', hours:10, streak:18, joined:'Aug 2026', rem:'$150k to $180k', auth:'US citizen' },
    'Ethan Walsh': { kind:'Working professional', school:'Northeastern University', studied:'BS, Computer Engineering', grad:2022, employer:'Accenture', title:'Technology Consultant', years:'3 years', past:['Technology Consultant at Accenture, 2022 to now','Co-op at Wayfair, 2021'], related:['Solutions Engineer','AI Engineer'], company:'AI labs and AI startups', mode:'Hybrid', job:'Full time', timeline:'Within 6 months', next:'New York', pull:'Being in the room when the customer says yes', strengths:'Client calls, Python', langs:'English', hours:7, streak:6, joined:'Oct 2026', rem:'$140k to $170k', auth:'US citizen' },
    'Ian Mitchell': { kind:'Student', school:'University of Illinois Chicago', studied:'BS, Information and Decision Sciences', grad:2027, employer:'', title:'', years:'Internships only', past:['Sales intern at Sprout Social, summer 2026'], related:['Business Development Representative','Marketing Operations'], company:'Fast growing startups', mode:'Hybrid', job:'Internship, then full time', timeline:'Summer 2027', next:'Chicago', pull:'Seeing my work show up in pipeline', strengths:'HubSpot, cold outreach', langs:'English', hours:6, streak:9, joined:'Oct 2026', rem:'$60k to $75k', auth:'US citizen' },
    'Jay Novak': { kind:'Working professional', school:'Boston College', studied:'BS, Accounting', grad:2023, employer:'PwC', title:'Audit Associate', years:'2 years', past:['Audit Associate at PwC, 2023 to now','Finance intern at Wayfair, summer 2022'], related:['FP&A Analyst','Corporate Development Analyst'], company:'Late stage tech', mode:'Hybrid', job:'Full time', timeline:'Within 3 months', next:'Boston or New York', pull:'Moving from checking numbers to making the call', strengths:'Excel models, variance analysis', langs:'English, Czech', hours:8, streak:15, joined:'Sep 2026', rem:'$95k to $115k', auth:'US citizen' },
    'Jenna Lawson': { kind:'Graduate', school:'University of Toronto', studied:'BCom, Management', grad:2026, employer:'', title:'', years:'Under 1 year', past:['Analyst intern at Shopify, summer 2025','Student consultant, Rotman case club'], related:['Operations Analyst','Product Analyst'], company:'Mid size tech', mode:'Hybrid', job:'Full time', timeline:'Now', next:'Toronto', pull:'Making a messy problem simple', strengths:'Excel, stakeholder interviews', langs:'English, French', hours:14, streak:27, joined:'Sep 2026', rem:'CA$70k to CA$85k', auth:'Canadian citizen' },
    'Jessica Tran': { kind:'Working professional', school:'UCLA', studied:'BS, Cognitive Science', grad:2021, employer:'Snap', title:'Product Engineer', years:'4 years', past:['Product Engineer at Snap, 2022 to now','Software Engineer at Honey, 2021 to 2022'], related:['AI Engineer','Design Engineer'], company:'AI first product companies', mode:'Remote', job:'Full time', timeline:'Within 1 month', next:'Los Angeles or remote', pull:'Shipping AI features people use every day', strengths:'Product sense, React, evals', langs:'English, Vietnamese', hours:12, streak:41, joined:'Jun 2026', rem:'$170k to $200k', auth:'US citizen' },
    'Marcus Reed': { kind:'Working professional', school:'Colorado School of Mines', studied:'MS, Data Science', grad:2023, employer:'Western Union', title:'Data Analyst', years:'3 years', past:['Data Analyst at Western Union, 2023 to now','Analytics intern at Ibotta, 2022'], related:['Data Scientist','Analytics Engineer'], company:'Fintech and marketplaces', mode:'Remote', job:'Full time', timeline:'Within 3 months', next:'Denver or remote', pull:'Getting a model out of the notebook and into the product', strengths:'Feature engineering, SQL', langs:'English', hours:9, streak:11, joined:'Jul 2026', rem:'$130k to $155k', auth:'US citizen' },
    'Maya Reyes': { kind:'Working professional', school:'University of Texas at Austin', studied:'BS, Economics', grad:2022, employer:'Oracle', title:'Business Development Representative', years:'3 years', past:['BDR at Oracle, 2022 to now','Growth intern at Bumble, summer 2021'], related:['Revenue Operations','Growth Engineer'], company:'Series B to D startups', mode:'Hybrid', job:'Full time', timeline:'Within 1 month', next:'Austin', pull:'Agents that do the busywork so reps can sell', strengths:'Clay, n8n, writing evals', langs:'English, Spanish', hours:13, streak:52, joined:'May 2026', rem:'$120k to $140k', auth:'US citizen' },
    'Nadeem Qureshi': { kind:'Working professional', school:'Imperial College London', studied:'MEng, Computing', grad:2021, employer:'Deloitte', title:'Senior Consultant, AI', years:'5 years', past:['Senior Consultant, AI at Deloitte, 2023 to now','Software Engineer at Ocado, 2021 to 2023'], related:['Solutions Architect','AI Engineer'], company:'AI labs', mode:'Hybrid', job:'Full time', timeline:'Within 3 months', next:'London or Dubai', pull:'Agents that pass a bank’s security review', strengths:'Security reviews, Python, client trust', langs:'English, Urdu, Arabic', hours:8, streak:19, joined:'Jul 2026', rem:'£95k to £120k', auth:'UK citizen' },
    'Navi Sandhu': { kind:'Student', school:'University of British Columbia', studied:'BSc, Computer Science', grad:2027, employer:'', title:'', years:'Internships only', past:['Software intern at Clio, summer 2026'], related:['Full Stack Engineer','Frontend Engineer'], company:'Startups', mode:'On site', job:'Internship', timeline:'Summer 2027', next:'Vancouver or San Francisco', pull:'Building things people open every day', strengths:'TypeScript, hackathons', langs:'English, Punjabi', hours:5, streak:4, joined:'Nov 2026', rem:'CA$30 to CA$40 an hour', auth:'Canadian citizen' },
    'Noa Cohen': { kind:'Graduate', school:'NYU', studied:'BA, Economics and Data Science', grad:2026, employer:'', title:'', years:'Under 1 year', past:['Data intern at Squarespace, summer 2025','Teaching assistant, Intro to Statistics'], related:['Data Analyst','Product Analyst'], company:'Consumer tech', mode:'On site', job:'Full time', timeline:'Now', next:'New York', pull:'Finding the story the numbers are hiding', strengths:'Pandas, data visualisation', langs:'English, Hebrew', hours:15, streak:8, joined:'Oct 2026', rem:'$85k to $100k', auth:'US citizen' },
    'Nora Bennett': { kind:'Working professional', school:'University of Oregon', studied:'BS, Economics', grad:2019, employer:'Nike', title:'Business Analyst', years:'6 years', past:['Business Analyst at Nike, 2021 to now','Analyst at Columbia Sportswear, 2019 to 2021'], related:['Product Manager','Strategy Manager'], company:'Big tech', mode:'Remote', job:'Full time', timeline:'Within 6 months', next:'Portland or remote', pull:'Owning the decision, not only the deck', strengths:'KPI design, executive writing', langs:'English', hours:10, streak:63, joined:'Apr 2026', rem:'$135k to $155k', auth:'US citizen' },
    'Priya Raman': { kind:'Working professional', school:'Rutgers University', studied:'BS, Finance and Economics', grad:2020, employer:'JPMorgan Chase', title:'Financial Analyst', years:'5 years', past:['Financial Analyst at JPMorgan Chase, 2021 to now','Analyst at Prudential, 2020 to 2021'], related:['FP&A Manager','Investment Analyst'], company:'Fintech', mode:'Hybrid', job:'Full time', timeline:'Within 3 months', next:'New York', pull:'Models that change a decision', strengths:'Forecasting, Python', langs:'English, Tamil, Hindi', hours:9, streak:30, joined:'Jun 2026', rem:'$120k to $145k', auth:'US citizen' }
  };
  const RATE = ['Exceeds expectations', 'Meets expectations'];
  // name, face, email, place, focus, looking for, level, stage now, stages, status, active, ratings seed
  const S = [
    ['Avery Brooks', 'avery.webp', 'avery.brooks@gmail.com', 'Austin, TX', 'GTM AI Engineer', 'GTM Engineer', 7, 2, 4, 'Open to work', '12 min ago'],
    ['Diego Alvarez', 'diego.jpg', 'diego.alvarez.ba@outlook.com', 'Miami, FL', 'Business Analyst', 'Business Analyst, Growth', 9, 3, 5, 'Interviewing', '1 h ago'],
    ['Elena Petrova', 'elena.jpg', 'elena.petrova@gmail.com', 'Seattle, WA', 'Data Scientist', 'Data Scientist', 5, 1, 4, 'Open to work', '3 h ago'],
    ['Esther Kim', 'esther.webp', 'estherkim.dev@gmail.com', 'San Francisco, CA', 'Product Engineer', 'Product Engineer', 6, 4, 5, 'Open to work', '25 min ago'],
    ['Ethan Walsh', 'ethan.jpg', 'ethan.walsh@icloud.com', 'New York, NY', 'Forward Deployed Engineer', 'Forward Deployed Engineer', 4, 2, 5, 'Open to work', 'Yesterday'],
    ['Ian Mitchell', 'ian.webp', 'ian.mitchell.gtm@gmail.com', 'Chicago, IL', 'GTM AI Engineer', 'Sales Development Representative', 3, 3, 4, 'Open to work', '2 h ago'],
    ['Jay Novak', 'jay.webp', 'jay.novak@outlook.com', 'Boston, MA', 'Financial Analyst', 'Financial Analyst', 5, 2, 4, 'Interviewing', '40 min ago'],
    ['Jenna Lawson', 'jenna.webp', 'jenna.lawson@gmail.com', 'Toronto, ON', 'Business Analyst', 'Junior Business Analyst', 4, 1, 5, 'Open to work', '5 h ago'],
    ['Jessica Tran', 'jessica.webp', 'jessica.tran.builds@gmail.com', 'Los Angeles, CA', 'Product Engineer', 'Product Engineer, AI', 8, 2, 5, 'Interviewing', '8 min ago'],
    ['Marcus Reed', 'marcus.jpg', 'marcus.reed@gmail.com', 'Denver, CO', 'Data Scientist', 'Machine Learning Engineer', 7, 3, 4, 'Open to work', '2 days ago'],
    ['Maya Reyes', 'maya.jpg', 'maya.reyes@gmail.com', 'Austin, TX', 'GTM AI Engineer', 'GTM AI Engineer', 8, 1, 4, 'Interviewing', 'Just now'],
    ['Nadeem Qureshi', 'nadeem.webp', 'nadeem.qureshi@outlook.com', 'London, UK', 'Forward Deployed Engineer', 'Forward Deployed Engineer', 7, 4, 5, 'Open to work', '1 h ago'],
    ['Navi Sandhu', 'navi.webp', 'navi.sandhu@gmail.com', 'Vancouver, BC', 'Product Engineer', 'Junior Product Engineer', 2, 2, 5, 'Open to work', '4 h ago'],
    ['Noa Cohen', 'noa.webp', 'noa.cohen.data@gmail.com', 'Brooklyn, NY', 'Data Scientist', 'Data Analyst', 3, 2, 4, 'Open to work', 'Yesterday'],
    ['Nora Bennett', 'nora.jpg', 'nora.bennett@icloud.com', 'Portland, OR', 'Business Analyst', 'Senior Business Analyst', 10, 3, 5, 'Interviewing', '15 min ago'],
    ['Priya Raman', 'priya.jpg', 'priya.raman@gmail.com', 'Jersey City, NJ', 'Financial Analyst', 'Financial Analyst, FP&A', 9, 2, 4, 'Open to work', '30 min ago']
  ];
  const BIO = {
    'GTM AI Engineer': 'I build the systems sales teams run on: the list, the routing, the agent that preps the call. I judge my work by pipeline, not by how clever the workflow looks.',
    'Business Analyst': 'I start at the decision and work backwards. Give me a messy question and I will come back with one number, the reason behind it and what to do on Monday.',
    'Product Engineer': 'I ship features end to end, from the first customer call to the dashboard that proves it worked. AI is part of the toolkit, not the point.',
    'Data Scientist': 'I like questions where the obvious answer is wrong. I model carefully, say what the data cannot prove, and keep the result readable for the people who act on it.',
    'Financial Analyst': 'I build models people can follow. Every assumption sits in plain view, so the conversation is about the business, not the spreadsheet.',
    'Forward Deployed Engineer': 'I sit with the customer, find the workflow worth automating, and stay until the agent is live and their security team is happy.'
  };
  const mins = [12, 22, 9, 31, 16, 27, 19, 24, 14, 33];
  const people = S.map((r, i) => {
    const [name, face, email, place, focus, want, level, stage, stages, status, active] = r;
    const lad = ladders[focus];
    const done = lad.slice(0, level - 1).map((p, j) => ({ ...p, rating: RATE[(i + j) % 3 === 0 ? 0 : 1], min: mins[(i + j) % mins.length] }));
    const now = lad[level - 1];
    const xp = level * 2380 + ((i * 787) % 1900);
    const tools = [...new Set(lad.slice(0, level).flatMap(p => p.tools))];
    const o = O[name], C = CONCEPTS[focus];
    const skills = C.map((c, j) => ({ name:c, pct: Math.max(8, Math.min(100, Math.round((level / 10) * 100 - j * 6 + ((i * 13 + j * 7) % 17)))) })).sort((a, b) => b.pct - a.pct);
    done.forEach((d, j) => { d.learned = d.showed || ['Practised ' + C[j % C.length] + ' on a real brief', 'Practised ' + C[(j + 3) % C.length] + ', reviewed by the manager']; d.when = j; });
    const avg = done.length ? done.filter(d => d.rating.startsWith('Exceeds')).length / done.length : 0;
    return { id: i + 1, name, first: name.split(' ')[0], face: 'img/face/' + face, email, place, focus, want, level, stage, stages, status, active, done, now, next: lad[level] || null, xp, tools, bio: BIO[focus], o, skills, exceeds: Math.round(avg * 100), stageNames: STAGES.slice(0, stages) };
  });
  return { people, ladders, STAGES };
})();
