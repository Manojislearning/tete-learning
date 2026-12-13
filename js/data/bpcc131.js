// BPCC131 – Foundations of Psychology
// Each lesson = small steps. A step is either a LEARN card {e, h, p, ex}
// or a QUESTION {q, o, a, why}. Keep each card to 1–3 short lines.
window.CONTENT["BPCC131"] = {
  emoji: "🧠",
  exam: "2 hours · 50 marks · answer any 5 · about 300 words each",
  lessons: [
    {
      id: "l1", emoji: "🧠", title: "What is Psychology?",
      steps: [
        { e: "🧠", h: "Psychology", p: ["The study of how people <b>behave</b>, <b>think</b> and <b>feel</b>.", "It is a <b>science</b> – it uses tests and proof."], ex: "Why do you forget a name? Why do you feel nervous before an exam? Psychology studies this." },
        { e: "📜", h: "Where the word comes from", p: ["Greek words: <b>psyche</b> = mind, <b>logos</b> = study.", "So psychology = study of the mind."] },
        { q: "Psychology studies…", o: ["Only the brain", "Behaviour and mind", "Only animals"], a: 1, why: "It studies behaviour (what we do) and mind (what we think and feel)." },
        { e: "🎯", h: "4 goals", p: ["<b>Describe</b> – what happens", "<b>Explain</b> – why it happens", "<b>Predict</b> – what will happen", "<b>Control</b> – change it for the better"] },
        { e: "🧪", h: "Birthday of psychology", p: ["<b>Wilhelm Wundt</b> opened the first psychology lab.", "Place: Leipzig, Germany. Year: <b>1879</b>."] },
        { q: "Who opened the first psychology lab in 1879?", o: ["Freud", "Wundt", "Pavlov"], a: 1, why: "Wundt, in Leipzig, 1879." },
        { q: "\"Why does this happen?\" is which goal?", o: ["Describe", "Explain", "Predict"], a: 1, why: "Explain = finding the reason." }
      ]
    },
    {
      id: "l2", emoji: "🏛️", title: "Schools of thought",
      steps: [
        { e: "🔬", h: "Structuralism", p: ["Break the mind into small parts.", "Method: <b>introspection</b> – look inside your own mind.", "People: Wundt, Titchener."] },
        { e: "⚙️", h: "Functionalism", p: ["Ask: what is the mind <b>for</b>? How does it help us survive?", "Person: <b>William James</b>."] },
        { q: "Looking inside your own mind is called…", o: ["Introspection", "Observation", "Survey"], a: 0, why: "Introspection = self-observation, used by structuralists." },
        { e: "🐀", h: "Behaviourism", p: ["Study only what we can <b>see</b> – behaviour.", "People: <b>Watson, Skinner</b>."] },
        { e: "🛋️", h: "Psychoanalysis", p: ["The <b>unconscious</b> mind controls us.", "Person: <b>Sigmund Freud</b>."] },
        { q: "\"Study only behaviour we can see\" is…", o: ["Psychoanalysis", "Behaviourism", "Gestalt"], a: 1, why: "Behaviourism ignores the inner mind and studies visible behaviour." },
        { e: "🧩", h: "Three more", p: ["<b>Gestalt</b> – the whole is more than its parts.", "<b>Humanistic</b> – people want to grow (Maslow, Rogers).", "<b>Cognitive</b> – thinking, memory, problem-solving."] },
        { q: "Maslow and Rogers belong to…", o: ["Humanistic", "Behaviourism", "Structuralism"], a: 0, why: "Humanistic psychology focuses on growth and free will." }
      ]
    },
    {
      id: "l3", emoji: "🌳", title: "Branches & India",
      steps: [
        { e: "🌳", h: "Branches of psychology", p: ["<b>Clinical</b> – mental illness", "<b>Counselling</b> – everyday problems", "<b>Developmental</b> – child to old age", "<b>Social</b> – people in groups"] },
        { e: "🌳", h: "More branches", p: ["<b>Educational</b> – learning in schools", "<b>Organisational</b> – people at work", "<b>Forensic</b> – law and crime", "<b>Health</b>, <b>sports</b>, <b>environmental</b>"] },
        { q: "Which branch studies a child growing into an adult?", o: ["Social", "Developmental", "Forensic"], a: 1, why: "Developmental = changes across the life span." },
        { e: "🇮🇳", h: "Psychology in India", p: ["Old roots: <b>Vedas, Upanishads, Yoga, Buddhism</b> talk about mind and self.", "First modern department: <b>Calcutta University, 1916</b>.", "Today: Indian ideas + Western science together."] },
        { q: "India's first psychology department started at…", o: ["Delhi University, 1947", "Calcutta University, 1916", "IGNOU, 1985"], a: 1, why: "Calcutta University, 1916." }
      ]
    },
    {
      id: "l4", emoji: "🧪", title: "Experiments",
      steps: [
        { e: "🗺️", h: "Research design", p: ["The <b>plan</b> of a study.", "What to study, on whom, how to measure, how to check results."] },
        { e: "🧪", h: "Experiment", p: ["Change <b>one thing</b>, see what happens to another.", "Keep everything else the same."], ex: "Give one group music while studying, the other group silence. Compare their marks." },
        { e: "🔁", h: "IV and DV", p: ["<b>IV (independent variable)</b> = what you change → music", "<b>DV (dependent variable)</b> = what you measure → marks"] },
        { q: "In the music study, the marks are the…", o: ["Independent variable", "Dependent variable", "Control group"], a: 1, why: "Marks are measured, so they are the DV." },
        { e: "👥", h: "Two groups", p: ["<b>Experimental group</b> gets the change (music).", "<b>Control group</b> does not (silence)."] },
        { q: "Only which method can prove cause and effect?", o: ["Survey", "Experiment", "Case study"], a: 1, why: "Only experiments control other factors, so only they show cause." }
      ]
    },
    {
      id: "l5", emoji: "🔍", title: "Other research methods",
      steps: [
        { e: "👀", h: "Observation", p: ["Watch behaviour.", "<b>Natural</b> setting (park) or <b>lab</b> setting."] },
        { e: "📋", h: "Survey", p: ["Ask many people questions.", "Fast, but people may not tell the truth."] },
        { q: "A questionnaire given to 500 students is a…", o: ["Survey", "Case study", "Experiment"], a: 0, why: "Many people + questions = survey." },
        { e: "🔎", h: "Case study", p: ["Deep study of <b>one</b> person or group.", "Lots of detail, but can't apply to everyone."] },
        { e: "📈", h: "Correlation", p: ["Do two things go up or down together?", "⚠️ Going together ≠ one causes the other."], ex: "Ice-cream sales and drowning both rise in summer. Ice-cream does not cause drowning." },
        { e: "🤝", h: "Ethics", p: ["Take <b>permission</b> (consent).", "Keep data <b>secret</b>.", "Cause <b>no harm</b>. Allow people to leave."] },
        { q: "Studying one patient in great depth is a…", o: ["Survey", "Case study", "Correlation"], a: 1, why: "Case study = one person, in depth." }
      ]
    },
    {
      id: "l6", emoji: "👁️", title: "Sensation & perception",
      steps: [
        { e: "👂", h: "Sensation", p: ["Your senses <b>receive</b> something – light, sound, smell.", "Just raw input."] },
        { e: "💡", h: "Perception", p: ["Your brain <b>understands</b> that input.", "Gives it meaning."], ex: "Sensation: you hear a sound. Perception: \"That's my mother calling me.\"" },
        { q: "Understanding what you hear is…", o: ["Sensation", "Perception", "Attention"], a: 1, why: "Giving meaning = perception." },
        { e: "🎯", h: "Attention", p: ["Choosing what to focus on and ignoring the rest.", "Types: <b>selective</b>, <b>divided</b>, <b>sustained</b>."] },
        { e: "🧩", h: "Gestalt rules", p: ["We see <b>whole shapes</b>, not pieces.", "Figure–ground, closeness, similarity, closure, continuity."] },
        { q: "Seeing a broken circle as a full circle is…", o: ["Closure", "Similarity", "Proximity"], a: 0, why: "Closure = mind fills in the gaps." }
      ]
    },
    {
      id: "l7", emoji: "🌀", title: "Depth, movement, illusions",
      steps: [
        { e: "1️⃣", h: "Monocular cues (one eye)", p: ["<b>Size</b> – far things look small", "<b>Overlap</b> – front thing covers back thing", "<b>Linear perspective</b> – rail lines meet far away", "<b>Texture</b>, <b>height</b>, <b>shadow</b>"] },
        { e: "2️⃣", h: "Binocular cues (two eyes)", p: ["<b>Retinal disparity</b> – each eye sees a slightly different picture.", "<b>Convergence</b> – eyes turn inward for near things."] },
        { q: "Retinal disparity needs…", o: ["One eye", "Both eyes", "No eyes"], a: 1, why: "It compares the two eyes' pictures, so it's binocular." },
        { e: "✨", h: "Movement we imagine", p: ["<b>Phi phenomenon</b>: blinking lights in a row look like one moving light.", "<b>Autokinetic effect</b>: a still light in the dark seems to move."] },
        { e: "🌀", h: "Illusion", p: ["Seeing something <b>real</b> in a <b>wrong</b> way.", "Example: <b>Müller-Lyer</b> – two equal lines look different because of arrow ends.", "Hallucination = seeing something that is <b>not there</b>."] },
        { q: "Diwali lights that seem to run along a wall show…", o: ["Phi phenomenon", "Convergence", "Hallucination"], a: 0, why: "Blinking in sequence = phi phenomenon." },
        { q: "Seeing a person who is not there is…", o: ["Illusion", "Hallucination", "Perception"], a: 1, why: "No real stimulus = hallucination." }
      ]
    },
    {
      id: "l8", emoji: "🔔", title: "Learning: Pavlov",
      steps: [
        { e: "📚", h: "Learning", p: ["A <b>lasting change</b> in behaviour that comes from <b>experience</b>."] },
        { e: "🐶", h: "Pavlov's dog", p: ["Food → dog drools (natural).", "Bell + food, many times.", "Now <b>bell alone</b> → dog drools."] },
        { e: "🔤", h: "The terms", p: ["Food = <b>UCS</b> (unconditioned stimulus)", "Bell = <b>CS</b> (conditioned stimulus)", "Drooling to bell = <b>CR</b> (conditioned response)"] },
        { q: "After training, the bell is the…", o: ["Unconditioned stimulus", "Conditioned stimulus", "Reward"], a: 1, why: "The bell was learned, so it is the conditioned stimulus." },
        { e: "📉", h: "Extinction", p: ["Ring the bell many times <b>without food</b>.", "Drooling slowly stops."] },
        { q: "Your phone's ringtone makes you feel excited. This is…", o: ["Classical conditioning", "Insight", "Hallucination"], a: 0, why: "A sound paired with good news now brings the feeling alone." }
      ]
    },
    {
      id: "l9", emoji: "🏆", title: "More ways we learn",
      steps: [
        { e: "🍬", h: "Operant conditioning (Skinner)", p: ["Behaviour depends on what happens <b>after</b> it.", "Reward → we do it more. Punishment → we do it less."] },
        { e: "➕➖", h: "Two kinds of reinforcement", p: ["<b>Positive</b>: add something good (chocolate for homework).", "<b>Negative</b>: remove something bad (alarm stops when you get up).", "Both <b>increase</b> behaviour."] },
        { q: "Your mother stops nagging when you clean your room. This is…", o: ["Positive reinforcement", "Negative reinforcement", "Punishment"], a: 1, why: "Something bad (nagging) is removed, so cleaning increases." },
        { e: "👀", h: "Observational learning (Bandura)", p: ["Learning by <b>watching</b> others.", "Bobo doll study: kids copied adults hitting a doll."] },
        { e: "🗺️", h: "Latent learning (Tolman)", p: ["Learning that is <b>hidden</b> until needed.", "Rats learned a maze with no reward, and used it later."], ex: "You never tried, but you know the way to the bus stand because you sat in the car many times." },
        { e: "💡", h: "Insight learning (Köhler)", p: ["A sudden <b>\"aha!\"</b> answer.", "Chimp Sultan joined two sticks to reach a banana."] },
        { q: "Suddenly solving a puzzle after thinking is…", o: ["Insight learning", "Latent learning", "Classical conditioning"], a: 0, why: "Sudden \"aha\" = insight." }
      ]
    },
    {
      id: "l10", emoji: "💾", title: "Memory",
      steps: [
        { e: "💾", h: "3 steps of memory", p: ["<b>Encoding</b> – putting in", "<b>Storage</b> – keeping", "<b>Retrieval</b> – taking out"] },
        { e: "📦", h: "3 stores", p: ["<b>Sensory</b> – a few seconds", "<b>Short-term</b> – about <b>7 items</b>, ~20 seconds", "<b>Long-term</b> – no limit"] },
        { q: "Short-term memory holds about…", o: ["2 items", "7 items", "100 items"], a: 1, why: "About 7 (plus or minus 2)." },
        { e: "📅", h: "Episodic memory", p: ["Your <b>own events</b> with time and place."], ex: "My 10th result day." },
        { e: "📖", h: "Semantic memory", p: ["<b>Facts</b> and knowledge."], ex: "Delhi is the capital of India." },
        { e: "🚲", h: "Procedural memory", p: ["<b>Skills</b> – how to do things.", "Example: riding a cycle."] },
        { q: "Remembering your first day at college is…", o: ["Semantic", "Episodic", "Procedural"], a: 1, why: "A personal event = episodic." }
      ]
    },
    {
      id: "l11", emoji: "🫥", title: "Forgetting",
      steps: [
        { e: "📉", h: "Forgetting curve", p: ["<b>Ebbinghaus</b> found we forget <b>fast at first</b>, then slower."] },
        { e: "🔀", h: "Interference", p: ["<b>Proactive</b>: <b>old</b> learning blocks new.", "<b>Retroactive</b>: <b>new</b> learning blocks old."], ex: "New phone number, but you keep typing the old one → proactive." },
        { q: "Learning a new password makes you forget the old one. This is…", o: ["Proactive", "Retroactive", "Decay"], a: 1, why: "New blocks old = retroactive." },
        { e: "🧷", h: "Other causes", p: ["<b>Decay</b> – fades with time", "<b>Retrieval failure</b> – tip of the tongue", "<b>Repression</b> – pushing away painful memories"] },
        { e: "✅", h: "Remember better", p: ["Revise in <b>gaps</b> (spaced practice).", "Group things (<b>chunking</b>).", "Use short tricks (<b>mnemonics</b>)."] },
        { q: "Splitting 9845123456 into 98451 23456 is…", o: ["Chunking", "Decay", "Repression"], a: 0, why: "Grouping into chunks makes it easier to hold." }
      ]
    },
    {
      id: "l12", emoji: "🔥", title: "Motivation",
      steps: [
        { e: "🔥", h: "Motivation", p: ["The <b>inner push</b> that starts and keeps behaviour going."] },
        { e: "🍚", h: "Types", p: ["<b>Biological</b>: hunger, thirst, sleep.", "<b>Social</b>: achievement, friendship, power."] },
        { e: "💛", h: "Intrinsic vs extrinsic", p: ["<b>Intrinsic</b>: you enjoy the work itself.", "<b>Extrinsic</b>: for a reward (money, marks)."] },
        { q: "Reading a novel just for fun is…", o: ["Intrinsic", "Extrinsic", "Biological"], a: 0, why: "Done for its own enjoyment = intrinsic." },
        { e: "🔺", h: "Maslow's pyramid", p: ["Bottom to top:", "1 Body needs → 2 Safety → 3 Love → 4 Respect → 5 <b>Self-actualisation</b> (best version of you)"] },
        { q: "The top of Maslow's pyramid is…", o: ["Safety", "Esteem", "Self-actualisation"], a: 2, why: "Self-actualisation = reaching your full potential." }
      ]
    },
    {
      id: "l13", emoji: "😊", title: "Emotion",
      steps: [
        { e: "😊", h: "Emotion has 3 parts", p: ["<b>Body</b> change (heart beats fast)", "<b>Expression</b> (face, voice)", "<b>Feeling</b> inside"] },
        { e: "⚖️", h: "Feeling vs emotion vs mood", p: ["<b>Feeling</b>: your inner experience.", "<b>Emotion</b>: short and strong, has a clear cause.", "<b>Mood</b>: longer and milder, cause not clear."] },
        { q: "Feeling low all day for no clear reason is a…", o: ["Mood", "Emotion", "Reflex"], a: 0, why: "Long, mild, no clear cause = mood." },
        { e: "🐻", h: "Theories", p: ["<b>James–Lange</b>: body first, then emotion (I shake, so I'm scared).", "<b>Cannon–Bard</b>: both at the same time.", "<b>Schachter–Singer</b>: body + the label we give it."] },
        { q: "\"I'm scared because I'm trembling\" is…", o: ["Cannon–Bard", "James–Lange", "Schachter–Singer"], a: 1, why: "Body reaction comes first = James–Lange." },
        { e: "😮", h: "6 basic emotions (Ekman)", p: ["Happy, sad, fear, anger, surprise, disgust."] }
      ]
    },
    {
      id: "l14", emoji: "💡", title: "Intelligence",
      steps: [
        { e: "💡", h: "Intelligence", p: ["Ability to <b>learn</b>, <b>reason</b> and <b>adjust</b> to life."] },
        { e: "🅖", h: "Spearman: two factors", p: ["<b>g</b> = general ability, used in everything.", "<b>s</b> = specific abilities (maths, music…)."] },
        { q: "Spearman's 'g' means…", o: ["General ability", "Group ability", "Gifted"], a: 0, why: "g = general intelligence." },
        { e: "🌈", h: "Gardner: 8 intelligences", p: ["Language, logic-maths, space, music, body, people, self, nature."] },
        { e: "🔺", h: "Sternberg: 3 types", p: ["<b>Analytical</b> (exam smart), <b>creative</b>, <b>practical</b> (street smart)."] },
        { e: "🧮", h: "IQ", p: ["IQ = (Mental age ÷ Real age) × 100"], ex: "Mental age 12, real age 10 → 12 ÷ 10 × 100 = 120." },
        { q: "Mental age 8, real age 10. IQ = ?", o: ["80", "100", "125"], a: 0, why: "8 ÷ 10 × 100 = 80." }
      ]
    },
    {
      id: "l15", emoji: "🎭", title: "Personality: Freud & Jung",
      steps: [
        { e: "🎭", h: "Personality", p: ["Your <b>usual way</b> of thinking, feeling and acting."] },
        { e: "🧊", h: "Freud: 3 parts", p: ["<b>Id</b> – wants pleasure now", "<b>Ego</b> – thinks about reality", "<b>Superego</b> – right and wrong"] },
        { q: "\"Eat the whole cake now!\" comes from the…", o: ["Id", "Ego", "Superego"], a: 0, why: "Id wants pleasure immediately." },
        { e: "🌌", h: "Jung: analytical psychology", p: ["<b>Collective unconscious</b> – memories all humans share.", "<b>Archetypes</b> – shared images: persona (mask), shadow (dark side).", "Gave us <b>introvert</b> and <b>extrovert</b>."] },
        { q: "Introvert and extrovert came from…", o: ["Jung", "Freud", "Skinner"], a: 0, why: "Carl Jung." }
      ]
    },
    {
      id: "l16", emoji: "🪷", title: "Traits & Indian view",
      steps: [
        { e: "🖐️", h: "Big Five (OCEAN)", p: ["<b>O</b>penness, <b>C</b>onscientiousness, <b>E</b>xtraversion, <b>A</b>greeableness, <b>N</b>euroticism"] },
        { e: "🌱", h: "Rogers", p: ["Self-concept and <b>unconditional</b> love help us grow."] },
        { e: "🪷", h: "Indian view: Triguna", p: ["From Samkhya and the Gita:", "<b>Sattva</b> – calm, wise", "<b>Rajas</b> – active, ambitious", "<b>Tamas</b> – lazy, dull"] },
        { q: "A calm and wise person has more…", o: ["Sattva", "Rajas", "Tamas"], a: 0, why: "Sattva = calm and pure." },
        { e: "📝", h: "Testing personality", p: ["<b>Questionnaires</b>: MMPI, 16PF.", "<b>Projective tests</b>: Rorschach inkblots, TAT pictures.", "Also interviews and observation."] },
        { q: "The inkblot test is a…", o: ["Projective test", "IQ test", "Survey"], a: 0, why: "You 'project' your mind onto unclear pictures." }
      ]
    }
  ],
  // Exam practice: question + what to write
  examQs: [
    { q: "Define Psychology. Describe its main subfields. (3+7)", pts: ["Definition: study of behaviour and mind", "Origin of word, goals", "6–8 branches, 1–2 lines each with an example"] },
    { q: "Define research design. Describe three types of research methods. (2+8)", pts: ["Research design = plan of the study", "Experimental (IV, DV, groups)", "Correlational (+/–, not cause)", "Descriptive: observation, survey, case study"] },
    { q: "Describe depth perception with monocular and binocular cues.", pts: ["What depth perception is", "Monocular cues with examples", "Binocular cues: retinal disparity, convergence", "Small diagram of railway lines helps"] },
    { q: "Discuss errors in perception with focus on illusions.", pts: ["Illusion definition", "Müller-Lyer, Ponzo, moon illusion", "Illusion vs hallucination", "Why illusions happen (past experience, cues)"] },
    { q: "Differentiate between sensation and perception.", pts: ["Make a table: meaning, physical vs mental, passive vs active, example"] },
    { q: "Explain classical conditioning.", pts: ["Pavlov's experiment step by step", "UCS, UCR, CS, CR", "Extinction, recovery, generalisation", "Daily-life example"] },
    { q: "Short notes: latent learning; episodic memory.", pts: ["Latent: Tolman, rats, cognitive map", "Episodic: personal events, time and place, example"] },
    { q: "Differentiate emotion, mood and feeling.", pts: ["Table: length, strength, cause, example"] },
    { q: "Explain Spearman's theory. How is intelligence assessed?", pts: ["g and s factors with examples", "IQ formula", "Binet, Wechsler; verbal / non-verbal tests"] },
    { q: "Describe Jung's analytical psychology.", pts: ["Personal and collective unconscious", "Archetypes", "Introvert / extrovert"] },
    { q: "Explain the Indian approach to personality.", pts: ["Triguna: sattva, rajas, tamas", "Source: Samkhya, Gita", "Tridosha (vata, pitta, kapha) – short"] }
  ]
};
