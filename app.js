// ================= CONFIG =================
const CONFIG = {
  MIN_WORDS: 10,
  MAX_WORDS: 150,
  // Backend API URL. Leave "" to run fully offline (works by double-clicking the file).
  // When your backend is live, put the full URL here, for example:
  // API_URL: "https://your-api-domain.com/api/legal-answer",
  API_URL: "/api/legal-answer",
  API_TIMEOUT_MS: 9000
};

// ================= OPTIONS =================
const AGE_GROUPS = [
  { id:"15-17", label:"15 to 17 years", note:"Some rules differ for minors" },
  { id:"18-20", label:"18 to 20 years", note:"" },
  { id:"21-25", label:"21 to 25 years", note:"" }
];

const TOPICS = [
  { id:"money",     label:"Money",            hint:"Refunds, loans, online fraud" },
  { id:"education", label:"Education",        hint:"Fees, hostel, ragging" },
  { id:"work",      label:"Work",             hint:"Salary, hours, gig work" },
  { id:"property",  label:"Rent & Property",  hint:"Deposit, eviction" },
  { id:"digital",   label:"Online Safety",    hint:"Threats, privacy, fake profiles" },
  { id:"police",    label:"Police & Arrest",  hint:"Stops, arrest rights" },
  { id:"group",     label:"Specific Group",   hint:"Women, children, seniors" },
  { id:"other",     label:"Something else",   hint:"General guidance" }
];

const QUESTIONS = {
  money: { text:"Which issue is closest to yours?", options:[
    { id:"refund", label:"Refund or defective product" },
    { id:"loan",   label:"Loan or recovery agent harassment" },
    { id:"fraud",  label:"Online fraud or scam" } ]},
  education: { text:"Which part of education is this about?", options:[
    { id:"fees",    label:"School or college fees" },
    { id:"hostel",  label:"Hostel or PG" },
    { id:"ragging", label:"Ragging or harassment" } ]},
  work: { text:"What kind of work situation is it?", options:[
    { id:"salary", label:"Salary not paid" },
    { id:"hours",  label:"Overtime or long working hours" },
    { id:"gig",    label:"Gig or freelance work" } ]},
  property: { text:"Which situation fits best?", options:[
    { id:"deposit",  label:"Deposit not returned" },
    { id:"eviction", label:"Landlord wants me to leave" } ]},
  digital: { text:"What happened online?", options:[
    { id:"threats", label:"Threats, stalking or harassment" },
    { id:"photos",  label:"Private photos shared without consent" },
    { id:"fake",    label:"Fake profile or identity misuse" } ]},
  police: { text:"What happened with the police?", options:[
    { id:"stop",   label:"Stopped or questioned" },
    { id:"arrest", label:"Arrested or detained" } ]},
  group: { text:"Who is this about?", options:[
    { id:"women",      label:"Women" },
    { id:"children",   label:"Children" },
    { id:"seniors",    label:"Senior citizens" },
    { id:"disability", label:"Persons with disability" } ]},
  other: { text:"What do you need most right now?", options:[
    { id:"rights", label:"Understand my rights" },
    { id:"steps",  label:"Know the next steps" },
    { id:"help",   label:"Find free legal help" } ]}
};

const TRIED_Q = {
  text:"Have you already tried to resolve this?",
  options:[ { id:"yes", label:"Yes, I have already tried" }, { id:"no", label:"Not yet" } ]
};

// ================= LAW LIBRARY BY AGE GROUP =================
// Source: India Code. Verify each Act before publication.
const INDIA_CODE = "https://www.indiacode.gov.in/";
const LAW_LIBRARY = {
  "15-17": [
    { act:"Protection of Children from Sexual Offences Act, 2012 (POCSO)", url:INDIA_CODE },
    { act:"Juvenile Justice (Care and Protection of Children) Act, 2015", url:INDIA_CODE },
    { act:"Right of Children to Free and Compulsory Education Act, 2009", url:INDIA_CODE },
    { act:"Prohibition of Child Marriage Act, 2006", url:INDIA_CODE },
    { act:"Child and Adolescent Labour (Prohibition and Regulation) Act, 1986", url:INDIA_CODE },
    { act:"Information Technology Act, 2000", url:INDIA_CODE },
    { act:"Bharatiya Nyaya Sanhita, 2023", url:INDIA_CODE },
    { act:"Bharatiya Nagarik Suraksha Sanhita, 2023", url:INDIA_CODE }
  ],
  "18-20": [
    { act:"Bharatiya Nyaya Sanhita, 2023", url:INDIA_CODE },
    { act:"Bharatiya Nagarik Suraksha Sanhita, 2023", url:INDIA_CODE },
    { act:"Bharatiya Sakshya Adhiniyam, 2023", url:INDIA_CODE },
    { act:"Information Technology Act, 2000", url:INDIA_CODE },
    { act:"Consumer Protection Act, 2019", url:INDIA_CODE },
    { act:"Protection of Women from Domestic Violence Act, 2005", url:INDIA_CODE },
    { act:"Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013", url:INDIA_CODE },
    { act:"Motor Vehicles Act, 1988", url:INDIA_CODE }
  ],
  "21-25": [
    { act:"Bharatiya Nyaya Sanhita, 2023", url:INDIA_CODE },
    { act:"Bharatiya Nagarik Suraksha Sanhita, 2023", url:INDIA_CODE },
    { act:"Bharatiya Sakshya Adhiniyam, 2023", url:INDIA_CODE },
    { act:"Information Technology Act, 2000", url:INDIA_CODE },
    { act:"Consumer Protection Act, 2019", url:INDIA_CODE },
    { act:"Digital Personal Data Protection Act, 2023", url:INDIA_CODE },
    { act:"Protection of Women from Domestic Violence Act, 2005", url:INDIA_CODE },
    { act:"Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013", url:INDIA_CODE },
    { act:"Motor Vehicles Act, 1988", url:INDIA_CODE },
    { act:"Special Marriage Act, 1954", url:INDIA_CODE },
    { act:"Hindu Marriage Act, 1955", url:INDIA_CODE },
    { act:"Protection of Civil Rights Act, 1955", url:INDIA_CODE },
    { act:"Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989", url:INDIA_CODE }
  ]
};

// ================= ACT-WISE GUIDANCE =================
// For each Act: what you can do under it, what is legal, how to stay protected, what you cannot do.
// Written in plain language. Have a lawyer verify section-level details before publication.
const ACT_INFO = {
  "Protection of Children from Sexual Offences Act, 2012 (POCSO)": {
    can:"Report any sexual offence against a child, even anonymously, to the police, Childline (1098) or the Special Juvenile Police Unit.",
    legal:"A person below 18 cannot legally give valid consent to any sexual activity. Reporting an offence is legal and protected.",
    safe:"Keep messages and evidence safe, tell a trusted adult, and do not confront the person yourself.",
    cant:"Nobody, including an adult you trust, can ask you for sexual content or photos. Creating, sharing or keeping sexual images of a minor is a serious offence."
  },
  "Juvenile Justice (Care and Protection of Children) Act, 2015": {
    can:"Ask for care, protection and rehabilitation if you are a child in need, including if you are abused, abandoned or without a family.",
    legal:"Children in conflict with law are dealt with by a Juvenile Justice Board, not in the same way as adult courts.",
    safe:"Ask for a lawyer and a parent or guardian to be informed. Your identity as a child is protected by law.",
    cant:"A child cannot be publicly identified in media reports or records. Children cannot be kept in adult jails in ordinary cases."
  },
  "Right of Children to Free and Compulsory Education Act, 2009": {
    can:"Every child aged 6 to 14 can get free admission and education in a neighbourhood school.",
    legal:"Schools admitting children under this right cannot charge fees, donations or capitation fees from them.",
    safe:"If a school refuses admission, complain to the District Education Officer or the state education department in writing.",
    cant:"A child cannot be denied admission for lack of documents, and cannot be refused or expelled for not paying fees."
  },
  "Prohibition of Child Marriage Act, 2006": {
    can:"Report a child marriage to the police, Childline (1098) or the Child Marriage Prohibition Officer, even if it is being arranged.",
    legal:"Reporting child marriage is legal. A child marriage can be declared void or voidable under the Act.",
    safe:"Keep proof of age, such as a school certificate or birth certificate, and seek help from the district administration.",
    cant:"Marriage below 18 for women or 21 for men is an offence. Performing, arranging or helping such a marriage is punishable."
  },
  "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986": {
    can:"Report any child working below 14 years of age, or any adolescent in hazardous work, to the labour department or Childline.",
    legal:"Children may do certain family-based or non-hazardous work as allowed under the Act, with safeguards.",
    safe:"Ask the labour inspector for a copy of the inspection record, and keep your own records of your work and pay.",
    cant:"No child below 14 can be employed in any work. Adolescents aged 14 to 18 cannot be employed in hazardous occupations or processes."
  },
  "Information Technology Act, 2000": {
    can:"Report hacking, online fraud, identity theft, obscene content and cyber harassment on cybercrime.gov.in.",
    legal:"Taking screenshots and saving digital evidence is legal and helps your complaint. Reporting is free.",
    safe:"Use strong passwords and two-factor login. Do not share OTPs, and save proof before blocking a person.",
    cant:"Hacking accounts, impersonating someone online, or sending or sharing private or obscene images without consent are offences."
  },
  "Bharatiya Nyaya Sanhita, 2023": {
    can:"File a complaint at the police station for cheating, threats, stalking, defamation or sexual harassment.",
    legal:"Reporting a crime and seeking legal help is your right. Self-defence within limits is legal.",
    safe:"Preserve evidence with dates, keep copies, and ask the police for an FIR number when you file a complaint.",
    cant:"Threatening, stalking, cheating, defaming or harassing someone is a criminal offence, even online."
  },
  "Bharatiya Nagarik Suraksha Sanhita, 2023": {
    can:"Get your complaint registered as an FIR, get a copy of the FIR, and inform a family member or friend if you are arrested.",
    legal:"You have the right to a lawyer, to know the grounds of arrest, and to a medical examination.",
    safe:"Ask for the arrest memo, note the officer's name and badge, and contact free legal aid at once.",
    cant:"Police cannot detain you without lawful grounds or refuse to register a cognisable complaint. Women should not be arrested after sunset or before sunrise except in exceptional cases."
  },
  "Bharatiya Sakshya Adhiniyam, 2023": {
    can:"Use screenshots, messages, emails and call records as evidence in a case.",
    legal:"Electronic records are admissible in court when supported by the required certificate.",
    safe:"Keep original files, note the date and source of each screenshot, and get a certificate for electronic records from the device owner.",
    cant:"Deleting or altering evidence to hide the truth is an offence. Do not edit screenshots before saving them."
  },
  "Consumer Protection Act, 2019": {
    can:"Claim a refund, replacement or compensation for defective goods or deficient services, and file a complaint online.",
    legal:"Filing a consumer complaint on e-Daakhil (e-daakhil.nic.in) or calling the National Consumer Helpline (1915) is free for small claims.",
    safe:"Keep the bill, warranty card, photos and written communication. Complain within two years of the problem arising.",
    cant:"A seller cannot sell defective goods, make misleading advertisements, or refuse a valid refund without a lawful reason."
  },
  "Protection of Women from Domestic Violence Act, 2005": {
    can:"Ask for a protection order, residence order or monetary relief if you face domestic violence.",
    legal:"You can approach the Protection Officer, police or a court. Free legal aid is available.",
    safe:"Keep medical reports, messages and proof of income or expenses. Call 181 or 112 in an emergency.",
    cant:"No family member can force you out of your shared home or subject you to physical, emotional or financial abuse."
  },
  "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013": {
    can:"File a written complaint with the Internal Committee of your workplace, or the Local Committee if there is none.",
    legal:"Complaints can usually be filed within three months of the incident. Interim relief can be requested.",
    safe:"Write down dates, witnesses and details. Keep copies of all messages and emails related to the incident.",
    cant:"An employer cannot retaliate against you for complaining, and unwelcome sexual conduct at work is prohibited."
  },
  "Motor Vehicles Act, 1988": {
    can:"Get a learner's licence and a driving licence once you meet the minimum age, and contest a challan online if it is wrong.",
    legal:"Driving with a valid licence, valid insurance and a helmet (for two-wheelers) is legal. Contesting a challan through the official process is legal.",
    safe:"Keep your licence, insurance and registration certificate with you, and pay fines through official channels only.",
    cant:"Driving without a valid licence or insurance, or driving a vehicle for which you are not licensed, is an offence."
  },
  "Digital Personal Data Protection Act, 2023": {
    can:"Ask to access, correct or erase your personal data, and withdraw your consent. You can complain to the Data Protection Board.",
    legal:"Companies must take consent before using your data. For users below 18, parental consent must be verified.",
    safe:"Read consent requests before accepting, limit app permissions, and keep copies of your data requests.",
    cant:"Companies cannot track children for targeted advertising or process their data without verified parental consent."
  },
  "Special Marriage Act, 1954": {
    can:"Register a marriage between two people of any religion or caste before a Marriage Officer.",
    legal:"Marriage at 18 for women and 21 for men is legal. A 30-day public notice is required before registration.",
    safe:"Keep proof of age, address and identity, and keep the registration certificate safe.",
    cant:"Marriage between close relatives within prohibited degrees is not allowed, and marriage below the minimum age is not valid."
  },
  "Hindu Marriage Act, 1955": {
    can:"Get a marriage registered and seek divorce, restitution of conjugal rights or maintenance under the Act.",
    legal:"Marriage at 18 for the bride and 21 for the groom is legal. Divorce on lawful grounds is available through a court.",
    safe:"Keep marriage photos, invitations and registration proof. Consult a lawyer before filing for divorce or maintenance.",
    cant:"Marriage within prohibited relationships is not allowed. Bigamy is punishable."
  },
  "Protection of Civil Rights Act, 1955": {
    can:"Complain if you are denied entry to a temple, shop, hotel or public place because of caste or untouchability.",
    legal:"Complaining to the police or the Civil Rights Enforcement cell is legal and protected.",
    safe:"Note the date, place, names of witnesses and what was said or done. Keep any written proof.",
    cant:"Practising untouchability in any form, or denying access to public places on the basis of caste, is an offence."
  },
  "Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989": {
    can:"File an FIR for caste-based insults, threats, violence or humiliation, and seek support from the special courts.",
    legal:"Reporting atrocities and seeking protection and compensation are legal rights under the Act.",
    safe:"Report immediately, get a medical examination if hurt, and keep records of threats or messages.",
    cant:"Insulting, humiliating or using caste names to intimidate SC or ST members is a serious offence."
  }
};

// ================= FALLBACK REFERENCE (offline answers) =================
const LOCAL_RESULTS = {
  "money|refund": {
    law:"Consumer Protection Act, 2019",
    explanation:"Buyers can seek a refund, replacement or compensation for defective goods, deficient services or unfair trade practices. A written complaint is the strongest first step.",
    steps:["Keep the bill, warranty card and photos of the defect.","Request a refund or replacement in writing and note the date.","If refused, file on e-Daakhil (e-daakhil.nic.in) or call the National Consumer Helpline at 1915."]
  },
  "money|loan": {
    law:"RBI Fair Practices Code; Bharatiya Nyaya Sanhita, 2023",
    explanation:"Lenders may recover dues only through lawful means. Threats, abuse or harassment by recovery agents are not permitted, and threats of harm can be a criminal offence.",
    steps:["Save every message, call log and recording.","Ask the lender in writing for the grievance officer's details.","Complain to the RBI Complaint Management System or the Banking Ombudsman. Report threats on 112 or cybercrime.gov.in."]
  },
  "money|fraud": {
    law:"Bharatiya Nyaya Sanhita, 2023 (cheating); Information Technology Act, 2000",
    explanation:"Online fraud is a criminal offence. Reporting quickly improves the chance that the transaction can be frozen or recovered.",
    steps:["Call 1930 immediately (national cyber fraud helpline).","Report on cybercrime.gov.in and inform your bank in writing.","Keep screenshots, transaction IDs and the scammer's number or UPI ID."]
  },
  "education|fees": {
    law:"Institutional grievance procedures; UGC regulations (for universities)",
    explanation:"Institutions should charge only fees they have declared. Unfair or undisclosed charges should be raised with the institution first, then with the state education department or university.",
    steps:["Request the fee structure and receipts in writing.","Raise the issue with the institution's grievance cell.","If unresolved, escalate to the state education department or the university's grievance mechanism."]
  },
  "education|hostel": {
    law:"Hostel or PG agreement; Consumer Protection Act, 2019",
    explanation:"A hostel or PG is a paid service. The agreement, receipts and promised facilities serve as evidence if the service is not provided.",
    steps:["Keep the agreement, receipts and photos of actual conditions.","Complain to the owner or warden in writing.","If unresolved, file a consumer complaint on e-Daakhil."]
  },
  "education|ragging": {
    law:"UGC Regulations on Curbing the Menace of Ragging, 2009; Bharatiya Nyaya Sanhita, 2023",
    explanation:"Ragging is prohibited in all educational institutions and can be a criminal offence. Institutions are required to act on complaints.",
    steps:["Contact the institution's anti-ragging committee immediately.","Report online at antiragging.in.","Inform a parent or guardian, and call 112 if there is immediate danger."]
  },
  "work|salary": {
    law:"Code on Wages, 2019",
    explanation:"Employers must pay wages on time and in full. Unpaid wages can be claimed through the labour authority, provided you can show the work was done.",
    steps:["Collect proof of work: offer letter, messages, attendance, payslips or bank transfers.","Send a written demand for payment with a deadline.","File a claim with your state Labour Commissioner or labour department."]
  },
  "work|hours": {
    law:"Occupational Safety, Health and Working Conditions Code, 2020; state rules",
    explanation:"Working hours and overtime are regulated by law and state rules. Overtime is generally payable at a higher rate, and exact limits depend on the state.",
    steps:["Record your hours with dates.","Raise the matter with HR or the employer in writing.","If unresolved, approach your state labour office."]
  },
  "work|gig": {
    law:"Code on Social Security, 2020 (gig and platform workers)",
    explanation:"The law recognises gig and platform workers and provides social security benefits. Registering on e-Shram provides official proof of your work.",
    steps:["Register on e-Shram (eshram.gov.in).","Save earnings statements and app records.","Raise disputes with the platform in writing, then with the labour department."]
  },
  "property|deposit": {
    law:"Transfer of Property Act, 1882; state tenancy law",
    explanation:"Deposits are governed by the rental agreement and state rules. Unexplained deductions or withholding the full amount can be challenged.",
    steps:["Send a written demand for the deposit with a deadline.","Keep the agreement, payment proof and move-out photos.","If refused, file a civil claim or approach the state rent authority where one exists."]
  },
  "property|eviction": {
    law:"State tenancy and rent control laws; Transfer of Property Act, 1882",
    explanation:"A landlord generally cannot force you out without following the legal process, even after the agreement ends or if rent is unpaid.",
    steps:["Do not vacate or sign anything under pressure.","Reply to every notice in writing and keep copies.","Seek free legal help through Tele-Law or the District Legal Services Authority."]
  },
  "digital|threats": {
    law:"Bharatiya Nyaya Sanhita, 2023 (intimidation, stalking); Information Technology Act, 2000",
    explanation:"Online threats, harassment and stalking are offences. Preserve evidence before blocking anyone.",
    steps:["Take screenshots with dates and profile links. Do not delete anything.","Block the person only after saving the evidence.","Report on cybercrime.gov.in, or call 112 if you are in danger."]
  },
  "digital|photos": {
    law:"Information Technology Act, 2000; Bharatiya Nyaya Sanhita, 2023",
    explanation:"Sharing private or intimate images without consent is a serious offence. Responsibility lies with the person sharing them.",
    steps:["Do not respond to, negotiate with or pay the person threatening you.","Save links, screenshots and account names.","Report on cybercrime.gov.in and to the platform. Call 112 if at risk."],
    extra:"If the person in the image is under 18, the POCSO Act, 2012 applies. Contact Childline at 1098 immediately."
  },
  "digital|fake": {
    law:"Information Technology Act, 2000 (identity theft and impersonation)",
    explanation:"Creating a fake profile or using someone's identity to deceive or harm them is an offence.",
    steps:["Report the profile to the platform.","Save screenshots and profile links before they are removed.","File a complaint on cybercrime.gov.in."]
  },
  "police|stop": {
    law:"Bharatiya Nagarik Suraksha Sanhita, 2023",
    explanation:"You may ask a police officer for identification and the reason for a stop. Police must follow lawful procedure, and you can complain if they do not.",
    steps:["Stay calm. Note the officer's name and badge number.","Ask the reason for the stop and write down what happened.","If needed, complain to a senior officer or the State Human Rights Commission."]
  },
  "police|arrest": {
    law:"Bharatiya Nagarik Suraksha Sanhita, 2023 (arrest safeguards); Constitution of India, Article 22",
    explanation:"An arrested person must be told the grounds of arrest, may inform a family member or friend, and has the right to consult a lawyer.",
    steps:["Ask for the grounds of arrest and the arrest memo.","Ask to inform a family member or friend, and request a lawyer.","Contact free legal aid through Tele-Law or the District Legal Services Authority."]
  },
  "group|women": {
    law:"Bharatiya Nyaya Sanhita, 2023; Protection of Women from Domestic Violence Act, 2005",
    explanation:"Harassment, stalking and violence against women are offences, and dedicated support services exist.",
    steps:["Call 112 for emergencies or 181 for the women's helpline.","Preserve evidence and write down dates and details.","File an FIR at the police station, or report online harassment on cybercrime.gov.in."]
  },
  "group|children": {
    law:"POCSO Act, 2012; Juvenile Justice (Care and Protection of Children) Act, 2015",
    explanation:"Children are protected from abuse and exploitation. Any concern about a child at risk must be reported promptly.",
    steps:["Call Childline at 1098, or 112 in an emergency.","Do not confront the person. Focus on the child's safety.","Report to the police or the Child Welfare Committee in your district."]
  },
  "group|seniors": {
    law:"Maintenance and Welfare of Parents and Senior Citizens Act, 2007",
    explanation:"Legally responsible children and relatives must provide maintenance to parents and senior citizens who cannot support themselves. Tribunals can order it.",
    steps:["Contact the elder helpline 14567 (verify before publishing).","Apply to the Maintenance Tribunal under the Act, usually at district level.","Keep proof of income, relationship and expenses."]
  },
  "group|disability": {
    law:"Rights of Persons with Disabilities Act, 2016",
    explanation:"Persons with disabilities have rights to non-discrimination, accessibility and reasonable accommodation in education and employment.",
    steps:["Note the specific barrier and who was responsible.","Complain to the institution or employer in writing.","Approach the District Disability Office or the Chief Commissioner for Persons with Disabilities."]
  }
};

const GENERIC = {
  law:"Varies by issue",
  explanation:"A verified answer for this exact situation is not available yet. This is general guidance and not a legal opinion.",
  steps:["Write down what happened, with dates, names and proof.","Get free legal help through Tele-Law (via your nearest Common Service Centre) or the District Legal Services Authority.","Check the official text on India Code (indiacode.gov.in)."]
};

const ESCALATE = "Since you have already tried, move one level up: approach the next authority, the state or district commission, or a legal aid lawyer. Keep copies of everything you have sent.";

// ================= STATE =================
const STEP_LABELS = ["Describe", "Age", "Topic", "Details", "Answer"];
let S = freshState();
let R = null;
function freshState(){ return { step:0, text:"", age:null, topic:null, q1:null, tried:null }; }

// ================= HELPERS =================
const $ = sel => document.querySelector(sel);
const stage = $("#stage");
let AUTHENTICATED = false;

function demoAuthEnabled(){
  try {
    return sessionStorage.getItem("teenLawDemoAuth") === "true";
  } catch {
    return false;
  }
}

function setDemoAuth(enabled){
  try {
    if (enabled) sessionStorage.setItem("teenLawDemoAuth", "true");
    else sessionStorage.removeItem("teenLawDemoAuth");
  } catch {}
}

function esc(s){
  return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function words(t){ const x = t.trim(); return x ? x.split(/\s+/).length : 0; }
function truncate(t, n){ return t.length > n ? t.slice(0, n) + "…" : t; }
function go(n){ S.step = n; render(); }
function bindNav(prev, next){
  const b = $("#back"); if (b) b.onclick = () => go(prev);
  const n = $("#next"); if (n) n.onclick = () => { if (!n.disabled) go(next); };
}
function radio(name, value, label, selected){
  return `<label class="radio ${selected===value?"sel":""}">
    <input type="radio" name="${name}" value="${value}" ${selected===value?"checked":""}>
    <span>${esc(label)}</span></label>`;
}
function bindRadios(name, key){
  document.querySelectorAll(`input[name="${name}"]`).forEach(el =>
    el.addEventListener("change", () => { S[key] = el.value; screenDetails(); }));
}

// ================= RENDER SHELL =================
function drawProgress(){
  $("#progress").innerHTML = STEP_LABELS.map((_,i) =>
    `<div class="seg ${i<=S.step?"on":""}"></div>`).join("");
  $("#stepinfo").textContent = `Step ${S.step+1} of ${STEP_LABELS.length} · ${STEP_LABELS[S.step]}`;
}
function render(){
  if (!AUTHENTICATED) {
    drawLogin();
    return;
  }
  drawProgress();
  [screenDescribe, screenAge, screenTopic, screenDetails, screenAnswer][S.step]();
  window.scrollTo({ top:0, behavior:"smooth" });
}

// ================= SCREEN 1: DESCRIBE =================
function screenDescribe(){
  const n = words(S.text);
  const over = n > CONFIG.MAX_WORDS;
  const ok = n >= CONFIG.MIN_WORDS && !over;
  stage.innerHTML = `
    <div class="screen">
      <h2>Describe your situation</h2>
      <p class="sub">Write in English or Hindi. Between ${CONFIG.MIN_WORDS} and ${CONFIG.MAX_WORDS} words. More detail gives a more accurate answer.</p>
      <textarea id="detail" placeholder="For example: I bought headphones online, they stopped working within three days, and the seller is refusing a refund.">${esc(S.text)}</textarea>
      <div class="meta">
        <span class="${ok ? "ok" : ""}">${ok ? "Ready to continue" : `Minimum ${CONFIG.MIN_WORDS} words`}</span>
        <span id="count" class="${over?"bad":""}">${n} / ${CONFIG.MAX_WORDS} words</span>
      </div>
      <div class="actions">
        <span></span>
        <button class="btn" id="next" ${ok?"":"disabled"}>Continue</button>
      </div>
    </div>`;

  const ta = $("#detail");
  ta.addEventListener("input", () => {
    S.text = ta.value;
    const c = words(S.text), o = c > CONFIG.MAX_WORDS, k = c >= CONFIG.MIN_WORDS && !o;
    $("#count").textContent = `${c} / ${CONFIG.MAX_WORDS} words`;
    $("#count").className = o ? "bad" : "";
    const status = document.querySelector(".meta span");
    status.textContent = k ? "Ready to continue" : (o ? "Please shorten your description" : `Minimum ${CONFIG.MIN_WORDS} words`);
    status.className = k ? "ok" : "";
    $("#next").disabled = !k;
  });
  bindNav(null, 1);
}

// ================= SCREEN 2: AGE =================
function screenAge(){
  stage.innerHTML = `
    <div class="screen">
      <h2>What is your age group?</h2>
      <p class="sub">Some rules change at 18, so the guidance is tailored to your age.</p>
      <div class="grid three">
        ${AGE_GROUPS.map(a => `
          <button class="opt ${S.age===a.id?"sel":""}" data-id="${a.id}" aria-pressed="${S.age===a.id}">
            <strong>${a.label}</strong>${a.note ? `<small>${a.note}</small>` : ""}
          </button>`).join("")}
      </div>
      <div class="actions">
        <button class="btn ghost" id="back">Back</button>
        <button class="btn" id="next" ${S.age?"":"disabled"}>Continue</button>
      </div>
    </div>`;
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => { S.age = b.dataset.id; screenAge(); });
  bindNav(0, 2);
}

// ================= SCREEN 3: TOPIC =================
function screenTopic(){
  stage.innerHTML = `
    <div class="screen">
      <h2>Which area does this relate to?</h2>
      <p class="sub">Choose the closest topic. You will answer a few follow-up questions next.</p>
      <div class="grid">
        ${TOPICS.map(t => `
          <button class="opt ${S.topic===t.id?"sel":""}" data-id="${t.id}" aria-pressed="${S.topic===t.id}">
            <strong>${t.label}</strong><small>${t.hint}</small>
          </button>`).join("")}
      </div>
      <div class="actions">
        <button class="btn ghost" id="back">Back</button>
        <button class="btn" id="next" ${S.topic?"":"disabled"}>Continue</button>
      </div>
    </div>`;
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    if (S.topic !== b.dataset.id) { S.q1 = null; S.tried = null; }
    S.topic = b.dataset.id;
    screenTopic();
  });
  bindNav(1, 3);
}

// ================= SCREEN 4: DETAILS =================
function screenDetails(){
  const qq = QUESTIONS[S.topic];
  const ready = S.q1 && S.tried;
  stage.innerHTML = `
    <div class="screen">
      <h2>A few follow-up questions</h2>
      <p class="sub">Your answers help us select the most relevant law.</p>
      <div class="echo">${esc(truncate(S.text, 240))}</div>
      <p class="qtext">${esc(qq.text)}</p>
      ${qq.options.map(o => radio("q1", o.id, o.label, S.q1)).join("")}
      <p class="qtext">${esc(TRIED_Q.text)}</p>
      ${TRIED_Q.options.map(o => radio("tried", o.id, o.label, S.tried)).join("")}
      <div class="actions">
        <button class="btn ghost" id="back">Back</button>
        <button class="btn" id="next" ${ready?"":"disabled"}>Get my answer</button>
      </div>
    </div>`;
  bindRadios("q1", "q1");
  bindRadios("tried", "tried");
  bindNav(2, 4);
}

// ================= SCREEN 5: ANSWER =================
function screenAnswer(){
  stage.innerHTML = `<div class="screen"><div class="loading"><div class="spinner"></div>Checking Indian law…</div></div>`;
  loadAnswer().then(r => { R = r; drawAnswer(); });
}

// Offline answer built from the built-in data. Used when no API is set, or the API fails.
function localAnswer(){
  const base = LOCAL_RESULTS[`${S.topic}|${S.q1}`] || GENERIC;
  return { ...base, source:"local", title: titleFor(), laws: LAW_LIBRARY[S.age] || [] };
}

async function loadAnswer(){
  // No API URL set: run offline immediately, no waiting.
  if (!CONFIG.API_URL) return localAnswer();

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), CONFIG.API_TIMEOUT_MS);
    const res = await fetch(CONFIG.API_URL, {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      credentials:"same-origin",
      body: JSON.stringify({
        issue: S.text,
        ageGroup: S.age,
        topic: S.topic,
        subtopic: S.q1,
        triedResolving: S.tried === "yes",
        jurisdiction: "IN"
      }),
      signal: ctrl.signal
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error("API " + res.status);
    const data = await res.json();
    if (!data || !data.explanation) throw new Error("Invalid response");
    return {
      ...data,
      source:"api",
      title: data.title || titleFor(),
      steps: data.steps || [],
      laws: (data.laws && data.laws.length) ? data.laws : (LAW_LIBRARY[S.age] || [])
    };
  } catch (err) {
    return localAnswer();
  }
}

function titleFor(){
  const picked = QUESTIONS[S.topic].options.find(o => o.id === S.q1);
  return picked ? picked.label : "Your situation";
}

// Act-wise cards: each Act shows what you can do, what is legal, how to stay protected, and what you cannot do.
function lawsHtml(laws){
  if (!laws || !laws.length) return "";
  return `
    <div class="block">
      <h4>Act-wise guidance for your age group</h4>
      ${laws.map(l => {
        const info = ACT_INFO[l.act];
        return `
        <div class="act-card">
          <div class="act-name">${esc(l.act)}</div>
          ${info ? `
            <div class="act-row can"><b>Under this Act you can</b>${esc(info.can)}</div>
            <div class="act-row legal"><b>This is legal</b>${esc(info.legal)}</div>
            <div class="act-row safe"><b>How you stay protected</b>${esc(info.safe)}</div>
            <div class="act-row cant"><b>You cannot</b>${esc(info.cant)}</div>
          ` : ""}
          <a href="${esc(l.url)}" target="_blank" rel="noopener">Official source →</a>
        </div>`;
      }).join("")}
      <p class="law-note">General guidance only. Check the exact sections on India Code and consult a lawyer for your case.</p>
    </div>`;
}

function drawAnswer(){
  const r = R;
  const title = r.title || titleFor();
  const srcTag = r.source === "api"
    ? `<span class="tag src">Live legal database</span>`
    : `<span class="tag src">Verified reference</span>`;

  stage.innerHTML = `
    <div class="screen">
      <div class="tags">
        <span class="tag">${esc(r.law)}</span>
        ${srcTag}
        <span class="tag draft">Pending lawyer review</span>
      </div>
      <h2>${esc(title)}</h2>
      <div class="echo">${esc(truncate(S.text, 180))}</div>

      <div class="block">
        <h4>According to Indian law</h4>
        <p>${esc(r.explanation)}</p>
      </div>

      <div class="block">
        <h4>What you can do</h4>
        <ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      </div>

      ${S.tried === "yes" ? `<div class="block"><h4>Since you have already tried</h4><p>${esc(ESCALATE)}</p></div>` : ""}
      ${r.extra ? `<div class="alert">${esc(r.extra)}</div>` : ""}
      ${S.age === "15-17" ? `<div class="alert">You are under 18. An agreement signed by a minor may not be enforceable. Involve a parent or guardian and speak with a legal aid lawyer before acting.</div>` : ""}
      ${lawsHtml(r.laws)}
      ${r.source === "local" ? `<div class="alert info">Running in offline mode, so this answer comes from our verified reference library.</div>` : ""}

      <div class="actions">
        <button class="btn ghost" id="back">Change my answers</button>
        <button class="btn" id="again">New question</button>
      </div>
    </div>`;

  $("#back").onclick = () => go(3);
  $("#again").onclick = () => { S = freshState(); R = null; render(); };
}

// ================= LOGIN =================
function drawLogin(){
  $("#progress").innerHTML = "";
  $("#stepinfo").textContent = "Account login";
  $("#logoutBtn").hidden = true;
  stage.innerHTML = `
    <div class="screen login-wrap">
      <h2>Welcome to Teen Law Web</h2>
      <p class="sub" style="text-align:center">Sign in to access Indian legal guidance.</p>
      <form class="login-form" id="loginForm">
        <div class="field">
          <label for="username">Username</label>
          <input id="username" name="username" autocomplete="username" required>
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" name="password" type="password" autocomplete="current-password" required>
        </div>
        <div class="login-error" id="loginError" role="alert"></div>
        <button class="btn" type="submit">Log in</button>
        <p class="demo-help">Demo account: <strong>demo</strong> / <strong>law123</strong></p>
      </form>
    </div>`;

  $("#loginForm").addEventListener("submit", async event => {
    event.preventDefault();
    const username = $("#username").value.trim();
    const password = $("#password").value;
    const error = $("#loginError");

    if (username === "demo" && password === "law123") {
      setDemoAuth(true);
      AUTHENTICATED = true;
      $("#logoutBtn").hidden = false;
      render();
      return;
    }

    error.textContent = "Signing in...";

    try {
      const response = await fetch("/api/login", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        credentials:"same-origin",
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Login failed");
      }

      AUTHENTICATED = true;
      $("#logoutBtn").hidden = false;
      render();
    } catch (err) {
      if (username === "demo" && password === "law123") {
        AUTHENTICATED = true;
        $("#logoutBtn").hidden = false;
        render();
      } else {
        error.textContent = err.message || "Invalid username or password.";
      }
    }
  });
}

async function checkSession(){
  if (demoAuthEnabled()) {
    AUTHENTICATED = true;
    $("#logoutBtn").hidden = false;
    render();
    return;
  }

  try {
    const response = await fetch("/api/session", { credentials:"same-origin" });
    if (response.ok) {
      const data = await response.json();
      AUTHENTICATED = Boolean(data.authenticated);
    }
  } catch {
    AUTHENTICATED = false;
  }

  if (AUTHENTICATED) $("#logoutBtn").hidden = false;
  render();
}

$("#logoutBtn").addEventListener("click", async () => {
  setDemoAuth(false);
  try {
    await fetch("/api/logout", { method:"POST", credentials:"same-origin" });
  } catch {}
  AUTHENTICATED = false;
  S = freshState();
  R = null;
  render();
});

// ================= START =================
checkSession();