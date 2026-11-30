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
        title: "AuraFx: Migraine Aura Visualization",
        summary:
            "A browser app that simulates migraine aura on a live webcam " +
            "feed, with adjustable fortification spectra, flashes, " +
            "scotoma, visual snow, and more, so people who experience " +
            "aura can show others what they see.",
        overview: [
            "About 90% of people who experience migraine aura have visual " +
                "symptoms, and they are hard to put into words: zigzag " +
                "\"fortification\" patterns, flashing lights, shimmering, " +
                "blind spots, and distorted color. AuraFx lets someone " +
                "recreate their aura on a live camera view and adjust it " +
                "until it matches what they see, so they can show it to " +
                "family, friends, or a healthcare provider.",
            "Each webcam frame is drawn to an HTML5 canvas and passes " +
                "through two stages. Pixel effects modify the image data " +
                "directly: scotoma, vertical color distortion, light " +
                "sensitivity, desaturation, shimmer, and visual snow. " +
                "Overlay effects then draw procedural artifacts on top: " +
                "expanding fortification arcs with jagged, color-separated " +
                "edges, and randomized flashes. Presets recreate a classic " +
                "aura or less common color-banding distortions, and a " +
                "snapshot button saves the current view.",
            "The interface uses a muted, migraine-friendly palette and a " +
                "mobile-first layout. Video is processed entirely in the " +
                "browser and never uploaded. AuraFx began as a C++ and " +
                "OpenCV prototype with trackbar controls, which is " +
                "included in the repository.",
        ],
        categories: ["Applications", "Computer Vision"],
        start: "",
        end: "2026-05",
        role: "Creator, Designer, and Developer",
        contribution: "Solo project.",
        technologies: ["JavaScript", "HTML5 Canvas", "CSS", "C++", "OpenCV", "CMake"],
        methods: [
            "Real-Time Image Processing",
            "Procedural Graphics",
            "Human-Centered Design",
            "Accessibility",
        ],
        deliverables: [
            {
                label: "Live app (allow camera access)",
                href: "https://jocichon.github.io/aurafx/",
            },
            {
                label: "Demo video",
                href: "https://youtu.be/1EmdHQWXYuY",
            },
            {
                label: "Slides (PDF)",
                href: "https://github.com/jocichon/aurafx/blob/main/docs/AuraFx_Slides.pdf",
            },
        ],
        thumbnail: {
            src: "images/aurafx/classic-thumb.webp",
            alt: "A camera view of a cat on a shelf with a pink zigzag " +
                "fortification arc drawn over it",
        },
        headerImage: {
            src: "images/aurafx/app-classic.webp",
            alt: "AuraFx with the Classic Aura preset: a live camera view " +
                "with a fortification arc, beside sliders for each effect",
        },
        assets: {
            images: [
                {
                    src: "images/aurafx/app-distortions.webp",
                    alt: "AuraFx with the Distortions preset applied to the camera view",
                    caption: "Distortions preset",
                },
                {
                    src: "images/aurafx/app-mobile.webp",
                    alt: "AuraFx on a phone-sized screen, with the controls below the camera view",
                    caption: "Mobile layout",
                },
            ],
        },
        code: {
            repo: "https://github.com/jocichon/aurafx",
            demo: "https://jocichon.github.io/aurafx/",
            demoLabel: "Try AuraFx in your browser",
        },
        reflection: [
            "AuraFx is a project idea I've had for a while, and it was " +
                "great to bring it to life. I learned to build overlay " +
                "effects, which I hadn't implemented before, and brushed up " +
                "on JavaScript.",
            "I struggled with magic numbers: the filter and overlay " +
                "algorithms have many constants, each specific to its place " +
                "in a function, so against my normal practice I left many " +
                "of them inline. A future direction is an LLM agent inside " +
                "the app that lets people describe their aura and applies " +
                "matching filters.",
        ],
        notes: "",
    },
    {
        id: "median-filter-tutorial",
        title: "Understanding Median Filters: Tutorial and Interactive Tool",
        summary:
            "A tutorial on why the median filter removes salt-and-pepper " +
            "noise while keeping edges sharp, with an interactive web tool " +
            "that shows every pixel calculation step by step.",
        overview: [
            "This tutorial teaches the median filter to learners who are " +
                "new to image processing. It explains how image filters are " +
                "organized, the difference between linear and nonlinear " +
                "filters, how the median filter works, when it is most " +
                "effective, and where it falls short.",
            "To make the mechanics visible, I built an interactive web " +
                "tool. Its pixel calculator lets learners enter a small " +
                "neighborhood of pixel values and see exactly how mean, " +
                "Gaussian, Sobel, and median filters compute a new value, " +
                "including the sorted list behind the median. Its filter " +
                "demo adds salt-and-pepper noise to a larger grid so " +
                "learners can watch a mean filter smear the noise while a " +
                "median filter removes it.",
            "A small Python and OpenCV program adds noise to real photos " +
                "and applies mean and median filters side by side. It " +
                "generated the comparison images in the video and slides, " +
                "and it works as a learning tool in its own right.",
        ],
        categories: ["Computer Vision"],
        start: "",
        end: "2026-03",
        role: "Author",
        contribution: "Solo project.",
        technologies: ["JavaScript", "HTML", "CSS", "Python", "OpenCV"],
        methods: ["Instructional Design", "Interactive Visualization", "Visual Explanation"],
        deliverables: [
            {
                label: "Tutorial video",
                href: "https://youtu.be/Ie1TU3EFY7A",
            },
            {
                label: "Interactive filter tool",
                href: "https://jocichon.github.io/cichon-cv-tutorials/median-filter/interactive-filter-tool/",
            },
            {
                label: "Slides (PDF)",
                href: "https://github.com/jocichon/cichon-cv-tutorials/blob/main/median-filter/docs/Median_Filter_Slides.pdf",
            },
        ],
        thumbnail: {
            src: "images/median-filter/filter-demo-thumb.webp",
            alt: "A pixel grid with salt-and-pepper noise beside the clean " +
                "grid produced by a median filter",
        },
        headerImage: {
            src: "images/median-filter/pixel-calculator.webp",
            alt: "The pixel calculator: a 3 by 3 neighborhood, its filtered " +
                "values, and the sorted values used to find the median",
        },
        assets: {
            images: [
                {
                    src: "images/median-filter/filter-demo-salt-pepper.webp",
                    alt: "Filter demo: a grid with salt-and-pepper noise and the median-filtered result",
                    caption: "Filter demo with salt-and-pepper noise",
                },
            ],
        },
        code: {
            repo: "https://github.com/jocichon/cichon-cv-tutorials/tree/main/median-filter",
            demo: "https://jocichon.github.io/cichon-cv-tutorials/median-filter/interactive-filter-tool/",
            demoLabel: "Try the interactive filter tool",
        },
        reflection: [
            "Preparing this tutorial required me to move beyond " +
                "understanding the algorithm to focusing on how to explain " +
                "it clearly to someone else. Building the interactive tool " +
                "deepened my own understanding of spatial filters: seeing " +
                "pixel neighborhoods update in real time made sliding " +
                "windows and local computations far more intuitive.",
            "I spent far more time on this project than I planned. I found " +
                "the process so rewarding that I kept wanting to add to it, " +
                "and while I struggled with scope and time management, the " +
                "result is something that will stay useful to me.",
        ],
        notes: "",
    },
    {
        id: "filters-to-cnns-tutorial",
        title: "From Classical Filters to Convolutional Neural Networks",
        summary:
            "A whiteboard-animation tutorial on the shift from filters " +
            "people design by hand to features networks learn from data, " +
            "with Gabor filters and the visual cortex as the bridge.",
        overview: [
            "This tutorial explains one of the most important conceptual " +
                "shifts in computer vision for learners who know the basics " +
                "of image filtering. I made it as a whiteboard animation in " +
                "VideoScribe, with illustrations designed to carry each " +
                "idea visually.",
            "It starts with hand-crafted filters such as Sobel, Gaussian, " +
                "and median: interpretable and predictable, but limited to " +
                "features we already know how to describe. Gabor filters, a " +
                "sine wave inside a Gaussian envelope tuned to an " +
                "orientation and frequency, bridge to biologically inspired " +
                "vision because they resemble neurons in the primary visual " +
                "cortex. From there the tutorial follows the visual cortex " +
                "hierarchy that inspired CNNs, explains how CNNs learn their " +
                "own features through backpropagation, and ends with " +
                "research that builds frozen Gabor filters into CNNs.",
        ],
        categories: ["Computer Vision"],
        start: "",
        end: "2026-05",
        role: "Author",
        contribution: "Solo project.",
        technologies: ["VideoScribe"],
        methods: ["Instructional Design", "Scriptwriting", "Visual Explanation"],
        deliverables: [
            {
                label: "Tutorial video",
                href: "https://youtu.be/0IIiirhxZrE",
            },
            {
                label: "Script",
                href: "https://github.com/jocichon/cichon-cv-tutorials/blob/main/classical-filters-to-cnns/script.md",
            },
            {
                label: "Illustrations",
                href: "https://github.com/jocichon/cichon-cv-tutorials/tree/main/classical-filters-to-cnns/illustrations",
            },
        ],
        thumbnail: {
            src: "images/filters-to-cnns/gabor-thumb.webp",
            alt: "Illustration of a Gabor filter: a sine wave combined with a " +
                "Gaussian envelope",
        },
        headerImage: {
            src: "images/filters-to-cnns/06-visual-cortex-hierarchy.webp",
            alt: "Illustration of the visual cortex hierarchy from the retina " +
                "through V1, V2, and V4 to the inferotemporal cortex",
        },
        assets: {
            images: [
                {
                    src: "images/filters-to-cnns/02-classical-filters.webp",
                    alt: "Sobel, Gaussian, and median filters applied to an image",
                    caption: "Hand-crafted filters",
                },
                {
                    src: "images/filters-to-cnns/03-classical-limitations.webp",
                    alt: "Illustration of the limits of hand-crafted filters for recognizing objects",
                    caption: "Limits of hand-crafted filters",
                },
                {
                    src: "images/filters-to-cnns/07-how-cnns-learn.webp",
                    alt: "Illustrated overview of how CNNs learn layered feature representations",
                    caption: "How CNNs learn",
                },
                {
                    src: "images/filters-to-cnns/09-cnn-with-frozen-gabor-filters.webp",
                    alt: "Diagram of a CNN whose first layer uses frozen Gabor filters",
                    caption: "CNN with frozen Gabor filters",
                },
            ],
        },
        code: {
            repo: "https://github.com/jocichon/cichon-cv-tutorials/tree/main/classical-filters-to-cnns",
            repoLabel: "Script and illustrations on GitHub",
            demo: "https://youtu.be/0IIiirhxZrE",
            demoLabel: "Watch the tutorial",
        },
        reflection: [
            "I could have made a tutorial just on Gabor filters, but I " +
                "wanted to show the evolution from classical filters to " +
                "CNNs, and it gave me a better idea of how CNNs work " +
                "overall. I am particularly fascinated by the crossover in " +
                "the limits of our understanding of CNNs and the visual " +
                "cortex.",
            "It was challenging to know how deep to go into any one idea. " +
                "I wanted to keep it balanced, but that left some parts " +
                "feeling only half-explained. My original script was over " +
                "25 minutes long!",
        ],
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
        title: "Gamily: Game-Night Tournament App",
        summary:
            "A mobile-first app for hosting game-night tournaments. It began " +
            "as a Spring Boot REST backend and was redesigned in an HCI " +
            "course through testing with eight users, annotated wireframes, " +
            "and a clickable prototype of every screen.",
        overview: [
            "Gamily (games + family) helps the host of a small gathering run " +
                "\"minute-to-win-it\" style tournaments. The host creates a " +
                "tournament, chooses games, invites players, and keeps time " +
                "and score. Players have profiles with a game name and a " +
                "history of the tournaments they've played.",
            "The project started in a Java / Spring Boot course as a REST " +
                "backend for games and tournaments, with a layered design of " +
                "models, repositories, services, and controllers, Spring Data " +
                "JPA, and Thymeleaf views.",
            "In a human-computer interaction course, I built a static " +
                "front-end prototype and tested it with eight users aged 17 " +
                "to 50 through live demos and interviews, followed by a " +
                "survey. Their feedback asked for clearer navigation and " +
                "onboarding, stronger contrast, simpler layouts, and a " +
                "mobile-friendly design. That led to a page map and annotated " +
                "high-fidelity mobile wireframes: section tabs on long forms, " +
                "game-time estimates the host can adjust, a running total for " +
                "the whole tournament, and separate forms for three game " +
                "types (Minute-to-Win-It, Challenge, and Score-Keeping).",
            "The interactive prototype implements every wireframed screen in " +
                "the browser with sample data: profiles, tournaments, and " +
                "games, including creating and editing each.",
        ],
        categories: ["Applications"],
        start: "2024-04",
        end: "present",
        role: "Creator, Designer, and Developer",
        contribution: "Solo project.",
        technologies: [
            "Java",
            "Spring Boot",
            "Spring Data JPA",
            "Thymeleaf",
            "H2",
            "HTML",
            "CSS",
            "JavaScript",
        ],
        methods: [
            "User Testing",
            "Surveys",
            "Wireframing",
            "Prototyping",
            "Mobile-First Design",
            "REST API Design",
        ],
        deliverables: [
            {
                label: "Interactive prototype",
                href: "https://jocichon.github.io/gamily/prototypes/interactive/",
            },
            {
                label: "Annotated wireframes (PDF)",
                href: "https://github.com/jocichon/gamily/blob/main/docs/design/Gamily_Wireframes.pdf",
            },
            {
                label: "Mid-semester prototype and user testing report (PDF)",
                href: "https://github.com/jocichon/gamily/blob/main/docs/reports/Mid-Semester_Prototype.pdf",
            },
            {
                label: "Final reflection (PDF)",
                href: "https://github.com/jocichon/gamily/blob/main/docs/reports/Final_Reflection.pdf",
            },
        ],
        thumbnail: {
            src: "images/gamily/prototype-thumb.webp",
            alt: "Gamily prototype screens: create tournament, home, and a " +
                "game profile",
        },
        headerImage: {
            src: "images/gamily/prototype-screens.webp",
            alt: "Five Gamily prototype screens: home, create tournament with " +
                "invited players and game times, games list, game profile, " +
                "and player profile",
        },
        assets: {
            images: [
                {
                    src: "images/gamily/wireframe-page-map.webp",
                    alt: "Hand-drawn page map of Gamily's screens and how they connect",
                    caption: "Page map",
                },
                {
                    src: "images/gamily/wireframe-create-tournament.webp",
                    alt: "Annotated wireframe of the create-tournament screen",
                    caption: "Create tournament, annotated",
                },
                {
                    src: "images/gamily/wireframe-game-types.webp",
                    alt: "Annotated wireframes of the three game-type forms",
                    caption: "Game-type forms",
                },
                {
                    src: "images/gamily/wireframe-next-steps.webp",
                    alt: "Handwritten next steps and feature wish list",
                    caption: "Next steps",
                },
            ],
        },
        code: {
            repo: "https://github.com/jocichon/gamily",
            demo: "https://jocichon.github.io/gamily/prototypes/interactive/",
            demoLabel: "Try the interactive prototype",
        },
        reflection: [
            "Developing Gamily was as much an exercise in navigating my own " +
                "mindset as it was in writing code or designing a front end. " +
                "I had two kinds of users, players and tournament hosts, " +
                "while also playing designer and developer, and each role " +
                "pulled in a different direction.",
            "This taught me that creating an application is less about neat " +
                "separation of concerns and more about negotiating constant " +
                "tension. Developers want elegant, minimal solutions; " +
                "database managers want consistency; designers want rich, " +
                "effortless experiences. Each perspective is valid, and the " +
                "negotiation between constraints and possibilities is what " +
                "defines meaningful user interaction.",
        ],
        notes:
            "Started in a Java / Spring Boot course at Green River College; " +
            "redesigned in CS 5340 Human-Computer Interaction, Northeastern " +
            "University, Summer 2025.",
    },
];
