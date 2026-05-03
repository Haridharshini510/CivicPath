export const lokSabhaData = {
  type: "lok-sabha",
  title: "Lok Sabha (House of the People)",
  overview:
    "The lower house of India's bicameral Parliament. Members are directly elected by eligible voters across 543 constituencies using the First Past the Post system.",
  keyFacts: {
    seats: 543,
    term: "5 years",
    minimumAge: 25,
    electorate: "All eligible Indian citizens 18+",
    conductedBy: "Election Commission of India (ECI)",
    system: "First Past the Post (FPTP)",
    lastGeneral: "2024",
    nextGeneral: "2029",
  },
  timeline: [
    {
      phase: 1,
      title: "ECI Announcement & Model Code of Conduct",
      description:
        "The Election Commission of India announces the election schedule. The Model Code of Conduct (MCC) comes into effect immediately, binding all political parties and candidates.",
      details: [
        "MCC prohibits use of government machinery for campaigning",
        "Announcement typically 4–6 weeks before first polling date",
        "Schedule includes all phase dates, counting date, and result date",
        "ECI appoints Chief Electoral Officers in each state",
      ],
      duration: "Day 1",
      icon: "📢",
    },
    {
      phase: 2,
      title: "Voter Roll Revision & EPIC Issuance",
      description:
        "Final electoral rolls are published. Citizens can verify their names, report errors, and collect their Elector's Photo Identity Card (EPIC).",
      details: [
        "Final voter list published at BLO offices and online (voters.eci.gov.in)",
        "17-year-olds can pre-register under Form 6B",
        "Last date to apply for new registration: ~30 days before poll date",
        "EPIC (Voter ID) or 12 alternative documents accepted at booth",
      ],
      duration: "Weeks 1–3",
      icon: "📋",
    },
    {
      phase: 3,
      title: "Nomination Filing",
      description:
        "Candidates file their nomination papers with the Returning Officer of their constituency, along with security deposits and affidavits.",
      details: [
        "Security deposit: ₹25,000 for general candidates, ₹12,500 for SC/ST",
        "Deposit forfeited if candidate gets less than 1/6 of valid votes",
        "Candidates must declare criminal records, assets, and liabilities",
        "Proposers needed: 1 for recognised party candidate, 10 for others",
      ],
      duration: "Notified window (~7 days)",
      icon: "📝",
    },
    {
      phase: 4,
      title: "Scrutiny & Withdrawal",
      description:
        "Returning Officer scrutinises nominations for validity. Candidates may withdraw within the allowed window after scrutiny.",
      details: [
        "Withdrawal deadline: 2 days after last day of scrutiny",
        "Final candidate list (ballot order) published after withdrawals",
        "Rejected nominations can be challenged in High Court",
        "Independent candidates must have valid proposers",
      ],
      duration: "3–5 days",
      icon: "🔍",
    },
    {
      phase: 5,
      title: "Campaign Period",
      description:
        "Candidates and parties campaign across constituencies. ECI enforces expenditure limits and the MCC strictly.",
      details: [
        "Expenditure limit: ₹95 lakh per Lok Sabha candidate (revised 2022)",
        "Campaign silence period: 48 hours before polling",
        "Exit polls banned from first phase to last phase closing",
        "Flying squads monitor illegal cash, liquor, and freebies",
      ],
      duration: "~2–4 weeks",
      icon: "🎙️",
    },
    {
      phase: 6,
      title: "Polling Day",
      description:
        "Voters cast their ballots at designated polling booths using Electronic Voting Machines (EVMs). VVPAT slips provide paper trail.",
      details: [
        "Polling hours: 7 AM – 6 PM (varies by constituency/state)",
        "Indelible ink applied to left index finger",
        "VVPAT shows 7-second slip of candidate name & symbol",
        "Persons in essential services can apply for postal ballot",
        "2024 general election had 7 phases (April 19 – June 1)",
      ],
      duration: "1 day (per phase)",
      icon: "🗳️",
    },
    {
      phase: 7,
      title: "Counting & Result Declaration",
      description:
        "EVMs are opened at counting centres under strict security. Results are declared as tallying progresses, typically within one day.",
      details: [
        "Postal ballots counted first",
        "EVM results announced round by round; candidates can demand VVPAT verification",
        "Winning candidate receives certificate of election",
        "Disputes can be filed as Election Petitions in High Court within 45 days",
      ],
      duration: "1 day (after all phases)",
      icon: "📊",
    },
    {
      phase: 8,
      title: "Government Formation",
      description:
        "The party or coalition with majority (272+ seats) forms the government. The President invites the leader to form the government.",
      details: [
        "Simple majority: 272 out of 543 seats",
        "Hung Parliament: President may invite largest party to prove majority",
        "Prime Minister is sworn in; Cabinet formed within days",
        "New Lok Sabha must meet within 6 months of election",
      ],
      duration: "Within 2–3 weeks of results",
      icon: "🏛️",
    },
  ],
  eligibility: {
    citizenship: true,
    minimumAge: 18,
    registrationRequired: true,
    preRegistrationAge: 17,
    disqualifications: [
      "Non-citizen of India",
      "Under 18 years of age on qualifying date",
      "Declared unsound mind by a competent court",
      "Disqualified under any law relating to corrupt practices",
      "Serving prison sentence (in some states)",
    ],
  },
  howToVote: [
    {
      step: 1,
      title: "Find Your Polling Booth",
      description:
        "Visit voters.eci.gov.in or the Voter Helpline App (1950) to locate your assigned booth. Your booth is based on your registered address.",
      tip: "Your EPIC card has your part number and serial number — bring it.",
    },
    {
      step: 2,
      title: "Carry Valid ID",
      description:
        "Bring your EPIC (Voter ID card) or any of 12 alternatives: Aadhaar, Passport, Driving Licence, PAN card, MNREGA card, etc.",
      tip: "Photo ID is mandatory. Bank passbooks without photo are NOT accepted.",
    },
    {
      step: 3,
      title: "Queue & Verification",
      description:
        "Stand in the queue at your booth. Officials will verify your name against the electoral roll and check your ID.",
      tip: "Separate queues for men and women are often available.",
    },
    {
      step: 4,
      title: "Ink Marking",
      description:
        "A polling officer applies indelible ink to the lower part of your left index finger. This prevents double voting.",
      tip: "The ink lasts several weeks and cannot be removed.",
    },
    {
      step: 5,
      title: "Receive Ballot Slip",
      description:
        "The presiding officer issues a ballot slip and directs you to the voting compartment with the EVM (Electronic Voting Machine).",
      tip: "The slip has your voter serial number — do not share it.",
    },
    {
      step: 6,
      title: "Press the EVM Button",
      description:
        "Inside the compartment, press the blue button next to your chosen candidate's name and symbol on the Ballot Unit. NOTA is the last option.",
      tip: "A beep confirms your vote. The button lights up green briefly.",
    },
    {
      step: 7,
      title: "VVPAT Verification",
      description:
        "The VVPAT (Voter Verifiable Paper Audit Trail) machine beside the EVM displays a paper slip for 7 seconds showing your candidate's name, party symbol, and serial number. Verify it and leave.",
      tip: "You CANNOT take the VVPAT slip. It drops into a sealed box for audit.",
    },
  ],
};