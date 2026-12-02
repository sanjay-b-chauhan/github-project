/* Zero recruiter Explore, b1 data.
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
    return { id: i + 1, name, first: name.split(' ')[0], face: 'img/face/' + face, email, place, focus, want, level, stage, stages, status, active, done, now, next: lad[level] || null, xp, tools, bio: BIO[focus] };
  });
  return { people, ladders };
})();
