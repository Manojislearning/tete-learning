// Student section: short, simple guidelines. Confirm dates on ignou.ac.in.
// Links open in a new tab.
const L = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;

window.STUDENT_GUIDE = {
  sections: [
    {
      id: "mode", icon: "❓", title: "Year-wise or semester-wise?",
      lines: [
        "Deadlines are <b>different</b> for year-wise and semester-wise programmes. Don't copy other students' dates.",
        "<b>Step 1:</b> Open the " + L("https://www.ignou.ac.in/viewFile/services/Common_Prospectus/common-prospectus-july-2026-V-L-1-1.pdf#page=32", "July 2026 Prospectus (page 32)") + ". Find your programme code → see the <b>Mode of Exam</b> column.",
        "<b>Step 2:</b> Check the " + L("https://www.ignou.ac.in/pages/51", "Academic Calendar") + " for your assignment and exam dates.",
        "<b>Step 3:</b> Check your " + L("https://isms.ignou.ac.in/changeadmdata/AdmissionStatusNew.ASP", "admission status") + " with your enrolment number.",
        "Forgot enrolment number? See " + L("https://ignouadmission.samarth.edu.in/index.php/app/my/applications", "My Applications (Samarth)") + "."
      ]
    },
    {
      id: "centres", icon: "🏢", title: "RC, Study Centre, Exam Centre",
      lines: [
        "<b>Regional Centre (RC)</b> – admission and office work. Looks after study centres.",
        "<b>Study Centre (SC / LSC)</b> – classes, practicals, takes offline assignments, gives assignment marks.",
        "<b>Exam Centre</b> – where you write the June/December exam. You choose it in the exam form.",
        "These <b>can be in different places</b>."
      ]
    },
    {
      id: "marks", icon: "🧮", title: "How marks work",
      lines: [
        "Assignment = <b>30%</b> · Exam = <b>70%</b>",
        "Example: Assignment 80, Exam 60 → 24 + 42 = <b>66</b>",
        "You must pass <b>both</b> separately.",
        "No assignment submitted = <b>no exam</b> for that course.",
        "Check exact pass marks in your Programme Guide."
      ]
    },
    {
      id: "online", icon: "💻", title: "Assignment: online or handwritten?",
      lines: [
        "Log in to the " + L("https://ignou.samarth.edu.in/", "Samarth Student Portal") + " → <b>Services</b>.",
        "<b>OAMS</b> (online assignments): only eligible courses appear. " + L("https://www.ignou.ac.in/pages/284", "Instructions"),
        "<b>OPMS</b> (online projects): " + L("https://www.ignou.ac.in/pages/285", "Instructions"),
        "Course not in OAMS? <b>Ask your Regional Centre</b>. Don't assume it means offline."
      ]
    },
    {
      id: "assign", icon: "📝", title: "Handwritten assignments",
      lines: [
        "Download: open the " + L("https://share.google/VTmDnQGtx9i5dNopy", "assignment page") + ", search each course code. Some PDFs come later – keep checking.",
        "Write <b>by hand</b>, in your own words. Read the first page instructions.",
        "Submit at <b>your Study Centre</b>. Your RC may not accept them.",
        "Check your email (around 2 December) for any <b>study centre change</b>.",
        "Tip: don't submit too early – early ones sit in storage for months and can get lost. Submit near the official dates.",
        "<b>Keep a copy and the receipt.</b>"
      ]
    },
    {
      id: "exam", icon: "🏫", title: "Exams (TEE)",
      lines: [
        "Held in <b>June</b> and <b>December</b>.",
        "Fill the <b>exam form</b> before the last date. Choose your exam centre there.",
        "Download the <b>hall ticket</b> ~1 week before.",
        "Carry hall ticket + <b>IGNOU ID card</b>.",
        "Reach 30 minutes early. Read the top note on the paper first."
      ]
    },
    {
      id: "write", icon: "✍️", title: "Writing answers",
      lines: [
        "<b>Start</b>: define the term in 2–3 lines.",
        "<b>Middle</b>: points with small headings + examples.",
        "<b>End</b>: 2–3 line conclusion.",
        "\"Differentiate\" → draw a table.",
        "\"2+8\" → short first part, long second part."
      ]
    },
    {
      id: "plan", icon: "📅", title: "Study plan",
      lines: [
        "<b>1 lesson a day</b> is enough. Keep the streak.",
        "Start with the <b>⭐ Most asked</b> list of each subject.",
        "Read the unit in your IGNOU book, then play the lesson here.",
        "Last month: old question papers.",
        "Sleep well. Take 1 day off a week."
      ]
    },
    {
      id: "blr", icon: "📢", title: "Bangalore RC notice",
      lines: [
        "<b>Only for:</b> BSCFMT, DTG, MAARB, PGDCSR, PGDWAM (July 2026 fresh admission).",
        "New Study Centre: <b>LSC 1390 – Hasanath College for Women</b>, Dickenson Road, Bengaluru 560042.",
        "Some counselling classes will be online through other Nodal Regional Centres.",
        "Submit assignments/projects <b>online through Samarth only</b>.",
        "Study centre email: IGNOU1390@gmail.com",
        "Source: IGNOU RC Bangalore, Admission Section (official email)."
      ]
    },
    {
      id: "links", icon: "🔗", title: "Useful links",
      lines: [
        "Books (PDF): " + L("https://egyankosh.ac.in", "eGyanKosh"),
        "Main site: " + L("https://www.ignou.ac.in", "ignou.ac.in"),
        "Student portal: " + L("https://ignou.samarth.edu.in/", "Samarth"),
        "Academic calendar: " + L("https://www.ignou.ac.in/pages/51", "open"),
        "Problems: <b>iGRAM</b> portal or your Regional Centre"
      ]
    }
  ],
  checklist: [
    "Found my enrolment number",
    "Checked: year-wise or semester-wise",
    "Know my RC and Study Centre",
    "Checked OAMS for online assignments",
    "Downloaded study material",
    "Submitted all assignments (kept copy + receipt)",
    "Filled exam form",
    "Downloaded hall ticket"
  ]
};
