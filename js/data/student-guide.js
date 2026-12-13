// Student section: guidelines and things every IGNOU student should know.
// Always cross-check dates and rules with the official site and your Programme Guide.
window.STUDENT_GUIDE = {
  sections: [
    {
      id: "marks",
      icon: "🧮",
      title: "How you are marked",
      html: `
        <ul>
          <li><span class="key">Assignments (TMA) = 30%</span> of your final marks.</li>
          <li><span class="key">Term-End Exam (TEE) = 70%</span> of your final marks.</li>
          <li>Final marks = (Assignment marks × 0.3) + (TEE marks × 0.7).<br>
              Example: Assignment 80, TEE 60 → 24 + 42 = <b>66</b>.</li>
          <li>You must pass assignments and TEE <b>separately</b>. A high score in one does not cover a fail in the other.</li>
          <li>If you do not submit assignments on time, you are <b>not eligible</b> to sit the TEE for that course.</li>
        </ul>
        <div class="note">Exact pass marks can differ by programme. Check the minimum marks in your own Programme Guide on eGyanKosh.</div>`
    },
    {
      id: "assignments",
      icon: "📝",
      title: "Assignment rules",
      html: `
        <ul>
          <li>Download the assignment for <b>your session</b> (July / January) from ignou.ac.in. Old session questions are not accepted.</li>
          <li>Write by hand unless your Regional Centre says otherwise.</li>
          <li>First page: Name, Enrolment No., Programme, Course Code, Course Title, Study Centre, Assignment Code, Date.</li>
          <li>One course = one separate file/booklet. Do not mix courses.</li>
          <li>Answer in <b>your own words</b>. Copying from guides or other students can get the assignment rejected.</li>
          <li>Stick to the word limit given with each question.</li>
          <li>Submit to your Study Centre or the online link given by your Regional Centre. <b>Keep a photocopy / scan</b> and take a receipt.</li>
          <li>Check your assignment marks on the grade card later. If missing, contact the Study Centre with your receipt.</li>
        </ul>`
    },
    {
      id: "tee",
      icon: "🏫",
      title: "Term-End Exam (TEE)",
      html: `
        <ul>
          <li>TEE happens in <b>June</b> and <b>December</b>.</li>
          <li>Fill the <b>exam form</b> online before the deadline. No form = no hall ticket.</li>
          <li>Download the <b>hall ticket</b> about 1 week before. Carry it with your <b>IGNOU ID card</b> (and a govt. photo ID).</li>
          <li>Reach the centre 30 minutes early. Use blue/black pen.</li>
          <li>Most theory papers for these courses are <b>2 hours</b>. Read the note at the top of the paper: how many questions, which sections are compulsory.</li>
          <li>Example (BPCC131): 50 marks, answer any 5, at least 2 from each section, about 300 words each.</li>
        </ul>`
    },
    {
      id: "writing",
      icon: "✍️",
      title: "How to write an answer",
      html: `
        <ol>
          <li><b>Introduction</b> (2–3 lines): define the key term.</li>
          <li><b>Main body</b>: points with small headings. One idea per paragraph.</li>
          <li><b>Examples</b>: one real-life example per main point if possible.</li>
          <li><b>Diagram / table</b> when it helps (comparisons, types, cycles).</li>
          <li><b>Conclusion</b> (2–3 lines): sum up.</li>
        </ol>
        <div class="note">Look at the marks split, e.g. "2+8": spend 2 marks' worth on the first part (short definition) and 8 on the second.</div>
        <h3>Question words</h3>
        <ul>
          <li><b>Define</b> – exact meaning in 2–3 lines.</li>
          <li><b>Describe / Explain</b> – what it is and how it works, with points.</li>
          <li><b>Discuss</b> – explain plus different views / pros and cons.</li>
          <li><b>Differentiate</b> – make a table: point-by-point differences.</li>
          <li><b>Short notes</b> – 4–6 key points, no long introduction.</li>
        </ul>`
    },
    {
      id: "study",
      icon: "📅",
      title: "Simple study plan",
      html: `
        <ul>
          <li>Study <b>1 unit per sitting</b>. Don't try to finish a whole block in one day.</li>
          <li>After each unit: answer the "Check Your Progress" questions at the end of the unit.</li>
          <li>Each week: revise what you learned with the quiz and flashcards in this app.</li>
          <li>Do assignments early – they also act as revision.</li>
          <li>Last 4 weeks before TEE: solve previous year question papers (they repeat topics often).</li>
          <li>Keep 1 rest day per week. Sleep matters more than one extra hour of reading.</li>
        </ul>`
    },
    {
      id: "links",
      icon: "🔗",
      title: "Where to find things",
      html: `
        <ul>
          <li><b>Study material (PDF blocks):</b> egyankosh.ac.in → Bachelor's Degree → your programme.</li>
          <li><b>Assignments:</b> ignou.ac.in → Students → Assignments.</li>
          <li><b>Old question papers:</b> ignou.ac.in → Students → Question Papers.</li>
          <li><b>Exam form, hall ticket, results, grade card:</b> ignou.ac.in → Student Zone / Exams.</li>
          <li><b>Problems (books not received, marks missing):</b> iGRAM grievance portal, or your Regional Centre.</li>
          <li><b>App:</b> IGNOU e-Content app has the same study material.</li>
        </ul>
        <div class="note">Website menus change. If a link moves, search the item name on ignou.ac.in.</div>`
    }
  ],
  checklist: [
    "Got my enrolment number and IGNOU ID card",
    "Know my Study Centre and Regional Centre",
    "Downloaded study material for all 7 courses",
    "Downloaded this session's assignments",
    "Finished and submitted all assignments (kept copies)",
    "Filled TEE exam form",
    "Downloaded hall ticket",
    "Solved at least 2 previous papers per course",
    "Checked grade card after results"
  ]
};
