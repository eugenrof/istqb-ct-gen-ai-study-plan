var CH=[
{n:1,min:100,color:'var(--c1)',title:'Introduction to Generative AI for Software Testing',
 kw:'AI chatbot, context window, deep learning, embedding, feature, foundation LLM, generative AI, generative pre-trained transformer, instruction-tuned LLM, large language model, machine learning, multimodal model, reasoning LLM, symbolic AI, tokenization, transformer',
 los:[['1.1.1',1,'Recall the types of AI: symbolic AI, classical machine learning, deep learning, generative AI'],['1.1.2',2,'Explain the basics of generative AI and large language models'],['1.1.3',2,'Distinguish between foundation, instruction-tuned and reasoning LLMs'],['1.1.4',2,'Multimodal LLMs: write and execute a prompt with text and image input for a test task (Appendix B words it as "summarize the principles of multimodal LLMs and vision-language models", so know both)'],['1.2.1',2,'Give examples of key LLM capabilities for test tasks'],['1.2.2',2,'Compare interaction models: AI chatbots vs LLM-powered testing applications']],
 memo:[
 {h:'Types of AI',l:['Symbolic AI: rules and symbols','Classical ML: data-driven, needs data prep, feature selection, training','Deep learning: neural networks learn features automatically','GenAI: deep learning that creates new content']},
 {h:'LLM basics',l:['Tokenization: text into tokens','Embeddings: tokens as vectors; similar meaning = close together','Transformer: predicts the next token','Context window: tokens the model can consider; bigger = more compute and time','Non-deterministic: probabilistic inference + hyperparameters','"Plausible is not necessarily correct"']},
 {h:'Three kinds of LLM',l:['Foundation: general-purpose, pre-trained, needs adaptation','Instruction-tuned: fine-tuned on prompt/response pairs to follow instructions','Reasoning: adds logical inference, multi-step problem solving, chain-of-thought']},
 {h:'Key LLM capabilities for test tasks',l:['Requirements analysis and improvement','Test case creation support','Test oracle generation','Test data generation','Test automation support','Test result analysis','Testware creation']},
 {h:'Chatbot vs LLM-powered application',l:['Chatbot: conversational, prompt chaining, quick feedback, exploratory, onboarding, accessible to non-technical users','LLM-powered app: LLM integrated via API for defined, often automated tasks; customizable and scalable; can host AI agents']}]},
{n:2,min:365,color:'var(--c2)',title:'Prompt Engineering for Effective Software Testing',
 kw:'acceptance criteria, test script, test case, test condition, test data, test design, test report, few-shot prompting, meta prompting, natural language processing, one-shot prompting, prompt, prompt chaining, prompt engineering, system prompt, user prompt, zero-shot prompting',
 los:[['2.1.1',2,'Give examples of the structure of prompts used for software testing'],['2.1.2',2,'Differentiate core prompting techniques for software testing'],['2.1.3',2,'Distinguish between system prompts and user prompts'],['2.2.1',3,'Apply generative AI to test analysis tasks'],['2.2.2',3,'Apply generative AI to test design and test implementation tasks'],['2.2.3',3,'Apply generative AI to automated regression testing'],['2.2.4',3,'Apply generative AI to test monitoring and control'],['2.2.5',3,'Select and apply appropriate prompting techniques for a given context and test task'],['2.3.1',2,'Understand the metrics for evaluating generative AI results on test tasks'],['2.3.2',2,'Give examples of techniques for evaluating and iteratively refining prompts']],
 memo:[
 {h:'Six prompt components',l:['Role','Context','Instruction','Input data','Constraints','Output format']},
 {h:'Three core techniques',l:['Prompt chaining: split into steps, check each output before the next','Few-shot: give examples (zero-shot = none, one-shot = one, few-shot = several)','Meta prompting: the LLM writes or refines the prompt']},
 {h:'Which technique when (2.2.5)',l:['Chaining: complex tasks needing precision, human verification at each step','Few-shot: repetitive tasks or a specific output format (Gherkin, keyword-driven, report format)','Meta: flexible, dynamic tasks; crafting prompts for new tasks','They can be combined in one use case']},
 {h:'System vs user prompt',l:['System: set once by developer/tester, constant, usually hidden; role, context, constraints, tone, rules','User: the actual input; changes every turn; visible; instructions, context, output format']},
 {h:'Test analysis tasks',l:['Identify potential defects in the test basis','Generate test conditions','Prioritize test conditions by risk','Support coverage analysis','Suggest test techniques']},
 {h:'Test design and implementation tasks',l:['Test case generation','Test data synthesis (privacy-preserving)','Automated test script generation','Execution scheduling and prioritization']},
 {h:'Regression testing tasks',l:['Keyword-driven script implementation','Impact analysis and test optimization','Self-healing and adaptive tests','Automated test reporting and insights','Enhanced defect reporting and root cause analysis']},
 {h:'Monitoring and control tasks',l:['Monitoring and metrics analysis','Test control (reprioritize, reschedule, reallocate)','Test completion insights and continuous learning','Metrics visualization and reporting']},
 {h:'Seven evaluation metrics',l:['Accuracy','Precision','Recall','Relevance and contextual fit','Diversity','Execution success rate','Time efficiency','Non-deterministic output, so use statistically relevant data']},
 {h:'Refining prompts',l:['Iterative prompt modification','A/B testing of prompts','Output analysis','Integrate user feedback','Adjust prompt length and specificity']}]},
{n:3,min:160,color:'var(--c3)',title:'Managing Risks of Generative AI in Software Testing',
 kw:'security, vulnerability, data privacy, hallucination, temperature, reasoning error, bias, context manipulation',
 los:[['3.1.1',1,'Recall the definitions of hallucinations, reasoning errors and biases'],['3.1.2',3,'Identify hallucinations, reasoning errors and biases in LLM output'],['3.1.3',2,'Summarize mitigation techniques for hallucinations, reasoning errors and biases'],['3.1.4',1,'Recall mitigation techniques for non-deterministic behavior of LLMs'],['3.2.1',2,'Explain key data privacy and security risks of using GenAI in testing'],['3.2.2',2,'Give examples of data privacy and vulnerabilities'],['3.2.3',2,'Summarize mitigation strategies for data privacy and security'],['3.3.1',2,'Explain the impact of task characteristics and model usage on energy consumption'],['3.4.1',1,'Recall examples of AI regulations, standards and frameworks']],
 memo:[
 {h:'Three defects',l:['Hallucination: output that appears factually incorrect or irrelevant (fictitious test cases, non-working scripts, tests for non-existent criteria)','Reasoning error: misreads logic such as cause and effect or conditions; test planning and prioritization are typical','Bias: comes from training data (e.g. English-heavy data)']},
 {h:'Detection',l:['Hallucination: cross-verification, domain expertise consultation, consistency checks','Reasoning error: logical validation, output testing (run the generated tests)','Bias: review testware and data against strategy and coverage; look for underrepresented test types (e.g. non-functional)']},
 {h:'Mitigation (hallucinations, errors, bias)',l:['Provide complete context','Divide prompts into manageable segments (chaining)','Use clear, interpretable data formats','Select the appropriate model','Compare results across models','Ch. 4 adds RAG and fine-tuning']},
 {h:'Non-determinism',l:['Lower the temperature: less randomness, but less creativity and diversity','Set a random seed: same pseudo-random sequence, better reproducibility','Full reproducibility is not guaranteed']},
 {h:'Privacy and security risks',l:['Unintentional data exposure','Lack of control over data usage','Compliance risks (e.g. GDPR)','Infrastructure open to breaches and unauthorized access','Attacks that alter behavior or extract data','Malicious input meant to mislead']},
 {h:'Four attack vectors',l:['Context manipulation: requests built to extract confidential training data (e.g. overloading the context window)','Request manipulation: data that disrupts output (e.g. images that provoke hallucinated criteria)','Data poisoning: manipulating training data (e.g. fake ratings)','Malicious code generation: backdoors, e.g. calls to a malicious IP']},
 {h:'Protecting data',l:['Data minimization','Anonymization and pseudonymization','Secure storage and transmission','Resources training and policies','Systematic human review of output','Evaluation by comparison with another LLM','Secure environment: commercial offering, secure cloud, or in-house','Regular security audits; stay updated']},
 {h:'Energy',l:['Use grows sharply with usage','Task complexity and compute drive consumption','Image generation uses far more energy than text','Limit unnecessary model interactions']},
 {h:'Regulations, standards, frameworks',l:['ISO/IEC 42001:2023 (standard): AI management system','ISO/IEC 23053:2022 (standard): framework for AI systems using ML','EU AI Act (regulation): classifies applications by risk level','NIST AI RMF (framework, US): fairness, transparency, security']}]},
{n:4,min:110,color:'var(--c4)',title:'LLM-Powered Test Infrastructure for Software Testing',
 kw:'test infrastructure, fine-tuning, LLM-powered agent, Large Language Model Operations, retrieval-augmented generation, vector database',
 los:[['4.1.1',2,'Explain key architectural components and concepts of LLM-powered test infrastructure'],['4.1.2',2,'Summarize Retrieval-Augmented Generation'],['4.1.3',2,'Explain the role and application of LLM-powered agents in automating test processes'],['4.2.1',2,'Explain the fine-tuning of language models for specific test tasks'],['4.2.2',2,'Explain LLMOps and its role in deploying and managing LLMs for test tasks']],
 memo:[
 {h:'Architecture',l:['Front-end: user interface','Back-end: authentication, data retrieval, prompt preparation, LLM interaction, post-processing of output','LLM: third-party via API, or in-house','Data sources: relational databases (structured) and vector databases (semantic retrieval)']},
 {h:'RAG',l:['Preprocessing: split documents into chunks (e.g. 256-512 tokens), encode as embeddings, store in a vector database','Runtime step 1, retrieval: encode the query, fetch chunks by semantic similarity','Runtime step 2, generation: LLM answers using the retrieved chunks','Result: grounded, more accurate, up-to-date answers']},
 {h:'LLM-powered agents',l:['Act by calling predefined functions ("tools")','Autonomous: minimal human intervention','Semi-autonomous: periodic human oversight (use for critical tasks)','Multi-agent: specialized agents coordinated by orchestration','Same risks: hallucinations, reasoning errors, bias; use automated verification']},
 {h:'Fine-tuning',l:['Further training on a targeted dataset (LLM or SLM)','Example: generate test cases in the organization\'s own format','Challenges: data quality and bias, overfitting, opacity, computational resources']},
 {h:'LLMOps: three approaches',l:['Using an AI chatbot: privacy, security, cost; LLM-as-a-Service or in-house open source','Using a test tool with GenAI: also vendor assurances, cost-benefit and risk assessment','In-house development: full control; plan compute, storage, training, validation and maintenance','They are not mutually exclusive']}]},
{n:5,min:80,color:'var(--c5)',title:'Deploying and Integrating Generative AI in Test Organizations',
 kw:'shadow AI',
 los:[['5.1.1',1,'Recall the risks of shadow AI'],['5.1.2',2,'Explain key aspects of a GenAI strategy for software testing'],['5.1.3',2,'Summarize criteria for selecting LLMs/SLMs for test tasks'],['5.1.4',1,'Recall key phases in the adoption of GenAI'],['5.2.1',2,'Explain essential skills and knowledge for testers working with GenAI'],['5.2.2',1,'Recall strategies for cultivating AI skills in test teams'],['5.2.3',1,'Recognize how test processes and responsibilities shift']],
 memo:[
 {h:'Shadow AI (unapproved GenAI use)',l:['Information security and data privacy weaknesses','Compliance and regulatory issues','Vague intellectual property']},
 {h:'Strategy: key aspects',l:['Measurable test objectives (productivity, cycle time, quality)','Right LLM, compatible and scalable','Data quality and security','Training programs (technical and ethical)','Metrics to measure effectiveness','Process guidelines: sensitive data rules, transparency, quality gates with review']},
 {h:'Selecting an LLM/SLM',l:['Model performance','Fine-tuning potential','Recurring cost','Community and support']},
 {h:'Three adoption phases',l:['Discovery: awareness, training, access, first experiments','Initiation and usage definition: identify and prioritize use cases, evaluate infrastructure','Utilization and iteration: full integration, continuous monitoring','Phases can run in parallel for different use cases']},
 {h:'Skills and capability building',l:['Prompt engineering, context windows, test review methods','Assess LLM capabilities, refine prompts, evaluate AI testware','Data sanitization; privacy-preserving prompting','Hands-on practice, structured learning paths, peer learning','Prompt patterns and prompt pattern libraries; communities of practice']},
 {h:'Changing roles',l:['Testers become AI-assisted test specialists: review AI output, refine prompts, maintain prompt libraries','Test managers add AI-based test strategy, AI risk management, AI governance, and oversee hybrid human + agent teams']}]}
];

var T=function(a){return a};
var PLANS={
3:{label:'3 days',hours:'about 4 to 5 hours a day',note:'Crash schedule. Chapter 2 gets the most time because it holds most of the K3 objectives.',days:[
 {t:'Foundations and prompting basics',ref:'Ch 1 + 2.1 + 2.2.1 to 2.2.2',tasks:['Read Chapter 1: AI types, tokens, embeddings, context window, three kinds of LLM, chatbot vs LLM-powered app','HO Tokenize a test text and compare token counts (HO-1.1.2); send a screenshot plus text to a multimodal LLM (HO-1.1.4)','Learn the six prompt components and the three techniques; system vs user prompt','HO Write one test prompt using all six components; label the technique in 3 example prompts','Read 2.2.1 and 2.2.2: test analysis, test design and implementation tasks','Self-check: list the 5 analysis tasks and 4 design tasks from memory']},
 {t:'Applying GenAI, evaluating, and risks',ref:'2.2.3 to 2.3 + Ch 3',tasks:['Read 2.2.3 and 2.2.4: regression and monitoring/control tasks','Memorize the technique-selection table (2.2.5)','Learn the 7 metrics and 5 refinement techniques (2.3)','HO Evaluate and optimize one prompt with A/B testing (HO-2.3.2)','Read 3.1: hallucination, reasoning error, bias; detection and mitigation; temperature and seed','Read 3.2 to 3.4: privacy and security risks, 4 attack vectors, protection measures, energy, regulations','Self-check: name the 4 attack vectors and 4 regulations/frameworks']},
 {t:'Infrastructure, adoption, and final review',ref:'Ch 4 + Ch 5 + review',tasks:['Read Chapter 4: architecture, RAG steps, agents, fine-tuning challenges, 3 LLMOps approaches','Read Chapter 5: shadow AI, strategy aspects, LLM selection criteria, 3 phases, skills, role changes','Read Appendix D (terms) once, out loud','Drill the six K3 objectives (2.2.1 to 2.2.5 and 3.1.2): do one example of each yourself','Re-read every LO where you could not explain the answer in one sentence','Check the exam rules document for the format of the real exam']}]},
7:{label:'7 days',hours:'about 2 hours a day',note:'Balanced schedule. Day 7 is kept free for review so weak spots get a second pass.',days:[
 {t:'Chapter 1: Foundations',ref:'Ch 1 · 100 min',tasks:['Read 1.1: AI spectrum, LLM basics, tokenization, embeddings, transformer, context window, non-determinism','Read 1.1.3 and 1.1.4: foundation, instruction-tuned, reasoning LLMs; multimodal and vision-language models','Read 1.2: seven LLM capabilities; chatbot vs LLM-powered application','HO Tokenize a test text and compare token counts (HO-1.1.2)','HO Send a screenshot plus text to a multimodal LLM (HO-1.1.4)','Self-check: explain foundation vs instruction-tuned vs reasoning in one sentence each']},
 {t:'Chapter 2, part 1: Prompt structure and techniques',ref:'2.1 · K2',tasks:['Learn the six prompt components: Role, Context, Instruction, Input data, Constraints, Output format','Learn prompt chaining, few-shot (zero/one/few) and meta prompting','Learn system prompt vs user prompt','HO Write one test prompt with all six components (HO-2.1.1)','HO Label the technique used in 3 example prompts, then write one of each (HO-2.1.2b)','Self-check: which technique for a repetitive Gherkin task? for a complex task needing checks at each step?']},
 {t:'Chapter 2, part 2: Applying GenAI to test tasks',ref:'2.2 · five K3 objectives',tasks:['Test analysis (2.2.1): 5 tasks. HO Generate acceptance criteria from a user story and wireframe (HO-2.2.1a/b)','Test design and implementation (2.2.2): 4 tasks. HO Few-shot Gherkin from a user story (HO-2.2.2b)','Regression testing (2.2.3): 5 tasks. HO Few-shot keyword-driven scripts (HO-2.2.3a)','Monitoring and control (2.2.4): 4 tasks','Memorize the technique-selection table (2.2.5)','Self-check: given a task, pick the technique and say why (K3 style)']},
 {t:'Evaluation and the first half of risks',ref:'2.3 + 3.1',tasks:['Learn the 7 metrics (accuracy, precision, recall, relevance and contextual fit, diversity, execution success rate, time efficiency)','Learn the 5 prompt-refinement techniques','HO Evaluate and optimize one prompt (HO-2.3.2)','Read 3.1: define hallucination, reasoning error, bias','Learn detection methods per defect type and the 5 mitigation techniques','Learn non-determinism fixes: temperature and random seed (and what lowering temperature costs)','HO Provoke a hallucination in two LLMs (HO-3.1.2a)']},
 {t:'Privacy, security, energy, regulations, infrastructure',ref:'3.2 to 3.4 + Ch 4',tasks:['Read 3.2: privacy risks, security risks, 4 attack vectors with examples, protection measures','Read 3.3 (energy) and 3.4 (ISO/IEC 42001, ISO/IEC 23053, EU AI Act, NIST AI RMF)','Read 4.1: front-end, back-end, LLM; relational vs vector databases','Learn the RAG steps: chunk, embed, store; retrieve, generate','Learn agent types: autonomous, semi-autonomous, multi-agent orchestration','Read 4.2: fine-tuning challenges and the 3 LLMOps approaches','HO Compare an answer with and without RAG (HO-4.1.2) if you can']},
 {t:'Chapter 5 and terminology',ref:'Ch 5 + Appendix D',tasks:['Read 5.1: shadow AI risks, strategy aspects, 4 LLM selection criteria, 3 adoption phases','Read 5.2: skills, building capabilities (prompt pattern libraries, communities of practice), role changes for testers and test managers','HO Estimate the recurring cost of one test task from token counts (HO-5.1.3)','Read Appendix D (all terms) and cover the definitions to test yourself','Check the keyword lists at the top of each chapter: you must remember all of them']},
 {t:'Review day',ref:'All chapters',tasks:['Redo the six K3 objectives with a fresh example each (2.2.1 to 2.2.5, 3.1.2)','Walk the Syllabus map below: for each LO, say the answer out loud','Re-read the LOs you could not answer, then the matching syllabus section','Practice any official sample questions your Member Board or ISTQB offers for CT-GenAI','Read the exam rules document for timing and format','Light revision only the evening before']}]},
14:{label:'14 days',hours:'about 1 hour a day',note:'Relaxed schedule with spaced review after each block. Good if you work full time.',days:[
 {t:'AI types and LLM basics',ref:'1.1 · K1/K2',tasks:['Read 1.1.1 and 1.1.2: AI types, tokenization, embeddings, transformer, context window, non-determinism','HO Tokenize a test text and compare token counts (HO-1.1.2)','Self-check: four AI types in one line each']},
 {t:'LLM kinds, multimodal, capabilities',ref:'1.1.3 to 1.2',tasks:['Read 1.1.3 and 1.1.4','Read 1.2: seven capabilities; chatbot vs LLM-powered application','HO Send a screenshot plus text to a multimodal LLM (HO-1.1.4)','Self-check: when would you choose a reasoning LLM?']},
 {t:'Prompt structure and techniques',ref:'2.1',tasks:['Learn the six components and the three techniques; system vs user prompt','HO Write one prompt with all six components; label techniques in 3 examples (HO-2.1.2b)','Self-check: define zero-shot, one-shot, few-shot']},
 {t:'Test analysis and test design',ref:'2.2.1 + 2.2.2 · K3',tasks:['Learn the 5 test analysis tasks and 4 design/implementation tasks','HO Acceptance criteria from a wireframe (HO-2.2.1a) and with prompt chaining (HO-2.2.1b)','HO Few-shot Gherkin from a user story (HO-2.2.2b)']},
 {t:'Regression, monitoring, technique selection',ref:'2.2.3 to 2.2.5 · K3',tasks:['Learn the 5 regression tasks and 4 monitoring/control tasks','Memorize the technique-selection table','HO Few-shot keyword-driven scripts (HO-2.2.3a)','Self-check: given 3 tasks, pick the technique for each']},
 {t:'Evaluation, then review of Chapters 1 and 2',ref:'2.3 + review',tasks:['Learn the 7 metrics and 5 refinement techniques','HO Evaluate and optimize a prompt (HO-2.3.2)','Review: walk every LO of Chapters 1 and 2 in the Syllabus map']},
 {t:'Hallucinations, reasoning errors, bias',ref:'3.1.1 to 3.1.3',tasks:['Define the three defects','Learn detection methods for each and the 5 mitigation techniques','HO Provoke a hallucination in two LLMs (HO-3.1.2a); try a reasoning error (HO-3.1.2b)']},
 {t:'Non-determinism and privacy',ref:'3.1.4 + 3.2.1 + 3.2.2',tasks:['Temperature and random seed: what each does and its trade-off','Privacy risks and security risks','Four attack vectors with their examples']},
 {t:'Protection, energy, regulations; review of Chapter 3',ref:'3.2.3 to 3.4',tasks:['Learn the protection measures and the extra mitigation strategies','Read 3.3 energy; learn the four regulations/standards/frameworks and their type','Review: walk every LO of Chapter 3']},
 {t:'Architecture and RAG',ref:'4.1.1 + 4.1.2',tasks:['Front-end, back-end, LLM; relational vs vector databases','RAG: preprocessing steps, then retrieval and generation','HO Compare an answer with and without RAG (HO-4.1.2) if you can']},
 {t:'Agents, fine-tuning, LLMOps; start Chapter 5',ref:'4.1.3 + 4.2 + 5.1.1',tasks:['Agent autonomy levels, tools, multi-agent orchestration','Fine-tuning and its 4 challenges; the 3 LLMOps approaches','Shadow AI: three risks']},
 {t:'Strategy, selection, phases; skills and roles',ref:'5.1.2 to 5.2.3',tasks:['Strategy aspects; 4 LLM selection criteria; 3 adoption phases','Skills, capability building, role changes','HO Estimate the recurring cost of one test task (HO-5.1.3)']},
 {t:'Terminology and K3 drills',ref:'Appendix D + K3',tasks:['Read Appendix D and cover the definitions to test yourself','Redo the six K3 objectives with fresh examples (2.2.1 to 2.2.5, 3.1.2)','Check the keyword lists at the top of each chapter']},
 {t:'Final review',ref:'All chapters',tasks:['Walk the whole Syllabus map; re-read only the weak LOs','Practice any official sample questions available for CT-GenAI','Read the exam rules document for format and timing','Rest early']}]}
};

var KEY='ctgenai-plan-v1', state={plan:7,done:{}};
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&PLANS[s.plan]){state=s;if(!state.done)state.done={}}}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

function renderStats(){
 var los=0,k={1:0,2:0,3:0},mins=0;CH.forEach(function(c){mins+=c.min;c.los.forEach(function(l){los++;k[l[1]]++})});
 var s=document.getElementById('stats');
 [[CH.length,'chapters'],[los,'learning objectives ('+k[1]+' K1, '+k[2]+' K2, '+k[3]+' K3)'],[(mins/60).toFixed(1)+' h','minimum teaching time ('+mins+' min)'],[k[3],'K3 "apply" objectives: five in Ch 2, one in Ch 3']].forEach(function(x){s.appendChild(el('div','stat','<b>'+x[0]+'</b><span>'+x[1]+'</span>'))});
}
function renderBar(){
 var tot=CH.reduce(function(a,c){return a+c.min},0),b=document.getElementById('bar'),lg=document.getElementById('barLegend');
 CH.forEach(function(c){var a=el('a','',c.min>=100?'Ch '+c.n+' · '+c.min:c.n);a.href='#ch'+c.n;a.style.width=(c.min/tot*100)+'%';a.style.background=c.color;a.title='Chapter '+c.n+': '+c.min+' min';a.addEventListener('click',function(){var d=document.getElementById('ch'+c.n);if(d)d.open=true});b.appendChild(a);
  lg.appendChild(el('span','','<b style="color:'+c.color+'">'+c.n+'</b> '+esc(c.title)+' ('+Math.round(c.min/tot*100)+'%)'))});
}
function renderPicker(){
 var p=document.getElementById('picker');p.innerHTML='';
 Object.keys(PLANS).forEach(function(k){var b=el('button','',PLANS[k].label);b.type='button';b.setAttribute('aria-pressed',String(+k===state.plan));b.addEventListener('click',function(){state.plan=+k;save();renderPicker();renderDays()});p.appendChild(b)});
}
function fmt(t){return esc(t).replace(/^HO /,'<span class="ho">HANDS-ON</span>').replace(/\bHO /g,'<span class="ho">HANDS-ON</span>')}
function renderDays(){
 var P=PLANS[state.plan],box=document.getElementById('days');box.innerHTML='';
 document.getElementById('planNote').textContent=P.note+' Suggested pace: '+P.hours+'. Hands-on tasks mirror the syllabus hands-on objectives; do them with any chatbot you have.';
 var total=0,done=0;
 P.days.forEach(function(d,di){
  var card=el('article','day'),h=el('header','','<h3>Day '+(di+1)+': '+esc(d.t)+'</h3><span class="tag">'+esc(d.ref)+'</span>');card.appendChild(h);
  var ul=el('ul'),dd=0;
  d.tasks.forEach(function(t,ti){
   var id=state.plan+'-'+di+'-'+ti,li=el('li'),lb=el('label'),cb=el('input');cb.type='checkbox';cb.checked=!!state.done[id];
   var sp=el('span','',fmt(t));lb.appendChild(cb);lb.appendChild(sp);li.appendChild(lb);if(cb.checked)li.className='checked';
   cb.addEventListener('change',function(){if(cb.checked)state.done[id]=true;else delete state.done[id];save();renderDays()});
   ul.appendChild(li);total++;if(cb.checked){done++;dd++}});
  card.appendChild(ul);if(dd===d.tasks.length)card.className='day done';box.appendChild(card)});
 document.getElementById('fill').style.width=(total?done/total*100:0)+'%';
 document.getElementById('progText').textContent=done+' of '+total+' tasks done ('+Math.round(total?done/total*100:0)+'%)';
}
function renderChapters(){
 var box=document.getElementById('chapters');
 CH.forEach(function(c){
  var d=el('details','ch');d.id='ch'+c.n;
  var s=el('summary','','<span class="chnum" style="background:'+c.color+'">'+c.n+'</span><span class="chtitle"><b>'+esc(c.title)+'</b><span>'+c.min+' min · '+c.los.length+' learning objectives</span></span><span class="chev">&#9656;</span>');
  d.appendChild(s);var b=el('div','chbody');
  b.appendChild(el('h4','','Learning objectives'));
  c.los.forEach(function(l){b.appendChild(el('div','lo','<code>'+l[0]+'</code><span class="k k'+l[1]+'">K'+l[1]+'</span><span>'+esc(l[2])+'</span>'))});
  b.appendChild(el('h4','','Know these lists'));
  var m=el('div','memo');c.memo.forEach(function(x){m.appendChild(el('div','','<b>'+esc(x.h)+'</b><ul>'+x.l.map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul>'))});b.appendChild(m);
  b.appendChild(el('h4','','Keywords (all must be remembered)'));b.appendChild(el('p','kw',esc(c.kw)));
  d.appendChild(b);box.appendChild(d)});
}
var armed=false,tmr=null;
document.getElementById('reset').addEventListener('click',function(){
 var b=this;if(!armed){armed=true;b.textContent='Click again to confirm';b.classList.add('armed');tmr=setTimeout(function(){armed=false;b.textContent='Reset progress';b.classList.remove('armed')},4000);return}
 clearTimeout(tmr);armed=false;b.textContent='Reset progress';b.classList.remove('armed');state.done={};save();renderDays();
});
load();renderStats();renderBar();renderPicker();renderDays();renderChapters();
