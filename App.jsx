import { useState, useEffect, useRef, useCallback } from "react";

// ─── COMPLETE EVENT DATA (74 events) ────────────────────────────────────────
const EVENTS = [
  { id:"accounting", name:"Accounting", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Fundamental accounting principles: financial statements, journal entries, the accounting cycle, and bookkeeping.",
    ka:[{a:"Journalizing & Posting",p:18},{a:"Account Classification",p:15},{a:"Financial Statements",p:20},{a:"Worksheet & Bank Reconciliation",p:15},{a:"Payroll & Depreciation",p:15},{a:"Ownership Types & Ethics",p:10},{a:"Systems",p:7}],
    topics:["Accounting equation","Debits and credits","Trial balance","Adjusting entries","Income statements","Balance sheets","Bank reconciliation","Payroll"],
    resources:[{t:"Accounting Coach",u:"https://www.accountingcoach.com"},{t:"Khan Academy Finance",u:"https://www.khanacademy.org/economics-finance-domain"}]},
  { id:"advanced-accounting", name:"Advanced Accounting", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Higher-level accounting: corporate accounting, partnerships, managerial cost analysis, ratios, and income tax.",
    ka:[{a:"Financial Statements",p:20},{a:"Corporate & Partnership",p:20},{a:"Cost Accounting",p:18},{a:"Budgeting & Cash Flow",p:15},{a:"Ratios & Analysis",p:15},{a:"Tax & Inventory",p:12}],
    topics:["Corporate stock","Bond accounting","CVP analysis","Variance analysis","Ratio analysis","Break-even","Partnerships","Plant assets"],
    resources:[{t:"Accounting Coach – Managerial",u:"https://www.accountingcoach.com/managerial-accounting/explanation"}]},
  { id:"advertising", name:"Advertising", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Advertising principles, media planning, branding, consumer behavior, and promotional strategy.",
    ka:[{a:"Advertising Principles",p:22},{a:"Consumer Behavior",p:20},{a:"Media Planning",p:18},{a:"Digital Advertising",p:20},{a:"Legal & Ethics",p:10},{a:"Advertising Plan",p:10}],
    topics:["AIDA model","Ad campaign elements","Target market","Media mix","ROI","Brand positioning","Product life cycle","Segmentation"],
    resources:[{t:"American Marketing Association",u:"https://www.ama.org"}]},
  { id:"agribusiness", name:"Agribusiness", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Business principles applied to agriculture: economics, finance, marketing, management, and safety.",
    ka:[{a:"Agricultural Economics",p:25},{a:"Finance & Accounting",p:20},{a:"Marketing",p:20},{a:"Management",p:20},{a:"Health & Safety",p:15}],
    topics:["Supply/demand","Farm planning","Commodity pricing","Risk management","Ag policy","Sustainability"],resources:[]},
  { id:"banking-financial-systems", name:"Banking & Financial Systems", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"How financial institutions function, banking services, regulatory compliance, and financial decision-making. Test + role play.",
    ka:[{a:"Concepts & Practices",p:20},{a:"Basic Terminology",p:15},{a:"Government Regulation",p:20},{a:"Impact of Technology",p:20},{a:"Types of Institutions",p:15},{a:"Ethics & Careers",p:10}],
    topics:["Commercial vs investment banking","FDIC","Interest rates","Financial products","Consumer lending","Digital banking"],
    resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem Definition",p:10,d:"Defines scenario and problem(s) to solve"},{c:"Alternatives & Pros/Cons",p:20,d:"Multiple alternatives with analyzed pros and cons"},{c:"Solution & Implementation",p:20,d:"Logical solution with feasible implementation plan"},{c:"Knowledge Demonstration",p:20,d:"Demonstrates 4+ knowledge areas"},{c:"Organization",p:10,d:"Well-organized, logical flow"},{c:"Delivery",p:10,d:"Confidence, poise, eye contact, projection"},{c:"Q&A",p:10,d:"Effectively answers judge questions"}]},
  { id:"broadcast-journalism", name:"Broadcast Journalism", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Create and deliver a professional news broadcast. Research, script, produce a prerecorded segment, then present live.",
    ka:[],topics:[],resources:[],
    topic2526:"Shine a Spotlight on a Local Story — Feature a local organization or business promoting an upcoming community event.",
    format:{setup:3,present:7,qa:3,prejudge:"Prerecorded video segment (max 2 min)"},
    rubric:[{c:"News Segment Quality",p:10,d:"Meets topic, within 2 min, professional"},{c:"Visual & Editorial Design",p:15,d:"Visuals and transitions enhance engagement"},{c:"Design Discussion",p:15,d:"Thoughtfully discusses design choices"},{c:"Production Techniques",p:15,d:"Explains technologies and editing methods"},{c:"Research & Ethics",p:15,d:"Credible sources, ethical journalism"},{c:"Organization",p:10,d:"Logical flow, well-organized"},{c:"Delivery",p:10,d:"Confidence, eye contact, projection"},{c:"Q&A",p:10,d:"Effectively answers questions"}]},
  { id:"business-communication", name:"Business Communication", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Effective communication in the workplace: written, verbal, digital correspondence, grammar, and professional etiquette.",
    ka:[{a:"Verbal & Nonverbal",p:20},{a:"Written Communication",p:25},{a:"Grammar & Editing",p:25},{a:"Digital Communication",p:20},{a:"Intercultural",p:10}],
    topics:["Business letter formats","Email etiquette","Report writing","Proofreading","Active listening","Nonverbal cues","Punctuation"],resources:[]},
  { id:"business-ethics", name:"Business Ethics", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Analyze and present solutions to ethical dilemmas. Includes objective test, prejudged executive summary, and live presentation.",
    ka:[{a:"Communication",p:15},{a:"Self-Awareness",p:15},{a:"Doing the Right Thing",p:25},{a:"Teamwork",p:15},{a:"Leadership",p:15},{a:"Career Readiness",p:15}],
    topics:[],resources:[],
    topic2526:"How Can Businesses Help the Environment? — Geo Motors case: marketing a 'zero emissions' EV while manufacturing has major environmental impact.",
    format:{setup:3,present:7,qa:3,prejudge:"Executive summary (3 pages max) including 3 business interviews"},
    rubric:[{c:"Identify Ethical Issue",p:10,d:"Defines dilemma using industry terminology"},{c:"Why It Happened",p:10,d:"Analyzes contributing factors"},{c:"Recommendations",p:15,d:"Two+ well-reasoned solutions"},{c:"Safeguards",p:15,d:"Two+ preventative measures"},{c:"Research & Interviews",p:15,d:"Accurate research with 3 business interviews"},{c:"Source Citation",p:10,d:"Legitimate, compelling sources"},{c:"Organization",p:10,d:"Logical sequence"},{c:"Delivery",p:10,d:"Confidence, body language, projection"},{c:"Q&A",p:10,d:"Clear, accurate answers"},{c:"Guidelines",p:10,d:"Follows all competitive event guidelines"}]},
  { id:"business-law", name:"Business Law", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Legal system and business: contracts, ethics, employment law, consumer protection, and property.",
    ka:[{a:"Legal Systems",p:15},{a:"Contracts & Sales",p:25},{a:"Business Organization",p:15},{a:"Property Laws",p:10},{a:"Employment Laws",p:15},{a:"Consumer Protection",p:10},{a:"Computer & Domestic Law",p:10}],
    topics:["Contract elements","Breach","Employment discrimination","IP","Negligence","Business types","Instruments","Bankruptcy"],
    resources:[{t:"Cornell LII",u:"https://www.law.cornell.edu/wex/business_law"}]},
  { id:"business-management", name:"Business Management", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"Management principles and problem-solving. Test + role play requiring management decision-making.",
    ka:[{a:"Management Functions",p:20},{a:"Organizational Structure",p:15},{a:"Human Resources",p:20},{a:"Leadership & Motivation",p:20},{a:"Strategic Planning",p:15},{a:"Ethics",p:10}],
    topics:["POLC framework","Org charts","Motivation theories","Strategic planning","Change management","Conflict resolution"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem Definition",p:10,d:"Defines the management problem"},{c:"Alternatives",p:20,d:"Multiple options with pros/cons"},{c:"Solution",p:20,d:"Feasible solution with implementation"},{c:"Knowledge",p:20,d:"Demonstrates knowledge areas"},{c:"Organization",p:10,d:"Logical flow"},{c:"Delivery",p:10,d:"Poise and confidence"},{c:"Q&A",p:10,d:"Handles questions effectively"}]},
  { id:"business-plan", name:"Business Plan", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Develop and present a comprehensive business plan. Prejudged written plan + live presentation.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Full written business plan submitted before conference"},
    rubric:[{c:"Executive Summary",p:10,d:"Clear, standalone overview"},{c:"Business Description",p:10,d:"Company, products/services, mission"},{c:"Market Analysis",p:20,d:"Industry, target market, competition"},{c:"Marketing Plan",p:15,d:"Strategy, pricing, promotion"},{c:"Operations Plan",p:15,d:"Operations, location, staffing"},{c:"Financial Projections",p:20,d:"Pro forma, break-even, funding"},{c:"Delivery",p:10,d:"Clarity, professionalism, Q&A"}]},
  { id:"career-portfolio", name:"Career Portfolio", type:"Presentation", grades:"9-12", team:"Individual",
    desc:"Showcase career readiness through a portfolio demonstrating FBLA involvement, academics, community service, and career goals.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Portfolio (physical or digital) submitted/brought to event"},
    rubric:[{c:"FBLA Involvement",p:20,d:"Activities, offices, events competed"},{c:"Academic Achievement",p:20,d:"GPA, coursework, certifications"},{c:"Community Service",p:15,d:"Documented volunteer work"},{c:"Career Planning",p:20,d:"Goals, experience, skills"},{c:"Organization",p:15,d:"Professional presentation"},{c:"Interview",p:10,d:"Articulates goals professionally"}]},
  { id:"coding-programming", name:"Coding & Programming", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Develop a software solution and present it to judges. Up to three devices allowed.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Program submitted for prejudging; up to 3 devices"},
    rubric:[{c:"Functionality",p:30,d:"Works correctly and meets requirements"},{c:"Code Quality",p:25,d:"Clean, commented, well-structured"},{c:"Innovation",p:20,d:"Creative, effective problem-solving"},{c:"Presentation",p:15,d:"Clear explanation, working demo"},{c:"Q&A",p:10,d:"Defends design and technical decisions"}]},
  { id:"community-service-project", name:"Community Service Project", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Document and present a chapter community service project with measurable impact.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Written report submitted before conference"},
    rubric:[{c:"Project Goals",p:20,d:"Clear purpose, measurable goals"},{c:"Planning",p:25,d:"Timeline, tasks, resources"},{c:"Community Impact",p:25,d:"Measurable outcomes, people served"},{c:"Teamwork",p:15,d:"Collaboration and leadership"},{c:"Presentation",p:15,d:"Organization and Q&A"}]},
  { id:"computer-applications", name:"Computer Applications", type:"Production", grades:"9-12", team:"Individual",
    desc:"2-hour production test demonstrating proficiency in word processing and spreadsheets.",
    ka:[{a:"Word Processing",p:50},{a:"Spreadsheet Applications",p:50}],
    topics:["Document formatting","Tables","Mail merge","Formulas","Charts","Data management","Page layout"],resources:[]},
  { id:"computer-game-simulation", name:"Computer Game & Simulation Programming", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Design, develop, and present a computer game or simulation. Up to three devices allowed.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Game submitted for prejudging; up to 3 devices"},
    rubric:[{c:"Gameplay",p:30,d:"Works as intended, engaging"},{c:"Code Quality",p:25,d:"Structure, readability, comments"},{c:"Design & UX",p:20,d:"Visuals, controls, user experience"},{c:"Innovation",p:15,d:"Original concept, creative execution"},{c:"Presentation",p:10,d:"Clear explanation and demo"}]},
  { id:"computer-problem-solving", name:"Computer Problem Solving", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Computational thinking, algorithms, data structures, programming logic, and system analysis.",
    ka:[{a:"Algorithms & Flowcharts",p:25},{a:"Data Structures",p:20},{a:"Programming Logic",p:20},{a:"Database Concepts",p:20},{a:"System Analysis",p:15}],
    topics:["Algorithm design","Sorting/searching","Arrays","SQL","UML","Boolean logic","Binary","Pseudocode"],resources:[]},
  { id:"customer-service", name:"Customer Service", type:"Role Play", grades:"9-12", team:"Individual",
    desc:"Customer service skills through an objective test and role play scenario. Formerly Client Service.",
    ka:[{a:"CS Principles",p:25},{a:"Communication",p:20},{a:"Problem Resolution",p:25},{a:"Product Knowledge",p:15},{a:"Professional Etiquette",p:15}],
    topics:["Active listening","Handling complaints","De-escalation","CRM","Satisfaction metrics","Service recovery"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem Identification",p:15,d:"Correctly identifies customer issue"},{c:"Resolution",p:25,d:"Effective, feasible solution"},{c:"Communication",p:20,d:"Professional, empathetic"},{c:"Knowledge",p:20,d:"Demonstrates knowledge areas"},{c:"Professionalism",p:10,d:"Poise and confidence"},{c:"Q&A",p:10,d:"Handles questions"}]},
  { id:"cybersecurity", name:"Cybersecurity", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Protecting systems from digital threats. Covers principles, network security, cryptography, and incident response.",
    ka:[{a:"Fundamentals & Threats",p:25},{a:"Network Security",p:20},{a:"Cryptography",p:20},{a:"Incident Response",p:20},{a:"Compliance & Ethics",p:15}],
    topics:["CIA triad","Malware types","Phishing","Firewalls","Encryption","PKI","NIST framework","HIPAA/FERPA"],
    resources:[{t:"CISA Resources",u:"https://www.cisa.gov/resources-tools/resources"}]},
  { id:"data-analysis", name:"Data Analysis", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Examine and interpret a given dataset to uncover business insights. Analysis + live presentation.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Data analysis submitted before conference"},
    rubric:[{c:"Problem Definition",p:10,d:"Clear statement of objectives"},{c:"Data Examination",p:20,d:"Thorough data exploration"},{c:"Analysis Methods",p:20,d:"Appropriate analytical techniques"},{c:"Visualization",p:20,d:"Clear, compelling charts"},{c:"Insights",p:20,d:"Actionable, data-driven conclusions"},{c:"Presentation",p:10,d:"Organization and Q&A"}]},
  { id:"data-science-ai", name:"Data Science & AI", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Data analysis, machine learning, and artificial intelligence concepts for solving real-world business problems.",
    ka:[{a:"Data Collection & Preparation",p:20},{a:"Data Analysis & Statistics",p:25},{a:"Machine Learning",p:25},{a:"AI Concepts",p:20},{a:"AI Ethics & Applications",p:10}],
    topics:["Supervised vs unsupervised","Regression/classification","Neural networks","Data cleaning","Descriptive stats","NLP","Computer vision","Model evaluation","AI bias","Python tools"],
    resources:[{t:"Google ML Crash Course",u:"https://developers.google.com/machine-learning/crash-course"},{t:"Kaggle Learn",u:"https://www.kaggle.com/learn"},{t:"Elements of AI",u:"https://www.elementsofai.com"}]},
  { id:"digital-animation", name:"Digital Animation", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Create and present a digital animation for a specified business need or creative brief.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Animation submitted for prejudging"},
    rubric:[{c:"Animation Quality",p:30,d:"Smooth motion, timing, quality"},{c:"Story & Message",p:25,d:"Clear narrative, effective message"},{c:"Visual Design",p:20,d:"Color, typography, composition"},{c:"Creativity",p:15,d:"Original concept and execution"},{c:"Presentation",p:10,d:"Explains choices, handles Q&A"}]},
  { id:"digital-video-production", name:"Digital Video Production", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Produce and present a professional-quality video for a specified business need.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Video submitted for prejudging"},
    rubric:[{c:"Content & Message",p:25,d:"Clarity, accuracy, effectiveness"},{c:"Technical Quality",p:25,d:"Video/audio, editing, pacing"},{c:"Creativity",p:25,d:"Engaging narrative, visual story"},{c:"Process Discussion",p:15,d:"Explains production decisions"},{c:"Q&A",p:10,d:"Technical and creative questions"}]},
  { id:"economics", name:"Economics", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Macro and microeconomics, market structures, fiscal/monetary policy, and global economics.",
    ka:[{a:"Microeconomics",p:25},{a:"Macroeconomics & GDP",p:25},{a:"Market Structures",p:20},{a:"Fiscal & Monetary Policy",p:20},{a:"International Trade",p:10}],
    topics:["Supply and demand","Elasticity","Market failures","GDP","Business cycles","Inflation","Federal Reserve","Trade agreements"],resources:[]},
  { id:"entrepreneurship", name:"Entrepreneurship", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"Entrepreneurial problem-solving and business concept development. Test + role play scenario.",
    ka:[{a:"Entrepreneurship Concepts",p:20},{a:"Business Planning",p:20},{a:"Financial Management",p:20},{a:"Marketing & Sales",p:20},{a:"Risk Management",p:20}],
    topics:["Opportunity identification","Business model canvas","Startup financing","Market validation","Lean startup","Pitch development"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Opportunity Identification",p:20,d:"Identifies entrepreneurial opportunity"},{c:"Solution Development",p:25,d:"Creative, feasible solution"},{c:"Financial Viability",p:20,d:"Business model and financials"},{c:"Market Understanding",p:20,d:"Target market, competition"},{c:"Communication",p:15,d:"Clarity, persuasiveness, Q&A"}]},
  { id:"event-planning", name:"Event Planning", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Plan and present a comprehensive event. Formerly Introduction to Event Planning.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3},
    rubric:[{c:"Event Concept",p:20,d:"Clear purpose, goals, audience"},{c:"Planning & Logistics",p:25,d:"Timeline, venue, vendors, budget"},{c:"Marketing",p:20,d:"Promotional strategy and plan"},{c:"Budget",p:20,d:"Realistic financial projections"},{c:"Presentation",p:15,d:"Organization, visuals, Q&A"}]},
  { id:"financial-planning", name:"Financial Planning", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Develop and present a comprehensive financial plan. New event for 2025-2026.",
    ka:[],topics:[],resources:[],
    topic2526:"Annual topic — personal or business financial planning scenario",
    format:{setup:3,present:7,qa:3},
    rubric:[{c:"Situation Analysis",p:20,d:"Analyzes current financial situation"},{c:"Goals & Strategy",p:25,d:"SMART goals with clear strategy"},{c:"Investment Plan",p:20,d:"Appropriate investment vehicles"},{c:"Risk Management",p:20,d:"Insurance, emergency funds"},{c:"Presentation",p:15,d:"Organization, visuals, Q&A"}]},
  { id:"future-business-educator", name:"Future Business Educator", type:"Presentation", grades:"9-12", team:"Individual",
    desc:"Demonstrate teaching skills by delivering a business lesson to judges. Lesson plan + mini-lesson + interview.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Lesson plan submitted before conference"},
    rubric:[{c:"Lesson Plan",p:25,d:"Clear objectives, structured plan"},{c:"Teaching Delivery",p:25,d:"Engaging, clear instruction"},{c:"Content Knowledge",p:20,d:"Strong subject expertise"},{c:"Classroom Management",p:15,d:"Engagement strategies"},{c:"Interview",p:15,d:"Teaching philosophy Q&A"}]},
  { id:"future-business-leader", name:"Future Business Leader", type:"Presentation", grades:"9-12", team:"Individual",
    desc:"FBLA's premier individual event: portfolio, objective test, and formal interview.",
    ka:[{a:"Business Knowledge",p:40},{a:"FBLA Knowledge",p:30},{a:"Leadership & Communication",p:30}],
    topics:["FBLA history","Current FBLA programs","Business leadership","Business trends","Public speaking"],resources:[],
    format:{setup:0,present:10,qa:0,prejudge:"Portfolio + 100-question objective test"},
    rubric:[{c:"Portfolio – FBLA",p:15,d:"Documented activities, offices, events"},{c:"Portfolio – Service",p:10,d:"Service hours and impact"},{c:"Portfolio – Leadership",p:10,d:"Leadership roles"},{c:"Objective Test",p:30,d:"100-question business/FBLA test"},{c:"Interview Delivery",p:20,d:"Poise, confidence, communication"},{c:"Interview Content",p:15,d:"Business and FBLA awareness"}]},
  { id:"graphic-design", name:"Graphic Design", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Create graphic design materials for a given business scenario and present the decisions.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Design files submitted for prejudging"},
    rubric:[{c:"Design Principles",p:30,d:"Color, typography, layout, hierarchy"},{c:"Requirements",p:25,d:"Addresses all scenario requirements"},{c:"Creativity",p:25,d:"Distinctive, original design"},{c:"Rationale",p:20,d:"Explains design decisions professionally"}]},
  { id:"healthcare-administration", name:"Healthcare Administration", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Healthcare system management, medical terminology, healthcare law, and health informatics.",
    ka:[{a:"Healthcare System",p:25},{a:"Medical Terminology",p:20},{a:"Healthcare Law & Ethics",p:20},{a:"Informatics & Technology",p:20},{a:"Finance & Operations",p:15}],
    topics:["HIPAA","ICD/CPT coding","Hospital administration","Health insurance","EMR/EHR","Healthcare reform"],resources:[]},
  { id:"hospitality-event-management", name:"Hospitality & Event Management", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"Hospitality industry and event management. Test + role play scenario.",
    ka:[{a:"Hospitality Overview",p:20},{a:"Event Planning",p:25},{a:"Customer Service",p:20},{a:"Food & Beverage",p:15},{a:"Financial Management",p:10},{a:"Marketing",p:10}],
    topics:["Hotel operations","Event logistics","F&B management","Revenue management","Guest experience","Catering"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem Definition",p:10,d:"Defines hospitality challenge"},{c:"Alternatives",p:20,d:"Solutions with pros/cons"},{c:"Solution",p:20,d:"Logical solution with plan"},{c:"Knowledge",p:20,d:"Demonstrates knowledge areas"},{c:"Organization",p:10,d:"Logical flow"},{c:"Delivery",p:10,d:"Confidence, eye contact"},{c:"Q&A",p:10,d:"Handles questions"}]},
  { id:"human-resource-management", name:"Human Resource Management", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"HR functions: recruitment, training, compensation, labor relations, and performance management.",
    ka:[{a:"Recruitment & Selection",p:20},{a:"Training & Development",p:20},{a:"Compensation & Benefits",p:20},{a:"Labor Relations & Law",p:25},{a:"Performance Management",p:15}],
    topics:["Job analysis","Interview techniques","Performance appraisal","OSHA","Collective bargaining","EEO","Onboarding"],resources:[]},
  { id:"impromptu-speaking", name:"Impromptu Speaking", type:"Presentation", grades:"9-12", team:"Individual",
    desc:"Deliver a 7-minute impromptu speech on a randomly assigned business topic with 20 minutes to prepare.",
    ka:[],topics:[],resources:[],
    format:{setup:0,present:7,qa:0,prepTime:20},
    rubric:[{c:"Content & Organization",p:30,d:"Structured argument with intro/body/conclusion"},{c:"Topic Knowledge",p:25,d:"Understanding of business topic"},{c:"Delivery",p:25,d:"Poise, projection, eye contact"},{c:"Creativity",p:20,d:"Engaging, persuasive, memorable"}]},
  { id:"insurance-risk-management", name:"Insurance & Risk Management", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Risk management concepts, insurance types, underwriting principles, and actuarial basics.",
    ka:[{a:"Risk Management",p:25},{a:"Types of Insurance",p:25},{a:"Underwriting & Claims",p:20},{a:"Regulations & Ethics",p:15},{a:"Personal & Business Risk",p:15}],
    topics:["Pure vs speculative risk","Life/health/property","Premiums","Actuarial concepts","Liability","Risk transfer"],resources:[]},
  { id:"international-business", name:"International Business", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"Global business concepts, international trade, cultural awareness. Test + role play.",
    ka:[{a:"International Trade",p:20},{a:"Cultural Awareness",p:20},{a:"Global Finance",p:20},{a:"Trade Agreements",p:20},{a:"Global Marketing",p:20}],
    topics:["Import/export","Exchange rates","Trade barriers","USMCA/WTO","Cross-cultural comm","International marketing"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem Definition",p:10,d:"Identifies international challenge"},{c:"Cultural Context",p:20,d:"Solutions accounting for culture"},{c:"Solution",p:20,d:"Viable global strategy"},{c:"Knowledge",p:20,d:"Demonstrates international knowledge"},{c:"Organization",p:10,d:"Well-organized"},{c:"Delivery",p:10,d:"Poise and clarity"},{c:"Q&A",p:10,d:"Handles questions"}]},
  { id:"intro-business-communication", name:"Introduction to Business Communication", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"Foundational business communication for 9th/10th graders: writing, grammar, workplace communication.",
    ka:[{a:"Written Communication",p:30},{a:"Grammar & Mechanics",p:30},{a:"Verbal Communication",p:20},{a:"Digital Communication",p:20}],topics:[],resources:[]},
  { id:"intro-business-concepts", name:"Introduction to Business Concepts", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"Core business concepts for 9th/10th graders: economics, management, marketing, finance, and entrepreneurship.",
    ka:[{a:"Economics",p:20},{a:"Management",p:20},{a:"Marketing",p:20},{a:"Finance",p:20},{a:"Entrepreneurship & Ethics",p:20}],topics:[],resources:[]},
  { id:"intro-business-presentation", name:"Introduction to Business Presentation", type:"Presentation", grades:"9-10", team:"1–3 members",
    desc:"9th/10th grade presentation event introducing business presentation skills on a given topic.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3},
    rubric:[{c:"Content & Research",p:30,d:"Accurate, relevant content"},{c:"Organization",p:25,d:"Clear structure, logical flow"},{c:"Visual Aids",p:20,d:"Effective, professional materials"},{c:"Delivery",p:25,d:"Confidence, eye contact, projection"}]},
  { id:"intro-business-procedures", name:"Introduction to Business Procedures", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"Business office procedures, technology tools, and workplace skills for 9th/10th graders.",
    ka:[{a:"Office Technology",p:30},{a:"Business Procedures",p:30},{a:"Records Management",p:20},{a:"Communication Procedures",p:20}],topics:[],resources:[]},
  { id:"intro-information-technology", name:"Introduction to Information Technology", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"Foundational IT for 9th/10th graders: hardware, software, networking, cybersecurity, digital citizenship.",
    ka:[{a:"Hardware & Software",p:25},{a:"Networking Basics",p:25},{a:"Cybersecurity",p:25},{a:"Digital Citizenship",p:25}],topics:[],resources:[]},
  { id:"intro-marketing-concepts", name:"Introduction to Marketing Concepts", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"Marketing fundamentals for 9th/10th graders: marketing mix, consumer behavior, market research.",
    ka:[{a:"Marketing Mix (4 Ps)",p:30},{a:"Consumer Behavior",p:25},{a:"Market Research",p:25},{a:"Digital Marketing",p:20}],topics:[],resources:[]},
  { id:"intro-parliamentary-procedure", name:"Introduction to Parliamentary Procedure", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"Robert's Rules of Order basics for 9th/10th graders: motions, voting, meeting procedures.",
    ka:[{a:"Basic Motions",p:35},{a:"Voting Procedures",p:25},{a:"Meeting Rules",p:25},{a:"Quorum & Records",p:15}],topics:[],resources:[]},
  { id:"intro-programming", name:"Introduction to Programming", type:"Presentation", grades:"9-10", team:"1–3 members",
    desc:"9th/10th grade programming project. Up to 3 devices allowed.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3},
    rubric:[{c:"Functionality",p:35,d:"Program runs correctly"},{c:"Code Quality",p:25,d:"Well-structured, readable"},{c:"Problem-Solving",p:20,d:"Logical approach"},{c:"Presentation",p:20,d:"Explains program and handles Q&A"}]},
  { id:"intro-public-speaking", name:"Introduction to Public Speaking", type:"Presentation", grades:"9-10", team:"Individual",
    desc:"9th/10th grade public speaking: 5-minute speech plus Q&A.",
    ka:[],topics:[],resources:[],
    format:{setup:0,present:5,qa:2},
    rubric:[{c:"Content & Organization",p:30,d:"Well-researched, clearly structured"},{c:"Delivery",p:30,d:"Confidence, eye contact, voice"},{c:"Topic Development",p:25,d:"Depth of argument"},{c:"Q&A",p:15,d:"Answers judge questions"}]},
  { id:"intro-retail-merchandising", name:"Introduction to Retail & Merchandising", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"New 2025-26 event. Retail operations and merchandising fundamentals for 9th/10th graders.",
    ka:[{a:"Retail Operations",p:30},{a:"Visual Merchandising",p:25},{a:"Customer Service",p:25},{a:"Retail Math",p:20}],topics:[],resources:[]},
  { id:"intro-social-media-strategy", name:"Introduction to Social Media Strategy", type:"Presentation", grades:"9-10", team:"1–3 members",
    desc:"9th/10th grade presentation on developing a social media strategy for a business.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3},
    rubric:[{c:"Platform Strategy",p:25,d:"Appropriate platforms, rationale"},{c:"Content Plan",p:25,d:"Calendar, types, frequency"},{c:"Target Audience",p:20,d:"Defined persona and demographics"},{c:"Metrics",p:15,d:"KPIs and measurement"},{c:"Presentation",p:15,d:"Organization and Q&A"}]},
  { id:"intro-supply-chain", name:"Introduction to Supply Chain Management", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"New 2025-26 event. Supply chain fundamentals for 9th/10th graders.",
    ka:[{a:"Supply Chain Fundamentals",p:30},{a:"Procurement",p:25},{a:"Logistics & Distribution",p:25},{a:"Technology",p:20}],topics:[],resources:[]},
  { id:"job-interview", name:"Job Interview", type:"Presentation", grades:"9-12", team:"Individual",
    desc:"Demonstrate job interview skills with a prepared resume and portfolio, followed by a 10-minute mock interview.",
    ka:[],topics:[],resources:[],
    format:{setup:0,present:10,qa:0,prejudge:"Resume and supporting documents submitted before conference"},
    rubric:[{c:"Resume & Documents",p:25,d:"Professional, error-free resume"},{c:"Preparation",p:20,d:"Research and thoughtful responses"},{c:"Communication",p:25,d:"Articulate, professional"},{c:"Appearance",p:15,d:"Business attire, body language"},{c:"Q&A",p:15,d:"Handles difficult questions"}]},
  { id:"journalism", name:"Journalism", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"News writing, media ethics, journalism history, AP style, and digital media.",
    ka:[{a:"News Writing",p:25},{a:"Editing & AP Style",p:25},{a:"Media Ethics & Law",p:20},{a:"Digital Journalism",p:15},{a:"History",p:15}],
    topics:["Inverted pyramid","AP Style","First Amendment","Attribution","Libel","Broadcast vs print"],resources:[]},
  { id:"marketing", name:"Marketing", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"Marketing strategy in real business scenarios. Test + role play.",
    ka:[{a:"Marketing Concepts",p:20},{a:"Consumer Behavior",p:20},{a:"Market Research",p:20},{a:"Digital Marketing",p:20},{a:"Sales & Distribution",p:20}],
    topics:["4 Ps","Segmentation","Brand management","Content marketing","Social media","Sales funnel"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem Definition",p:10,d:"Defines marketing challenge"},{c:"Alternatives",p:20,d:"Marketing approaches with pros/cons"},{c:"Solution",p:20,d:"Comprehensive strategy"},{c:"Knowledge",p:20,d:"Demonstrates marketing knowledge"},{c:"Organization",p:10,d:"Logical flow"},{c:"Delivery",p:10,d:"Confidence, poise"},{c:"Q&A",p:10,d:"Defends decisions"}]},
  { id:"mobile-app-development", name:"Mobile Application Development", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Develop a mobile app for a real-world business problem. Up to 3 devices allowed.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"App submitted for prejudging"},
    rubric:[{c:"Functionality",p:30,d:"Works as intended, useful features"},{c:"UI & UX",p:25,d:"Intuitive design, clean UX"},{c:"Technical",p:20,d:"Code quality, performance, security"},{c:"Innovation",p:15,d:"Addresses real need creatively"},{c:"Presentation",p:10,d:"Live demo and Q&A"}]},
  { id:"network-design", name:"Network Design", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"Design network solutions for businesses. Test + role play scenario.",
    ka:[{a:"Network Fundamentals",p:20},{a:"Architecture & Design",p:25},{a:"Security & Risk",p:20},{a:"Protocols",p:20},{a:"Troubleshooting",p:15}],
    topics:["LAN/WAN design","Network topology","Security architecture","Subnetting","Cloud networking","VPN"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Requirements",p:10,d:"Defines network requirements"},{c:"Alternatives",p:20,d:"Design approaches with trade-offs"},{c:"Solution",p:20,d:"Logical design solution"},{c:"Knowledge",p:20,d:"Demonstrates network knowledge"},{c:"Organization",p:10,d:"Well-organized"},{c:"Delivery",p:10,d:"Confidence, clarity"},{c:"Q&A",p:10,d:"Handles technical questions"}]},
  { id:"networking-infrastructures", name:"Networking Infrastructures", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Network protocols, hardware, security, and troubleshooting for IT infrastructure.",
    ka:[{a:"Fundamentals & Topologies",p:25},{a:"Protocols & Standards",p:25},{a:"Hardware & Media",p:20},{a:"Network Security",p:20},{a:"Troubleshooting",p:10}],
    topics:["OSI model","TCP/IP","Routing/switching","VLAN","Wireless","Subnetting","IPv4/IPv6"],resources:[]},
  { id:"organizational-leadership", name:"Organizational Leadership", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Leadership theories, organizational behavior, management principles, and team dynamics.",
    ka:[{a:"Leadership Theories",p:25},{a:"Organizational Behavior",p:20},{a:"Team Dynamics",p:20},{a:"Strategic Management",p:20},{a:"Ethics",p:15}],
    topics:["Situational leadership","Transformational","Maslow","Org culture","Change management","Tuckman stages"],resources:[]},
  { id:"parliamentary-procedure-individual", name:"Parliamentary Procedure Individual", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Robert's Rules of Order: motions, voting, meeting procedures, and parliamentary law.",
    ka:[{a:"Basic Motions",p:30},{a:"Amendments & Voting",p:25},{a:"Officers & Minutes",p:25},{a:"Quorum & Rules",p:20}],
    topics:["Types of motions","Precedence","Quorum","Minutes","Elections","Tabling","Point of order"],resources:[]},
  { id:"parliamentary-procedure-team", name:"Parliamentary Procedure Team", type:"Role Play", grades:"9-12", team:"4–5 members",
    desc:"Conduct a model business meeting using parliamentary procedure. Team of 4-5.",
    ka:[{a:"Motions",p:30},{a:"Officer Roles",p:25},{a:"Meeting Conduct",p:25},{a:"Parliamentary Authority",p:20}],topics:[],resources:[],
    roleplay:{prepTime:20,presentTime:11},
    rubric:[{c:"Call to Order",p:15,d:"Properly calls to order, establishes quorum"},{c:"Motions",p:25,d:"Correctly handles all motions"},{c:"Officers",p:25,d:"President and secretary roles correct"},{c:"Parliamentary Knowledge",p:25,d:"Accurate use throughout"},{c:"Professionalism",p:10,d:"Professional conduct"}]},
  { id:"personal-finance", name:"Personal Finance", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Budgeting, savings, investing, credit, taxes, and financial planning for personal wellness.",
    ka:[{a:"Budgeting & Savings",p:25},{a:"Credit & Debt",p:20},{a:"Investing",p:25},{a:"Taxes",p:15},{a:"Insurance & Retirement",p:15}],
    topics:["Budget creation","Emergency funds","Compound interest","401k/IRA","Credit scores","Tax filing","Student loans"],resources:[]},
  { id:"project-management", name:"Project Management", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"New 2025-26 event. Project lifecycle, planning methodologies, resource management, and risk.",
    ka:[{a:"Planning & Initiation",p:25},{a:"Scheduling & Resources",p:25},{a:"Risk & Quality",p:20},{a:"Agile & Scrum",p:20},{a:"Project Closure",p:10}],
    topics:["Gantt charts","WBS","Critical path","Agile sprints","Stakeholder management","Scope creep","RACI"],resources:[]},
  { id:"public-administration-management", name:"Public Administration & Management", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"New 2025-26 event. Government agencies, public policy, democratic processes, and public service management.",
    ka:[{a:"Government Structure",p:25},{a:"Public Policy",p:25},{a:"Administration Principles",p:20},{a:"Community Development",p:15},{a:"Ethics",p:15}],
    topics:["Branches of government","Policy lifecycle","Bureaucracy","Civil service","Budget process","Urban planning"],resources:[]},
  { id:"public-service-announcement", name:"Public Service Announcement", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Create and present a professional PSA video/media on a given topic.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"PSA video submitted for prejudging"},
    rubric:[{c:"Message & Impact",p:30,d:"Clear, compelling, motivating message"},{c:"Production Quality",p:25,d:"Visual, audio, editing quality"},{c:"Creativity",p:20,d:"Original, memorable approach"},{c:"Presentation",p:25,d:"Creative choices, research, process"}]},
  { id:"public-speaking", name:"Public Speaking", type:"Presentation", grades:"9-12", team:"Individual",
    desc:"Deliver a prepared 5-minute speech on a business topic, followed by Q&A.",
    ka:[],topics:[],resources:[],
    format:{setup:0,present:5,qa:2},
    rubric:[{c:"Content & Research",p:30,d:"Well-researched, substantive"},{c:"Organization",p:20,d:"Clear structure, transitions"},{c:"Delivery",p:30,d:"Confidence, projection, pacing"},{c:"Q&A",p:20,d:"Accurate, confident answers"}]},
  { id:"real-estate", name:"Real Estate", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"New 2025-26 event. Real estate principles, property law, financing, appraisal, and market analysis.",
    ka:[{a:"Principles & Law",p:25},{a:"Financing & Mortgages",p:25},{a:"Property Valuation",p:20},{a:"Real Estate Markets",p:20},{a:"Agency & Ethics",p:10}],
    topics:["Ownership types","Mortgage types","Market analysis","Closing costs","Fair housing","Property taxes"],resources:[]},
  { id:"retail-management", name:"Retail Management", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"New 2025-26 event. Retail operations, merchandising, customer experience, and inventory.",
    ka:[{a:"Store Management",p:25},{a:"Merchandising",p:20},{a:"Customer Experience",p:25},{a:"Inventory & Supply Chain",p:20},{a:"Retail Analytics",p:10}],
    topics:["Store layout","Planogram","Shrinkage","POS systems","Inventory turnover","Loss prevention","KPIs"],resources:[]},
  { id:"sales-presentation", name:"Sales Presentation", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Develop and deliver a sales presentation for a given product or service.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:0},
    rubric:[{c:"Product Knowledge",p:25,d:"Thorough product understanding"},{c:"Sales Technique",p:25,d:"Effective sales methods"},{c:"Objections",p:20,d:"Handles buyer concerns professionally"},{c:"Close",p:15,d:"Confident, appropriate close"},{c:"Professionalism",p:15,d:"Appearance, rapport, presence"}]},
  { id:"securities-investments", name:"Securities & Investments", type:"Objective Test", grades:"9-12", team:"Individual",
    desc:"Financial markets, investment vehicles, portfolio management, and market analysis.",
    ka:[{a:"Investment Fundamentals",p:20},{a:"Stocks & Equity",p:25},{a:"Bonds & Fixed Income",p:20},{a:"Mutual Funds & ETFs",p:20},{a:"Portfolio Theory",p:15}],
    topics:["Bull/bear markets","P/E ratio","Bond yields","Diversification","CAPM","Options","Risk tolerance","Asset allocation"],resources:[]},
  { id:"social-media-strategies", name:"Social Media Strategies", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Develop and present a comprehensive social media strategy for a business case.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Written strategy document submitted before conference"},
    rubric:[{c:"Platform Strategy",p:20,d:"Appropriate platforms, rationale"},{c:"Content Strategy",p:25,d:"Types, themes, schedule, voice"},{c:"Audience Analysis",p:20,d:"Persona, demographics, behavior"},{c:"Metrics",p:20,d:"KPIs, analytics, measurement"},{c:"Presentation",p:15,d:"Organization, visuals, Q&A"}]},
  { id:"sports-entertainment-management", name:"Sports & Entertainment Management", type:"Role Play", grades:"9-12", team:"1–3 members",
    desc:"Sports and entertainment industry management. Test + role play scenario.",
    ka:[{a:"Sports Management",p:20},{a:"Entertainment Industry",p:20},{a:"Marketing & Sponsorship",p:25},{a:"Event Operations",p:20},{a:"Finance & Legal",p:15}],
    topics:["Athlete contracts","Sponsorship deals","Ticket pricing","Fan engagement","Venue management","Media rights"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem Definition",p:10,d:"Identifies the challenge"},{c:"Alternatives",p:20,d:"Solutions with industry context"},{c:"Solution",p:20,d:"Viable with implementation"},{c:"Knowledge",p:20,d:"Demonstrates industry knowledge"},{c:"Organization",p:10,d:"Logical flow"},{c:"Delivery",p:10,d:"Confidence, poise"},{c:"Q&A",p:10,d:"Industry-specific questions"}]},
  { id:"supply-chain-management", name:"Supply Chain Management", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Develop and present a supply chain strategy. New format 2025-26: Team presentation with topic.",
    ka:[],topics:[],resources:[],
    topic2526:"Annual supply chain topic provided by FBLA",
    format:{setup:3,present:7,qa:3},
    rubric:[{c:"Analysis",p:25,d:"Thorough supply chain analysis"},{c:"Strategy",p:25,d:"Comprehensive solution"},{c:"Technology",p:20,d:"Role of technology"},{c:"Financial Impact",p:15,d:"Cost-benefit and ROI"},{c:"Presentation",p:15,d:"Organization, visuals, Q&A"}]},
  { id:"technology-support-services", name:"Technology Support & Services", type:"Role Play", grades:"9-12", team:"Individual",
    desc:"IT support and troubleshooting skills. Formerly Help Desk. Test + role play.",
    ka:[{a:"Hardware/Software Troubleshooting",p:25},{a:"Network Support",p:20},{a:"Customer Communication",p:20},{a:"Security",p:20},{a:"Documentation",p:15}],
    topics:["Help desk ticketing","Troubleshooting methodology","Remote support","Escalation","IT security","User training"],resources:[],
    roleplay:{prepTime:20,presentTime:7},
    rubric:[{c:"Problem ID",p:20,d:"Accurately diagnoses issue"},{c:"Technical Solution",p:25,d:"Correct solution"},{c:"Communication",p:20,d:"Explains clearly to user"},{c:"Knowledge",p:20,d:"Demonstrates IT knowledge"},{c:"Professionalism",p:15,d:"Professional, helpful demeanor"}]},
  { id:"visual-design", name:"Visual Design", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Create and present visual design assets for a given business scenario.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Design files submitted for prejudging"},
    rubric:[{c:"Design Principles",p:30,d:"Color, typography, composition"},{c:"Brand Consistency",p:20,d:"Cohesive visual identity"},{c:"Creativity",p:25,d:"Original, compelling concept"},{c:"Requirements",p:15,d:"Meets all specifications"},{c:"Presentation",p:10,d:"Design rationale and Q&A"}]},
  { id:"website-coding-development", name:"Website Coding & Development", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Code and develop a website from scratch for a given scenario. Up to 3 devices.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Website submitted for prejudging"},
    rubric:[{c:"Technical",p:30,d:"Clean code, functionality, performance"},{c:"UI Design",p:25,d:"Visual design, navigation, accessibility"},{c:"Content",p:20,d:"Relevant, accurate content"},{c:"Innovation",p:15,d:"Creative technical approach"},{c:"Presentation",p:10,d:"Technical decisions and Q&A"}]},
  { id:"website-design", name:"Website Design", type:"Presentation", grades:"9-12", team:"1–3 members",
    desc:"Design and develop a website meeting a specified need. Up to 3 devices.",
    ka:[],topics:[],resources:[],
    format:{setup:3,present:7,qa:3,prejudge:"Website submitted for prejudging"},
    rubric:[{c:"Content",p:20,d:"Relevance, accuracy, completeness"},{c:"Design & Usability",p:25,d:"Visual design, navigation, UX"},{c:"Technical",p:25,d:"Code quality, functionality"},{c:"Creativity",p:15,d:"Original design elements"},{c:"Presentation",p:15,d:"Explanation, demo, Q&A"}]},
  { id:"intro-fbla", name:"Introduction to FBLA", type:"Objective Test", grades:"9-10", team:"Individual",
    desc:"FBLA history, mission, structure, programs, and active membership. 9th and 10th grade.",
    ka:[{a:"FBLA History & Mission",p:25},{a:"Structure & Officers",p:25},{a:"Programs & Events",p:25},{a:"Ethics & Creed",p:25}],
    topics:["FBLA founding","Mission and goals","National structure","Competitive events","FBLA creed"],
    resources:[{t:"FBLA Official Website",u:"https://www.fbla.org"}]},
];

const TYPE_META = {
  "Objective Test": { color: "#3b82f6", bg: "rgba(59,130,246,0.12)", emoji: "📝", label: "Objective Test" },
  "Presentation":   { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", emoji: "🎤", label: "Presentation" },
  "Role Play":      { color: "#10b981", bg: "rgba(16,185,129,0.12)", emoji: "🎭", label: "Role Play" },
  "Production":     { color: "#8b5cf6", bg: "rgba(139,92,246,0.12)", emoji: "💻", label: "Production" },
};

// ─── THEME COLORS ──────────────────────────────────────────────────────────
function getTheme(dark) {
  return dark ? {
    bg: "#0a0f1e", surface: "#111827", surfaceAlt: "#1a2234", border: "#1e2d4a",
    text: "#f0f4ff", textMuted: "#8899bb", textFaint: "#4a5a7a",
    blue: "#4f8ef7", blueDeep: "#003F87", gold: "#FFD100",
    card: "#111827", cardBorder: "#1e2d4a", navBg: "#070d1a",
    inputBg: "#0d1529", inputBorder: "#1e2d4a",
  } : {
    bg: "#f5f7fc", surface: "#ffffff", surfaceAlt: "#f0f4ff", border: "#e2e8f5",
    text: "#0f1a35", textMuted: "#5a6a8a", textFaint: "#9aaac8",
    blue: "#003F87", blueDeep: "#002768", gold: "#FFD100",
    card: "#ffffff", cardBorder: "#e2e8f5", navBg: "#003F87",
    inputBg: "#f8faff", inputBorder: "#dde5f5",
  };
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function FBLACompete() {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  const T = getTheme(dark);

  const filtered = EVENTS.filter(e => {
    const ms = e.name.toLowerCase().includes(search.toLowerCase());
    const mt = filterType === "All" || e.type === filterType;
    return ms && mt;
  });

  const openEvent = (ev) => { setSelected(ev); setPage("event"); setActiveTab("overview"); window.scrollTo(0,0); };
  const goHome = () => { setPage("home"); setSelected(null); };

  return (
    <div style={{ fontFamily:"'Sora','Nunito','Segoe UI',sans-serif", minHeight:"100vh", background:T.bg, color:T.text, transition:"background .3s,color .3s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${T.blue}44;border-radius:99px}
        ::-webkit-scrollbar-thumb:hover{background:${T.blue}88}
        input,select,textarea{font-family:inherit}
        input:focus,select:focus,textarea:focus{outline:none!important}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        @keyframes bounceX{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
        .fadeUp{animation:fadeUp .4s cubic-bezier(.16,1,.3,1) both}
        .fadeIn{animation:fadeIn .3s ease both}
        .hover-lift{transition:transform .2s,box-shadow .2s}
        .hover-lift:hover{transform:translateY(-3px)}
        .tab-btn{padding:10px 18px;border:none;background:none;cursor:pointer;font-size:13px;font-weight:600;font-family:'Sora',sans-serif;transition:all .2s;white-space:nowrap;display:flex;align-items:center;gap:6px}
        .option-btn{border:1.5px solid;border-radius:10px;padding:13px 16px;cursor:pointer;display:flex;gap:12px;align-items:flex-start;transition:all .15s;width:100%;text-align:left;font-family:'Sora',sans-serif}
        .chat-bubble-user{background:linear-gradient(135deg,#003F87,#1a56c4);color:#fff;border-radius:18px 18px 4px 18px}
        .chat-bubble-ai{border-radius:18px 18px 18px 4px}
        .fc-container{perspective:1000px;width:100%;height:190px;cursor:pointer;user-select:none}
        .fc-inner{width:100%;height:100%;transition:transform .6s cubic-bezier(.4,0,.2,1);transform-style:preserve-3d;position:relative}
        .fc-inner.flipped{transform:rotateY(180deg)}
        .fc-face{position:absolute;inset:0;backface-visibility:hidden;border-radius:16px;display:flex;align-items:center;justify-content:center;padding:24px}
        .fc-back{transform:rotateY(180deg)}
        button:disabled{opacity:.5;cursor:not-allowed!important}
        input::placeholder{opacity:.5}
        .glow-blue{box-shadow:0 0 0 3px ${T.blue}33}
        @media(max-width:768px){.hide-mobile{display:none!important}.stack-mobile{flex-direction:column!important}}
      `}</style>
      <Navbar T={T} dark={dark} setDark={setDark} page={page} onHome={goHome} onBrowse={()=>setPage("events")} />
      <div key={page} className="fadeIn">
        {page==="home"   && <Landing T={T} onBrowse={()=>setPage("events")} />}
        {page==="events" && <EventsBrowser T={T} events={filtered} search={search} setSearch={setSearch} filterType={filterType} setFilterType={setFilterType} onSelect={openEvent} dark={dark} />}
        {page==="event"  && selected && <EventPage T={T} event={selected} activeTab={activeTab} setActiveTab={setActiveTab} dark={dark} />}
      </div>
    </div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({T, dark, setDark, page, onHome, onBrowse}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position:"sticky",top:0,zIndex:200,
      background: dark
        ? (scrolled ? "rgba(7,13,26,0.95)" : "#070d1a")
        : (scrolled ? "rgba(0,39,104,0.97)" : "#003F87"),
      backdropFilter:"blur(20px)",
      borderBottom: scrolled ? `1px solid ${dark?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.1)"}` : "1px solid transparent",
      transition:"all .3s",
      padding:"0 24px",
    }}>
      <div style={{maxWidth:1240,margin:"0 auto",height:62,display:"flex",alignItems:"center",gap:16}}>
        {/* Logo */}
        <button onClick={onHome} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:11,padding:0}}>
          <div style={{
            width:38,height:38,borderRadius:10,
            background:"linear-gradient(135deg,#FFD100,#f0a500)",
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:"0 2px 12px rgba(255,209,0,0.4)",
            flexShrink:0,
          }}>
            <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
              <path d="M50 10L85 30V70L50 90L15 70V30L50 10Z" fill="#003F87"/>
              <path d="M50 20L78 36V68L50 84L22 68V36L50 20Z" fill="#FFD100" opacity="0.2"/>
              <text x="50" y="62" textAnchor="middle" fontSize="36" fontWeight="900" fill="#003F87" fontFamily="Arial">F</text>
            </svg>
          </div>
          <div>
            <div style={{fontSize:16,fontWeight:800,color:"#fff",lineHeight:1.1,letterSpacing:"-.3px",fontFamily:"'Sora',sans-serif"}}>FBLA <span style={{color:"#FFD100"}}>Compete</span></div>
            <div style={{fontSize:10,color:"rgba(255,255,255,0.5)",fontWeight:500,letterSpacing:".05em"}}>2025–2026 SEASON</div>
          </div>
        </button>

        <div style={{flex:1}} />

        {/* Nav links */}
        <div style={{display:"flex",gap:4,alignItems:"center"}}>
          <button onClick={onHome} style={{background:"none",border:"none",cursor:"pointer",color:page==="home"?"#FFD100":"rgba(255,255,255,0.65)",fontWeight:600,fontSize:13,padding:"7px 13px",borderRadius:8,transition:"all .2s",fontFamily:"'Sora',sans-serif"}} onMouseOver={e=>e.target.style.color="#fff"} onMouseOut={e=>e.target.style.color=page==="home"?"#FFD100":"rgba(255,255,255,0.65)"}>Home</button>
          <button onClick={onBrowse} style={{background:"none",border:"none",cursor:"pointer",color:page==="events"?"#FFD100":"rgba(255,255,255,0.65)",fontWeight:600,fontSize:13,padding:"7px 13px",borderRadius:8,transition:"all .2s",fontFamily:"'Sora',sans-serif"}} onMouseOver={e=>e.target.style.color="#fff"} onMouseOut={e=>e.target.style.color=page==="events"?"#FFD100":"rgba(255,255,255,0.65)"}>All Events</button>
        </div>

        {/* Dark mode toggle */}
        <button onClick={()=>setDark(d=>!d)} title={dark?"Switch to Light":"Switch to Dark"} style={{
          width:40,height:40,borderRadius:10,border:"1px solid rgba(255,255,255,0.15)",
          background:"rgba(255,255,255,0.08)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
          fontSize:18,transition:"all .2s",flexShrink:0,
        }} onMouseOver={e=>e.currentTarget.style.background="rgba(255,255,255,0.15)"} onMouseOut={e=>e.currentTarget.style.background="rgba(255,255,255,0.08)"}>
          {dark ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

// ─── LANDING PAGE ────────────────────────────────────────────────────────────
function Landing({T, onBrowse}) {
  const counts = {
    total: EVENTS.length,
    test: EVENTS.filter(e=>e.type==="Objective Test").length,
    pres: EVENTS.filter(e=>e.type==="Presentation").length,
    role: EVENTS.filter(e=>e.type==="Role Play").length,
  };

  return (
    <div>
      {/* HERO */}
      <div style={{position:"relative",overflow:"hidden",background:`linear-gradient(160deg, ${T.blueDeep} 0%, #001a5c 50%, #0a0035 100%)`,padding:"90px 24px 80px"}}>
        {/* Decorative grid */}
        <div style={{position:"absolute",inset:0,opacity:.04,backgroundImage:"linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",backgroundSize:"40px 40px"}}/>
        {/* Glow orbs */}
        <div style={{position:"absolute",top:-80,right:"10%",width:500,height:500,background:"radial-gradient(circle,rgba(255,209,0,0.12) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",bottom:-100,left:"5%",width:400,height:400,background:"radial-gradient(circle,rgba(79,142,247,0.15) 0%,transparent 70%)",pointerEvents:"none"}}/>

        <div style={{maxWidth:1200,margin:"0 auto",position:"relative",zIndex:1}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,209,0,0.1)",border:"1px solid rgba(255,209,0,0.3)",borderRadius:999,padding:"5px 16px",fontSize:12,fontWeight:600,color:"#FFD100",marginBottom:28,letterSpacing:".05em"}}>
            ✦ OFFICIAL 2025–2026 GUIDELINES · NYS FBLA
          </div>

          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(40px,7vw,76px)",fontWeight:900,color:"#fff",lineHeight:1.05,marginBottom:24,maxWidth:800}}>
            The smartest way<br/>to <em style={{color:"#FFD100",fontStyle:"italic"}}>compete</em> in FBLA.
          </h1>

          <p style={{fontSize:"clamp(15px,2vw,19px)",color:"rgba(255,255,255,0.65)",maxWidth:560,lineHeight:1.75,marginBottom:40}}>
            AI-powered practice tests, role play coaching, rubric checklists, flashcards, and a personal AI tutor — all built around the official FBLA guidelines for every event.
          </p>

          <div style={{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"}}>
            <button onClick={onBrowse} style={{
              background:"linear-gradient(135deg,#FFD100,#f0a500)",color:"#003F87",border:"none",
              padding:"15px 36px",borderRadius:12,fontSize:15,fontWeight:800,cursor:"pointer",
              boxShadow:"0 4px 24px rgba(255,209,0,0.35)",transition:"all .2s",fontFamily:"'Sora',sans-serif",
              display:"flex",alignItems:"center",gap:8,
            }} onMouseOver={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(255,209,0,0.45)"}} onMouseOut={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="0 4px 24px rgba(255,209,0,0.35)"}}>
              Browse All Events <span style={{animation:"bounceX 1.5s infinite"}}>→</span>
            </button>
          </div>

          {/* Stats row */}
          <div style={{display:"flex",gap:32,marginTop:52,flexWrap:"wrap"}}>
            {[["74+","Events Covered"],["5","Study Modes"],["AI","Powered Tutor"],["Free","Always"]].map(([v,l])=>(
              <div key={l}>
                <div style={{fontSize:26,fontWeight:800,color:"#fff",lineHeight:1,fontFamily:"'Playfair Display',serif"}}>{v}</div>
                <div style={{fontSize:12,color:"rgba(255,255,255,0.45)",fontWeight:500,marginTop:3,letterSpacing:".03em"}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{maxWidth:1200,margin:"0 auto",padding:"72px 24px 0"}}>
        <div style={{textAlign:"center",marginBottom:52}}>
          <div style={{display:"inline-block",background:T.surfaceAlt,borderRadius:999,padding:"4px 16px",fontSize:12,fontWeight:700,color:T.blue,letterSpacing:".08em",marginBottom:14,border:`1px solid ${T.border}`}}>EVERYTHING YOU NEED</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,4vw,40px)",fontWeight:900,color:T.text,lineHeight:1.2}}>Built for competitors,<br/>by people who get it.</h2>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:18,marginBottom:72}}>
          {[
            {icon:"🎯",title:"AI Practice Questions",sub:"Objective Tests",desc:"Questions weighted by the exact FBLA knowledge area percentages. Choose your difficulty, track your score, and see instant explanations.",color:"#3b82f6"},
            {icon:"🎭",title:"Role Play Coaching",sub:"Role Play Events",desc:"Paste any scenario and get a full structured prep guide: problem definition, alternatives, solution, and likely judge questions.",color:"#10b981"},
            {icon:"📋",title:"Interactive Rubrics",sub:"Presentation Events",desc:"Tap through every rubric criterion as you prepare. Generate AI coaching tips and mock judge questions for Q&A practice.",color:"#f59e0b"},
            {icon:"🃏",title:"Flashcard Mode",sub:"Objective Tests",desc:"AI-generated flip cards covering key terms, formulas, and concepts. Track which cards you know and focus on the rest.",color:"#8b5cf6"},
            {icon:"🤖",title:"AI Tutor Chat",sub:"All Events",desc:"Chat with an AI coach who knows your event guidelines cold. Ask anything — from concept explanations to presentation feedback.",color:"#ec4899"},
            {icon:"📚",title:"Study Guides",sub:"All Events",desc:"Knowledge area breakdowns, weighted study focus, topic lists, and official FBLA resources all in one place.",color:"#06b6d4"},
          ].map(f=>(
            <div key={f.title} className="hover-lift" style={{background:T.card,border:`1px solid ${T.cardBorder}`,borderRadius:16,padding:24,cursor:"default",transition:"border-color .2s"}}
              onMouseOver={e=>e.currentTarget.style.borderColor=f.color+"66"} onMouseOut={e=>e.currentTarget.style.borderColor=T.cardBorder}>
              <div style={{width:44,height:44,borderRadius:12,background:`${f.color}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,marginBottom:16}}>{f.icon}</div>
              <div style={{fontSize:10,fontWeight:700,color:f.color,letterSpacing:".1em",marginBottom:6,textTransform:"uppercase"}}>{f.sub}</div>
              <h3 style={{fontWeight:700,fontSize:16,color:T.text,marginBottom:8}}>{f.title}</h3>
              <p style={{color:T.textMuted,fontSize:13,lineHeight:1.65}}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Event type cards */}
        <div style={{marginBottom:72}}>
          <div style={{textAlign:"center",marginBottom:36}}>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(22px,3vw,32px)",fontWeight:700,color:T.text}}>Every event type, fully supported.</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:14}}>
            {Object.entries(TYPE_META).map(([type,meta])=>(
              <div key={type} className="hover-lift" onClick={onBrowse} style={{background:T.card,border:`1px solid ${T.cardBorder}`,borderRadius:14,padding:22,cursor:"pointer",borderTop:`3px solid ${meta.color}`}}>
                <div style={{fontSize:28,marginBottom:10}}>{meta.emoji}</div>
                <div style={{fontWeight:700,fontSize:15,color:T.text,marginBottom:6}}>{type}</div>
                <div style={{fontSize:22,fontWeight:800,color:meta.color,fontFamily:"'Playfair Display',serif",marginBottom:4}}>{EVENTS.filter(e=>e.type===type).length}</div>
                <div style={{fontSize:12,color:T.textMuted}}>events available</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div style={{background:`linear-gradient(135deg,#003F87,#001a5c)`,borderRadius:20,padding:"52px 40px",textAlign:"center",marginBottom:64,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:-60,right:-60,width:250,height:250,background:"radial-gradient(circle,rgba(255,209,0,0.1) 0%,transparent 70%)"}}/>
          <div style={{position:"absolute",bottom:-40,left:-20,width:200,height:200,background:"radial-gradient(circle,rgba(79,142,247,0.15) 0%,transparent 70%)"}}/>
          <div style={{position:"relative",zIndex:1}}>
            <div style={{fontSize:32,marginBottom:14}}>🏆</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(22px,4vw,34px)",fontWeight:900,color:"#fff",marginBottom:12}}>Ready to place at State?</h2>
            <p style={{color:"rgba(255,255,255,0.6)",fontSize:15,marginBottom:28,maxWidth:400,margin:"0 auto 28px"}}>Find your event and start prepping in under 30 seconds.</p>
            <button onClick={onBrowse} style={{background:"linear-gradient(135deg,#FFD100,#f0a500)",color:"#003F87",border:"none",padding:"14px 36px",borderRadius:12,fontSize:15,fontWeight:800,cursor:"pointer",fontFamily:"'Sora',sans-serif",boxShadow:"0 4px 20px rgba(255,209,0,0.3)"}}>
              Find My Event →
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{borderTop:`1px solid ${T.border}`,padding:"28px 24px",textAlign:"center"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginBottom:10}}>
          <div style={{width:28,height:28,borderRadius:7,background:"linear-gradient(135deg,#FFD100,#f0a500)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <svg width="16" height="16" viewBox="0 0 100 100" fill="none"><path d="M50 10L85 30V70L50 90L15 70V30L50 10Z" fill="#003F87"/><text x="50" y="62" textAnchor="middle" fontSize="42" fontWeight="900" fill="#003F87" fontFamily="Arial">F</text></svg>
          </div>
          <span style={{fontWeight:700,color:T.text,fontSize:15,fontFamily:"'Sora',sans-serif"}}>FBLA Compete</span>
        </div>
        <p style={{color:T.textMuted,fontSize:13,marginBottom:6}}>2025–2026 Season · Built on official NYS FBLA Guidelines</p>
        <p style={{color:T.textFaint,fontSize:12}}>
          Created by <span style={{fontWeight:700,color:T.blue}}>Jivraj Singh Narula</span>
        </p>
      </div>
    </div>
  );
}

// ─── EVENTS BROWSER ──────────────────────────────────────────────────────────
function EventsBrowser({T, events, search, setSearch, filterType, setFilterType, onSelect, dark}) {
  const ALL_TYPES = ["All","Objective Test","Presentation","Role Play","Production"];
  return (
    <div style={{maxWidth:1240,margin:"0 auto",padding:"32px 24px"}}>
      {/* Header */}
      <div style={{marginBottom:28}}>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:"clamp(24px,4vw,36px)",color:T.text,marginBottom:6}}>All FBLA Events</h1>
        <p style={{color:T.textMuted,fontSize:14}}>2025–2026 High School Competitive Events · {EVENTS.length} total</p>
      </div>

      {/* Filters */}
      <div style={{display:"flex",gap:12,marginBottom:28,flexWrap:"wrap",alignItems:"center"}}>
        <div style={{position:"relative",flex:"1",minWidth:200,maxWidth:360}}>
          <span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",fontSize:15,opacity:.5,pointerEvents:"none"}}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search events..." style={{width:"100%",padding:"11px 14px 11px 40px",border:`1.5px solid ${T.inputBorder}`,borderRadius:10,fontSize:13,background:T.inputBg,color:T.text,fontFamily:"'Sora',sans-serif"}} onFocus={e=>e.target.style.borderColor=T.blue} onBlur={e=>e.target.style.borderColor=T.inputBorder} />
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {ALL_TYPES.map(t=>{
            const active = filterType===t;
            const meta = t!=="All" ? TYPE_META[t] : null;
            return (
              <button key={t} onClick={()=>setFilterType(t)} style={{padding:"8px 14px",borderRadius:8,border:`1.5px solid ${active?(meta?meta.color:T.blue):T.border}`,background:active?(meta?`${meta.color}18`:`${T.blue}18`):"transparent",color:active?(meta?meta.color:T.blue):T.textMuted,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Sora',sans-serif",transition:"all .15s"}}>
                {t!=="All"&&meta&&<span style={{marginRight:4}}>{meta.emoji}</span>}{t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(285px,1fr))",gap:14}}>
        {events.map(ev=>{
          const meta = TYPE_META[ev.type]||TYPE_META["Objective Test"];
          return (
            <div key={ev.id} className="hover-lift" onClick={()=>onSelect(ev)} style={{
              background:T.card,border:`1px solid ${T.cardBorder}`,borderRadius:14,padding:20,cursor:"pointer",
              transition:"border-color .2s,transform .2s,box-shadow .2s",
            }} onMouseOver={e=>{e.currentTarget.style.borderColor=meta.color+"66";e.currentTarget.style.boxShadow=`0 8px 32px ${meta.color}18`}} onMouseOut={e=>{e.currentTarget.style.borderColor=T.cardBorder;e.currentTarget.style.boxShadow="none"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                <span style={{fontSize:22}}>{meta.emoji}</span>
                <span style={{background:meta.bg,color:meta.color,borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700,letterSpacing:".02em"}}>{ev.type}</span>
              </div>
              <h3 style={{fontWeight:700,fontSize:15,color:T.text,marginBottom:6,lineHeight:1.3}}>{ev.name}</h3>
              <p style={{color:T.textMuted,fontSize:12,lineHeight:1.6,marginBottom:14}}>{ev.desc?.substring(0,80)}...</p>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:11,color:T.textFaint,fontWeight:500}}>Gr {ev.grades} · {ev.team}</span>
                <div style={{display:"flex",alignItems:"center",gap:4,fontSize:12,fontWeight:700,color:meta.color}}>Prep <span style={{animation:"bounceX 2s infinite"}}>→</span></div>
              </div>
            </div>
          );
        })}
      </div>
      {events.length===0&&(
        <div style={{textAlign:"center",padding:"80px 20px",color:T.textMuted}}>
          <div style={{fontSize:48,marginBottom:16}}>🔍</div>
          <p style={{fontSize:16,fontWeight:600,marginBottom:6}}>No events found</p>
          <p style={{fontSize:13}}>Try a different search or filter</p>
        </div>
      )}
    </div>
  );
}

// ─── EVENT PAGE ───────────────────────────────────────────────────────────────
function EventPage({T, event, activeTab, setActiveTab, dark}) {
  const isTest = event.type==="Objective Test"||event.type==="Production";
  const isPresentation = event.type==="Presentation";
  const isRolePlay = event.type==="Role Play";
  const meta = TYPE_META[event.type]||TYPE_META["Objective Test"];

  const tabs = [
    {id:"overview",label:"Overview",icon:"📋"},
    {id:"study",label:"Study Guide",icon:"📚"},
    ...(isTest?[{id:"flashcards",label:"Flashcards",icon:"🃏"},{id:"practice",label:"Practice Qs",icon:"🎯"}]:[]),
    ...(isPresentation?[{id:"rubric",label:"Rubric & Prep",icon:"✅"}]:[]),
    ...(isRolePlay?[{id:"roleplay",label:"Role Play Prep",icon:"🎭"}]:[]),
    {id:"tutor",label:"AI Tutor",icon:"🤖"},
  ];

  return (
    <div style={{maxWidth:1180,margin:"0 auto",padding:"24px 24px 48px"}}>
      {/* Event Header */}
      <div style={{background:`linear-gradient(135deg,${T.blueDeep} 0%,#001a60 100%)`,borderRadius:18,padding:"30px 32px",marginBottom:20,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,width:200,height:200,background:`radial-gradient(circle,${meta.color}20 0%,transparent 70%)`}}/>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
            <span style={{background:meta.bg,color:meta.color,borderRadius:6,padding:"4px 12px",fontSize:12,fontWeight:700}}>{meta.emoji} {event.type}</span>
            <span style={{background:"rgba(255,255,255,0.1)",color:"rgba(255,255,255,0.8)",borderRadius:6,padding:"4px 12px",fontSize:12,fontWeight:600}}>Grades {event.grades}</span>
            <span style={{background:"rgba(255,255,255,0.1)",color:"rgba(255,255,255,0.8)",borderRadius:6,padding:"4px 12px",fontSize:12,fontWeight:600}}>{event.team}</span>
            {event.topic2526&&<span style={{background:"rgba(255,209,0,0.15)",color:"#FFD100",borderRadius:6,padding:"4px 12px",fontSize:12,fontWeight:600}}>📌 Has 2025-26 Topic</span>}
          </div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(20px,4vw,30px)",fontWeight:900,color:"#fff",marginBottom:10}}>{event.name}</h1>
          <p style={{color:"rgba(255,255,255,0.65)",fontSize:13,maxWidth:600,lineHeight:1.7}}>{event.desc}</p>
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{background:T.card,border:`1px solid ${T.cardBorder}`,borderRadius:12,marginBottom:20,overflow:"hidden"}}>
        <div style={{display:"flex",overflowX:"auto",borderBottom:`1px solid ${T.border}`}}>
          {tabs.map(tab=>{
            const active = activeTab===tab.id;
            return (
              <button key={tab.id} onClick={()=>setActiveTab(tab.id)} className="tab-btn" style={{
                color:active?meta.color:T.textMuted,
                borderBottom:`2.5px solid ${active?meta.color:"transparent"}`,
                paddingBottom:12,
              }}>
                <span>{tab.icon}</span>{tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="fadeUp" key={activeTab}>
        {activeTab==="overview"  && <OverviewTab T={T} event={event} meta={meta}/>}
        {activeTab==="study"     && <StudyTab T={T} event={event} meta={meta}/>}
        {activeTab==="flashcards"&& <FlashcardsTab T={T} event={event} meta={meta}/>}
        {activeTab==="practice"  && <PracticeTab T={T} event={event} meta={meta}/>}
        {activeTab==="rubric"    && <RubricTab T={T} event={event} meta={meta}/>}
        {activeTab==="roleplay"  && <RolePlayTab T={T} event={event} meta={meta}/>}
        {activeTab==="tutor"     && <TutorTab T={T} event={event} meta={meta}/>}
      </div>
    </div>
  );
}

// ─── SHARED CARD ─────────────────────────────────────────────────────────────
function Card({T, children, style={}, onClick}) {
  return <div style={{background:T.card,border:`1px solid ${T.cardBorder}`,borderRadius:14,padding:22,...style}} onClick={onClick}>{children}</div>;
}

function SectionTitle({T, children, action}) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
      <h2 style={{fontWeight:700,fontSize:16,color:T.text}}>{children}</h2>
      {action}
    </div>
  );
}

function AIButton({T, onClick, loading, label, icon="✨"}) {
  return (
    <button onClick={onClick} disabled={loading} style={{
      background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,color:"#fff",border:"none",
      padding:"8px 16px",borderRadius:8,fontSize:12,fontWeight:700,cursor:"pointer",
      display:"flex",alignItems:"center",gap:6,fontFamily:"'Sora',sans-serif",
      boxShadow:`0 2px 12px ${T.blue}44`,transition:"all .2s",
    }}>
      {loading?<span style={{width:14,height:14,border:"2px solid rgba(255,255,255,.3)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin .6s linear infinite"}}/>:<span>{icon}</span>}
      {loading?"Loading...":label}
    </button>
  );
}

// ─── OVERVIEW TAB ─────────────────────────────────────────────────────────────
function OverviewTab({T, event, meta}) {
  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 320px",gap:16}}>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <Card T={T}>
          <SectionTitle T={T}>Event Details</SectionTitle>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[["Event Type",event.type],["Format",event.type==="Objective Test"?"100 Q / 50 min":event.type==="Production"?"2hr Production":event.type==="Role Play"?"Test + 20min Prep + 7min Roleplay":`${event.format?.setup||3}min setup / ${event.format?.present}min present / ${event.format?.qa||0}min Q&A`],["Grades",event.grades],["Team",event.team]].map(([l,v])=>(
              <div key={l} style={{background:T.surfaceAlt,borderRadius:9,padding:"12px 14px",border:`1px solid ${T.border}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.textFaint,textTransform:"uppercase",letterSpacing:".07em",marginBottom:4}}>{l}</div>
                <div style={{fontWeight:700,fontSize:13,color:T.text}}>{v}</div>
              </div>
            ))}
          </div>
        </Card>

        {event.format&&(
          <Card T={T}>
            <SectionTitle T={T}>Timing & Format</SectionTitle>
            <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:event.format.prejudge?14:0}}>
              {event.format.prepTime&&<TimingChip T={T} label="Prep" value={event.format.prepTime} unit="min" color="#f59e0b"/>}
              {event.format.setup>0&&<TimingChip T={T} label="Setup" value={event.format.setup} unit="min" color="#3b82f6"/>}
              {event.format.present>0&&<TimingChip T={T} label="Present" value={event.format.present} unit="min" color={meta.color}/>}
              {event.format.qa>0&&<TimingChip T={T} label="Q&A" value={event.format.qa} unit="min" color="#10b981"/>}
            </div>
            {event.format.prejudge&&<div style={{background:`${T.gold}18`,border:`1px solid ${T.gold}44`,borderRadius:9,padding:"10px 14px",fontSize:12,color:T.text}}><strong style={{color:"#f59e0b"}}>⚠️ Pre-judged Component:</strong> {event.format.prejudge}</div>}
          </Card>
        )}

        {event.topic2526&&(
          <Card T={T} style={{borderLeft:`3px solid #FFD100`}}>
            <SectionTitle T={T}>📌 2025–2026 Topic</SectionTitle>
            <p style={{color:T.textMuted,lineHeight:1.75,fontSize:13}}>{event.topic2526}</p>
          </Card>
        )}
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        {event.ka&&event.ka.length>0&&(
          <Card T={T}>
            <SectionTitle T={T}>Knowledge Areas</SectionTitle>
            {event.ka.map(({a,p})=>(
              <div key={a} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:12,color:T.text,fontWeight:500}}>{a}</span>
                  <span style={{fontSize:12,fontWeight:800,color:meta.color}}>{p}%</span>
                </div>
                <div style={{background:T.border,borderRadius:999,height:5}}>
                  <div style={{width:`${p}%`,height:"100%",background:`linear-gradient(90deg,${T.blue},${meta.color})`,borderRadius:999,transition:"width .6s"}}/>
                </div>
              </div>
            ))}
          </Card>
        )}

        <Card T={T} style={{background:`linear-gradient(135deg,${T.blueDeep},#001a60)`,border:"none"}}>
          <div style={{fontWeight:700,color:"#FFD100",marginBottom:12,fontSize:13}}>💡 Pro Tips</div>
          <ul style={{margin:0,paddingLeft:16}}>
            {(event.type==="Objective Test"?["Study by knowledge area weight","Daily practice questions","Use flashcards for fast review","Timed mock tests final week"]:event.type==="Role Play"?["Structure: Define → Analyze → Solve","Know all knowledge areas too","Practice out loud in 7 min","Engage with judges interactively"]:["Know every rubric point","Practice timing precisely","Prep for every Q&A question","Open strong, close stronger"]).map(t=>(
              <li key={t} style={{fontSize:12,color:"rgba(255,255,255,0.7)",marginBottom:6,lineHeight:1.5}}>{t}</li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function TimingChip({T, label, value, unit, color}) {
  return (
    <div style={{background:`${color}18`,border:`1px solid ${color}44`,borderRadius:9,padding:"10px 16px",textAlign:"center",minWidth:70}}>
      <div style={{fontWeight:800,fontSize:20,color,lineHeight:1}}>{value}</div>
      <div style={{fontSize:10,color:T.textMuted,marginTop:2,fontWeight:600}}>{unit} {label}</div>
    </div>
  );
}

// ─── STUDY TAB ────────────────────────────────────────────────────────────────
function StudyTab({T, event, meta}) {
  return (
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        {event.ka&&event.ka.length>0&&(
          <Card T={T}>
            <SectionTitle T={T}>Knowledge Area Breakdown</SectionTitle>
            {event.ka.map(({a,p})=>(
              <div key={a} style={{marginBottom:16,paddingBottom:16,borderBottom:`1px solid ${T.border}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                  <div style={{fontWeight:700,fontSize:14,color:T.text}}>{a}</div>
                  <span style={{background:meta.bg,color:meta.color,borderRadius:6,padding:"2px 10px",fontSize:12,fontWeight:800}}>{p}%</span>
                </div>
                <div style={{background:T.border,borderRadius:999,height:7,marginBottom:6}}>
                  <div style={{width:`${p}%`,height:"100%",background:`linear-gradient(90deg,${T.blue},${meta.color})`,borderRadius:999}}/>
                </div>
                <p style={{fontSize:11,color:T.textFaint}}>{p>=25?"⭐ Highest priority":p>=15?"✦ High priority":"• Supporting area"} · ~{p} questions per 100</p>
              </div>
            ))}
          </Card>
        )}
        {event.topics&&event.topics.length>0&&(
          <Card T={T}>
            <SectionTitle T={T}>Key Topics to Study</SectionTitle>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {event.topics.map(t=>(
                <div key={t} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 12px",background:T.surfaceAlt,borderRadius:8,fontSize:12,color:T.text,border:`1px solid ${T.border}`}}>
                  <span style={{color:meta.color,fontSize:12}}>✦</span>{t}
                </div>
              ))}
            </div>
          </Card>
        )}
        {event.rubric&&(
          <Card T={T}>
            <SectionTitle T={T}>What Judges Score</SectionTitle>
            {event.rubric.map(r=>(
              <div key={r.c} style={{display:"flex",justifyContent:"space-between",padding:"11px 0",borderBottom:`1px solid ${T.border}`,gap:12}}>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:13,color:T.text,marginBottom:2}}>{r.c}</div>
                  <div style={{fontSize:12,color:T.textMuted}}>{r.d}</div>
                </div>
                <span style={{background:`${T.gold}20`,color:"#f59e0b",borderRadius:6,padding:"3px 10px",fontSize:12,fontWeight:800,flexShrink:0}}>{r.p} pts</span>
              </div>
            ))}
          </Card>
        )}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        {event.resources&&event.resources.length>0&&(
          <Card T={T}>
            <SectionTitle T={T}>Official Resources</SectionTitle>
            {event.resources.map(r=>(
              <a key={r.u} href={r.u} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:8,padding:"11px 13px",background:T.surfaceAlt,borderRadius:8,marginBottom:8,textDecoration:"none",color:T.blue,fontSize:12,fontWeight:600,border:`1px solid ${T.border}`,transition:"border-color .15s"}} onMouseOver={e=>e.currentTarget.style.borderColor=T.blue+"66"} onMouseOut={e=>e.currentTarget.style.borderColor=T.border}>
                <span>🔗</span>{r.t}<span style={{marginLeft:"auto",opacity:.5}}>↗</span>
              </a>
            ))}
          </Card>
        )}
        <Card T={T}>
          <SectionTitle T={T}>Study Schedule</SectionTitle>
          <div style={{fontSize:12,color:T.textMuted,lineHeight:2}}>
            {event.type==="Objective Test"?<><p><strong style={{color:T.text}}>Weeks 1-2:</strong> Read all topics, use AI Tutor</p><p><strong style={{color:T.text}}>Weeks 3-4:</strong> Daily 25-question sets</p><p><strong style={{color:T.text}}>Final week:</strong> 50-question timed tests</p></>:<><p><strong style={{color:T.text}}>Weeks 1-2:</strong> Study rubric, draft content</p><p><strong style={{color:T.text}}>Week 3:</strong> Practice 3× per week with timer</p><p><strong style={{color:T.text}}>Final week:</strong> Mock run-throughs with Q&A</p></>}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── FLASHCARDS ───────────────────────────────────────────────────────────────
function FlashcardsTab({T, event, meta}) {
  const [cards, setCards] = useState([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);
  const [known, setKnown] = useState(new Set());

  const generate = async () => {
    setLoading(true);
    const kaStr = event.ka?.map(k=>k.a).join(", ")||"";
    const tStr = event.topics?.join(", ")||"";
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-20250514",max_tokens:2000,
        messages:[{role:"user",content:`Create 20 flashcards for the FBLA "${event.name}" event.\nKnowledge areas: ${kaStr}\nTopics: ${tStr}\nReturn ONLY a JSON array of 20: [{"front":"term or question","back":"answer or definition"}]\nNo markdown, no extra text.`}]
      })});
      const d = await res.json();
      const raw = d.content?.map(c=>c.text||"").join("")||"[]";
      setCards(JSON.parse(raw.replace(/```json|```/g,"").trim()));
      setIdx(0);setFlipped(false);setKnown(new Set());
    } catch(e){alert("Error. Try again.")}
    setLoading(false);
  };

  const next = useCallback(()=>{setFlipped(false);setTimeout(()=>setIdx(i=>(i+1)%Math.max(cards.length,1)),100);},[cards.length]);
  const prev = useCallback(()=>{setFlipped(false);setTimeout(()=>setIdx(i=>(i-1+Math.max(cards.length,1))%Math.max(cards.length,1)),100);},[cards.length]);
  const markKnown = ()=>{setKnown(k=>new Set([...k,idx]));next();};

  if(!cards.length) return (
    <div style={{maxWidth:520,margin:"0 auto"}}>
      <Card T={T} style={{textAlign:"center",padding:40}}>
        <div style={{fontSize:52,marginBottom:16}}>🃏</div>
        <h2 style={{fontWeight:800,fontSize:20,color:T.text,marginBottom:8}}>Flashcard Mode</h2>
        <p style={{color:T.textMuted,marginBottom:28,lineHeight:1.65,fontSize:13}}>AI generates 20 flashcards covering key terms and concepts. Flip each card to reveal the answer.</p>
        <AIButton T={T} onClick={generate} loading={loading} label="Generate 20 Flashcards" icon="🃏"/>
      </Card>
    </div>
  );

  const card = cards[idx];
  const pct = Math.round((known.size/cards.length)*100);

  return (
    <div style={{maxWidth:580,margin:"0 auto"}}>
      {/* Progress */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <span style={{fontSize:13,color:T.textMuted,fontWeight:600}}>{idx+1} / {cards.length}</span>
        <div style={{display:"flex",gap:8}}>
          <span style={{fontSize:12,fontWeight:700,color:"#10b981"}}>✓ {known.size} known</span>
          <button onClick={()=>{setCards([]);setKnown(new Set())}} style={{background:"none",border:`1px solid ${T.border}`,borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:11,color:T.textMuted,fontFamily:"'Sora',sans-serif"}}>Reset</button>
          <button onClick={generate} style={{background:"none",border:`1px solid ${T.blue}`,borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:11,color:T.blue,fontWeight:700,fontFamily:"'Sora',sans-serif"}}>New Set</button>
        </div>
      </div>
      <div style={{background:T.border,borderRadius:999,height:4,marginBottom:20}}>
        <div style={{width:`${pct}%`,height:"100%",background:"#10b981",borderRadius:999,transition:"width .4s"}}/>
      </div>

      {/* Card */}
      <div className="fc-container" style={{marginBottom:18}} onClick={()=>setFlipped(f=>!f)}>
        <div className={`fc-inner${flipped?" flipped":""}`}>
          <div className="fc-face fc-front" style={{background:`linear-gradient(135deg,${T.blueDeep},#001560)`,border:"none"}}>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:10,fontWeight:700,color:"rgba(255,255,255,.35)",letterSpacing:".15em",textTransform:"uppercase",marginBottom:14}}>TERM / QUESTION</div>
              <div style={{fontSize:17,fontWeight:700,color:"#fff",lineHeight:1.5}}>{card.front}</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,.3)",marginTop:16}}>tap to flip ↻</div>
            </div>
          </div>
          <div className="fc-face fc-back" style={{background:`linear-gradient(135deg,#FFD100,#f0a500)`}}>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:10,fontWeight:700,color:"rgba(0,39,104,.4)",letterSpacing:".15em",textTransform:"uppercase",marginBottom:14}}>ANSWER</div>
              <div style={{fontSize:15,fontWeight:700,color:"#003F87",lineHeight:1.6}}>{card.back}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
        <button onClick={prev} style={{padding:"12px",border:`1.5px solid ${T.border}`,borderRadius:10,background:T.card,cursor:"pointer",fontWeight:700,fontSize:13,color:T.text,fontFamily:"'Sora',sans-serif"}}>← Prev</button>
        <button onClick={markKnown} style={{padding:"12px",background:"linear-gradient(135deg,#10b981,#059669)",border:"none",borderRadius:10,cursor:"pointer",fontWeight:800,fontSize:13,color:"#fff",fontFamily:"'Sora',sans-serif"}}>✓ Got it</button>
        <button onClick={next} style={{padding:"12px",border:`1.5px solid ${T.border}`,borderRadius:10,background:T.card,cursor:"pointer",fontWeight:700,fontSize:13,color:T.text,fontFamily:"'Sora',sans-serif"}}>Next →</button>
      </div>
    </div>
  );
}

// ─── PRACTICE QUESTIONS ───────────────────────────────────────────────────────
function PracticeTab({T, event, meta}) {
  const [stage, setStage] = useState("config");
  const [diff, setDiff] = useState("Medium");
  const [count, setCount] = useState(10);
  const [qs, setQs] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [sel, setSel] = useState(null);
  const [rev, setRev] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const start = async () => {
    setStage("loading");
    const kaStr = event.ka?.map(k=>`${k.a}: ${k.p}%`).join(", ")||"";
    const tStr = event.topics?.join(", ")||"";
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-20250514",max_tokens:5000,
        messages:[{role:"user",content:`FBLA "${event.name}" exam. Generate exactly ${count} multiple choice questions at ${diff} difficulty.\nKnowledge areas (% weight): ${kaStr}\nTopics: ${tStr}\nEach has 4 options A-D, correct answer letter, 1-2 sentence explanation, knowledge_area field.\n${diff==="Easy"?"Focus on definitions.":diff==="Hard"?"Complex scenario-based questions.":"Mix recall and application."}\nReturn ONLY valid JSON array: [{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"correct":"A","explanation":"...","knowledge_area":"..."}]`}]
      })});
      const d = await res.json();
      const raw = d.content?.map(c=>c.text||"").join("")||"[]";
      setQs(JSON.parse(raw.replace(/```json|```/g,"").trim()));
      setQIdx(0);setSel(null);setRev(false);setScore(0);setAnswers([]);setStage("quiz");
    } catch(e){alert("Generation failed. Try again.");setStage("config");}
  };

  const reveal = ()=>{if(!sel) return;setRev(true);const q=qs[qIdx];if(sel===q.correct)setScore(s=>s+1);setAnswers(a=>[...a,{question:q.question,sel,correct:q.correct,isCorrect:sel===q.correct,ka:q.knowledge_area}]);};
  const next = ()=>{if(qIdx+1>=qs.length){setStage("results");}else{setQIdx(i=>i+1);setSel(null);setRev(false);}};

  if(stage==="config") return (
    <div style={{maxWidth:540,margin:"0 auto"}}>
      <Card T={T} style={{padding:30}}>
        <SectionTitle T={T}>Generate Practice Exam</SectionTitle>
        <p style={{color:T.textMuted,marginBottom:24,fontSize:13,lineHeight:1.65}}>Questions are AI-generated and weighted by the official FBLA knowledge area percentages.</p>
        <div style={{marginBottom:22}}>
          <div style={{fontWeight:700,color:T.textMuted,fontSize:11,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Difficulty</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
            {["Easy","Medium","Hard","Mixed"].map(d=>(
              <button key={d} onClick={()=>setDiff(d)} style={{padding:"10px",borderRadius:9,border:`1.5px solid ${diff===d?meta.color:T.border}`,background:diff===d?`${meta.color}18`:T.surfaceAlt,color:diff===d?meta.color:T.textMuted,fontWeight:700,cursor:"pointer",fontSize:12,fontFamily:"'Sora',sans-serif",transition:"all .15s"}}>{d}</button>
            ))}
          </div>
        </div>
        <div style={{marginBottom:26}}>
          <div style={{fontWeight:700,color:T.textMuted,fontSize:11,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Questions</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
            {[10,25,50].map(c=>(
              <button key={c} onClick={()=>setCount(c)} style={{padding:"12px",borderRadius:9,border:`1.5px solid ${count===c?meta.color:T.border}`,background:count===c?`${meta.color}18`:T.surfaceAlt,color:count===c?meta.color:T.textMuted,fontWeight:800,cursor:"pointer",fontSize:18,fontFamily:"'Playfair Display',serif",transition:"all .15s"}}>{c}</button>
            ))}
          </div>
        </div>
        {event.ka?.length>0&&(
          <div style={{background:T.surfaceAlt,borderRadius:10,padding:14,marginBottom:24,border:`1px solid ${T.border}`}}>
            <div style={{fontSize:11,fontWeight:700,color:T.textMuted,letterSpacing:".07em",marginBottom:8,textTransform:"uppercase"}}>Distribution Preview</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
              {event.ka.map(k=>(
                <span key={k.a} style={{background:meta.bg,color:meta.color,borderRadius:5,padding:"2px 8px",fontSize:11,fontWeight:700}}>{k.a}: ~{Math.round(count*k.p/100)}q</span>
              ))}
            </div>
          </div>
        )}
        <button onClick={start} style={{width:"100%",padding:13,background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,color:"#fff",border:"none",borderRadius:10,fontSize:15,fontWeight:800,cursor:"pointer",fontFamily:"'Sora',sans-serif",boxShadow:`0 4px 20px ${T.blue}44`}}>
          🚀 Start {count}-Question Exam
        </button>
      </Card>
    </div>
  );

  if(stage==="loading") return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"80px 20px",gap:16,color:T.textMuted}}>
      <div style={{width:48,height:48,border:`3px solid ${T.border}`,borderTopColor:T.blue,borderRadius:"50%",animation:"spin .8s linear infinite"}}/>
      <div style={{fontWeight:700,color:T.text,fontSize:16}}>Generating your practice exam...</div>
      <div style={{fontSize:13}}>{count} {diff.toLowerCase()} questions weighted by FBLA guidelines</div>
    </div>
  );

  const q = qs[qIdx];
  if(stage==="quiz"&&q) return (
    <div style={{maxWidth:660,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <span style={{fontSize:13,color:T.textMuted,fontWeight:600}}>Q {qIdx+1} of {qs.length}</span>
        <span style={{fontSize:13,fontWeight:800,color:meta.color}}>{score}/{qIdx} correct</span>
      </div>
      <div style={{background:T.border,borderRadius:999,height:4,marginBottom:20}}>
        <div style={{width:`${(qIdx/qs.length)*100}%`,height:"100%",background:`linear-gradient(90deg,${T.blue},${meta.color})`,borderRadius:999,transition:"width .4s"}}/>
      </div>
      <Card T={T} style={{padding:26}}>
        <div style={{display:"flex",gap:6,marginBottom:14}}>
          <span style={{background:meta.bg,color:meta.color,borderRadius:5,padding:"2px 9px",fontSize:11,fontWeight:700}}>{q.knowledge_area}</span>
          <span style={{background:T.surfaceAlt,color:T.textMuted,borderRadius:5,padding:"2px 9px",fontSize:11,fontWeight:600}}>{diff}</span>
        </div>
        <p style={{fontSize:15,fontWeight:600,color:T.text,lineHeight:1.65,marginBottom:20}}>{q.question}</p>
        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:18}}>
          {q.options.map((opt,i)=>{
            const letter=["A","B","C","D"][i];
            const isCorrect=rev&&letter===q.correct;
            const isWrong=rev&&letter===sel&&sel!==q.correct;
            const isSelected=!rev&&sel===letter;
            const borderColor = isCorrect?"#10b981":isWrong?"#ef4444":isSelected?T.blue:T.border;
            const bg = isCorrect?`rgba(16,185,129,0.12)`:isWrong?`rgba(239,68,68,0.12)`:isSelected?`${T.blue}18`:T.surfaceAlt;
            return (
              <button key={letter} className="option-btn" onClick={()=>!rev&&setSel(letter)} disabled={rev} style={{borderColor,background:bg,fontFamily:"'Sora',sans-serif"}}>
                <span style={{minWidth:26,height:26,background:isCorrect?"#10b981":isWrong?"#ef4444":isSelected?T.blue:T.border,color:isCorrect||isWrong||isSelected?"#fff":T.textMuted,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:12,flexShrink:0}}>{letter}</span>
                <span style={{fontSize:13,color:T.text,lineHeight:1.5}}>{opt.slice(3)}</span>
              </button>
            );
          })}
        </div>
        {rev&&(
          <div style={{background:sel===q.correct?`rgba(16,185,129,0.12)`:`rgba(239,68,68,0.12)`,border:`1px solid ${sel===q.correct?"#10b981":"#ef4444"}`,borderRadius:10,padding:14,marginBottom:14}}>
            <div style={{fontWeight:800,color:sel===q.correct?"#10b981":"#ef4444",marginBottom:5}}>{sel===q.correct?"✅ Correct!":"❌ Incorrect — Correct Answer: "+q.correct}</div>
            <p style={{margin:0,color:T.text,fontSize:13,lineHeight:1.65}}>{q.explanation}</p>
          </div>
        )}
        <div style={{display:"flex",gap:10}}>
          {!rev
            ?<button onClick={reveal} disabled={!sel} style={{flex:1,padding:12,background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,color:"#fff",border:"none",borderRadius:10,fontWeight:800,fontSize:14,cursor:"pointer",fontFamily:"'Sora',sans-serif"}}>Check Answer</button>
            :<button onClick={next} style={{flex:1,padding:12,background:`linear-gradient(135deg,#FFD100,#f0a500)`,color:"#003F87",border:"none",borderRadius:10,fontWeight:800,fontSize:14,cursor:"pointer",fontFamily:"'Sora',sans-serif"}}>{qIdx+1>=qs.length?"View Results 🏁":"Next Question →"}</button>
          }
        </div>
      </Card>
    </div>
  );

  if(stage==="results") {
    const pct = Math.round((score/qs.length)*100);
    const byArea = {};
    answers.forEach(a=>{if(!byArea[a.ka])byArea[a.ka]={c:0,t:0};byArea[a.ka].t++;if(a.isCorrect)byArea[a.ka].c++;});
    const resultColor = pct>=80?"#10b981":pct>=60?"#f59e0b":"#ef4444";
    return (
      <div style={{maxWidth:560,margin:"0 auto",display:"flex",flexDirection:"column",gap:16}}>
        <Card T={T} style={{padding:32,textAlign:"center"}}>
          <div style={{fontSize:52,marginBottom:14}}>{pct>=80?"🏆":pct>=60?"📈":"📚"}</div>
          <div style={{fontSize:48,fontWeight:900,color:resultColor,fontFamily:"'Playfair Display',serif",lineHeight:1,marginBottom:4}}>{pct}%</div>
          <div style={{fontSize:16,color:T.textMuted,marginBottom:20}}>{score} / {qs.length} correct</div>
          <div style={{background:T.border,borderRadius:999,height:8,marginBottom:24,overflow:"hidden"}}>
            <div style={{width:`${pct}%`,height:"100%",background:`linear-gradient(90deg,${resultColor},${resultColor}aa)`,borderRadius:999}}/>
          </div>
          <p style={{color:T.textMuted,marginBottom:24,fontSize:14}}>{pct>=80?"Excellent! You're ready.":pct>=60?"Good progress — keep grinding!":"More practice needed. Use the AI Tutor."}</p>
          <div style={{display:"flex",gap:10,justifyContent:"center"}}>
            <button onClick={()=>setStage("config")} style={{padding:"10px 22px",border:`1.5px solid ${T.border}`,borderRadius:9,background:T.surfaceAlt,cursor:"pointer",fontWeight:700,fontSize:13,color:T.text,fontFamily:"'Sora',sans-serif"}}>Try Again</button>
            <button onClick={()=>{setStage("config");setDiff("Hard")}} style={{padding:"10px 22px",background:"linear-gradient(135deg,#FFD100,#f0a500)",border:"none",borderRadius:9,cursor:"pointer",fontWeight:800,fontSize:13,color:"#003F87",fontFamily:"'Sora',sans-serif"}}>Hard Mode 🔥</button>
          </div>
        </Card>
        <Card T={T}>
          <SectionTitle T={T}>Score by Knowledge Area</SectionTitle>
          {Object.entries(byArea).map(([area,d])=>(
            <div key={area} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:12,fontWeight:600,color:T.text}}>{area}</span>
                <span style={{fontSize:12,fontWeight:800,color:d.c/d.t>=.7?"#10b981":"#ef4444"}}>{d.c}/{d.t}</span>
              </div>
              <div style={{background:T.border,borderRadius:999,height:5}}>
                <div style={{width:`${(d.c/d.t)*100}%`,height:"100%",background:d.c/d.t>=.7?"#10b981":"#ef4444",borderRadius:999}}/>
              </div>
            </div>
          ))}
        </Card>
      </div>
    );
  }
  return null;
}

// ─── RUBRIC TAB ───────────────────────────────────────────────────────────────
function RubricTab({T, event, meta}) {
  const [checklist, setChecklist] = useState(()=>(event.rubric||[]).map(r=>({...r,checked:false})));
  const [tips, setTips] = useState([]);
  const [tipsLoading, setTipsLoading] = useState(false);
  const [mockQ, setMockQ] = useState([]);
  const [mockLoading, setMockLoading] = useState(false);

  const total = checklist.reduce((s,c)=>s+c.p,0);
  const done = checklist.filter(c=>c.checked).reduce((s,c)=>s+c.p,0);
  const pct = total>0?Math.round((done/total)*100):0;

  const genTips = async()=>{
    setTipsLoading(true);
    const rs=(event.rubric||[]).map(r=>`${r.c} (${r.p} pts): ${r.d}`).join("\n");
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,messages:[{role:"user",content:`FBLA coach for "${event.name}". Rubric:\n${rs}\nGenerate 6 specific actionable coaching tips to maximize scores. Return ONLY a JSON array of 6 short strings (1-2 sentences). No markdown.`}]})});
      const d=await res.json();
      setTips(JSON.parse(d.content?.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim()||"[]"));
    }catch(e){}
    setTipsLoading(false);
  };

  const genMockQs = async()=>{
    setMockLoading(true);
    const rs=(event.rubric||[]).map(r=>`${r.c}: ${r.d}`).join("; ");
    const topic=event.topic2526||"a general business presentation topic";
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:600,messages:[{role:"user",content:`FBLA judge for "${event.name}". Rubric: ${rs}. Topic: ${topic}.\nGenerate 5 tough judge Q&A questions. Return ONLY a JSON array of 5 question strings. No markdown.`}]})});
      const d=await res.json();
      setMockQ(JSON.parse(d.content?.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim()||"[]"));
    }catch(e){}
    setMockLoading(false);
  };

  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <Card T={T}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h2 style={{fontWeight:700,fontSize:16,color:T.text}}>Rubric Checklist</h2>
            <div style={{textAlign:"right"}}>
              <div style={{fontWeight:900,color:meta.color,fontSize:20,lineHeight:1,fontFamily:"'Playfair Display',serif"}}>{done}</div>
              <div style={{fontSize:10,color:T.textFaint}}>/ {total} pts ready</div>
            </div>
          </div>
          {/* Progress ring-ish bar */}
          <div style={{background:T.border,borderRadius:999,height:7,marginBottom:18,overflow:"hidden"}}>
            <div style={{width:`${pct}%`,height:"100%",background:`linear-gradient(90deg,${T.blue},${meta.color})`,borderRadius:999,transition:"width .5s"}}/>
          </div>
          {checklist.length===0&&<p style={{color:T.textFaint,fontSize:13}}>No rubric data available for this event.</p>}
          {checklist.map((item,i)=>(
            <div key={item.c} onClick={()=>setChecklist(c=>c.map((ci,j)=>j===i?{...ci,checked:!ci.checked}:ci))} style={{display:"flex",gap:11,padding:"12px 0",borderBottom:`1px solid ${T.border}`,cursor:"pointer",alignItems:"flex-start"}}>
              <div style={{width:20,height:20,borderRadius:5,border:`2px solid ${item.checked?meta.color:T.border}`,background:item.checked?meta.color:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1,transition:"all .15s"}}>
                {item.checked&&<span style={{color:"#fff",fontSize:11,fontWeight:900}}>✓</span>}
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                  <span style={{fontWeight:700,fontSize:13,color:item.checked?T.textFaint:T.text,textDecoration:item.checked?"line-through":"none"}}>{item.c}</span>
                  <span style={{background:`${T.gold}20`,color:"#f59e0b",borderRadius:5,padding:"1px 8px",fontSize:11,fontWeight:800,flexShrink:0}}>{item.p} pts</span>
                </div>
                <p style={{margin:0,fontSize:12,color:T.textMuted,lineHeight:1.5}}>{item.d}</p>
              </div>
            </div>
          ))}
        </Card>

        <Card T={T}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <h2 style={{fontWeight:700,fontSize:15,color:T.text}}>Mock Judge Q&A</h2>
            <AIButton T={T} onClick={genMockQs} loading={mockLoading} label="Generate" icon="💬"/>
          </div>
          {mockQ.length===0
            ?<p style={{color:T.textMuted,fontSize:12,lineHeight:1.65}}>Generate likely judge questions to practice your Q&A responses.</p>
            :<ol style={{paddingLeft:18,margin:0}}>
              {mockQ.map((q,i)=><li key={i} style={{fontSize:13,color:T.text,marginBottom:10,lineHeight:1.65}}>{q}</li>)}
            </ol>}
        </Card>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <Card T={T}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h2 style={{fontWeight:700,fontSize:15,color:T.text}}>AI Coach Tips</h2>
            <AIButton T={T} onClick={genTips} loading={tipsLoading} label="Generate" icon="✨"/>
          </div>
          {tips.length===0
            ?<p style={{color:T.textMuted,fontSize:12,lineHeight:1.65}}>Click Generate for AI coaching advice specific to this rubric.</p>
            :<div style={{display:"flex",flexDirection:"column",gap:8}}>
              {tips.map((t,i)=>(
                <div key={i} style={{display:"flex",gap:9,padding:"11px 13px",background:T.surfaceAlt,borderRadius:9,fontSize:12,color:T.text,lineHeight:1.6,border:`1px solid ${T.border}`}}>
                  <span style={{color:"#FFD100",fontSize:14,flexShrink:0}}>💡</span>{t}
                </div>
              ))}
            </div>}
        </Card>
        {event.topic2526&&(
          <Card T={T} style={{borderLeft:`3px solid #FFD100`}}>
            <h2 style={{fontWeight:700,fontSize:14,color:T.text,marginBottom:10}}>📌 2025–26 Topic</h2>
            <p style={{color:T.textMuted,fontSize:13,lineHeight:1.75}}>{event.topic2526}</p>
          </Card>
        )}
        <Card T={T} style={{background:`linear-gradient(135deg,${T.blueDeep},#001a60)`,border:"none"}}>
          <div style={{fontWeight:700,color:"#FFD100",marginBottom:10,fontSize:13}}>🌟 Presentation Strategy</div>
          <ul style={{margin:0,paddingLeft:16}}>
            {["Open with a hook — don't just introduce yourselves","Speak directly to each rubric criterion","Make eye contact with every judge","Leave 90 seconds for a strong close","Practice Q&A until answers feel natural"].map(t=>(
              <li key={t} style={{fontSize:12,color:"rgba(255,255,255,.7)",marginBottom:6,lineHeight:1.5}}>{t}</li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

// ─── ROLE PLAY TAB ────────────────────────────────────────────────────────────
function RolePlayTab({T, event, meta}) {
  const [scenario, setScenario] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [genLoading, setGenLoading] = useState(false);
  const [checklist, setChecklist] = useState(()=>(event.rubric||[]).map(r=>({...r,checked:false})));
  const [tips, setTips] = useState([]);
  const [tipsLoading, setTipsLoading] = useState(false);

  const total = checklist.reduce((s,c)=>s+c.p,0);
  const done = checklist.filter(c=>c.checked).reduce((s,c)=>s+c.p,0);

  const analyzeScenario = async()=>{
    if(!scenario.trim()) return;
    setLoading(true);
    const kaStr=event.ka?.map(k=>k.a).join(", ")||"";
    const rubricStr=(event.rubric||[]).map(r=>`${r.c} (${r.p} pts): ${r.d}`).join("\n");
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1200,messages:[{role:"user",content:`FBLA coach for "${event.name}" role play (20 min prep, 7 min present).\nRubric: ${rubricStr}\nKnowledge areas: ${kaStr}\nScenario: ${scenario}\n\nGive a structured prep guide with headers:\n**Problem Definition** (1-2 sentences)\n**Key Issues** (3-4 bullets)\n**Alternatives** (2-3 with pros/cons)\n**Recommended Solution** (clear recommendation)\n**Implementation Steps** (3-4 steps)\n**Knowledge Areas to Weave In**\n**Likely Judge Questions** (2-3 to prep for)`}]})});
      const d=await res.json();
      setAnalysis(d.content?.map(c=>c.text||"").join("")||"");
    }catch(e){setAnalysis("Error. Please try again.")}
    setLoading(false);
  };

  const genMock = async()=>{
    setGenLoading(true);
    const kaStr=event.ka?.map(k=>k.a).join(", ")||"";
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:500,messages:[{role:"user",content:`Create a realistic 2-paragraph FBLA ${event.name} role play scenario for practice. Test knowledge areas: ${kaStr}. Make it challenging and realistic. Return ONLY the scenario text.`}]})});
      const d=await res.json();
      setScenario(d.content?.map(c=>c.text||"").join("")||"");
    }catch(e){}
    setGenLoading(false);
  };

  const genTips = async()=>{
    setTipsLoading(true);
    const rs=(event.rubric||[]).map(r=>`${r.c} (${r.p} pts)`).join(", ");
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:700,messages:[{role:"user",content:`FBLA coach for "${event.name}" ROLE PLAY. Rubric: ${rs}. Generate 5 tips for performing well (structure, delivery, time management, judge interaction). Return ONLY a JSON array of 5 strings. No markdown.`}]})});
      const d=await res.json();
      setTips(JSON.parse(d.content?.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim()||"[]"));
    }catch(e){}
    setTipsLoading(false);
  };

  const renderText = txt => txt.split(/(\*\*[^*]+\*\*)/g).map((p,i)=>p.startsWith("**")&&p.endsWith("**")?<strong key={i} style={{color:meta.color}}>{p.slice(2,-2)}</strong>:<span key={i}>{p}</span>);

  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <Card T={T}>
          <SectionTitle T={T}>Scenario Prep Analyzer</SectionTitle>
          <p style={{color:T.textMuted,fontSize:12,marginBottom:14,lineHeight:1.65}}>Paste your scenario (or generate a mock) to get a complete structured prep guide for your 20 minutes of prep time.</p>
          <button onClick={genMock} disabled={genLoading} style={{background:T.surfaceAlt,border:`1.5px solid ${T.border}`,borderRadius:8,padding:"8px 14px",cursor:"pointer",fontSize:12,fontWeight:700,color:T.blue,fontFamily:"'Sora',sans-serif",marginBottom:10,width:"100%",textAlign:"center"}}>
            {genLoading?<><span style={{width:12,height:12,border:"2px solid transparent",borderTopColor:T.blue,borderRadius:"50%",display:"inline-block",animation:"spin .6s linear infinite",marginRight:6}}/>Generating...</>:"🎲 Generate Practice Scenario"}
          </button>
          <textarea value={scenario} onChange={e=>setScenario(e.target.value)} placeholder="Paste your role play scenario here..." style={{width:"100%",height:120,border:`1.5px solid ${T.inputBorder}`,borderRadius:9,padding:12,fontSize:12,resize:"vertical",fontFamily:"'Sora',sans-serif",background:T.inputBg,color:T.text,lineHeight:1.6}} onFocus={e=>e.target.style.borderColor=T.blue} onBlur={e=>e.target.style.borderColor=T.inputBorder}/>
          <button onClick={analyzeScenario} disabled={loading||!scenario.trim()} style={{width:"100%",padding:11,marginTop:10,background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,color:"#fff",border:"none",borderRadius:9,fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"'Sora',sans-serif"}}>
            {loading?<><span style={{width:14,height:14,border:"2px solid rgba(255,255,255,.3)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin .6s linear infinite",marginRight:8}}/>Analyzing...</>:"🧠 Get Prep Guide"}
          </button>
        </Card>
        {analysis&&(
          <Card T={T}>
            <SectionTitle T={T}>Your 20-Minute Prep Guide</SectionTitle>
            <div style={{fontSize:13,color:T.text,lineHeight:1.85,whiteSpace:"pre-wrap"}}>{renderText(analysis)}</div>
          </Card>
        )}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <Card T={T}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h2 style={{fontWeight:700,fontSize:15,color:T.text}}>Role Play Rubric</h2>
            <div style={{fontWeight:900,fontFamily:"'Playfair Display',serif",color:meta.color,fontSize:18}}>{done}/{total}</div>
          </div>
          <div style={{background:T.border,borderRadius:999,height:6,marginBottom:14}}>
            <div style={{width:`${total>0?(done/total)*100:0}%`,height:"100%",background:`linear-gradient(90deg,${T.blue},${meta.color})`,borderRadius:999,transition:"width .5s"}}/>
          </div>
          {checklist.map((item,i)=>(
            <div key={item.c} onClick={()=>setChecklist(c=>c.map((ci,j)=>j===i?{...ci,checked:!ci.checked}:ci))} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:`1px solid ${T.border}`,cursor:"pointer"}}>
              <div style={{width:18,height:18,borderRadius:4,border:`2px solid ${item.checked?meta.color:T.border}`,background:item.checked?meta.color:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1,transition:"all .15s"}}>
                {item.checked&&<span style={{color:"#fff",fontSize:9,fontWeight:900}}>✓</span>}
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                  <span style={{fontWeight:700,fontSize:12,color:item.checked?T.textFaint:T.text,textDecoration:item.checked?"line-through":"none"}}>{item.c}</span>
                  <span style={{background:`${T.gold}20`,color:"#f59e0b",borderRadius:4,padding:"1px 7px",fontSize:11,fontWeight:800}}>{item.p}</span>
                </div>
                <p style={{margin:0,fontSize:11,color:T.textMuted}}>{item.d}</p>
              </div>
            </div>
          ))}
        </Card>
        <Card T={T}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <h2 style={{fontWeight:700,fontSize:14,color:T.text}}>Performance Tips</h2>
            <AIButton T={T} onClick={genTips} loading={tipsLoading} label="Tips" icon="💡"/>
          </div>
          {tips.length===0
            ?<p style={{color:T.textMuted,fontSize:12}}>Generate AI tips for executing this role play effectively.</p>
            :<div style={{display:"flex",flexDirection:"column",gap:7}}>
              {tips.map((t,i)=>(
                <div key={i} style={{display:"flex",gap:8,padding:"9px 11px",background:T.surfaceAlt,borderRadius:8,fontSize:12,color:T.text,lineHeight:1.55,border:`1px solid ${T.border}`}}>
                  <span style={{color:"#FFD100",flexShrink:0}}>💡</span>{t}
                </div>
              ))}
            </div>}
        </Card>
      </div>
    </div>
  );
}

// ─── AI TUTOR ─────────────────────────────────────────────────────────────────
function TutorTab({T, event, meta}) {
  const [messages, setMessages] = useState([{role:"assistant",content:`Hi! I'm your personal FBLA coach for **${event.name}**.\n\nI know the full event guidelines, knowledge areas, and rubric inside out. Ask me anything — concept explanations, study strategies, rubric coaching, role play practice, or Q&A prep. Let's get you placing! 🎓`}]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  useEffect(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),[messages]);

  const send = async()=>{
    if(!input.trim()||loading) return;
    const msg = input.trim();
    setInput("");
    setMessages(m=>[...m,{role:"user",content:msg}]);
    setLoading(true);
    const kaInfo=event.ka?.map(k=>`${k.a}: ${k.p}%`).join(", ")||"";
    const rubricInfo=(event.rubric||[]).map(r=>`${r.c} (${r.p} pts): ${r.d}`).join("; ");
    const sys=`You are an expert FBLA coach for "${event.name}" (${event.type}). Grades ${event.grades}, ${event.team}.\n${event.desc}\n${kaInfo?"Knowledge Areas: "+kaInfo:""}\n${rubricInfo?"Rubric: "+rubricInfo:""}\n${event.topic2526?"2025-26 Topic: "+event.topic2526:""}\nBe encouraging, specific, and use **bold** for key terms.`;
    const hist = messages.slice(1).map(m=>({role:m.role,content:m.content}));
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:900,system:sys,messages:[...hist,{role:"user",content:msg}]})});
      const d=await res.json();
      setMessages(m=>[...m,{role:"assistant",content:d.content?.map(c=>c.text||"").join("")||"Sorry, try again."}]);
    }catch(e){setMessages(m=>[...m,{role:"assistant",content:"Sorry, ran into an issue. Try again."}]);}
    setLoading(false);
  };

  const suggs = event.type==="Objective Test"
    ?["What are the highest-priority topics?","Explain the hardest concept","Give me a 2-week study plan","What questions are most common?"]
    :["What do judges care about most?","How do I structure my presentation?","What are common mistakes?","Help me prep for Q&A"];

  const renderMsg = txt => txt.split(/(\*\*[^*]+\*\*)/g).map((p,i)=>p.startsWith("**")&&p.endsWith("**")?<strong key={i}>{p.slice(2,-2)}</strong>:<span key={i}>{p}</span>);

  return (
    <div style={{maxWidth:700,margin:"0 auto"}}>
      <div style={{background:T.card,border:`1px solid ${T.cardBorder}`,borderRadius:14,display:"flex",flexDirection:"column",height:540,overflow:"hidden"}}>
        {/* Header */}
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:34,height:34,borderRadius:9,background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🤖</div>
          <div>
            <div style={{fontWeight:700,fontSize:13,color:T.text}}>AI Coach</div>
            <div style={{fontSize:11,color:T.textMuted}}>{event.name} · Ready to help</div>
          </div>
          <div style={{marginLeft:"auto",width:8,height:8,borderRadius:"50%",background:"#10b981",boxShadow:"0 0 0 2px rgba(16,185,129,0.3)"}}/>
        </div>

        {/* Messages */}
        <div style={{flex:1,overflowY:"auto",padding:18,display:"flex",flexDirection:"column",gap:12}}>
          {messages.map((m,i)=>(
            <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",alignItems:"flex-end",gap:8}}>
              {m.role==="assistant"&&<div style={{width:28,height:28,borderRadius:8,background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0}}>🤖</div>}
              <div className={m.role==="user"?"chat-bubble-user":"chat-bubble-ai"} style={{maxWidth:"80%",padding:"11px 14px",fontSize:13,lineHeight:1.7,background:m.role==="assistant"?T.surfaceAlt:undefined,border:m.role==="assistant"?`1px solid ${T.border}`:undefined,color:m.role==="assistant"?T.text:undefined}}>
                {renderMsg(m.content)}
              </div>
            </div>
          ))}
          {loading&&(
            <div style={{display:"flex",alignItems:"flex-end",gap:8}}>
              <div style={{width:28,height:28,borderRadius:8,background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>🤖</div>
              <div style={{background:T.surfaceAlt,border:`1px solid ${T.border}`,borderRadius:"18px 18px 18px 4px",padding:"14px 18px",display:"flex",gap:4,alignItems:"center"}}>
                {[0,1,2].map(k=><div key={k} style={{width:6,height:6,borderRadius:"50%",background:T.blue,animation:"pulse 1.2s ease infinite",animationDelay:`${k*.2}s`}}/>)}
              </div>
            </div>
          )}
          <div ref={endRef}/>
        </div>

        {/* Suggestions */}
        {messages.length<=2&&(
          <div style={{padding:"6px 14px",borderTop:`1px solid ${T.border}`,display:"flex",gap:6,flexWrap:"wrap"}}>
            {suggs.map(s=>(
              <button key={s} onClick={()=>setInput(s)} style={{background:T.surfaceAlt,border:`1px solid ${T.border}`,borderRadius:999,padding:"4px 11px",fontSize:11,color:T.textMuted,cursor:"pointer",fontFamily:"'Sora',sans-serif",fontWeight:500,transition:"all .15s"}} onMouseOver={e=>{e.target.style.borderColor=T.blue;e.target.style.color=T.blue}} onMouseOut={e=>{e.target.style.borderColor=T.border;e.target.style.color=T.textMuted}}>{s}</button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{padding:"12px 14px",borderTop:`1px solid ${T.border}`,display:"flex",gap:9}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder={`Ask about ${event.name}...`} style={{flex:1,border:`1.5px solid ${T.inputBorder}`,borderRadius:10,padding:"10px 14px",fontSize:13,background:T.inputBg,color:T.text,fontFamily:"'Sora',sans-serif",transition:"border-color .15s"}} onFocus={e=>e.target.style.borderColor=T.blue} onBlur={e=>e.target.style.borderColor=T.inputBorder}/>
          <button onClick={send} disabled={loading||!input.trim()} style={{padding:"10px 18px",background:`linear-gradient(135deg,${T.blue},${T.blueDeep})`,color:"#fff",border:"none",borderRadius:10,fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"'Sora',sans-serif",boxShadow:`0 2px 12px ${T.blue}44`}}>
            ↑
          </button>
        </div>
      </div>
    </div>
  );
}
