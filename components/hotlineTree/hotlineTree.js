import Link from "next/link";
import classes from "./page.module.css";

/* =========================
   LINKS — edit these
   Internal links open in a new tab so advocates don't lose their notes.
========================= */

export const LINKS = {
  iceLocator: "https://www.ice.gov/locator",
  eroOffices: "https://www.ice.gov/contact/field-offices",
  eoirCase: "https://acis.eoir.justice.gov/en/",
  kyrDigital: "/programs/immigration-support/digital-kyr",
  kyrPrintable: "/programs/immigration-support/know-your-rights",
  legalServices: "", // TODO: immigration legal services list
  resourceDirectory: "", // TODO: hotline resource directory (Google Sheet)
};

export function ResLink({ to, children }) {
  const href = LINKS[to];
  if (!href) {
    return <span className={classes.missing}>{children} (link not added yet)</span>;
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} target="_blank">
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/* =========================
   HELPERS
========================= */

const has = (a, k, v) => Array.isArray(a[k]) && a[k].includes(v);
const any = (a, k, list) => list.some((v) => has(a, k, v));

export const isEmpty = (v) =>
  v == null ||
  (typeof v === "string" && !v.trim()) ||
  (Array.isArray(v) && v.length === 0);

export const isVisible = (f, a) => !f.showIf || f.showIf(a);

export const nowTime = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

export const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
};

const SIGN_LANGS = [
  "ASL",
  "LSM (Mexican)",
  "LSC (Colombian)",
  "LSV (Venezuelan)",
  "Central American sign language (LESHO, LENSEGUA, LESSA, etc.)",
  "Other foreign sign language",
  "Home signs / gestures",
  "Unsure",
];

/* =========================
   THE TREE
   Field types: text, textarea, date, radio, checks, info
   showIf(answers) hides a field; next can be a node id or a function.
   "short" is the label used in the copied summary.
========================= */

export const NODES = {
  start: {
    section: "Call details",
    title: "Start the call",
    fields: [
      { id: "advocate", type: "text", label: "Advocate name" },
      { id: "callDate", type: "date", label: "Date" },
      { id: "callStart", type: "text", label: "Call start time" },
      {
        id: "platform",
        type: "radio",
        label: "How did the call come in?",
        options: ["Zoom (video)", "WhatsApp", "Text / chat", "Other"],
      },
    ],
    next: "caller",
  },

  caller: {
    section: "Caller",
    title: "Who is calling?",
    fields: [
      {
        id: "callerType",
        type: "radio",
        label: "The caller is…",
        short: "Caller is",
        required: true,
        options: [
          "The Deaf / hard of hearing person themselves",
          "Family member or friend",
          "Professional (attorney, interpreter, school, social worker…)",
          "Other",
        ],
      },
      { id: "callerName", type: "text", label: "Caller name" },
      {
        id: "callerOrg",
        type: "text",
        label: "Organization and role",
        showIf: (a) => (a.callerType || "").startsWith("Professional"),
      },
      {
        id: "callerRelation",
        type: "text",
        label: "Relationship to the person the call is about",
        short: "Relationship",
        showIf: (a) => a.callerType && !a.callerType.startsWith("The Deaf"),
      },
      { id: "callerLocation", type: "text", label: "Caller's city / state", short: "Location" },
      {
        id: "callerContact",
        type: "text",
        label: "Best way to reach them (phone, email, WhatsApp)",
        short: "Contact",
      },
    ],
    next: "comm",
  },

  comm: {
    section: "Communication",
    title: "Communication check",
    help: "Write this down early so any follow-up call starts with the right interpreting team.",
    fields: [
      {
        id: "signLang",
        type: "checks",
        label: "Sign language(s) the caller uses",
        short: "Sign language",
        options: SIGN_LANGS,
      },
      {
        id: "signLangOther",
        type: "text",
        label: "Other sign language / details",
        short: "Sign language details",
      },
      {
        id: "writtenLang",
        type: "checks",
        label: "Written or spoken languages",
        short: "Written/spoken",
        options: ["Spanish", "English", "Other"],
      },
      {
        id: "di",
        type: "radio",
        label: "Deaf Interpreter",
        options: ["Brought in on this call", "Needed for follow-up", "Not needed"],
      },
      {
        id: "commNotes",
        type: "textarea",
        label: "Communication notes",
        hint: "What worked, what didn't, anything the next advocate should know.",
      },
    ],
    next: "urgent",
  },

  urgent: {
    section: "Urgency",
    title: "Is something happening right now?",
    help: "For example: ICE is at the door, the caller is being stopped, or someone was just taken.",
    fields: [
      {
        id: "isUrgent",
        type: "radio",
        label: "Happening right now?",
        required: true,
        options: ["Yes, urgent", "No"],
      },
    ],
    next: (a) => (a.isUrgent === "Yes, urgent" ? "urg" : "type"),
  },

  urg: {
    section: "Urgent situation",
    title: "Urgent: ICE encounter happening now",
    tone: "alert",
    fields: [
      {
        id: "urgInfo",
        type: "info",
        tone: "alert",
        render: () => (
          <>
            Focus on safety first. Share the{" "}
            <ResLink to="kyrDigital">digital Know Your Rights card</ResLink> in the
            caller's sign language (or the{" "}
            <ResLink to="kyrPrintable">printable cards</ResLink>).
          </>
        ),
      },
      {
        id: "urgSafe",
        type: "radio",
        label: "Is the caller safe right now?",
        short: "Caller safe",
        options: ["Yes", "No", "Unknown"],
      },
      { id: "urgWhere", type: "text", label: "Location (address or city / state)", short: "Location" },
      {
        id: "urgWhat",
        type: "textarea",
        label: "What is happening?",
        short: "What is happening",
        hint: "Use the caller's own words when you can.",
      },
      {
        id: "urgAgency",
        type: "radio",
        label: "Which agency?",
        short: "Agency",
        options: ["ICE", "CBP / Border Patrol", "Local police", "Unknown"],
      },
      {
        id: "urgBadges",
        type: "text",
        label: "Names, badge numbers, vehicles (if seen)",
        short: "Officers / vehicles",
      },
      {
        id: "urgPapers",
        type: "text",
        label: "Any papers shown or handed over? Describe them.",
        short: "Papers shown",
      },
      {
        id: "urgKyr",
        type: "checks",
        label: "Shared with the caller",
        short: "Shared",
        options: [
          "KYR card in caller's sign language",
          "Right to remain silent",
          "Don't open the door without a warrant signed by a judge",
          "Don't sign anything you don't understand",
          "Write down / record what is happening",
        ],
      },
      {
        id: "urgTaken",
        type: "radio",
        label: "Was someone taken into custody?",
        short: "Someone taken",
        required: true,
        options: ["Yes", "No", "Not yet / unknown"],
      },
    ],
    next: (a) => (a.urgTaken === "Yes" ? "detPerson" : "wrap"),
  },

  type: {
    section: "Call type",
    title: "What type of call is this?",
    fields: [
      {
        id: "callType",
        type: "radio",
        label: "Call type",
        required: true,
        options: ["Detention", "General immigration", "Not immigration-related"],
      },
    ],
    next: (a) =>
      ({
        Detention: "detPerson",
        "General immigration": "genTopic",
        "Not immigration-related": "other",
      })[a.callType],
  },

  /* ---------- Detention ---------- */

  detPerson: {
    section: "Detained person",
    title: "Who is detained?",
    help: "Get as much as you can. The country of birth plus either the A-number or the full name is what the ICE locator needs.",
    fields: [
      { id: "detName", type: "text", label: "Full name", short: "Name" },
      { id: "detAka", type: "text", label: "Other spellings / both last names", short: "Other spellings" },
      { id: "detDob", type: "date", label: "Date of birth", short: "DOB" },
      { id: "detCob", type: "text", label: "Country of birth", short: "Country of birth" },
      {
        id: "detAnum",
        type: "text",
        label: "A-number",
        hint: "8–9 digits, printed on DHS and immigration court papers.",
      },
      {
        id: "detDeaf",
        type: "radio",
        label: "Is the detained person Deaf / hard of hearing?",
        short: "Deaf/HH",
        options: ["Yes", "No (hearing)", "Unknown"],
      },
      { id: "detDate", type: "date", label: "Date detained", short: "Date detained" },
      { id: "detHow", type: "textarea", label: "Where and how were they detained?", short: "How detained" },
    ],
    next: "detLocation",
  },

  detLocation: {
    section: "Detention location",
    title: "Where are they being held?",
    fields: [
      {
        id: "detLocKnown",
        type: "radio",
        label: "Do we know the facility?",
        short: "Facility known",
        required: true,
        options: ["Known", "Unknown"],
      },
      {
        id: "detLocInfo",
        type: "info",
        showIf: (a) => a.detLocKnown === "Unknown",
        render: () => (
          <>
            <strong>Search the ICE Online Detainee Locator:</strong>{" "}
            <ResLink to="iceLocator">Open the ICE Detainee Locator</ResLink>
            <ul>
              <li>
                Search with the <b>A-number + country of birth</b>, or the{" "}
                <b>full name + country of birth</b>.
              </li>
              <li>Try other spellings and both last names.</li>
            </ul>
          </>
        ),
      },
      {
        id: "detLookup",
        type: "radio",
        label: "Locator result",
        showIf: (a) => a.detLocKnown === "Unknown",
        options: ["Found", "Not found", "Couldn't search (missing info)"],
      },
      {
        id: "detNotFoundInfo",
        type: "info",
        showIf: (a) => a.detLocKnown === "Unknown" && a.detLookup && a.detLookup !== "Found",
        render: () => (
          <>
            <strong>Common reasons someone doesn't show up:</strong>
            <ul>
              <li>The locator doesn't show anyone under 18.</li>
              <li>It only shows people in ICE custody now, or released in the last 60 days.</li>
              <li>They may still be in a local jail or CBP custody, or not entered yet.</li>
              <li>The name spelling or country of birth doesn't match ICE's record.</li>
            </ul>
            <strong>Next steps:</strong> check the county jail lookup where they were
            arrested, contact the <ResLink to="eroOffices">ICE ERO field office</ResLink>,
            and search again in 24–48 hours.
          </>
        ),
      },
      {
        id: "detNotFoundSteps",
        type: "checks",
        label: "Steps taken / planned",
        short: "Steps",
        showIf: (a) => a.detLocKnown === "Unknown" && a.detLookup && a.detLookup !== "Found",
        options: [
          "Checked county jail inmate lookup",
          "Contacted ICE ERO field office",
          "Will search again in 24–48 hours",
          "Asked caller to share any papers or calls from the person",
        ],
      },
      {
        id: "detFacility",
        type: "text",
        label: "Facility name",
        short: "Facility",
        showIf: (a) => a.detLocKnown === "Known" || a.detLookup === "Found",
      },
      {
        id: "detFacilityLoc",
        type: "text",
        label: "Facility city / state",
        short: "Facility location",
        showIf: (a) => a.detLocKnown === "Known" || a.detLookup === "Found",
      },
      {
        id: "detLocNotes",
        type: "textarea",
        label: "Location notes (transfers, how we learned the location)",
        short: "Location notes",
      },
    ],
    next: (a) => (a.detDeaf === "No (hearing)" ? "detLegal" : "detAccess"),
  },

  detAccess: {
    section: "Deaf access in detention",
    title: "Communication access in detention",
    help: 'Any "no" or "unknown" here gets flagged in the summary as a possible accommodation request.',
    fields: [
      {
        id: "accAware",
        type: "radio",
        label: "Does ICE / the facility know the person is Deaf?",
        short: "ICE aware person is Deaf",
        options: ["Yes", "No", "Unknown"],
      },
      {
        id: "accInterp",
        type: "radio",
        label: "Have they had an interpreter?",
        short: "Interpreter",
        options: [
          "Yes, sign language interpreter in their language",
          "Yes, but not their sign language",
          "Spoken-language interpreter only",
          "No",
          "Unknown",
        ],
      },
      {
        id: "accInterpLang",
        type: "text",
        label: "Which interpreter / language?",
        short: "Interpreter details",
        showIf: (a) => (a.accInterp || "").startsWith("Yes"),
      },
      {
        id: "accSigned",
        type: "radio",
        label: "Did they sign anything they may not have understood?",
        short: "Signed papers they may not understand",
        options: ["Yes", "No", "Unknown"],
      },
      {
        id: "accSignedWhat",
        type: "text",
        label: "What did they sign?",
        short: "What was signed",
        showIf: (a) => a.accSigned === "Yes",
      },
      {
        id: "accVP",
        type: "radio",
        label: "Can they reach family or an attorney (videophone, VRS, captioned phone)?",
        short: "Videophone / VRS access",
        options: ["Yes", "No", "Unknown"],
      },
      { id: "accNotes", type: "textarea", label: "Access notes" },
    ],
    next: "detLegal",
  },

  detLegal: {
    section: "Legal representation",
    title: "Do they have a lawyer?",
    fields: [
      {
        id: "legalHas",
        type: "radio",
        label: "Attorney or accredited representative?",
        short: "Has attorney",
        options: ["Yes", "No", "Unknown"],
      },
      { id: "legalName", type: "text", label: "Attorney name", short: "Attorney", showIf: (a) => a.legalHas === "Yes" },
      { id: "legalOrg", type: "text", label: "Firm / organization", short: "Firm", showIf: (a) => a.legalHas === "Yes" },
      {
        id: "legalContact",
        type: "text",
        label: "Attorney contact",
        showIf: (a) => a.legalHas === "Yes",
      },
      {
        id: "legalRefInfo",
        type: "info",
        showIf: (a) => a.legalHas && a.legalHas !== "Yes",
        render: () => (
          <>
            Find legal help near the facility's state:{" "}
            <ResLink to="legalServices">Immigration legal services list</ResLink>
          </>
        ),
      },
      {
        id: "legalReferral",
        type: "textarea",
        label: "Legal referrals given",
        showIf: (a) => a.legalHas && a.legalHas !== "Yes",
      },
      {
        id: "legalInterp",
        type: "radio",
        label: "Offered Hands United interpreter coordination for attorney meetings?",
        short: "Interpreter coordination offered",
        options: ["Yes", "No", "Not applicable"],
      },
    ],
    next: "detCourt",
  },

  detCourt: {
    section: "Immigration court",
    title: "Court case status",
    fields: [
      {
        id: "courtInfo",
        type: "info",
        render: () => (
          <>
            Look up the A-number in{" "}
            <ResLink to="eoirCase">EOIR Automated Case Information</ResLink> or call{" "}
            <b>1-800-898-7180</b>.
            <ul>
              <li>It shows only the most recent case, and not every case appears.</li>
              <li>
                It does <b>not</b> show bond hearings or motions. For those, ask the
                attorney or the local immigration court.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "courtLooked",
        type: "radio",
        label: "Checked court case status?",
        short: "Court lookup",
        options: ["Yes, case found", "Yes, no case found", "Not checked (no A-number)"],
      },
      {
        id: "courtNext",
        type: "text",
        label: "Next hearing date and time",
        short: "Next hearing",
        showIf: (a) => a.courtLooked === "Yes, case found",
      },
      {
        id: "courtWhere",
        type: "text",
        label: "Immigration court / judge",
        short: "Court / judge",
        showIf: (a) => a.courtLooked === "Yes, case found",
      },
      {
        id: "courtStatus",
        type: "text",
        label: "Case status shown",
        short: "Case status",
        showIf: (a) => a.courtLooked === "Yes, case found",
      },
      {
        id: "courtBond",
        type: "radio",
        label: "Bond",
        options: ["Bond hearing scheduled", "Bond set", "Bond denied", "Not yet", "Unknown"],
      },
      {
        id: "courtBondAmt",
        type: "text",
        label: "Bond amount",
        showIf: (a) => a.courtBond === "Bond set",
      },
    ],
    next: "detFlags",
  },

  detFlags: {
    section: "Concerns",
    title: "Anything urgent to flag?",
    fields: [
      {
        id: "flags",
        type: "checks",
        label: "Check all that apply",
        short: "Concerns",
        options: [
          "Removal / deportation may be soon",
          "Signed voluntary departure or other papers",
          "Medical or mental health needs",
          "Children or dependents without a caregiver",
          "Person is under 18",
          "Transferred between facilities",
          "Other",
        ],
      },
      { id: "flagNotes", type: "textarea", label: "Details", short: "Concern details" },
    ],
    next: "wrap",
  },

  /* ---------- General immigration ---------- */

  genTopic: {
    section: "Immigration topic",
    title: "What is the call about?",
    fields: [
      {
        id: "genTopics",
        type: "checks",
        label: "Topic(s)",
        required: true,
        options: [
          "Citizenship / naturalization (N-400)",
          "N-648 disability waiver",
          "Green card / family petition",
          "Asylum",
          "DACA",
          "TPS",
          "Work permit",
          "Immigration court case (not detained)",
          "USCIS interview or biometrics appointment",
          "Suspected scam / notario",
          "Know Your Rights",
          "Checking case status",
          "Other",
        ],
      },
      {
        id: "genQuestion",
        type: "textarea",
        label: "The caller's question",
        short: "Question",
        hint: "In their own words, as close as you can.",
      },
    ],
    next: "genDetails",
  },

  genDetails: {
    section: "Immigration details",
    title: "Details",
    help: "Share information and referrals. Don't tell the caller whether they qualify.",
    fields: [
      { id: "genDeadline", type: "text", label: "Any deadlines or appointment dates?", short: "Deadlines / dates" },
      { id: "genPapers", type: "text", label: "Papers or notices received", short: "Papers received" },
      {
        id: "genAnum",
        type: "text",
        label: "A-number or receipt number",
        short: "A-number / receipt #",
        showIf: (a) =>
          any(a, "genTopics", [
            "Immigration court case (not detained)",
            "Checking case status",
            "Asylum",
            "Green card / family petition",
            "Work permit",
          ]),
      },
      {
        id: "genCourtNext",
        type: "text",
        label: "Next hearing date / court",
        short: "Next hearing",
        showIf: (a) => has(a, "genTopics", "Immigration court case (not detained)"),
      },
      {
        id: "genN648",
        type: "radio",
        label: "Has a doctor agreed to complete the N-648?",
        short: "N-648 doctor",
        showIf: (a) => has(a, "genTopics", "N-648 disability waiver"),
        options: ["Yes", "No, needs help finding one", "Not asked yet"],
      },
      {
        id: "genCitClass",
        type: "radio",
        label: "Interested in the Hands United ASL citizenship class?",
        short: "Citizenship class interest",
        showIf: (a) =>
          any(a, "genTopics", ["Citizenship / naturalization (N-400)", "N-648 disability waiver"]),
        options: ["Yes", "No", "Maybe"],
      },
      {
        id: "genScam",
        type: "textarea",
        label: "Who did they work with, what was paid, and what was filed?",
        short: "Scam details",
        showIf: (a) => has(a, "genTopics", "Suspected scam / notario"),
      },
      {
        id: "genAttorney",
        type: "radio",
        label: "Do they have an attorney?",
        short: "Has attorney",
        options: ["Yes", "No", "Unknown"],
      },
      {
        id: "genAttorneyName",
        type: "text",
        label: "Attorney name / contact",
        short: "Attorney",
        showIf: (a) => a.genAttorney === "Yes",
      },
      {
        id: "genInterp",
        type: "radio",
        label: "Do they need an interpreter for an appointment?",
        short: "Needs interpreter",
        options: ["Yes", "No"],
      },
      {
        id: "genInterpDetails",
        type: "text",
        label: "Appointment type, date, location, language",
        short: "Interpreter request",
        showIf: (a) => a.genInterp === "Yes",
      },
      {
        id: "genRefInfo",
        type: "info",
        render: () => (
          <>
            Referral lists:{" "}
            <ResLink to="legalServices">Immigration legal services</ResLink> ·{" "}
            <ResLink to="resourceDirectory">Resource directory</ResLink>
          </>
        ),
      },
      {
        id: "genGiven",
        type: "textarea",
        label: "Information shared and referrals given",
        short: "Info / referrals given",
      },
    ],
    next: "wrap",
  },

  /* ---------- Not immigration ---------- */

  other: {
    section: "Non-immigration need",
    title: "What do they need?",
    fields: [
      {
        id: "otherCat",
        type: "radio",
        label: "Type of need",
        short: "Type",
        required: true,
        options: [
          "Hands United program or service",
          "Other resource need",
          "Crisis / safety concern",
        ],
      },
      {
        id: "otherHU",
        type: "checks",
        label: "Which Hands United service?",
        short: "HU service",
        showIf: (a) => a.otherCat === "Hands United program or service",
        options: [
          "ASL classes",
          "Driver's ed / permit class",
          "School / IEP advocacy",
          "Family support",
          "Interpreting / translation",
          "Other",
        ],
      },
      {
        id: "otherNeed",
        type: "checks",
        label: "Which need?",
        short: "Need",
        showIf: (a) => a.otherCat === "Other resource need",
        options: [
          "Housing",
          "Health care",
          "Food / benefits",
          "Employment",
          "Education",
          "Legal (not immigration)",
          "Other",
        ],
      },
      {
        id: "otherCrisisInfo",
        type: "info",
        tone: "alert",
        showIf: (a) => a.otherCat === "Crisis / safety concern",
        render: () => (
          <>
            Follow the Hands United crisis protocol. If someone is in immediate danger:
            911 (text-to-911 where available). For a mental health crisis, 988 has an ASL
            videophone option.
          </>
        ),
      },
      {
        id: "otherRefInfo",
        type: "info",
        showIf: (a) => a.otherCat === "Other resource need",
        render: () => (
          <>
            Look up resources by state:{" "}
            <ResLink to="resourceDirectory">Resource directory</ResLink>
          </>
        ),
      },
      { id: "otherDesc", type: "textarea", label: "Describe the need", short: "Details" },
      { id: "otherRef", type: "textarea", label: "Referrals given", short: "Referrals" },
    ],
    next: "wrap",
  },

  /* ---------- Wrap-up ---------- */

  wrap: {
    section: "Wrap-up",
    title: "Wrap up the call",
    fields: [
      {
        id: "consent",
        type: "radio",
        label: "Consent to share information with referral partners?",
        short: "Consent to share",
        options: ["Yes", "No", "Not discussed"],
      },
      {
        id: "followMethod",
        type: "radio",
        label: "How do they want follow-up?",
        short: "Follow-up by",
        options: ["Zoom (video)", "Text", "WhatsApp", "Email", "No follow-up needed"],
      },
      { id: "nextStep", type: "textarea", label: "Next steps (who does what)", short: "Next steps" },
      { id: "followDate", type: "date", label: "Follow up by", short: "Follow up by" },
      { id: "followOwner", type: "text", label: "Who is following up?", short: "Follow-up owner" },
      { id: "extra", type: "textarea", label: "Anything else", short: "Other notes" },
    ],
    next: "summary",
  },

  summary: { section: "Summary", title: "Call summary", fields: [] },
};

/* =========================
   SUMMARY BUILDER
========================= */

function fmt(f, v) {
  if (Array.isArray(v)) return v.join("; ");
  if (f.type === "date" && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
    const [y, m, d] = v.split("-");
    return `${m}/${d}/${y}`;
  }
  return String(v).trim().replace(/\n/g, "\n    ");
}

function callTypes(a, path) {
  const t = [];
  if (path.includes("urg")) t.push("Urgent ICE encounter");
  if (path.includes("type") && a.callType) t.push(a.callType);
  else if (path.includes("detPerson")) t.push("Detention");
  return t;
}

function getFlags(a, path) {
  const f = [];
  if (path.includes("urg")) f.push("URGENT: ICE encounter in progress at time of call");
  if (path.includes("urg") && a.urgSafe === "No") f.push("Caller was NOT safe at time of call");
  if (path.includes("detLocation") && a.detLocKnown === "Unknown" && a.detLookup && a.detLookup !== "Found") {
    f.push("Person not found in ICE locator: follow up");
  }
  if (path.includes("detAccess")) {
    const gap =
      ["No", "Unknown"].includes(a.accAware) ||
      (a.accInterp && a.accInterp !== "Yes, sign language interpreter in their language") ||
      a.accSigned === "Yes" ||
      ["No", "Unknown"].includes(a.accVP);
    if (gap) f.push("Deaf access concern: accommodation request may be needed");
  }
  if (path.includes("detLegal") && a.legalHas && a.legalHas !== "Yes") {
    f.push("Detained person has no attorney on record");
  }
  if (path.includes("detFlags")) (a.flags || []).filter((x) => x !== "Other").forEach((x) => f.push(x));
  if (path.includes("other") && a.otherCat === "Crisis / safety concern") f.push("Crisis / safety concern");
  if (path.includes("genDetails") && a.genDeadline) f.push("Deadline / appointment: " + a.genDeadline);
  return f;
}

const HEADER_IDS = ["advocate", "callDate", "callStart", "platform", "callType", "isUrgent"];

export function buildSummary(a, history) {
  const path = history.filter((id) => id !== "summary");
  const L = [];
  L.push("HANDS UNITED HOTLINE: CALL NOTES");
  L.push(
    `Date: ${a.callDate ? fmt({ type: "date" }, a.callDate) : ""}   Start: ${a.callStart || ""}${
      a.callEnd ? "   End: " + a.callEnd : ""
    }`
  );
  if (a.advocate) L.push("Advocate: " + a.advocate);
  if (a.platform) L.push("Came in via: " + a.platform);
  const types = callTypes(a, path);
  if (types.length) L.push("Call type: " + types.join(" → "));

  const flags = getFlags(a, path);
  if (flags.length) {
    L.push("", "!! FLAGS");
    flags.forEach((x) => L.push("  * " + x));
  }

  path.forEach((id) => {
    const n = NODES[id];
    const rows = [];
    n.fields.forEach((f) => {
      if (f.type === "info" || HEADER_IDS.includes(f.id) || !isVisible(f, a) || isEmpty(a[f.id])) return;
      rows.push(`- ${f.short || f.label}: ${fmt(f, a[f.id])}`);
    });
    if (rows.length) L.push("", n.section.toUpperCase(), ...rows);
  });

  return L.join("\n");
}