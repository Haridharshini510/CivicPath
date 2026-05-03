export const vidhanSabhaData = {
  type: "vidhan-sabha",
  title: "Vidhan Sabha (State Legislative Assembly)",
  stateWarning: {
    show: true,
    message:
      "⚠️ State-specific variation: Vidhan Sabha elections are conducted separately for each state and Union Territory with legislature. Exact schedules, number of seats, constituency boundaries, and specific rules vary by state. The information below reflects general ECI guidelines applicable across all states.",
    learnMore: "Ask the chatbot about your specific state's Vidhan Sabha election.",
  },
  overview:
    "The lower house of each state's legislature. Members (MLAs) are directly elected from single-member constituencies within the state. Each state has its own Vidhan Sabha with a size determined by population.",
  keyFacts: {
    totalStates: 28,
    utsWithLegislature: 3,
    seatRange: "60 (Goa) – 403 (Uttar Pradesh)",
    term: "5 years",
    minimumCandidateAge: 25,
    electorate: "All eligible Indian citizens 18+ registered in state",
    conductedBy: "Election Commission of India (ECI) with State CEOs",
    system: "First Past the Post (FPTP)",
  },
  stateSeats: [
    { state: "Uttar Pradesh", seats: 403 },
    { state: "Maharashtra", seats: 288 },
    { state: "West Bengal", seats: 294 },
    { state: "Bihar", seats: 243 },
    { state: "Madhya Pradesh", seats: 230 },
    { state: "Tamil Nadu", seats: 234 },
    { state: "Rajasthan", seats: 200 },
    { state: "Karnataka", seats: 224 },
    { state: "Gujarat", seats: 182 },
    { state: "Andhra Pradesh", seats: 175 },
    { state: "Telangana", seats: 119 },
    { state: "Odisha", seats: 147 },
    { state: "Kerala", seats: 140 },
    { state: "Assam", seats: 126 },
    { state: "Jharkhand", seats: 81 },
    { state: "Chhattisgarh", seats: 90 },
    { state: "Uttarakhand", seats: 70 },
    { state: "Himachal Pradesh", seats: 68 },
    { state: "Punjab", seats: 117 },
    { state: "Haryana", seats: 90 },
    { state: "Goa", seats: 40 },
    { state: "Delhi (UT)", seats: 70 },
    { state: "J&K (UT)", seats: 90 },
    { state: "Puducherry (UT)", seats: 30 },
  ],
  timeline: [
    {
      phase: 1,
      title: "ECI Announcement & MCC",
      description:
        "ECI announces the state election schedule. The Model Code of Conduct kicks in immediately for all parties, candidates, and the state government.",
      details: [
        "State Chief Electoral Officer (CEO) coordinates with ECI",
        "MCC restrains ruling party from announcing new schemes",
        "Observer teams deployed from other states/services",
        "Schedule announced 4–5 weeks before polling (for single-phase states)",
      ],
      stateNote: "Multi-phase elections are common in larger states like UP, Bihar, Maharashtra.",
      duration: "Day 1",
      icon: "📢",
    },
    {
      phase: 2,
      title: "Voter Roll Revision",
      description:
        "State-wise electoral rolls are finalised. Voters verify their registration at BLO offices, state CEO portals, or the national Voter Helpline (1950).",
      details: [
        "Each state maintains its own electoral roll section",
        "Some states hold special summary revisions before state polls",
        "Pre-registration allowed for 17-year-olds under Form 6B",
        "Electors can also vote in Lok Sabha from the same constituency",
      ],
      stateNote:
        "Some states like TN and Kerala run intensive voter awareness campaigns (SVEEP programme).",
      duration: "Ongoing; final roll ~4 weeks before poll",
      icon: "📋",
    },
    {
      phase: 3,
      title: "Nomination Filing",
      description:
        "Candidates submit nominations to Returning Officers of their state assembly constituencies.",
      details: [
        "Security deposit: ₹10,000 for general candidates, ₹5,000 for SC/ST",
        "Forfeited if less than 1/6 of valid votes received",
        "Mandatory declaration of criminal record, assets, liabilities",
        "Party symbols allotted by ECI to recognised state/national parties",
      ],
      stateNote:
        "Some states have historically high numbers of independent candidates (e.g., UP, Bihar).",
      duration: "~7-day window",
      icon: "📝",
    },
    {
      phase: 4,
      title: "Scrutiny & Withdrawal",
      description:
        "Returning Officer examines nominations. Final list of contesting candidates published after withdrawal deadline.",
      details: [
        "2-day withdrawal window after scrutiny",
        "Rejected nominations can be challenged in High Court",
        "Final symbol allotment done after withdrawal",
      ],
      stateNote: "N/A — uniform ECI process across all states.",
      duration: "3–4 days",
      icon: "🔍",
    },
    {
      phase: 5,
      title: "Campaign Period",
      description:
        "Parties and candidates campaign across assembly segments. ECI enforces expenditure limits specific to state elections.",
      details: [
        "Expenditure cap: ₹40 lakh per candidate (revised 2022)",
        "48-hour campaign silence before each phase's polling",
        "Exit polls banned across all phases until last phase closes",
        "Star campaigners (up to 40 per party) have separate treatment",
      ],
      stateNote: "Campaign styles vary: padyatras in some states, mega rallies in others.",
      duration: "2–4 weeks",
      icon: "🎙️",
    },
    {
      phase: 6,
      title: "Polling Day",
      description:
        "Voters cast ballots at assembly-level booths. Same EVM + VVPAT system as Lok Sabha elections.",
      details: [
        "Booth assigned based on residential address within assembly segment",
        "Same 12 alternative IDs accepted as in Lok Sabha elections",
        "Sometimes held simultaneously with Lok Sabha elections",
        "Remote EVMs (R-EVMs) being piloted for migrant workers",
      ],
      stateNote:
        "Polling hours and dates vary by state and phase. Check your state CEO's website.",
      duration: "1 day per phase",
      icon: "🗳️",
    },
    {
      phase: 7,
      title: "Counting & Result",
      description:
        "Counting at state-designated counting centres. Results declared within a day.",
      details: [
        "Postal ballots counted before EVM rounds",
        "Each assembly constituency counted separately",
        "Winning MLA receives election certificate",
        "Election petitions filed in High Court within 45 days",
      ],
      stateNote: "Counting centres are often at district level (one per district or division).",
      duration: "1 day",
      icon: "📊",
    },
    {
      phase: 8,
      title: "Government Formation",
      description:
        "Party or coalition with majority in the state assembly forms the state government. Governor invites the leader.",
      details: [
        "Majority: half of total seats + 1 (varies by state size)",
        "Governor may impose President's Rule if no majority formed",
        "Chief Minister and Council of Ministers sworn in",
        "Assembly Speaker elected from among MLAs",
      ],
      stateNote:
        "Coalition governments are more common in state elections. Floor tests may be ordered by the Governor or Supreme Court.",
      duration: "Within 2–3 weeks of results",
      icon: "🏛️",
    },
  ],
  eligibility: {
    citizenship: true,
    minimumAge: 18,
    registrationRequired: true,
    preRegistrationAge: 17,
    residencyNote:
      "You must be registered in the constituency within the state where you reside. Migrant workers can vote only in their registered constituency.",
    disqualifications: [
      "Non-citizen of India",
      "Under 18 years of age on qualifying date",
      "Not registered in any electoral roll in the state",
      "Declared unsound mind by a competent court",
      "Disqualified under Representation of People Act 1951",
    ],
  },
  howToVote: [
    {
      step: 1,
      title: "Find Your Booth (State-specific)",
      description:
        "Use your state CEO's portal or voters.eci.gov.in to find your assembly constituency and booth. Your EPIC card shows your assembly segment.",
      tip: "State CEO websites: ceomaharashtra.gov.in, ceodelhi.gov.in, etc. — Google 'CEO [your state]'.",
    },
    {
      step: 2,
      title: "Check State-specific ID Rules",
      description:
        "EPIC or 12 alternative photo IDs are accepted. Some states may run special drives accepting Aadhaar at booth for first-time voters.",
      tip: "If your name is on the roll, you CAN vote even without EPIC if you carry another approved ID.",
    },
    {
      step: 3,
      title: "Queue & Verification",
      description:
        "Booth-level officers (BLOs) verify your name in the printed roll. In some states, tablet-based digital roll verification is used.",
      tip: "Know your voter serial number from your EPIC or the Voter Helpline App.",
    },
    {
      step: 4,
      title: "Indelible Ink",
      description:
        "Same as Lok Sabha: indelible ink is applied to left index finger to prevent double voting.",
      tip: "Ink may be applied to a different finger in subsequent polls held soon after.",
    },
    {
      step: 5,
      title: "Receive Ballot Slip",
      description:
        "The presiding officer provides a ballot slip after marking the register. You proceed to the voting compartment.",
      tip: "If you feel pressured or observe malpractice, you can report to the sector officer or call 1950.",
    },
    {
      step: 6,
      title: "Press the EVM Button",
      description:
        "EVM ballot unit lists all candidates for your assembly constituency. Press the button next to your choice. NOTA is always available as the last option.",
      tip: "State assembly EVMs look identical to Lok Sabha EVMs — same process.",
    },
    {
      step: 7,
      title: "VVPAT Verification",
      description:
        "The VVPAT displays a 7-second slip showing your candidate's name, party symbol, and serial number. Verify and exit.",
      tip: "VVPAT slips are sealed and can be counted if ordered by the Supreme Court or ECI.",
    },
  ],
};