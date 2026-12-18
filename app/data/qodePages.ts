import { CATALOG } from "@/app/data/products";

export type QodeTheme = "teal" | "periwinkle" | "purple";
export type QodeSlug = "muscle-qode" | "caffeine-qode" | "hair-qode";

export type QodeExploreItem = {
  title: string;
  everydayExample: string;
  summary: string;
  markerContext: string;
};

export type QodeQuizOption = {
  id: string;
  label: string;
  hint: string;
  traitTag: string;
};

export type QodeQuizStep = {
  id: string;
  question: string;
  whyWeAsk: string;
  options: QodeQuizOption[];
};

export type QodeDiscoveryProfile = {
  key: string;
  title: string;
  summary: string;
  questionsToExplore: string[];
  whatGeneticsAdds: string;
};

export type QodeComparisonRow = {
  feature: string;
  lite: string;
  pro: string;
};

export type QodeInclusionItem = {
  title: string;
  detail: string;
};

export type QodeProcessStep = {
  step: string;
  title: string;
  detail: string;
};

export type QodePageConfig = {
  slug: QodeSlug;
  catalogId: keyof typeof CATALOG;
  theme: QodeTheme;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    everydayQuestion: string;
    headline: string;
    subtitle: string;
    highlights: string[];
  };
  explorations: {
    heading: string;
    intro: string;
    items: QodeExploreItem[];
  };
  miniQuiz: {
    heading: string;
    intro: string;
    disclaimer: string;
    defaultProfileKey: string;
    steps: QodeQuizStep[];
    profiles: Record<string, QodeDiscoveryProfile>;
  };
  dnaLayer: {
    heading: string;
    intro: string;
    pillars: { label: string; title: string; detail: string }[];
  };
  comparison: {
    heading: string;
    intro: string;
    liteFit: string;
    proFit: string;
    rows: QodeComparisonRow[];
    footnote: string;
  };
  inclusions: {
    heading: string;
    intro: string;
    items: QodeInclusionItem[];
  };
  process: {
    heading: string;
    intro: string;
    steps: QodeProcessStep[];
    note: string;
  };
  scienceLimits: {
    heading: string;
    intro: string;
    markers: { symbol: string; focus: string; note: string }[];
    cannotDoHeading: string;
    cannotDo: string[];
  };
  faqs: { q: string; a: string }[];
  closing: {
    heading: string;
    text: string;
    tagline: string;
  };
};

/**
 * Single source of truth for /test-kits/[slug] pages.
 * Prices, gene panels, and cart SKUs always resolve from CATALOG in products.ts.
 */
export const QODE_PAGES: Record<QodeSlug, QodePageConfig> = {
  "muscle-qode": {
    slug: "muscle-qode",
    catalogId: "muscle",
    theme: "teal",
    seo: {
      title: "Muscle Qode DNA Test Kit | MyBodyQode",
      description:
        "Explore selected muscle-related genetic markers (ACTN3 Lite or ACTN3 + ACE Pro) alongside your training habits and lifestyle.",
    },
    hero: {
      eyebrow: "Muscle Qode · Buccal Swab Kit",
      everydayQuestion:
        "Why can two people follow the exact same training plan and experience totally different fatigue and recovery?",
      headline: "Understand how your muscle biology fits your training.",
      subtitle:
        "Muscle Qode looks at selected genetic markers studied in relation to muscle fiber tendency, strength, and endurance—paired with your real workout habits, sleep, and routine.",
      highlights: [
        "Pain-free at-home cheek swab",
        "Lite (ACTN3) or Pro (ACTN3 + ACE)",
        "Non-diagnostic lifestyle & fitness context",
      ],
    },
    explorations: {
      heading: "What Muscle Qode explores",
      intro:
        "Genetics is never the whole story—training consistency, nutrition, and sleep do heavy lifting. Muscle Qode highlights selected biological tendencies to help you ask better questions about your routine.",
      items: [
        {
          title: "Power vs. endurance profile",
          everydayExample:
            "Ever wonder why explosive lifts feel natural to one friend while long steady runs suit another?",
          summary:
            "Explores selected genetic associations linked with fast-twitch power bursts versus sustained endurance muscle balance.",
          markerContext: "Studied in relation to ACTN3",
        },
        {
          title: "Strength & stamina conditioning",
          everydayExample:
            "Some lifters progress smoothly on heavier sets while others build capacity faster with volume work.",
          summary:
            "Available in Muscle Pro—adds context studied around vascular response, sustained effort, and muscle performance potential.",
          markerContext: "Expanded in Pro with ACE",
        },
        {
          title: "Pacing & recovery context",
          everydayExample:
            "Knowing what to test helps you match workload changes with sleep, protein intake, and realistic rest days.",
          summary:
            "Connects biological findings with your self-reported training frequency, soreness patterns, and practical fitness goals.",
          markerContext: "Paired with your routine answers",
        },
      ],
    },
    miniQuiz: {
      heading: "First, find your current training pattern",
      intro:
        "Answer 3 quick questions about how your body feels in training today. You’ll get an immediate preliminary Qode Card before deciding whether a DNA test makes sense for you.",
      disclaimer:
        "Based strictly on your questionnaire answers; not a genetic result, ACTN3 call, or medical assessment.",
      defaultProfileKey: "balanced",
      steps: [
        {
          id: "goal",
          question: "Which workout style feels most rewarding for you right now?",
          whyWeAsk: "Helps frame whether you lean toward explosive intensity, steady stamina, or general fitness.",
          options: [
            {
              id: "strength",
              label: "Heavy strength, sprints, or explosive bursts",
              hint: "Barbell compounds, HIIT intervals, short sprint work",
              traitTag: "power",
            },
            {
              id: "endurance",
              label: "Running, cycling, swimming, or long steady sessions",
              hint: "Sustained pacing, aerobic stamina, higher-rep circuits",
              traitTag: "endurance",
            },
            {
              id: "mix",
              label: "A balanced mix—or still figuring out my rhythm",
              hint: "General gym training, home workouts, sports on weekends",
              traitTag: "balanced",
            },
          ],
        },
        {
          id: "recovery",
          question: "How does your body usually feel 24–48 hours after a tough session?",
          whyWeAsk: "Shows how soreness and fatigue shape your weekly training consistency.",
          options: [
            {
              id: "sore-heavy",
              label: "Fresh fairly quickly after lower-rep strength work",
              hint: "Heavy sets feel manageable; marathon cardio drains me faster",
              traitTag: "power",
            },
            {
              id: "steady-rebound",
              label: "Steadier with moderate volume; heavy spikes linger longer",
              hint: "Prefer steady progression over max-effort lifting days",
              traitTag: "endurance",
            },
            {
              id: "inconsistent",
              label: "Varies week to week depending on sleep, work & stress",
              hint: "Energy and soreness feel unpredictable right now",
              traitTag: "balanced",
            },
          ],
        },
        {
          id: "curiosity",
          question: "What would make a Muscle report genuinely useful for you?",
          whyWeAsk: "Helps clarify what information you actually need before comparing Lite and Pro.",
          options: [
            {
              id: "fiber",
              label: "Understanding natural fast-twitch vs. endurance muscle tendency",
              hint: "Focused look at primary muscle trait context",
              traitTag: "power",
            },
            {
              id: "stamina",
              label: "Seeing both muscle type and broader endurance/effort response",
              hint: "Wider perspective across power + stamina balance",
              traitTag: "endurance",
            },
            {
              id: "clarity",
              label: "Building a calmer, realistic training baseline without guesswork",
              hint: "Practical starting point alongside habits and nutrition",
              traitTag: "balanced",
            },
          ],
        },
      ],
      profiles: {
        power: {
          key: "power",
          title: "Power & Intensity Pattern",
          summary:
            "Your answers lean toward shorter, higher-intensity output and focused strength work. Lifestyle habits like warm-up progression, sleep, and progressive overload remain central—while genetic testing can add context on whether selected markers lean power, endurance, or balanced.",
          questionsToExplore: [
            "How balanced is your muscle fiber tendency when pairing strength work with conditioning?",
            "Could adjusting rep ranges or recovery days between high-intensity sessions reduce fatigue?",
          ],
          whatGeneticsAdds:
            "This card does not know your ACTN3 or ACE genotypes. Adding Muscle Lite or Pro reveals those selected markers so you can compare them against your lived training response.",
        },
        endurance: {
          key: "endurance",
          title: "Stamina & Sustained Output Pattern",
          summary:
            "Your responses favor steady aerobic work and consistent volume over max spikes. Hydration, fueling, and pacing drive most stamina gains, while genetic testing can offer an extra layer around muscle efficiency and cardiovascular effort tendencies.",
          questionsToExplore: [
            "Does your genetic profile align more with endurance efficiency, or carry balanced strength potential too?",
            "How might both ACTN3 and ACE context inform how you balance zone-2 cardio with resistance days?",
          ],
          whatGeneticsAdds:
            "Your preliminary card reflects self-reported preferences only—no DNA was analyzed. Pro explores both ACTN3 and ACE if you want a broader picture beyond muscle type alone.",
        },
        balanced: {
          key: "balanced",
          title: "Balanced Foundation Builder",
          summary:
            "Your routine blends goals or fluctuates with everyday schedules—which is normal for most busy professionals. Before locking into extreme workout splits, understanding selected biological tendencies alongside sleep and workload gives you a clearer starting frame.",
          questionsToExplore: [
            "Are external bottlenecks (sleep, steps, nutrition) currently masking your preferred training style?",
            "Would a single-gene baseline (Lite) or two-gene comparison (Pro) give you cleaner clarity?",
          ],
          whatGeneticsAdds:
            "Questionnaire responses cannot identify your genetic variants. Selecting Lite or Pro adds objective marker data for ACTN3 (or ACTN3 + ACE) without dictating a rigid routine.",
        },
      },
    },
    dnaLayer: {
      heading: "How genetic testing adds another layer",
      intro:
        "Your genes are not a blueprint that forces one rigid workout. They work as one calm input alongside the work you already put in.",
      pillars: [
        {
          label: "01 · Lived Habits",
          title: "Your routine & recovery",
          detail: "How often you train, sleep quality, stress, and protein habits drive the majority of day-to-day progress.",
        },
        {
          label: "02 · Questionnaire",
          title: "Your self-reported pattern",
          detail: "Clarifies what actually feels sustainable for your schedule instead of chasing generic online programs.",
        },
        {
          label: "03 · Genetic Context",
          title: "Selected markers (ACTN3 / ACE)",
          detail: "Adds measured biological context on muscle-trait associations—never a diagnosis or guaranteed outcome.",
        },
      ],
    },
    comparison: {
      heading: "Compare Muscle Lite and Pro",
      intro:
        "Both tiers include the same at-home Buccal Swab Collection Kit, return pickup support, and digital report. Choose based on whether you want a single-marker check or a wider two-gene view.",
      liteFit: "Best if you want a focused first look at fast-twitch vs. endurance muscle tendency.",
      proFit: "Best if you want broader strength, stamina & performance context plus QodAI early access eligibility.",
      rows: [
        { feature: "Genetic markers analyzed", lite: "ACTN3 (1 gene)", pro: "ACTN3 + ACE (2 genes)" },
        { feature: "Trait focus", lite: "Natural muscle fiber tendency", pro: "Muscle type + strength & endurance profile" },
        { feature: "Collection hardware", lite: "Matte white Buccal Swab Kit", pro: "Matte white Buccal Swab Kit" },
        { feature: "Digital report & context", lite: "Included", pro: "Expanded multi-marker breakdown" },
        { feature: "QodAI Early Access*", lite: "Not included", pro: "Included (subject to availability & eligibility)" },
      ],
      footnote:
        "*Prices shown exclude GST where applicable at checkout. QodAI Early Access is provided with Pro strictly subject to feature availability and eligibility criteria.",
    },
    inclusions: {
      heading: "What arrives inside your kit",
      intro:
        "No clinics, needles, or saliva funnels. Every Muscle Qode order ships in our sterile Buccal Swab Collection Box.",
      items: [
        {
          title: "Buccal Swab Collection Box",
          detail: "Sealed matte-white inner box with Teal Muscle Qode sleeve, printed 7-step instructions, and unique SCAN TO BEGIN QR + MBQ-Id.",
        },
        {
          title: "Sterile Swab Stick Tube",
          detail: "Individually sealed red-capped sterile cheek swab with label fields for clean home sample collection.",
        },
        {
          title: "Labeled Collection Tube",
          detail: "Blue screw-cap conical tube pre-labeled with MyBodyQode tracking fields (# MBQ ID) ready for safe return.",
        },
        {
          title: "Interactive Digital Report",
          detail: "Plain-language breakdown of your tested marker(s), scientific evidence context, and explicit limitations.",
        },
      ],
    },
    process: {
      heading: "From doorstep delivery to digital report",
      intro: "Simple home steps—designed so a first-time tester knows exactly what happens next.",
      steps: [
        { step: "01", title: "Order Lite or Pro", detail: "Select your tier transparently with clear checkout pricing." },
        { step: "02", title: "Scan QR & activate MBQ-Id", detail: "Register your unique kit code online and confirm processing consent before swabbing." },
        { step: "03", title: "Take painless cheek swabs", detail: "Wait 30 mins after eating/drinking, then gently swab left and right cheeks for 15–20 seconds each." },
        { step: "04", title: "Seal, mix & return kit", detail: "Place swab into the blue-cap collection tube, mix gently for 10 seconds, seal, and hand off for return pickup." },
        { step: "05", title: "Access your report", detail: "Once lab processing completes, review your tested markers, limitations, and realistic lifestyle context." },
      ],
      note: "Final turnaround estimates and shipping windows are confirmed on your order confirmation and tracking view.",
    },
    scienceLimits: {
      heading: "Scientific context and honest limits",
      intro:
        "Peer-reviewed sports and lifestyle genetics research examines specific variants alongside training load. Understanding what a marker can and cannot tell you protects you from exaggerated claims.",
      markers: [
        {
          symbol: "ACTN3",
          focus: "Fast-twitch skeletal muscle protein association",
          note: "Studied in relation to power/sprint versus endurance balance. One genetic variant never overrides progressive training or coaching.",
        },
        {
          symbol: "ACE (Pro)",
          focus: "Vascular & endurance-response association",
          note: "Examined alongside cardiorespiratory and sustained-effort training traits to provide a broader two-marker profile in Muscle Pro.",
        },
      ],
      cannotDoHeading: "What Muscle Qode does NOT do",
      cannotDo: [
        "It does not diagnose muscle injuries, cardiovascular conditions, or any medical illness.",
        "It does not predict athletic rank, muscle growth limits, or guaranteed workout outcomes.",
        "It does not replace certified medical care, physiotherapy, or structured strength programming.",
      ],
    },
    faqs: [
      {
        q: "Is this a blood test or a painful procedure?",
        a: "No. Muscle Qode uses a painless at-home buccal (inner cheek) swab. You wait 30 minutes after eating or drinking, swab both cheeks for 15–20 seconds, and return the sealed blue-cap tube.",
      },
      {
        q: "What is the real difference between Muscle Lite (₹3,499) and Muscle Pro (₹4,999)?",
        a: "Both use the exact same at-home swab kit. Lite tests ACTN3 (1 gene) for a focused look at natural muscle trait tendency. Pro tests ACTN3 + ACE (2 genes) for broader strength and endurance context, and includes QodAI Early Access eligibility where available.",
      },
      {
        q: "Does my questionnaire result already reveal my DNA?",
        a: "No. The preliminary Qode Card uses only the answers you enter on this page to help organize your current training preferences. Genetic testing is only performed when you purchase a kit and return your physical swab.",
      },
      {
        q: "What happens if my cheek swab sample cannot be processed cleanly?",
        a: "Following the 30-minute no-food/drink guideline and tight sealing prevents most issues. If a sample still fails lab quality checks, support coordinates next steps under our Consent & Sample Policy.",
      },
      {
        q: "Who sees my genetic information?",
        a: "Your personal details and genetic sample data are handled under strict privacy and consent rules. Lab processing identifies kits by kit ID, and we never share individual results with third parties without appropriate lawful consent.",
      },
    ],
    closing: {
      heading: "Know your Muscle Qode without the guesswork.",
      text: "Explore selected genetic context alongside how you already train—clear pricing, painless home swabbing, and transparent scientific boundaries.",
      tagline: "MyBodyQode · Decode. Optimize. Evolve.",
    },
  },

  "caffeine-qode": {
    slug: "caffeine-qode",
    catalogId: "caffeine",
    theme: "periwinkle",
    seo: {
      title: "Caffeine Qode DNA Test Kit | MyBodyQode",
      description:
        "Explore selected genetic markers related to caffeine processing and sensitivity (CYP1A2 Lite or CYP1A2 + ADORA2A Pro) alongside your everyday habits.",
    },
    hero: {
      eyebrow: "Caffeine Qode · Buccal Swab Kit",
      everydayQuestion:
        "Why does an evening filter coffee leave one person wide awake past midnight while another sleeps peacefully?",
      headline: "Explore how your biology relates to caffeine habits and sleep.",
      subtitle:
        "Caffeine Qode examines selected genetic markers studied around caffeine metabolism and sensitivity—paired calmly with your cup timing, tolerance, and sleep rhythm.",
      highlights: [
        "Pain-free at-home cheek swab",
        "Lite (CYP1A2) or Pro (CYP1A2 + ADORA2A)",
        "Distinguishes metabolism from sleep sensitivity",
      ],
    },
    explorations: {
      heading: "What Caffeine Qode explores",
      intro:
        "How you feel after tea, coffee, or pre-workout depends on multiple things: timing, total milligrams, sleep debt, tolerance, and selected biological factors. No single gene explains every cup.",
      items: [
        {
          title: "Caffeine processing pace",
          everydayExample:
            "Ever noticed how quickly caffeine wears off for a coworker while yours seems to linger into the evening?",
          summary:
            "Explores a selected marker studied in relation to liver enzyme pathways that help break down caffeine at faster or slower rates.",
          markerContext: "Studied in relation to CYP1A2",
        },
        {
          title: "Alertness & sleep sensitivity",
          everydayExample:
            "Some people feel jittery or restless even after a small afternoon cup, independent of how quickly caffeine clears.",
          summary:
            "Available in Caffeine Pro—adds context studied around adenosine receptors linked with wakefulness, jitteriness, and sleep sensitivity.",
          markerContext: "Expanded in Pro with ADORA2A",
        },
        {
          title: "Smarter everyday timing",
          everydayExample:
            "Seeing biological tendencies beside your cutoff hour helps you adjust timing without blindly quitting drinks you enjoy.",
          summary:
            "Connects tested insights with your real schedule—whether morning focus boosts, afternoon chai, or pre-workout timing.",
          markerContext: "Paired with your daily habits",
        },
      ],
    },
    miniQuiz: {
      heading: "First, map your everyday caffeine pattern",
      intro:
        "Answer 3 quick questions about when and how caffeine affects your day. Get an honest preliminary card before deciding if a kit adds helpful context.",
      disclaimer:
        "Based strictly on your questionnaire answers; not a genetic result, CYP1A2/ADORA2A call, or medical assessment.",
      defaultProfileKey: "balanced",
      steps: [
        {
          id: "habit",
          question: "When do you usually reach for coffee, chai, or a caffeinated drink?",
          whyWeAsk: "Timing strongly shapes whether caffeine supports focus or spills into sleep.",
          options: [
            {
              id: "morning-heavy",
              label: "Morning & afternoon—usually need multiple cups to stay sharp",
              hint: "Focus dips mid-afternoon; regular coffee/chai routine",
              traitTag: "metabolism",
            },
            {
              id: "afternoon-careful",
              label: "Mostly morning—late cups often disturb my sleep or calm",
              hint: "Notice heart racing, restlessness, or delayed sleep after late caffeine",
              traitTag: "sensitivity",
            },
            {
              id: "casual",
              label: "Light or irregular use—just curious how caffeine fits my day",
              hint: "1–2 cups around work or before occasional workouts",
              traitTag: "balanced",
            },
          ],
        },
        {
          id: "response",
          question: "How does a strong cup of coffee typically make you feel?",
          whyWeAsk: "Helps separate perceived alertness from jittery or sleep-disruptive reactions.",
          options: [
            {
              id: "steady-clear",
              label: "Focused and alert—rarely feel jittery even after extra cups",
              hint: "Can drink evening tea or coffee and still fall asleep fairly easily",
              traitTag: "metabolism",
            },
            {
              id: "wired-sleep",
              label: "Alert quickly, but easily feel anxious, wired, or wide awake at night",
              hint: "Sensitive to pre-workout, espresso, or late-day tea",
              traitTag: "sensitivity",
            },
            {
              id: "depends",
              label: "Depends heavily on food, stress, and how well I slept the night before",
              hint: "Response feels inconsistent across busy workweeks",
              traitTag: "balanced",
            },
          ],
        },
        {
          id: "curiosity",
          question: "What question brings you to Caffeine Qode?",
          whyWeAsk: "Clarifies whether a single metabolism marker or combined sensitivity view matches your curiosity.",
          options: [
            {
              id: "clearance",
              label: "Curious whether my body tends toward faster or slower caffeine processing",
              hint: "Focused look at how long caffeine may stick around",
              traitTag: "metabolism",
            },
            {
              id: "both-sleep",
              label: "Want to explore both metabolism AND why caffeine affects my sleep/jitters",
              hint: "Two-marker view pairing clearance with sensitivity context",
              traitTag: "sensitivity",
            },
            {
              id: "balance-daily",
              label: "Looking to set a smarter afternoon cutoff without unnecessary trial and error",
              hint: "Practical timing baseline alongside sleep hygiene",
              traitTag: "balanced",
            },
          ],
        },
      ],
      profiles: {
        metabolism: {
          key: "metabolism",
          title: "Steady Tolerance & Clearance Pattern",
          summary:
            "Your answers suggest relatively smooth daytime tolerance. Remember that perceived tolerance doesn’t always reveal subtle sleep architecture effects—and daily sleep, stress, and total intake still matter deeply alongside genetic processing tendencies.",
          questionsToExplore: [
            "Does your liver-processing marker lean faster or slower regardless of daytime tolerance?",
            "Would keeping your current coffee routine earlier in the day improve deep rest without sacrificing focus?",
          ],
          whatGeneticsAdds:
            "This card does not test your DNA. Caffeine Lite checks CYP1A2 (metabolism focus), while Pro adds ADORA2A if you also want sensitivity context.",
        },
        sensitivity: {
          key: "sensitivity",
          title: "Heightened Sensitivity & Sleep-Aware Pattern",
          summary:
            "Your responses show you feel caffeine strongly—whether alertness spikes, jitters, or lighter sleep after afternoon cups. Both metabolism speed and receptor sensitivity can play separate roles here, alongside stress, hydration, and meal timing.",
          questionsToExplore: [
            "Is restlessness driven more by slower breakdown, receptor sensitivity, or an afternoon cutoff that’s too late?",
            "Could pairing both CYP1A2 and ADORA2A context help clarify why small doses feel strong?",
          ],
          whatGeneticsAdds:
            "Questionnaire answers cannot measure CYP1A2 or ADORA2A variants. Caffeine Pro examines both markers together so you don’t mistake sensitivity for metabolism alone.",
        },
        balanced: {
          key: "balanced",
          title: "Context-Driven Caffeine Explorer",
          summary:
            "Your response shifts with sleep debt, stress, and food—which reflects how closely lifestyle interacts with caffeine. Before cutting coffee completely or forcing pre-workouts, testing selected markers can offer a calm reference point.",
          questionsToExplore: [
            "Where should your practical caffeine cutoff window sit on busy workdays?",
            "Do you want a focused metabolism check (Lite) or combined metabolism + sensitivity (Pro)?",
          ],
          whatGeneticsAdds:
            "No DNA was analyzed for this preliminary card. Adding Lite or Pro contributes objective marker data as one layer beside daily sleep and hydration.",
        },
      },
    },
    dnaLayer: {
      heading: "How genetic testing adds another layer",
      intro:
        "Processing speed and receptor sensitivity are two distinct pieces of the caffeine puzzle—and both sit alongside your everyday sleep and nutrition habits.",
      pillars: [
        {
          label: "01 · Daily Timing",
          title: "Cutoff hour & total dose",
          detail: "How late you drink coffee, whether you eat beforehand, and existing sleep debt shape most immediate effects.",
        },
        {
          label: "02 · Questionnaire",
          title: "Lived tolerance & jitters",
          detail: "Captures how caffeine feels in real life so results stay anchored to your actual focus and sleep goals.",
        },
        {
          label: "03 · Genetic Context",
          title: "CYP1A2 & ADORA2A context",
          detail: "Distinguishes metabolic processing tendency from receptor-level alertness sensitivity—without prescribing intake limits.",
        },
      ],
    },
    comparison: {
      heading: "Compare Caffeine Lite and Pro",
      intro:
        "Both tiers include the same painless Buccal Swab Collection Kit and digital report. Pick Lite for metabolism alone, or Pro to include sensitivity context.",
      liteFit: "Best if you want a focused check on caffeine metabolism speed (CYP1A2).",
      proFit: "Best if caffeine affects your sleep or jitters and you want metabolism + sensitivity (CYP1A2 + ADORA2A).",
      rows: [
        { feature: "Genetic markers analyzed", lite: "CYP1A2 (1 gene)", pro: "CYP1A2 + ADORA2A (2 genes)" },
        { feature: "Trait focus", lite: "Caffeine metabolism tendency", pro: "Metabolism + sensitivity & sleep-response profile" },
        { feature: "Collection hardware", lite: "Matte white Buccal Swab Kit", pro: "Matte white Buccal Swab Kit" },
        { feature: "Digital report & context", lite: "Included", pro: "Expanded two-marker breakdown" },
        { feature: "QodAI Early Access*", lite: "Not included", pro: "Included (subject to availability & eligibility)" },
      ],
      footnote:
        "*Prices shown exclude GST where applicable at checkout. QodAI Early Access is provided with Pro strictly subject to feature availability and eligibility criteria.",
    },
    inclusions: {
      heading: "What arrives inside your kit",
      intro:
        "Clean, sterile home collection without clinics or blood draws—using our Periwinkle-sleeved Buccal Swab Box.",
      items: [
        {
          title: "Buccal Swab Collection Box",
          detail: "Sealed matte-white inner box with Periwinkle Caffeine Qode sleeve, printed 7-step tutorial, and SCAN TO BEGIN QR + MBQ-Id.",
        },
        {
          title: "Sterile Swab Stick Tube",
          detail: "Individually sealed red-capped sterile cheek swab with label fields for safe home collection.",
        },
        {
          title: "Labeled Collection Tube",
          detail: "Blue screw-cap conical tube pre-labeled with MyBodyQode tracking fields (# MBQ ID) ready for return.",
        },
        {
          title: "Interactive Digital Report",
          detail: "Plain-language explanation separating metabolism from sensitivity, with evidence context and clear limits.",
        },
      ],
    },
    process: {
      heading: "From doorstep delivery to digital report",
      intro: "Five clear steps from checkout to reading your results at home.",
      steps: [
        { step: "01", title: "Order Lite or Pro", detail: "Pick single-marker CYP1A2 or combined CYP1A2 + ADORA2A cleanly at checkout." },
        { step: "02", title: "Scan QR & activate MBQ-Id", detail: "Register your box code online and accept processing consent before taking your sample." },
        { step: "03", title: "Take painless cheek swabs", detail: "Avoid food, tea, coffee, or smoking for 30 mins, then swab each cheek gently for 15–20 seconds." },
        { step: "04", title: "Seal, mix & return kit", detail: "Place swab into the blue-cap collection tube, mix gently for 10 seconds, seal, and hand off for pickup." },
        { step: "05", title: "Access your report", detail: "Review your tested markers alongside everyday timing and sleep-aware lifestyle context." },
      ],
      note: "Final turnaround estimates and shipping windows are confirmed on your order confirmation and tracking view.",
    },
    scienceLimits: {
      heading: "Scientific context and honest limits",
      intro:
        "Caffeine response is multi-factorial. Even people with similar genetic markers react differently based on habitual tolerance, medications, stress, and sleep schedule.",
      markers: [
        {
          symbol: "CYP1A2",
          focus: "Hepatic caffeine metabolism pathway association",
          note: "Studied in relation to how efficiently the liver breaks down caffeine. It does not by itself explain sleep sensitivity or anxiety feelings.",
        },
        {
          symbol: "ADORA2A (Pro)",
          focus: "Adenosine receptor sensitivity & alertness association",
          note: "Examined in relation to caffeine-triggered alertness, jitteriness, and sleep latency—expanding Caffeine Pro beyond metabolism alone.",
        },
      ],
      cannotDoHeading: "What Caffeine Qode does NOT do",
      cannotDo: [
        "It does not diagnose sleep disorders, anxiety conditions, or heart sensitivity.",
        "One marker cannot provide a complete explanation of how every cup affects you.",
        "It does not prescribe daily caffeine limits or replace medical guidance if you have clinical symptoms.",
      ],
    },
    faqs: [
      {
        q: "Can I drink tea or coffee right before taking the swab?",
        a: "No—just like with food, avoid eating, drinking coffee/tea/water, smoking, or chewing gum for at least 30 minutes before swabbing so your cheek sample stays clean.",
      },
      {
        q: "Why does Caffeine Pro test ADORA2A in addition to CYP1A2?",
        a: "CYP1A2 focuses on how caffeine is metabolized, whereas ADORA2A is studied in relation to sensitivity and sleep response. Testing both together avoids confusing breakdown speed with jitter/sleep sensitivity.",
      },
      {
        q: "Does my questionnaire result already know my caffeine genes?",
        a: "No. Your preliminary discovery card reflects only your quiz answers about timing and how coffee affects you. Genetic analysis only happens after you return your physical swab.",
      },
      {
        q: "What if I take pre-workout or chai instead of black coffee?",
        a: "Your report covers genetic context around caffeine itself—applicable whether caffeine comes from coffee, chai, green tea, matcha, or pre-workout blends.",
      },
      {
        q: "Who can view my genetic data?",
        a: "Access is strictly governed by user consent and privacy controls. Lab processing identifies kits by kit ID without exposing unnecessary personal details.",
      },
    ],
    closing: {
      heading: "Make smarter caffeine choices backed by context.",
      text: "Understand what your biology adds alongside your sleep, routine, and daily cup—with clear pricing and honest scientific boundaries.",
      tagline: "MyBodyQode · Decode. Optimize. Evolve.",
    },
  },

  "hair-qode": {
    slug: "hair-qode",
    catalogId: "hair",
    theme: "purple",
    seo: {
      title: "Hair Qode DNA Test Kit | MyBodyQode",
      description:
        "Explore selected hair-related genetic markers (FGFR2 Lite or FGFR2 + EDAR Pro) alongside your hair-care habits and everyday context.",
    },
    hero: {
      eyebrow: "Hair Qode · Buccal Swab Kit",
      everydayQuestion:
        "Why can two people follow the exact same shampoo, oiling, and serum routine while their natural hair thickness and texture behave completely differently?",
      headline: "Understand natural hair traits alongside your everyday care.",
      subtitle:
        "Hair Qode explores selected genetic markers studied in relation to hair strand thickness, shape, and texture—paired realistically with environment, nutrition, and daily hair-care context.",
      highlights: [
        "Pain-free at-home cheek swab",
        "Lite (FGFR2) or Pro (FGFR2 + EDAR)",
        "Hair trait context (not clinical hair-loss diagnosis)",
      ],
    },
    explorations: {
      heading: "What Hair Qode explores",
      intro:
        "Hair health is shaped heavily by water quality, nutrition, stress, scalp habits, and genetics. Hair Qode focuses transparently on natural structural traits rather than claiming a serum cure or diagnosing hair loss.",
      items: [
        {
          title: "Strand thickness tendency",
          everydayExample:
            "Fine strands get weighed down easily by heavy oils, while thicker strands often hold more moisture or stiffness.",
          summary:
            "Explores selected genetic context studied in relation to natural hair strand thickness (fine, intermediate, or thicker characteristics).",
          markerContext: "Studied in relation to FGFR2",
        },
        {
          title: "Hair shape & texture profile",
          everydayExample:
            "Natural wave, curl, or straight pattern changes how frizz, tangling, and heat styling affect breakage over time.",
          summary:
            "Available in Hair Pro—adds marker context studied around hair follicle morphology, shape, and texture tendencies.",
          markerContext: "Expanded in Pro with EDAR",
        },
        {
          title: "Routine & environment fit",
          everydayExample:
            "Combining structural trait knowledge with hard-water wash habits, gentle detangling, and heat habits removes trial-and-error.",
          summary:
            "Keeps hair-care choices grounded in realistic gentle care rather than promising that DNA makes specific oils or shampoos work.",
          markerContext: "Paired with your hair-care routine",
        },
      ],
    },
    miniQuiz: {
      heading: "First, capture your current hair & routine pattern",
      intro:
        "Answer 3 quick questions about your hair’s feel and everyday environment to preview a preliminary Qode Card—before deciding whether Hair Lite or Pro is useful to you.",
      disclaimer:
        "Based strictly on your questionnaire answers; not a genetic result, FGFR2/EDAR call, or dermatological diagnosis.",
      defaultProfileKey: "balanced",
      steps: [
        {
          id: "strand-feel",
          question: "How would you best describe your natural hair strand feel today?",
          whyWeAsk: "Establishes how your hair currently responds to weight, washing, and styling.",
          options: [
            {
              id: "fine-flat",
              label: "Fine or easily weighed down—loses volume quickly",
              hint: "Heavy oils feel greasy fast; strands feel delicate when wet",
              traitTag: "thickness",
            },
            {
              id: "thick-textured",
              label: "Coarse, wavy, curly, or prone to frizz and dryness",
              hint: "Holds shape well but needs moisture and gentle detangling",
              traitTag: "texture",
            },
            {
              id: "changing",
              label: "Medium or shifting with weather, hard water, or stress",
              hint: "Noticed changes across seasons or city moves",
              traitTag: "balanced",
            },
          ],
        },
        {
          id: "routine-challenge",
          question: "What feels most frustrating in your hair-care routine right now?",
          whyWeAsk: "Separates structural care questions from product-hype confusion.",
          options: [
            {
              id: "product-confusion",
              label: "Products hyped online feel too heavy or ineffective for my hair thickness",
              hint: "Confused between lightweight serums, oiling, and cleansing balance",
              traitTag: "thickness",
            },
            {
              id: "manageability",
              label: "Tangles, breakage, or styling frizz across natural texture",
              hint: "Looking for clarity on strand structure & texture care",
              traitTag: "texture",
            },
            {
              id: "overall-clarity",
              label: "Unsure what is natural hair biology versus external environment",
              hint: "Hard water, humidity, heat styling, or nutrition habits",
              traitTag: "balanced",
            },
          ],
        },
        {
          id: "curiosity",
          question: "What would make a Hair Qode test genuinely informative for you?",
          whyWeAsk: "Helps align your curiosity between single-marker Lite and two-marker Pro.",
          options: [
            {
              id: "focus-thickness",
              label: "A focused check on natural strand thickness tendency",
              hint: "Core look at strand thickness biology (Lite)",
              traitTag: "thickness",
            },
            {
              id: "focus-both",
              label: "Broader view covering thickness, shape, AND hair texture profile",
              hint: "Combined trait profile across both hair markers (Pro)",
              traitTag: "texture",
            },
            {
              id: "care-calm",
              label: "Knowing natural traits so I avoid over-complicating my scalp & routine",
              hint: "Calm, realistic care expectations alongside lifestyle",
              traitTag: "balanced",
            },
          ],
        },
      ],
      profiles: {
        thickness: {
          key: "thickness",
          title: "Strand Weight & Thickness-Aware Pattern",
          summary:
            "Your answers center on how strand thickness interacts with product weight and daily cleansing. Hard water, stress, and wash technique remain key external drivers—while genetic testing can add baseline context on natural strand thickness tendencies.",
          questionsToExplore: [
            "Do your selected markers align with finer or fuller natural strand morphology?",
            "Could simpler lightweight care fit your natural strand characteristics better than heavy multi-step routines?",
          ],
          whatGeneticsAdds:
            "This card uses your answers only—no DNA was analyzed. Hair Lite looks specifically at FGFR2 (strand thickness), while Pro adds EDAR (shape & texture).",
        },
        texture: {
          key: "texture",
          title: "Texture, Shape & Structural Care Pattern",
          summary:
            "Your responses emphasize shape, wave/curl structure, and frizz or breakage management. While genetic markers never test cosmetic product efficacy, understanding combined thickness and shape morphology helps set realistic care expectations.",
          questionsToExplore: [
            "How do strand thickness and shape traits work together in your profile?",
            "Where can heat protection or gentler detangling replace trial-and-error product switching?",
          ],
          whatGeneticsAdds:
            "Questionnaire answers cannot detect FGFR2 or EDAR variants. Hair Pro evaluates both markers together for a broader structural profile.",
        },
        balanced: {
          key: "balanced",
          title: "Environment & Routine Balance Pattern",
          summary:
            "Seasonality, city water, stress, and nutrition appear to play a strong role alongside your baseline hair characteristics. Pairing realistic lifestyle habits with objective hair-trait context avoids unnecessary cosmetic confusion.",
          questionsToExplore: [
            "Which hair characteristics stem from your baseline traits versus water, nutrition, or styling habits?",
            "Would a focused single-gene view (Lite) or combined thickness + texture profile (Pro) serve you better?",
          ],
          whatGeneticsAdds:
            "No genetic data was tested here. Selecting Lite or Pro adds measured marker context while keeping expectations realistic and non-diagnostic.",
        },
      },
    },
    dnaLayer: {
      heading: "How genetic testing adds another layer",
      intro:
        "Natural hair traits start with biology, but external habits shape how your hair behaves every day.",
      pillars: [
        {
          label: "01 · Environment & Care",
          title: "Water, heat & nutrition",
          detail: "Hard water, iron/protein status, tight hairstyles, and heat tools significantly affect scalp and hair condition.",
        },
        {
          label: "02 · Questionnaire",
          title: "Your hair feel & habits",
          detail: "Grounds insights in how your strands actually respond to moisture, weight, and washing right now.",
        },
        {
          label: "03 · Genetic Context",
          title: "Selected traits (FGFR2 / EDAR)",
          detail: "Offers measured context on strand thickness and texture morphology—without predicting product efficacy.",
        },
      ],
    },
    comparison: {
      heading: "Compare Hair Lite and Pro",
      intro:
        "Both tiers use the exact same home buccal swab kit and digital report format. Choose Lite for thickness alone, or Pro for thickness plus texture and shape.",
      liteFit: "Best if you want a focused look at natural hair strand thickness tendency (FGFR2).",
      proFit: "Best if you want broader thickness, shape & texture context (FGFR2 + EDAR) plus QodAI early access eligibility.",
      rows: [
        { feature: "Genetic markers analyzed", lite: "FGFR2 (1 gene)", pro: "FGFR2 + EDAR (2 genes)" },
        { feature: "Trait focus", lite: "Hair strand thickness tendency", pro: "Thickness + hair shape & texture profile" },
        { feature: "Collection hardware", lite: "Matte white Buccal Swab Kit", pro: "Matte white Buccal Swab Kit" },
        { feature: "Digital report & context", lite: "Included", pro: "Expanded multi-marker breakdown" },
        { feature: "QodAI Early Access*", lite: "Not included", pro: "Included (subject to availability & eligibility)" },
      ],
      footnote:
        "*Prices shown exclude GST where applicable at checkout. QodAI Early Access is provided with Pro strictly subject to feature availability and eligibility criteria.",
    },
    inclusions: {
      heading: "What arrives inside your kit",
      intro:
        "Easy cheek-swab collection at home—delivered inside our Purple-sleeved Buccal Swab Collection Box.",
      items: [
        {
          title: "Buccal Swab Collection Box",
          detail: "Sealed matte-white inner box with Purple Hair Qode sleeve, printed 7-step guide, and SCAN TO BEGIN QR + MBQ-Id.",
        },
        {
          title: "Sterile Swab Stick Tube",
          detail: "Individually sealed red-capped sterile cheek swab with label fields (you do not submit hair strands!).",
        },
        {
          title: "Labeled Collection Tube",
          detail: "Blue screw-cap conical tube pre-labeled with MyBodyQode tracking fields (# MBQ ID) ready for safe return.",
        },
        {
          title: "Interactive Digital Report",
          detail: "Clear breakdown of tested hair trait markers alongside practical care context and honest limits.",
        },
      ],
    },
    process: {
      heading: "From doorstep delivery to digital report",
      intro: "Remember: Hair Qode analyzes DNA from your cheek swab, not plucked hair strands.",
      steps: [
        { step: "01", title: "Order Lite or Pro", detail: "Choose single-gene thickness or two-gene thickness + texture transparently." },
        { step: "02", title: "Scan QR & activate MBQ-Id", detail: "Register your box code online and confirm processing consent before swabbing." },
        { step: "03", title: "Take painless cheek swabs", detail: "Wait 30 mins after eating/drinking, then gently swab left and right cheeks for 15–20 seconds each." },
        { step: "04", title: "Seal, mix & return kit", detail: "Place swab into the blue-cap collection tube, mix gently for 10 seconds, seal, and hand off for pickup." },
        { step: "05", title: "Access your report", detail: "Explore your tested marker findings, what genetics adds, and what remains shaped by daily care." },
      ],
      note: "Final turnaround estimates and shipping windows are confirmed on your order confirmation and tracking view.",
    },
    scienceLimits: {
      heading: "Scientific context and honest limits",
      intro:
        "Hair biology involves genetics, hormones, nutrient status, scalp health, and environmental exposure. Hair Qode provides structural trait context—not clinical dermatology or product guarantees.",
      markers: [
        {
          symbol: "FGFR2",
          focus: "Hair strand diameter & thickness association",
          note: "Studied in relation to natural hair thickness tendencies. Everyday factors like nutritional gaps and breakage still influence fullness.",
        },
        {
          symbol: "EDAR (Pro)",
          focus: "Hair follicle morphology, shape & texture association",
          note: "Examined in relation to hair fiber shape and texture characteristics (straight to wavy/textured tendency) across Hair Pro reports.",
        },
      ],
      cannotDoHeading: "What Hair Qode does NOT do",
      cannotDo: [
        "It does not diagnose alopecia, hormonal hair loss, scalp infections, or medical deficiencies.",
        "It does not prove that a specific hair oil, serum, or shampoo will or will not work for you.",
        "It does not replace a dermatologist consultation for active hair shedding or scalp symptoms.",
      ],
    },
    faqs: [
      {
        q: "Do I have to pluck or send hair strands in the box?",
        a: "No! Your DNA is identical across cells, so Hair Qode uses a painless inner-cheek buccal swab—you never need to cut or pluck hair.",
      },
      {
        q: "Will Hair Qode tell me which shampoo or hair serum cures hair fall?",
        a: "No. Hair Qode explores selected markers studied around natural strand thickness, shape, and texture. It does not diagnose hair-loss causes or prove whether specific oils or serums will work.",
      },
      {
        q: "What is the difference between Hair Lite (₹3,499) and Hair Pro (₹4,999)?",
        a: "Lite tests FGFR2 (1 gene) focused on strand thickness tendency. Pro tests FGFR2 + EDAR (2 genes) covering strand thickness, shape, and texture profile, plus QodAI Early Access where available and eligible.",
      },
      {
        q: "Is my preliminary quiz card a genetic test result?",
        a: "No. The preliminary card reflects only the answers you enter on this page to summarize your current hair-care observations.",
      },
      {
        q: "How is my privacy protected?",
        a: "Sample tubes are tracked via kit ID under strict consent rules. You control your data choices under our Privacy Policy and Consent & Sample Policy.",
      },
    ],
    closing: {
      heading: "Understand your natural hair traits clearly.",
      text: "Pair structural genetic context with practical, realistic care—painless home swab, transparent Lite and Pro pricing, zero miracle promises.",
      tagline: "MyBodyQode · Decode. Optimize. Evolve.",
    },
  },
};

export const QODE_SLUGS = Object.keys(QODE_PAGES) as QodeSlug[];

export function getQodePageConfig(slug: string): QodePageConfig | null {
  return (QODE_PAGES as Record<string, QodePageConfig | undefined>)[slug] ?? null;
}
