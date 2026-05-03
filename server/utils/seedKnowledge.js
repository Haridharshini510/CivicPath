/**
 * Seed script — run with: npm run seed
 * Populates the MongoDB knowledge base with verified election content
 */
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import KnowledgeSource from "../models/KnowledgeSource.js";

const KNOWLEDGE_BASE = [
  // ===== ELIGIBILITY =====
  {
    title: "Voter Eligibility Requirements in India",
    category: "eligibility",
    state: "all",
    sourceUrl: "https://eci.gov.in/faqs/elections/voters-faqs",
    sourceName: "Election Commission of India",
    content: `To be eligible to vote in India, you must satisfy ALL of the following conditions under the Representation of the People Act, 1950:
1. Citizenship: You must be a citizen of India. OCI (Overseas Citizen of India) holders are NOT eligible to vote.
2. Age: You must be at least 18 years of age on the qualifying date (January 1 of the year of electoral roll revision).
3. Registration: Your name must be entered in the Electoral Roll of the constituency where you ordinarily reside.
4. Not of Unsound Mind: You should not have been declared of unsound mind by a competent court.
5. Not Disqualified: You should not be disqualified under any law relating to corrupt practices or have been sentenced to 2 or more years of imprisonment.

IMPORTANT: A person cannot be registered in more than one constituency. Registering in two places simultaneously is an offence.`,
    tags: ["eligible", "eligibility", "citizen", "age", "18", "voter", "disqualified"],
    verified: true,
  },
  {
    title: "Pre-Registration for 17-Year-Olds (Form 6B)",
    category: "eligibility",
    state: "all",
    sourceUrl: "https://voters.eci.gov.in",
    sourceName: "Voters' Services Portal",
    content: `The Election Commission of India introduced advance voter registration for 17-year-olds in 2023.

If you are 17 years old, you can submit Form 6B to pre-register as a voter. Your name will be added to the electoral roll in the first revision after you turn 18.

How to pre-register:
- Go to voters.eci.gov.in and fill Form 6B
- Or use the Voter Helpline App (available on Android and iOS)
- Or visit your local ERO (Electoral Registration Officer) office

What you need:
- Proof of age (birth certificate, school certificate, or Aadhaar)
- Proof of address
- Photograph

Once registered, you will be eligible to vote in the very first election held after your 18th birthday. This ensures no young voter misses an election just because of timing.`,
    tags: ["17", "pre-registration", "form 6b", "young voter", "minor"],
    verified: true,
  },
  {
    title: "OCI and NRI Voting Rights in India",
    category: "eligibility",
    state: "all",
    sourceUrl: "https://eci.gov.in/faqs/elections/nri-voters",
    sourceName: "Election Commission of India",
    content: `Overseas Citizens of India (OCI) card holders CANNOT vote in Indian elections. OCI is not equivalent to full Indian citizenship for electoral purposes.

Non-Resident Indians (NRIs) who hold Indian citizenship (Indian passport) CAN register to vote:
- They must register in the constituency where their address appears in their Indian passport
- They vote in person at the polling booth — there is no postal or proxy voting for NRIs (as of the latest ECI guidelines)
- They register using Form 6 at voters.eci.gov.in

Persons of Indian Origin (PIOs) who have taken foreign citizenship are NOT eligible to vote.

Indian citizens working/studying abroad temporarily still retain their voting rights through their home constituency.`,
    tags: ["oci", "nri", "overseas", "foreign", "citizenship", "abroad"],
    verified: true,
  },

  // ===== REGISTRATION =====
  {
    title: "How to Register as a Voter in India (Form 6)",
    category: "registration",
    state: "all",
    sourceUrl: "https://voters.eci.gov.in/registration/register-as-voter",
    sourceName: "Voters' Services Portal",
    content: `To register as a first-time voter, you must submit Form 6.

Online method (recommended):
1. Visit voters.eci.gov.in or download the Voter Helpline App
2. Click "Register as a New Voter"
3. Fill Form 6 with your personal details
4. Upload documents: proof of age and proof of address
5. Submit and note the reference number to track your application

Offline method:
1. Visit your local ERO (Electoral Registration Officer) or BLO (Booth Level Officer) office
2. Collect Form 6 (also available at post offices and some government offices)
3. Fill it and submit with self-attested copies of documents

Required documents:
- Proof of Age: Aadhaar card, birth certificate, school certificate (Class 10 marksheet), passport, PAN card
- Proof of Address: Aadhaar, ration card, bank passbook, utility bill, passport

After submission, a BLO may visit your residence for verification. Once approved, your Voter ID (EPIC) is dispatched.

You can also call Voter Helpline 1950 for assistance.`,
    tags: ["form 6", "register", "first time", "epic", "voter id", "blo", "ero"],
    verified: true,
  },
  {
    title: "Voter ID (EPIC) Card and Alternative ID Documents",
    category: "registration",
    state: "all",
    sourceUrl: "https://eci.gov.in",
    sourceName: "Election Commission of India",
    content: `The Electors Photo Identity Card (EPIC), commonly called the Voter ID, is the primary identity document for voting. However, voters can use 12 alternative documents if they do not have their EPIC.

The 12 approved alternative identity documents:
1. Aadhaar Card
2. MNREGA Job Card with photograph
3. Passbook issued by bank/post office with photograph
4. Health insurance smart card (ESIC, RSBY)
5. Driving Licence
6. PAN Card
7. Indian Passport
8. Pension document with photograph
9. Service identity card issued by Central/State Government, PSU
10. MP/MLA/MLC official identity card
11. Unique Disability ID (UDID) Card
12. Smart card issued by Registrar General of India (under NPR)

Note: Even if you have an EPIC, carrying it to the booth is strongly recommended as it contains your voter serial number which speeds up verification.

e-EPIC: A digital version of your Voter ID can be downloaded from voters.eci.gov.in for free. It is as valid as the physical card.`,
    tags: ["epic", "voter id", "aadhaar", "documents", "identity", "alternative id", "e-epic"],
    verified: true,
  },
  {
    title: "How to Check Your Name in the Electoral Roll",
    category: "registration",
    state: "all",
    sourceUrl: "https://voters.eci.gov.in/search-your-name",
    sourceName: "Voters' Services Portal",
    content: `You can check if your name is on the voter list using these methods:

Method 1 — Online (voters.eci.gov.in):
- Go to voters.eci.gov.in
- Click "Search in Electoral Roll"
- Enter your name, date of birth, and state/district
- Or search by EPIC number directly

Method 2 — Voter Helpline App:
- Download from Google Play or App Store
- Use the "Search Voter" feature
- The app also has a "Find Polling Booth" feature

Method 3 — Call 1950:
- Call the toll-free Voter Helpline
- Provide your name and details to the agent

Method 4 — Visit your BLO:
- Your Booth Level Officer (BLO) maintains the voter list for your area

If your name is not on the list and you believe you are eligible, submit Form 6 immediately. There are deadlines for each election beyond which no new additions are allowed.`,
    tags: ["voter list", "electoral roll", "check name", "search", "epic number", "1950"],
    verified: true,
  },

  // ===== VOTING PROCESS =====
  {
    title: "How to Vote on Election Day — Step by Step",
    category: "voting-process",
    state: "all",
    sourceUrl: "https://eci.gov.in/faqs/elections/faqs-on-voting",
    sourceName: "Election Commission of India",
    content: `Here is the complete step-by-step process for voting on election day:

Step 1 — Find your booth before election day:
Visit voters.eci.gov.in or the Voter Helpline App to find your assigned polling station. Note the address, timing, and your voter serial number.

Step 2 — Carry valid identity proof:
Bring your EPIC (Voter ID) or any of the 12 approved alternative IDs. Bank passbooks without a photo are NOT accepted.

Step 3 — Join the queue at your polling station:
Polling usually runs from 7 AM to 6 PM. Separate queues are usually available for male and female voters. Senior citizens and persons with disabilities are often given priority.

Step 4 — Identity verification:
A polling official will find your name in the printed electoral roll and verify your ID. They mark your name.

Step 5 — Ink application:
Indelible ink is applied to the lower portion of your left index finger nail. This prevents double voting. The ink lasts several weeks.

Step 6 — Receive ballot slip and enter the voting compartment:
You receive a numbered slip and are directed to the screened voting compartment where the EVM is located.

Step 7 — Press the EVM button:
Find your chosen candidate on the Ballot Unit of the EVM and press the blue button next to their name and party symbol. NOTA (None of the Above) is always the last option.

Step 8 — Verify on VVPAT:
A VVPAT machine beside the EVM prints a slip showing your candidate's name and symbol for 7 seconds. Verify it and leave. You cannot take the slip.`,
    tags: ["how to vote", "election day", "polling", "evm", "booth", "ballot", "steps"],
    verified: true,
  },
  {
    title: "Indelible Ink and Voting Secrecy",
    category: "voting-process",
    state: "all",
    sourceUrl: "https://eci.gov.in",
    sourceName: "Election Commission of India",
    content: `Indelible ink is applied to the left index finger of every voter to prevent them from voting more than once. It is manufactured by Mysore Paints and Varnish Limited (MPVL) under ECI contract.

Key facts:
- The ink is applied to the lower portion of the nail of the left index finger
- If a person has already been inked (from an earlier phase of the same election), they cannot vote again
- The ink is virtually impossible to remove and typically lasts 2–4 weeks
- Attempting to remove the ink to vote twice is a criminal offence under the Representation of the People Act

Voting Secrecy:
- The screened voting compartment ensures no one can see which button you press
- No cameras or mobile phones are allowed inside the voting compartment
- Even polling agents of candidates are not allowed inside the compartment
- The EVM does not store information about who voted for whom — only the total count per candidate
- Nobody (including ECI officials) can determine how any individual voted`,
    tags: ["ink", "indelible", "secrecy", "privacy", "vote", "finger"],
    verified: true,
  },

  // ===== EVM & VVPAT =====
  {
    title: "How Electronic Voting Machines (EVMs) Work",
    category: "evm-vvpat",
    state: "all",
    sourceUrl: "https://eci.gov.in/electoral-process/evm-vvpat",
    sourceName: "Election Commission of India",
    content: `Electronic Voting Machines (EVMs) have been used in Indian elections since 1982. They consist of two units:

1. Control Unit (CU): Operated by a polling officer. It activates one vote at a time and locks between voters.

2. Ballot Unit (BU): The voting unit that the voter sees. It has blue buttons next to each candidate's name and symbol. NOTA (None of the Above) is always the last option.

How EVMs prevent tampering:
- EVMs are standalone devices — they are NEVER connected to the internet, WiFi, Bluetooth, or any network
- The software is burned into a one-time programmable chip — it cannot be reprogrammed
- EVMs are manufactured by only two government undertakings: BEL (Bharat Electronics Limited) and ECIL (Electronics Corporation of India Limited)
- Each EVM has a unique serial number and is tracked at every stage
- First Level Checking (FLC) is done before every election, in front of political party representatives
- Mock polls are conducted before actual polling to verify correct functioning

After polling:
- The Control Unit is sealed and stored in a strongroom under security
- Results are tallied only on counting day when the CU is opened under supervision`,
    tags: ["evm", "electronic voting machine", "tamper", "bel", "ecil", "hack", "internet", "network", "chip"],
    verified: true,
  },
  {
    title: "VVPAT — Voter Verifiable Paper Audit Trail",
    category: "evm-vvpat",
    state: "all",
    sourceUrl: "https://eci.gov.in/electoral-process/evm-vvpat",
    sourceName: "Election Commission of India",
    content: `VVPAT (Voter Verifiable Paper Audit Trail) machines are attached to EVMs in all polling booths. They provide an independent paper verification of every vote cast.

How VVPAT works:
1. When you press the EVM button, a slip is automatically printed by the VVPAT printer
2. The slip is visible through a transparent window for exactly 7 seconds
3. The slip shows: the candidate's name, party symbol, and ballot serial number
4. After 7 seconds, the slip automatically cuts and falls into a sealed box inside the VVPAT machine
5. You CANNOT remove or take the slip — it is sealed for audit purposes

Why VVPAT matters:
- It gives voters independent confirmation that their vote was recorded correctly
- It creates a paper trail that can be audited if results are disputed
- VVPAT slips can be counted if ordered by a court or by ECI

VVPAT count: Under current ECI rules, VVPAT slip counting is done for 5 randomly selected polling stations per assembly segment. Candidates can demand additional counting by filing a petition in court.`,
    tags: ["vvpat", "paper trail", "audit", "slip", "verify", "verification", "evm"],
    verified: true,
  },
  {
    title: "NOTA — None of the Above",
    category: "evm-vvpat",
    state: "all",
    sourceUrl: "https://eci.gov.in",
    sourceName: "Election Commission of India",
    content: `NOTA (None of the Above) was introduced in Indian elections by the Supreme Court order in 2013 and implemented by ECI from the 2013 assembly elections onward.

What NOTA means:
- It is the last option on every EVM ballot unit
- Voting NOTA means you choose not to vote for any listed candidate
- It gives voters the right to formally reject all candidates

Important things to know about NOTA:
1. NOTA is counted but does NOT affect the result: Even if NOTA gets more votes than any candidate, the candidate with the highest votes among human candidates still wins
2. NOTA has no "re-election" trigger: India does not have a mechanism to re-run elections if NOTA leads
3. NOTA is marked with a symbol (a ballot paper with a cross) approved by ECI
4. A NOTA vote is a valid, counted vote — it is not a "wasted vote" from a civic participation standpoint
5. NOTA results are declared publicly — they appear in the official result sheets

NOTA was a major democratic reform, allowing voters who find all candidates unsatisfactory to express their displeasure formally.`,
    tags: ["nota", "none of the above", "reject", "all candidates", "symbol"],
    verified: true,
  },

  // ===== ELECTION TYPES =====
  {
    title: "Lok Sabha — India's Lower House of Parliament",
    category: "election-types",
    state: "all",
    sourceUrl: "https://eci.gov.in/elections/types-of-election/general-election",
    sourceName: "Election Commission of India",
    content: `Lok Sabha is the lower house of India's bicameral Parliament (the other being Rajya Sabha).

Key facts:
- Total seats: 543 directly elected + 2 nominated by the President (Anglo-Indian community — provision removed by the 104th Amendment in 2020, so currently 543 elected seats)
- Term: 5 years (unless dissolved earlier by the President on advice of the PM)
- Minimum age to be a candidate: 25 years
- Election system: First Past the Post (FPTP) — whoever gets the most votes in a constituency wins
- Conducted by: Election Commission of India

To form the government:
- A party or coalition needs 272 seats (simple majority = 543/2 + 1)
- The President invites the leader with majority to become Prime Minister

The 2024 Lok Sabha election had 7 phases from April 19 to June 1, with results on June 4. It was one of the largest democratic exercises in history with over 64 crore voters voting.

Lok Sabha can be dissolved before its 5-year term if the government loses a no-confidence motion, or if the President dissolves it on PM's advice.`,
    tags: ["lok sabha", "parliament", "mp", "lower house", "general election", "prime minister", "majority"],
    verified: true,
  },
  {
    title: "Vidhan Sabha — State Legislative Assembly",
    category: "election-types",
    state: "all",
    sourceUrl: "https://eci.gov.in",
    sourceName: "Election Commission of India",
    content: `Vidhan Sabha is the lower house of the legislature in each Indian state (and some Union Territories).

Key facts:
- Present in: All 28 states and 3 UTs (Delhi, J&K, Puducherry)
- Seats vary by state: from 40 (Goa) to 403 (Uttar Pradesh)
- Term: 5 years (unless dissolved by the Governor)
- Minimum candidate age: 25 years
- Election system: First Past the Post (FPTP)
- Conducted by: ECI with coordination from State Chief Electoral Officer (CEO)

Members elected are called MLAs (Members of the Legislative Assembly).

To form state government:
- Party/coalition with majority becomes the ruling government
- Chief Minister is sworn in by the Governor

Important differences from Lok Sabha:
- Security deposit for candidates is lower (₹10,000 vs ₹25,000)
- Expenditure limit is lower (₹40 lakh vs ₹95 lakh per candidate)
- Schedule varies by state — some states hold elections simultaneously with Lok Sabha, others on a different cycle

Note: Each state's Vidhan Sabha election has its own schedule. Check the ECI website or your state's CEO website for current schedules.`,
    tags: ["vidhan sabha", "assembly", "mla", "state", "legislature", "chief minister", "governor"],
    verified: true,
  },
  {
    title: "Rajya Sabha — Upper House of Parliament",
    category: "election-types",
    state: "all",
    sourceUrl: "https://eci.gov.in",
    sourceName: "Election Commission of India",
    content: `Rajya Sabha is the upper house of India's Parliament. It is a permanent body — it is NEVER dissolved, unlike Lok Sabha.

Key facts:
- Maximum seats: 245 (238 elected + 12 nominated by the President)
- Term of each member: 6 years (1/3rd of members retire every 2 years)
- Elected by: State Legislative Assembly members (MLAs) and Delhi/Puducherry UTs — NOT directly by voters
- Minimum candidate age: 30 years
- Presiding officer: Vice President of India (ex-officio Chairman)

Rajya Sabha election process:
- MLAs of each state vote through Single Transferable Vote (STV) method, not FPTP
- Seats are allocated proportional to state population
- Voters (the general public) do NOT vote directly for Rajya Sabha members

The 12 nominated members are chosen by the President for their contributions to art, literature, science, and social service.

Rajya Sabha's role:
- Reviews and may send back legislation from Lok Sabha
- Has exclusive powers on some subjects (like state list legislation under Article 249)
- Cannot be ignored — most bills must pass both houses`,
    tags: ["rajya sabha", "upper house", "council of states", "elected by mlas", "vice president", "permanent body"],
    verified: true,
  },
  {
    title: "Panchayat and Municipal (Local Body) Elections",
    category: "election-types",
    state: "all",
    sourceUrl: "https://eci.gov.in",
    sourceName: "Election Commission of India",
    content: `Local body elections cover the third tier of India's democratic structure — village/district level (Panchayati Raj) and urban local bodies (municipalities).

IMPORTANT: Local body elections are conducted by STATE ELECTION COMMISSIONS, not the Election Commission of India (ECI).

Rural — Panchayati Raj Institutions (PRIs):
- Gram Panchayat (village level)
- Panchayat Samiti / Block Panchayat (block level)
- Zila Parishad / District Panchayat (district level)
- Governed by Articles 243 to 243-O of the Constitution (73rd Amendment, 1992)

Urban — Urban Local Bodies (ULBs):
- Municipal Corporation (for large cities)
- Municipal Council / Municipality (for smaller towns)
- Town Panchayat / Notified Area Council (for smaller urban areas)
- Governed by Articles 243-P to 243-ZG (74th Amendment, 1992)

Key features:
- Reservation for SC, ST, and women (typically 33–50% depending on state)
- OBC reservation varies by state court orders
- Voter age: 18+ (same as Lok Sabha/Vidhan Sabha)
- Schedules are set by State Election Commissions independently
- Check your state government website or State Election Commission for dates and eligibility`,
    tags: ["panchayat", "municipal", "local body", "gram sabha", "zila parishad", "mayor", "councillor", "73rd amendment"],
    verified: true,
  },

  // ===== MODEL CODE OF CONDUCT =====
  {
    title: "Model Code of Conduct (MCC) — What It Is and What It Prohibits",
    category: "mcc",
    state: "all",
    sourceUrl: "https://eci.gov.in/model-code-of-conduct",
    sourceName: "Election Commission of India",
    content: `The Model Code of Conduct (MCC) is a set of guidelines issued by the Election Commission of India that applies to all political parties, candidates, and the government as soon as an election schedule is announced.

When does MCC apply:
- It comes into force the moment ECI announces the election schedule
- It remains in force until the election process is complete (results declared and code lifted)

What the MCC prohibits:
1. Government machinery: The ruling party/government cannot use government vehicles, buildings, or officials for election campaigning
2. New schemes: The ruling government cannot announce new welfare schemes, inaugurate new projects, or make new appointments that could influence voters
3. Religion: No appeals to voters on the basis of religion, caste, community, or language
4. Hate speech: No statements that may create tensions between communities
5. Campaign silence period: All campaigning must stop 48 hours before polling in that constituency
6. Liquor/cash distribution: Distribution of cash, liquor, or gifts to voters is prohibited

Expenditure limits under MCC:
- Lok Sabha candidate: ₹95 lakh (revised 2022)
- Vidhan Sabha candidate: ₹40 lakh (revised 2022)

The ECI enforces MCC through observers, flying squads, and state officials. Violations can result in notices, FIRs, or in extreme cases, disqualification.`,
    tags: ["model code of conduct", "mcc", "campaign", "silence", "government", "party", "violation", "expenditure"],
    verified: true,
  },

  // ===== TIMELINE =====
  {
    title: "Indian Election Timeline — All 8 Phases from Announcement to Government",
    category: "timeline",
    state: "all",
    sourceUrl: "https://eci.gov.in",
    sourceName: "Election Commission of India",
    content: `The Indian election process has 8 key phases:

Phase 1 — ECI Announcement & MCC:
ECI announces the election schedule. Model Code of Conduct takes effect immediately for all parties and the sitting government.

Phase 2 — Voter Roll Revision:
Final electoral rolls are published. Citizens verify names and register. Deadline for new registrations is typically ~30 days before polling.

Phase 3 — Nomination Filing:
Candidates file nominations with the Returning Officer. Required: security deposit (₹25,000 for Lok Sabha), criminal/asset declarations, and proposers.

Phase 4 — Scrutiny and Withdrawal:
Returning Officer examines nominations. Candidates may withdraw within 2 days of scrutiny. Final candidate list published.

Phase 5 — Campaign Period:
Parties and candidates campaign. ECI enforces expenditure limits. 48-hour silence period before polling day.

Phase 6 — Polling Day:
Voters cast ballots at assigned booths using EVMs. VVPAT provides paper verification. Polling hours typically 7 AM–6 PM.

Phase 7 — Counting and Results:
EVMs opened at counting centres. Postal ballots counted first. Results declared, winning candidates receive certificates.

Phase 8 — Government Formation:
Party or coalition with majority forms government. President/Governor invites the leader. Prime Minister / Chief Minister sworn in.`,
    tags: ["timeline", "phases", "announcement", "nomination", "campaign", "polling", "counting", "government formation"],
    verified: true,
  },

  // ===== FORMS =====
  {
    title: "Election Forms — Form 6, 6A, 6B, 7, 8 Explained",
    category: "forms",
    state: "all",
    sourceUrl: "https://voters.eci.gov.in/forms",
    sourceName: "Voters' Services Portal",
    content: `The Election Commission of India has specific forms for all voter registration activities. All forms are available at voters.eci.gov.in.

Form 6 — New Voter Registration:
For first-time voters (18+ years) to enroll in the electoral roll of their constituency.

Form 6A — Registration of Overseas Indian Voters:
For NRIs (Indian citizens living abroad) to register as voters in the constituency where their address appears in the Indian passport.

Form 6B — Advance Registration for 17-Year-Olds:
For citizens aged 17 to pre-register. Their name is added after they turn 18.

Form 7 — Objection to Inclusion / Request for Deletion:
For requesting removal of a wrongly included name from the electoral roll, or objecting to a fraudulent registration.

Form 8 — Correction of Entries / Shift to New Constituency:
For updating personal details (name spelling, address, photo), marking as Person with Disability (PwD), or transferring registration to a new constituency after moving.

Where to submit:
- Online: voters.eci.gov.in
- Voter Helpline App
- Local ERO/BLO office
- Designated government offices

Track your application status using the reference number at voters.eci.gov.in.`,
    tags: ["form 6", "form 6b", "form 7", "form 8", "form 6a", "registration form", "correction", "deletion", "transfer"],
    verified: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Drop existing knowledge sources
    await KnowledgeSource.deleteMany({});
    console.log("🗑️  Cleared existing knowledge sources");

    // Insert all
    const inserted = await KnowledgeSource.insertMany(KNOWLEDGE_BASE);
    console.log(`✅ Inserted ${inserted.length} knowledge sources`);

    // Build text index (will be auto-created from schema, but ensure it's up)
    await KnowledgeSource.ensureIndexes();
    console.log("✅ Text search indexes ensured");

    console.log("\nKnowledge base seeded successfully!");
    console.log("Categories covered:");
    const cats = [...new Set(KNOWLEDGE_BASE.map((k) => k.category))];
    cats.forEach((c) => {
      const count = KNOWLEDGE_BASE.filter((k) => k.category === c).length;
      console.log(`  ${c}: ${count} document(s)`);
    });
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
  }
}

seed();