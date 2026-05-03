import express from "express";

const router = express.Router();

const OFFICIAL_RESOURCES = [
  {
    id: 1,
    title: "Register as a Voter (Form 6)",
    description: "New voter registration for Indian citizens who have turned 18.",
    url: "https://voters.eci.gov.in/registration/register-as-voter",
    category: "registration",
    icon: "UserPlus",
  },
  {
    id: 2,
    title: "Check Your Name in Voter List",
    description: "Search the electoral roll to verify your registration status.",
    url: "https://voters.eci.gov.in/search-your-name",
    category: "registration",
    icon: "Search",
  },
  {
    id: 3,
    title: "Pre-Registration for 17-Year-Olds (Form 6B)",
    description: "Advance registration for citizens who will turn 18 before the next electoral roll revision.",
    url: "https://voters.eci.gov.in/registration/pre-registration",
    category: "registration",
    icon: "CalendarPlus",
  },
  {
    id: 4,
    title: "Update Voter Details",
    description: "Correct your name, address, photo, or other details in the electoral roll.",
    url: "https://voters.eci.gov.in/registration/update-details",
    category: "registration",
    icon: "Edit",
  },
  {
    id: 5,
    title: "Find Your Polling Booth",
    description: "Locate your assigned polling station using your EPIC number or address.",
    url: "https://voters.eci.gov.in/find-polling-station",
    category: "voting",
    icon: "MapPin",
  },
  {
    id: 6,
    title: "Download Voter Information Slip (e-EPIC)",
    description: "Download your digital Voter ID card (e-EPIC) from the official portal.",
    url: "https://voters.eci.gov.in/download-e-epic",
    category: "voting",
    icon: "Download",
  },
  {
    id: 7,
    title: "Track Application Status",
    description: "Check the status of your voter registration or correction application.",
    url: "https://voters.eci.gov.in/track-application",
    category: "registration",
    icon: "Activity",
  },
  {
    id: 8,
    title: "ECI Official Website",
    description: "Election Commission of India — election schedules, results, press notes, and guidelines.",
    url: "https://eci.gov.in",
    category: "official",
    icon: "Globe",
  },
  {
    id: 9,
    title: "Voter Helpline 1950",
    description: "Toll-free voter assistance helpline for registration, booth location, and general queries.",
    url: "tel:1950",
    category: "helpline",
    icon: "Phone",
  },
  {
    id: 10,
    title: "ECI FAQs",
    description: "Frequently asked questions about elections, EVMs, voter registration, and more.",
    url: "https://eci.gov.in/faqs",
    category: "official",
    icon: "HelpCircle",
  },
  {
    id: 11,
    title: "Download Election Forms",
    description: "Download Form 6, 6B, 7, 8, and other ECI forms for voter registration.",
    url: "https://voters.eci.gov.in/forms",
    category: "forms",
    icon: "FileText",
  },
  {
    id: 12,
    title: "National Voters' Service Portal",
    description: "One-stop portal for all voter services — registration, correction, deletion, and more.",
    url: "https://www.nvsp.in",
    category: "official",
    icon: "Landmark",
  },
];

router.get("/", (req, res) => {
  const { category } = req.query;
  if (category) {
    return res.json(OFFICIAL_RESOURCES.filter((r) => r.category === category));
  }
  res.json(OFFICIAL_RESOURCES);
});

export default router;