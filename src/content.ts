export const contact = {
  phone: '+91-7676380790', tel: 'tel:+917676380790',
  email: 'pranathi.c.16@gmail.com',
  github: 'https://github.com/pranathi-a11y',
  linkedin: 'https://www.linkedin.com/in/pranathi-c-b074a030a/',
}
export type Project = { n: string; id: string; title: string; label: string; tone: string; summary: string[]; detail: string[]; stack: string[]; repo: string; cap: string }
export const projects: Project[] = [
  { n: '01', id: 'shadowmesh', title: 'ShadowMesh', label: 'Cybersecurity', tone: 'lav',
    cap: 'Somewhere, an attacker is very confident about a password file that does not exist.',
    summary: [
      'Most honeypots show every visitor the same fake machine, which is how attackers learn to recognise them. ShadowMesh is an SSH honeypot that changes what it shows.',
      'It runs on Cowrie in Docker. Session logs are cleaned up and grouped in Python, indexed in Elasticsearch and viewed in Kibana. An OpenRouter-backed layer generates bait files such as /etc/passwd and /etc/shadow, which are placed into the honeypot for the next session.',
      'I worked on the log pipeline, the bait integration and an attacker simulator that lets the whole loop be tested without waiting for real traffic. The reinforcement-learning part (PPO) is validated offline and does not drive the live system yet.'],
    detail: ['Session aggregation and normalisation run in Python ahead of Elasticsearch.', 'An adaptive bridge writes selected bait into the Cowrie filesystem for the following session.', 'First-pass Snort and YARA rules are generated from session summaries.'],
    stack: ['Python', 'Docker', 'Cowrie', 'Elasticsearch', 'OpenRouter', 'PPO'], repo: 'https://github.com/pranathi-a11y/shadowmesh' },
  { n: '02', id: 'compass', title: 'Student Compass', label: 'AI application', tone: 'sage',
    cap: 'Choose your class, unlock the skill tree. Fewer dragons, more documentation.',
    summary: [
      'Career advice usually arrives as a list of buzzwords. Student Compass takes a goal and turns it into a step-by-step roadmap.',
      'Behind it, three LLM agents (strategic, practical and technical) each produce a plan. The service compares their confidence scores and keeps the strongest one. It runs on FastAPI with a React frontend and uses the Gemini and Grok APIs.',
      'I built the agent orchestration and the API integrations, then spent a good amount of time on prompts and response testing so the roadmap comes back in the same structure every time.'],
    detail: ['Agent selection is based on confidence and quality scores rather than a fixed order.', 'Prompts were checked against real API responses so the roadmap fields stay predictable.'],
    stack: ['Python', 'FastAPI', 'React', 'Gemini API', 'Grok API'], repo: 'https://github.com/pranathi-a11y/student_compass_' },
  { n: '03', id: 'dental', title: 'Forensic Dental Analysis', label: 'Image processing', tone: 'blue',
    cap: 'Every case file starts with a clear image. This one starts with a deliberately damaged one.',
    summary: [
      'Dental X-rays are used to help identify people, and the images involved are not always in good shape. This Streamlit app walks an image through four stages: evidence, enhancement, analysis and report.',
      'It can simulate thermal, water and trauma damage to test the enhancement step, which adjusts contrast and sharpness. Analysis is property-based with confidence scores, and the report summarises image clarity and suitability as evidence.',
      'I built the workflow and the Pillow and NumPy image processing. Tooth findings in this version are simulated, so it is a workflow prototype and not a diagnostic tool.'],
    detail: ['Sample X-rays shown in the visual come from the repository.', 'Image library plus upload for JPG, JPEG and PNG files.'],
    stack: ['Python', 'Streamlit', 'Pillow', 'NumPy'], repo: 'https://github.com/pranathi-a11y/ai_project' },
  { n: '04', id: 'trustnet', title: 'TrustNet', label: 'Full-stack platform', tone: 'blush',
    cap: 'Trust, but verify. Here, an admin does the verifying.',
    summary: [
      'A platform where startup founders, builders, mentors and investors can find each other and work together.',
      'Verification is the central idea. Users submit documents such as a government ID or company registration, an admin approves or rejects them, and approval controls access to the dashboard.',
      'The backend covers JWT auth with refresh tokens, OAuth, 2FA, and modules for startups, communities, teams, messages and notifications. The frontend is React with Vite and Tailwind.'],
    detail: ['Document status moves from draft to pending to approved or rejected.', 'Express and Mongoose backend with an MVC plus service structure.', 'No automated test suite or CI yet, and frontend integration is not checked against every route.'],
    stack: ['React', 'Vite', 'Tailwind', 'Express', 'MongoDB'], repo: 'https://github.com/pranathi-a11y/TrustNet' },
]
// [name, note?, target section id?] — only skills with a verified connection get a note and link
export type Skill = [string, string?, string?]
export const skills: { label: string; group: string; items: Skill[] }[] = [
  { label: 'Languages I can speak to computers.', group: 'Languages', items: [
    ['Python', 'Backend and AI work in ShadowMesh, Student Compass and Forensic Dental Analysis.', 'projects'], ['Java'], ['TypeScript','Used for the React components in this portfolio.','top'], ['SQL'], ['C'],
    ['JavaScript', 'The language of TrustNet and the MERN-stack internship work.', 'experience'], ['HTML'], ['CSS']] },
  { label: 'The things running behind the scenes.', group: 'Frameworks & libraries', items: [
    ['FastAPI', 'The backend of Student Compass.', 'proj-compass'], ['React', 'Frontends of Student Compass and TrustNet.', 'proj-trustnet'],
    ['Node.js', 'Runs the TrustNet backend and the MERN stack at Crawl Crop India.', 'experience'], ['Express.js', 'The TrustNet API and the MERN stack at Crawl Crop India.', 'experience'],
    ['Streamlit', 'The interface of Forensic Dental Analysis.', 'proj-dental']] },
  { label: 'AI, APIs & other useful machinery.', group: 'AI & APIs', items: [
    ['LLM API Integration', 'Gemini and Grok in Student Compass, OpenRouter in ShadowMesh.', 'proj-compass'], ['Prompt Engineering', 'Prompts for the three Student Compass agents.', 'proj-compass'],
    ['AI Output Evaluation', 'Response testing so Student Compass roadmaps stay consistent.', 'proj-compass'], ['AI Response Validation', 'Structure checks on Student Compass output.', 'proj-compass'],
    ['Gemini API', 'One of the two model providers in Student Compass.', 'proj-compass'], ['Grok API', 'One of the two model providers in Student Compass.', 'proj-compass'],
    ['OpenRouter', 'Generates the bait files in ShadowMesh.', 'proj-shadowmesh'], ['REST APIs', 'Built and integrated during the Crawl Crop India internship.', 'experience']] },
  { label: 'Where the data lives.', group: 'Databases', items: [
    ['PostgreSQL'], ['MongoDB', 'TrustNet data layer and the MERN stack at Crawl Crop India.', 'proj-trustnet'], ['Elasticsearch', 'Stores ShadowMesh session telemetry, viewed through Kibana.', 'proj-shadowmesh']] },
  { label: 'Containers & keeping things organised.', group: 'Developer tools', items: [
    ['Git'], ['GitHub'], ['Docker', 'Containerises the Cowrie honeypot stack in ShadowMesh.', 'proj-shadowmesh'], ['Postman'], ['VS Code']] },
  { label: 'The fundamentals.', group: 'Core CS', items: [['Data Structures & Algorithms'], ['Object-Oriented Programming'], ['Teamwork','Worked with the development team at Crawl Crop India.','experience']] },
]
export const beyond = [
  { id: 'dance', t: 'Bharatanatyam', d: 'Rhythm, precision and a lot of remembered choreography. Everything lands on the beat, which turns out to be a useful habit.', note: 'counting beats, not sprints', tone: 'blush', cls: 'wide', g: 'M12 3c2 3 2 6 0 9-2-3-2-6 0-9zM4 12c3-1 6 0 8 3-3 1-6 0-8-3zM20 12c-3-1-6 0-8 3 3 1 6 0 8-3zM12 15v6' },
  { id: 'swim', t: 'Swimming', d: 'A different kind of reset from staring at a screen. Laps, breathing, no notifications.', note: 'no tabs open', tone: 'blue', cls: '', g: 'M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0' },
  { id: 'karate', t: 'Karate', d: 'Discipline and control, built from small repetitions.', note: 'the quiet kind of confidence', tone: 'lav', cls: '', g: 'M12 4a8 8 0 1 0 6 3' },
  { id: 'cr', t: 'Class Representative', d: 'During my engineering degree I was the link between classmates and faculty, which mostly meant passing things along and following up.', note: 'Subject: Re: Re: Reminder (again)', tone: 'peach', cls: 'wide', g: 'M4 18V8l8-4 8 4v10M9 18v-6h6v6' },
]


beyond.push(
  { id:'photo', t:'Photography', d:'I like finding a frame in the middle of an ordinary day.', note:'just one more shot', tone:'blue', cls:'wide', g:'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0' },
  { id:'edit', t:'Editing', d:'A small change in the crop or the light can change the whole mood.', note:'one last adjustment', tone:'blush', cls:'', g:'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4h4v4H8zM14 10h4v4h-4zM6 16h4v4H6z' }
)

const learning: Skill[] = ['PyTorch','Stable-Baselines3','Gymnasium','Deep Reinforcement Learning','PPO','Reward Design','Model Training & Evaluation'].map((name): Skill =>
  [name, 'Part of the offline reinforcement learning work in ShadowMesh.', 'proj-shadowmesh'])
skills.push(
  {group:'AI & ML',label:'Learning from sessions.',items:[...learning,['NumPy','Image processing for dental X-rays.','proj-dental']]},
  {group:'Full-stack & security',label:'From request to response.',items:[
    ['MERN Stack','Built backend features for a client application.','experience'],['Tailwind CSS','Styled the TrustNet frontend.','proj-trustnet'],['Framer Motion'],
    ['JWT','Token authentication in TrustNet.','proj-trustnet'],['OAuth','Sign-in integration for TrustNet.','proj-trustnet'],
    ['Frontend-Backend Integration','Connected REST endpoints to the client interface.','experience'],['Software Testing','Tested client application features.','experience'],['Debugging','Worked through issues with the development team.','experience'],
    ['Role-Based Access Control'],['Password Hashing'],['Request Validation'],['Error Handling'],['API Security'],['API Documentation']]},
  {group:'Cloud & deployment',label:'Getting it online.',items:[['AWS (basic)'],['Vercel','Hosts this portfolio.','top'],['CI/CD Pipelines']]}
)
