/**
 * File:        projects.js
 * Project:     Jo Cichon Portfolio (https://jocichon.github.io/portfolio/)
 * Author:      Jo Cichon
 * Description: Single source of truth for portfolio projects. script.js
 *              renders preview cards and category filter buttons from
 *              this array, and project-page.js renders each project's
 *              detail page (project.html?id=<id>) from it; no HTML file
 *              holds project content. Cards show thumbnail, title, date,
 *              summary, categories, and a technologies & methods
 *              summary; the detail page shows every field.
 *
 * PROJECT SCHEMA (only id, title, summary, categories are required;
 * omit or leave empty any optional field and it is not rendered)
 *
 *   id            string    Unique, URL-safe slug ("aurafx").
 *   title         string    Card heading.
 *   summary       string    What the project is (one short paragraph).
 *                           Cards clamp it to three lines.
 *   overview      string | string[]
 *                           Detail page Overview, one string per
 *                           paragraph. Falls back to summary.
 *   page          string    Detail page URL override. Omit to use the
 *                           shared template, project.html?id=<id>.
 *   thumbnail     object    Card image { src, alt }. Defaults to the
 *                           first assets.images entry; with neither, the
 *                           card shows the forest-spiral artwork.
 *   headerImage   object    Detail page header image { src, alt }.
 *                           Defaults to the card thumbnail.
 *   categories    string[]  Filter categories. Filter buttons are built
 *                           from these, so spelling must be consistent.
 *   start         string    "YYYY-MM". Start date.
 *   end           string    "YYYY-MM", or "present" for ongoing work.
 *                           Chronological sort uses end, then start;
 *                           undated projects sort last.
 *   role          string    Your title on the project ("Scrum Master").
 *   contribution  string | string[]
 *                           What you personally did (My Contribution).
 *   technologies  string[]  Tools, languages, frameworks, services.
 *   methods       string[]  Practices and techniques. Displayed together
 *                           with technologies, stored separately.
 *   deliverables  object[]  What the project produced.
 *                           { label: string, href?: string }
 *   assets        object    Supporting media, each list optional:
 *     images      object[]  { src: string, alt: string, caption?: string }
 *     files       object[]  { label: string, href: string }
 *     links       object[]  { label: string, href: string }
 *   code          object    Code access notice on the detail page:
 *     repo        string    Public repository URL ("View source").
 *     repoLabel   string    Optional link text for repo. Defaults to
 *                           "View source on GitHub".
 *     demo        string    Live demo URL, if one is public.
 *     demoLabel   string    Optional link text for demo. Defaults to
 *                           "Live demo".
 *     restricted  boolean   true when the code can't be shared; shows
 *                           that demos are available on request.
 *     reason      string    Optional: why it's restricted (ownership).
 *                           Omit code entirely to show no notice.
 *   notes         string    Context such as advisors or venues; shown
 *                           at the end of the Overview.
 *   reflection    string | string[]
 *                           What you learned or would do differently.
 *
 * Rule against duplication: a file or link that IS a deliverable goes on
 * the deliverable's href only, not also in assets.
 */

const PROJECTS = [
    {
        id: "ai4hc",
        title: "AI4HC: AI-Powered Virtual Assistant for Healthcare Providers",
        summary:
            "An AI assistant that converts nurses' spoken observations into " +
            "structured, reviewable patient data. The system transcribes " +
            "audio, extracts clinical events with an LLM, and generates shift " +
            "handover summaries, with the nurse confirming results at each step.",
        overview: [
            "ICU nurses spend about 17.5% of a shift in the electronic " +
                "health record, roughly 2.1 hours of a 12-hour shift, with " +
                "documentation the largest share. AI4HC is a prototype " +
                "assistant that lets nurses speak their observations instead " +
                "of typing them, then turns that speech into structured, " +
                "reviewable patient data and shift handover summaries.",
            "A nurse records an observation in the mobile app. The audio is " +
                "stored and transcribed with AWS Transcribe, and Claude Haiku " +
                "4.5 on AWS Bedrock extracts typed clinical events with " +
                "confidence scores. Events are stored in PostgreSQL, and a " +
                "summary service generates time-bounded handover summaries. " +
                "RabbitMQ connects the stages asynchronously, and the full " +
                "platform runs as Docker Compose services, with an AWS " +
                "deployment architecture designed for the next phase.",
            "The system keeps clinicians in control. The nurse reviews the " +
                "transcript and confirms the extracted events, and those " +
                "nurse-validated events, not the raw transcript, are the " +
                "canonical source of truth. Each event carries the exact " +
                "transcript excerpt it came from and a four-tier confidence " +
                "score, so low-confidence events are flagged for review. Only " +
                "session IDs travel through the message queue, keeping patient " +
                "data out of it.",
            "Key choices were recorded as architecture decision records and " +
                "backed by benchmarks. Four speech-to-text services (AWS " +
                "Transcribe, Deepgram, Google STT, and Whisper) were tested on " +
                "clinical audio with hospital background noise; AWS Transcribe " +
                "was selected for its accuracy on clinical terms and HIPAA " +
                "eligibility. Claude Haiku 4.5 was selected over GPT-4o and " +
                "Gemini for low hallucination, calibrated confidence, and " +
                "AWS-native deployment.",
        ],
        categories: ["Applications", "NLP", "Machine Learning"],
        start: "2026-02",
        end: "2026-04",
        role: "Project Manager",
        contribution:
            "Project manager for an 11-person graduate team, leading the " +
            "project from kickoff to final integration. I wrote the vision " +
            "statement and consolidated the epics; set up the repository " +
            "structure, branch workflow, and documentation standards; " +
            "introduced the ADR process; and ran sprint planning in GitHub " +
            "Projects. I coordinated integration across the frontend, " +
            "backend, speech, and LLM teams, reviewed and merged pull " +
            "requests through the final end-to-end integration, and produced " +
            "the Sprint 1 presentation and the showcase poster.",
        technologies: [
            "React Native",
            "Expo",
            "TypeScript",
            "Spring Boot",
            "Python",
            "RabbitMQ",
            "PostgreSQL",
            "AWS Transcribe",
            "Amazon S3",
            "Claude Haiku 4.5 on AWS Bedrock",
            "Docker",
        ],
        methods: [
            "Project Management",
            "Agile Methodologies",
            "Architecture Decision Records",
            "Human-in-the-Loop Design",
        ],
        deliverables: [
            {
                label: "Final presentation video",
                href: "https://youtu.be/YztBxZZ295Q",
            },
            {
                label: "Final presentation slides (PDF)",
                href: "files/ai4hc/AI4HC-FinalPresentation.pdf",
            },
            {
                label: "Showcase poster (PDF)",
                href: "files/ai4hc/AI4HC-ShowcasePoster.pdf",
            },
        ],
        thumbnail: {
            src: "images/ai4hc/poster-thumb.webp",
            alt: "AI4HC showcase poster",
        },
        headerImage: {
            src: "images/ai4hc/poster.webp",
            alt: "AI4HC showcase poster: problem scale, user workflow, system " +
                "architecture, database design, speech-to-text and LLM " +
                "benchmarks, and the LLM extraction pipeline",
        },
        assets: {},
        code: {
            demo: "https://youtu.be/YztBxZZ295Q",
            demoLabel: "Watch the final presentation",
        },
        reflection: "",
        notes:
            "Faculty advisor: Ian Gorton. Presented at the Khoury Spring " +
            "MS CS Showcase, April 2026.",
    },
    {
        id: "mirror-or-self-portrait",
        title: "Mirror or Self-Portrait: A Systematic Review of AI Ethics Literature",
        summary:
            "An ongoing systematic review, with Dr. Brianna Dym, of how AI " +
            "ethics literature constructs ethical meaning. From 219 screened " +
            "ACM papers, 62 were coded by how their language expresses ethics, " +
            "producing an emergent two-axis framework: AI as mirror vs. " +
            "self-portrait, and ethics as checklist vs. situated. Grounded in " +
            "existentialism, the framework treats AI systems as expressions of " +
            "their creators' decisions. Next phases: a labeled dataset and an " +
            "ML classifier to automate classification across the AI lifecycle.",
        overview: [
            "AI ethics literature is broad and fragmented, and papers often " +
                "rest on philosophical assumptions they never state. This " +
                "project asks how ethical meaning is constructed in AI " +
                "discourse, not only what each paper considers ethical.",
            "A systematic review of ACM Digital Library research articles " +
                "produced an emergent two-axis framework. The first axis asks " +
                "whether AI is treated as a mirror, reflecting human data, " +
                "behavior, and institutions, or as a self-portrait, an artifact " +
                "of deliberate design choices. The second asks whether ethics " +
                "is framed as a checklist of rules and mitigation, or as " +
                "situated: contextual and constructed in practice. The four " +
                "quadrants are Mitigation Framing, Responsible Design, " +
                "Sociotechnical Reflection, and Ethics as Construction.",
            "Each accepted paper is read in full. Representative quotes are " +
                "assigned to a quadrant with a 1–5 strength-of-fit score, and " +
                "each paper receives a weight for every quadrant. The work runs " +
                "in four phases: the framework emerges (Phase 1), is applied to " +
                "AI-specific ethics literature (Phase 2, current), yields a " +
                "labeled dataset (Phase 3), and supports an ML classifier and " +
                "lifecycle mapping (Phase 4).",
        ],
        categories: ["Research"],
        start: "2026-01",
        end: "present",
        role: "",
        contribution: "",
        technologies: [],
        methods: ["Systematic Reviews", "Qualitative Coding", "AI Ethics"],
        deliverables: [
            {
                label: "Research poster (PDF)",
                href: "https://github.com/jocichon/mirror-v-selfportrait/blob/main/docs/Cichon_Jo_MirrorOrSelfPortrait.pdf",
            },
            {
                label: "Companion page: framework, method, and coding walkthrough",
                href: "https://jocichon.github.io/mirror-v-selfportrait/",
            },
        ],
        thumbnail: {
            src: "images/mirror-or-self-portrait/poster-thumb.webp",
            alt: "Mirror or Self-Portrait research poster",
        },
        headerImage: {
            src: "images/mirror-or-self-portrait/poster.webp",
            alt: "Mirror or Self-Portrait research poster: motivation, the " +
                "two-axis framework with its four quadrants, methodology, " +
                "and project phases",
        },
        assets: {},
        code: {
            repo: "https://github.com/jocichon/mirror-v-selfportrait",
            demo: "https://jocichon.github.io/mirror-v-selfportrait/",
            demoLabel: "Interactive companion page",
        },
        reflection: "",
        notes:
            "Faculty advisor: Dr. Brianna Dym. Presented at the Khoury Spring " +
            "MS CS Showcase, April 2026.",
    },
    {
        id: "embodiment-roots-of-hci",
        title: "Embodiment and the Roots of HCI: Parallel Developments in Philosophy and Computing",
        summary:
            "A study tracing how computing has retraced philosophy's path " +
            "from abstraction to embodiment. Building on Paul Dourish's " +
            "embodied interaction, it pairs Descartes, Husserl, Heidegger, " +
            "Merleau-Ponty, and Wittgenstein with Turing, Hoare, Milner, " +
            "Grudin, and Dourish, and proposes existentialism, with its focus " +
            "on responsibility and ethical agency, as the next step for AI design.",
        overview: [
            "Paul Dourish's Where the Action Is (2001) frames embodied " +
                "interaction as a foundation for HCI. This project uses that " +
                "framing as a starting point to trace a parallel between the " +
                "history of philosophy and the history of computing.",
            "Early computing inherited Cartesian dualism: interaction was " +
                "symbolic, procedural, and abstract. Husserl, Heidegger, " +
                "Merleau-Ponty, and Wittgenstein had already challenged the " +
                "split between mind and body. Decades later, HCI made a " +
                "similar turn, moving through graphical interfaces to tangible " +
                "and social computing, and toward context, situatedness, and " +
                "lived experience.",
            "The parallel is asymmetrical: philosophy critiqued abstraction " +
                "long before technology did. In both fields, the pull between " +
                "abstraction and embodiment works as a dialectic that drives " +
                "change, not a problem to solve. The project closes by " +
                "proposing existentialism as the next step. Its emphasis on " +
                "responsibility, choice, and ethical agency bears directly on " +
                "how AI systems are designed.",
        ],
        categories: ["Research"],
        start: "2025-05",
        end: "2025-10",
        role: "",
        contribution: "",
        technologies: [],
        methods: ["Conceptual Analysis", "Phenomenology", "Embodied Interaction", "History of Computing"],
        deliverables: [
            {
                label: "Extended abstract (PDF)",
                href: "https://github.com/jocichon/mirror-v-selfportrait/blob/main/phenom-to-existential/Cichon_CWIC2025_Abstract.pdf",
            },
            {
                label: "CWIC 2025 poster (PDF)",
                href: "https://github.com/jocichon/mirror-v-selfportrait/blob/main/phenom-to-existential/CWIC_Poster_JoCichon.pdf",
            },
            {
                label: "Presentation video: Dourish's Where the Action Is, Chapter 1",
                href: "https://youtu.be/bQkbAbc3ZDI",
            },
            {
                label: "Presentation slides with narration (PPTX)",
                href: "https://github.com/jocichon/mirror-v-selfportrait/blob/main/phenom-to-existential/Embodiment_in_HCI_Presentation.pptx",
            },
        ],
        thumbnail: {
            src: "images/embodiment-roots-of-hci/poster-thumb.webp",
            alt: "Embodiment and the Roots of HCI research poster",
        },
        headerImage: {
            src: "images/embodiment-roots-of-hci/poster.webp",
            alt: "Embodiment and the Roots of HCI research poster: " +
                "philosophers paired with technologists, from Descartes and " +
                "Turing to the existentialists and AI",
        },
        assets: {},
        code: {
            repo: "https://github.com/jocichon/mirror-v-selfportrait/tree/main/phenom-to-existential",
            repoLabel: "Project files on GitHub",
            demo: "https://youtu.be/bQkbAbc3ZDI",
            demoLabel: "Watch the presentation",
        },
        reflection: "",
        notes:
            "Presented at the ACM Celebration of Cascadia Women in Computing " +
            "(CWIC 2025), October 2025. Guidance from Dr. Brianna Dym. A " +
            "precursor to Mirror or Self-Portrait.",
    },
    {
        id: "revealing-artificiality",
        title: "Revealing Artificiality: Using Structural Distribution Patterns to Detect LLM-Generated Paraphrases",
        summary:
            "A study of whether structure, not meaning, gives away " +
            "AI-generated paraphrases. On the PADBen benchmark, LLM " +
            "paraphrases cluster in narrow length ranges that rewriting " +
            "amplifies rather than hides. Structure-first cascades combining " +
            "a word-count histogram, TF-IDF, and a CNN reach a ROC-AUC of " +
            "about 0.86.",
        overview: [
            "Paraphrasing is widely assumed to help AI-generated text evade " +
                "detectors, and recent detection work focuses on semantic and " +
                "embedding-based methods. This project asks whether simple " +
                "structural signals, such as word-count distributions, can " +
                "still separate human paraphrases from LLM paraphrases. It " +
                "uses PADBen (Paraphrase Attack Detection Benchmark), a " +
                "dataset from the GenAI Research Lab at Khoury College.",
            "Exploratory analysis showed that human paraphrases form a " +
                "stable, roughly bell-shaped word-count distribution, while " +
                "LLM paraphrases cluster in narrow length ranges with rare, " +
                "extreme outliers. Repeated LLM paraphrasing amplifies these " +
                "machine-specific artifacts instead of hiding them. A " +
                "histogram classifier using word count alone reached a ROC-AUC " +
                "of 0.716: informative across the population, but too " +
                "uncertain to classify single samples on its own.",
            "Baselines compared structural (word-count histogram), lexical " +
                "(TF-IDF with logistic regression and a calibrated linear " +
                "SVM), semantic (SBERT), and sequential (CNN) signals. " +
                "Semantic embeddings underperformed because paraphrasing " +
                "preserves meaning by design. The final design is a " +
                "confidence-aware cascade: a cheap structural stage handles " +
                "confident cases and passes uncertain ones to more expensive " +
                "models. A referee stacking model combining the histogram, " +
                "TF-IDF, and CNN outputs performed best, with a ROC-AUC of " +
                "about 0.86.",
        ],
        categories: ["Research", "NLP", "Machine Learning"],
        start: "2025-10",
        end: "2025-12",
        role: "",
        contribution: "",
        technologies: [
            "Python",
            "scikit-learn",
            "TensorFlow / Keras",
            "PyTorch",
            "Sentence-Transformers",
            "pandas",
            "NumPy",
            "SciPy",
            "Matplotlib",
            "Jupyter",
        ],
        methods: [
            "Exploratory Data Analysis",
            "Feature Engineering",
            "Cascade Classification",
            "Ensemble Learning",
        ],
        deliverables: [
            {
                label: "Paper (PDF)",
                href: "https://github.com/jocichon/revealing_artificiality/blob/main/project_final/Revealing_Artificiality_JoCichon.pdf",
            },
            {
                label: "Presentation slides (PPTX)",
                href: "https://github.com/jocichon/revealing_artificiality/blob/main/project_final/Detecting%20Paraphrase%20Attacks%20in%20AI-Generated%20Text_final.pptx",
            },
        ],
        thumbnail: {
            src: "images/revealing-artificiality/word-count-thumb.webp",
            alt: "Histogram of word counts: LLM paraphrases cluster at " +
                "shorter lengths than human paraphrases",
        },
        headerImage: {
            src: "images/revealing-artificiality/word-count-distributions.webp",
            alt: "Word-count distributions for human and LLM paraphrases. " +
                "Left: zoomed view showing LLM paraphrases clustered at " +
                "shorter lengths. Right: full LLM range with rare long outliers.",
        },
        assets: {},
        code: {
            repo: "https://github.com/jocichon/revealing_artificiality",
        },
        reflection: "",
        notes:
            "Course project for CS6120 Natural Language Processing, " +
            "Northeastern University, Fall 2025. Uses the PADBen benchmark " +
            "dataset developed by the GenAI Research Lab at Khoury College.",
    },
    {
        id: "aurafx",
        title: "AuraFx",
        summary:
            "A real-time migraine aura simulator that applies adjustable " +
            "visual effects to a live webcam feed.",
        categories: ["Applications", "Computer Vision"],
        start: "",
        end: "",
        role: "",
        contribution: "",
        technologies: ["C++", "OpenCV", "CMake"],
        methods: ["Computer Vision", "UX Design", "Accessibility"],
        deliverables: [],
        assets: {
            images: [{ src: "images/aurafx-placeholder.png", alt: "AuraFx screenshot" }],
        },
        reflection: "",
        notes: "",
    },
    {
        id: "indigenous-scholar",
        title: "Indigenous Scholar: Holistic Case Management for Indigenous Students",
        summary:
            "A PHP and MySQL case management app, built with the Indigenous " +
            "Student Success Center, that helps guidance counselors track " +
            "student well-being through check-ins across seven dimensions: " +
            "physical, spiritual, mental, emotional, academic, social, and " +
            "financial.",
        overview: [
            "Indigenous Scholar supports the needs of Indigenous students " +
                "through individualized guidance, student engagement, and " +
                "holistic well-being assessments. It gives guidance counselors " +
                "one place to monitor student well-being, document individual " +
                "circumstances, and coordinate ongoing support.",
            "Its core feature is a student check-in based on the Seven Bodies " +
                "of Well-Being, a framework developed by the client: physical, " +
                "spiritual, mental, emotional, academic, social, and financial. " +
                "Students rate their current \"temperature\" in each dimension " +
                "on interactive sliding scales, which opens an individualized " +
                "conversation with their counselor. Rather than judging students " +
                "by academic performance alone, the app supports a fuller view " +
                "of what shapes student success.",
            "Features include student profiles, case management for " +
                "documenting concerns and follow-ups, reporting on student and " +
                "check-in data, and user authentication.",
        ],
        categories: ["Applications"],
        start: "2024-02",
        end: "2024-06",
        role: "",
        contribution: "",
        technologies: [
            "PHP",
            "MySQL",
            "PDO",
            "Fat-Free Framework",
            "Composer",
            "HTML",
            "CSS",
            "JavaScript",
        ],
        methods: ["MVC Architecture", "CRUD", "UML Design", "Client Collaboration"],
        deliverables: [
            {
                label: "Capstone presentation recording (19:18–30:50)",
                href: "https://www.youtube.com/watch?v=YYl66j6zhwQ&t=1158s",
            },
        ],
        thumbnail: {
            src: "images/indigenous-scholar/wheel-thumb.webp",
            alt: "Indigenous Scholar app icon: a segmented color wheel",
        },
        headerImage: {
            src: "images/indigenous-scholar/seven-bodies-muted.png",
            alt: "The Seven Bodies of Well-Being: physical, spiritual, mental, " +
                "emotional, academic, social, and financial, arranged around " +
                "Indigenous Scholar",
        },
        assets: {
            images: [
                {
                    src: "images/indigenous-scholar/design-uml-overview.webp",
                    alt: "Design-phase UML: Profile links a Student record to " +
                        "many Cases and many CheckIns, with review notes on " +
                        "open design questions",
                    caption: "Data model with design review notes",
                },
                {
                    src: "images/indigenous-scholar/design-profile.webp",
                    alt: "Profile UML class beside case manager user stories " +
                        "grouped by read, create, update, and delete",
                    caption: "Profile: class and CRUD user stories",
                },
                {
                    src: "images/indigenous-scholar/design-case.webp",
                    alt: "Case UML class beside case manager user stories for " +
                        "listing, sorting, creating, closing, and archiving cases",
                    caption: "Case: class and CRUD user stories",
                },
                {
                    src: "images/indigenous-scholar/design-check-in.webp",
                    alt: "CheckIn UML class, with the emotional indicator expanded " +
                        "into seven fields, beside check-in user stories",
                    caption: "Check-in: seven well-being fields and user stories",
                },
            ],
        },
        code: {
            restricted: true,
            reason:
                "It was built for the Indigenous Student Success Center, " +
                "and its repository is private.",
        },
        reflection: "",
        notes:
            "Green River College capstone, built by a team of five for the " +
            "Indigenous Student Success Center.",
    },
    {
        id: "gamily",
        title: "Gamily",
        summary: "Tournament management platform built with Spring Boot and MySQL.",
        categories: ["Applications"],
        start: "",
        end: "",
        role: "",
        contribution: "",
        technologies: ["Java", "Spring Boot", "MySQL"],
        methods: [],
        deliverables: [],
        assets: {
            images: [{ src: "images/gamily-placeholder.png", alt: "Gamily screenshot" }],
        },
        reflection: "",
        notes: "",
    },
];
