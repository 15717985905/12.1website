

import { DownloadItem, Publication, ResearchItem, Story } from "./types";

export const USER_INFO = {
  name: "Yiming Qin",
  title: "B.S. in Food and Nutritional Sciences",
  tagline: "Through the illusion of the transient, we cultivate the real",
  location: "Taipa, Macau SAR",
  email: "15717985905@163.com",
  github: "https://github.com/15717985905",
  orcid: "https://orcid.org/0009-0000-0560-1305",
  avatar: "https://raw.githubusercontent.com/15717985905/Yimingqin/main/my%20photo.jpg",
  bio: `"I treat every encounter as a path of cultivation.\nI strive not to conquer nature, but to follow its flow."\n\nMy journey into science was not sparked by a textbook, but by a contradiction. I saw a world capable of landing rovers on Mars yet still relying on inefficient, resource-heavy agriculture to feed its people. I realized that traditional food science had hit a ceiling—we were optimizing recipes when we needed to be rewriting the source code.\n\nThis realization drove me out of the kitchen and into the server room. From engineering waste-driven scaffolds to editing the microbiome, my work is a rebellion against the status quo. I am here to bridge the gap between digital intelligence and biological complexity, to design a food system that is not just sustainable, but rationally engineered for the 10-billion era.`,
};

export const EDUCATION = [
  {
    school: "Macau University of Science and Technology, Taipa, Macau SAR",
    degree: "Bachelor of Food and Nutritional Sciences",
    period: "09/2022 – 06/2026",
    details: []
  }
];

export const SKILLS = [
  "Python", "MATLAB", "AutoDock Vina", "SPSS", "GraphPad Prism",
  "Protein Purification", "HPLC", "Real-time PCR", "Western Blot",
  "Molecular Cloning", "CRISPR-Cas9", "Synthetic Biology"
];

export const NEWS = [
  { date: "2025.10", text: "Second Prize, National College Student Standardization Olympic Competition, Hangzhou" },
  { date: "2025.07", text: "Outstanding Participant, National Facility for Protein Science – Beijing | Beijing" },
  { date: "2025.05", text: "Elected Vice President, Student Union of Macau University of Science and Technology, Macau" },
  { date: "2024.09", text: "Elected Vice President, Nutrition Society of Macau University of Science and Technology, Macau" },
  { date: "2024.06", text: "Chemical Biology Summer Training Program at Peking University-Tsinghua Joint Center, Beijing" },
  { date: "2024.05", text: "Outstanding Volunteer, 2023 and 2024 Food & Beverage Innovation Forum event, Shanghai" },
];

export const RESEARCH_QUOTE = "I refuse to accept that the future of food must be a compromise between starvation and destruction.";

export const RESEARCH_INTERESTS = [
  "Protein design",
  "Functional foods",
  "Nutrient delivery",
  "Synthetic biology"
];

export const RESEARCH_DESCRIPTION = `My research interest lies in the programmable interface between food and the human body. Especially, how can we move beyond "feeding" to "functioning"? Like our genetic makeup, the microbiome within us and the nutrients we consume engage in a constant, dynamic dialogue that dictates our health and longevity. Is this interaction purely chemical, or can it be engineered as a precise therapeutic intervention?

If we can utilize AI to decode the structure-function relationships between food molecules and gut flora, then possibly we will be able to transform food from passive fuel into active medicine. We can develop smart nutritional delivery systems customized to individual metabolic profiles, effectively tackling the double burden of malnutrition and obesity. This approach will translate molecular precision into public health solutions, establishing a future grounded in the profound axiom—that food is the most powerful medicine we administer to ourselves every day.`;

export const FEATURED_RESEARCH: ResearchItem[] = [
  {
    id: "r1",
    year: "2025",
    title: "Sustainable cultivated meat scaffolds from waste bioresources: Pioneering the future of cellular agriculture (Under Review)",
    authors: "Qin, Y., He, R., Kong, Z., Chen, Y., Kong, Y., Huang, D., Sun, Q., Xiao, Y., & Peng, Y.",
    journal: "Food Chemistry",
    citations: 0,
    imageUrl: "https://raw.githubusercontent.com/15717985905/Yimingqin/main/CM-figure%20.png",
    bullets: [
      "Explores the conversion of agricultural and food biowastes (e.g., crustacean shells, crop residues) into cost-effective scaffolds for cultivated meat, promoting a circular bioeconomy.",
      "Integrates advanced manufacturing techniques (3D printing, electrospinning) with AI-driven scaffold design to address key challenges in scalability, cost-effectiveness, and regulatory compliance."
    ],
    tags: ["Cellular Agriculture", "Sustainability"]
  },
  {
    id: "r2",
    year: "2024",
    title: "Deep learning methods for protein structure prediction",
    authors: "Qin, Y., Chen, Z., Peng, Y., Xiao, Y., Zhong, T., & Yu, X.",
    journal: "MedComm – Future Medicine",
    citations: 16,
    imageUrl: "https://raw.githubusercontent.com/15717985905/Yimingqin/main/DL-figure.jpg",
    bullets: [
      "Systematically reviews the paradigm shift from traditional template-based methods to modern deep learning architectures (CNNs, Transformers, AlphaFold) in protein structure prediction.",
      "Highlights the \"neuralization\" of the field and analyzes the potential of hybrid models like AlphaFold 3 in solving complex biomolecular interaction puzzles."
    ],
    tags: ["Deep Learning", "Protein Structure"]
  },
  {
    id: "r3",
    year: "2024",
    title: "Preparation of a thermosensitive and antibacterial in situ gel using poloxamer-quaternized chitosan for sustained ocular delivery of Levofloxacin hydrochloride",
    authors: "Chen, Z., Wang, A., Qin, Y., Chen, X., Feng, X., He, G., Zhu, X., Xiao, Y., Yu, X., Zhong, T., & Zhang, K.",
    journal: "International Journal of Biological Macromolecules",
    citations: 7,
    imageUrl: "https://raw.githubusercontent.com/15717985905/Yimingqin/main/p-figure.jpg",
    bullets: [
      "Developed a thermosensitive in situ gel combining poloxamer and quaternized chitosan (HTCC) that transitions to a gel at ocular temperature, enabling sustained release of Levofloxacin (80% over 48h).",
      "Demonstrated superior broad-spectrum antibacterial activity and enhanced corneal adhesion via electrostatic interactions, validated by molecular dynamics simulations."
    ],
    tags: ["Hydrogels", "Drug Delivery"]
  },
  {
    id: "r4",
    year: "2024",
    title: "Nanocellulose from agro-industrial wastes: A review on sources, production, applications, and current challenges",
    authors: "Wang, Y., Wang, Z., Lin, Y., Qin, Y., He, R., Wang, M., Sun, Q., & Peng, Y.",
    journal: "Food Research International",
    citations: 17,
    imageUrl: "https://raw.githubusercontent.com/15717985905/Yimingqin/main/N-figure.jpg",
    bullets: [
      "Systematically reviews the valorization of agro-industrial wastes into nanocellulose, identifying ultrasound combined with acid hydrolysis as the most promising large-scale production method.",
      "Evaluates diverse applications across food packaging, water treatment, and biomedicine while addressing critical challenges in industrial scaling, characterization, and regulatory policies."
    ],
    tags: ["Sustainability", "Nanocellulose"]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "p1",
    title: "Sustainable cultivated meat scaffolds from waste bioresources: Pioneering the future of cellular agriculture (Under Review)",
    authors: "Qin, Y., He, R., Kong, Z., Chen, Y., Kong, Y., Huang, D., Sun, Q., Xiao, Y., & Peng, Y.",
    journal: "Food Chemistry",
    year: 2025,
    tags: ["Cellular Agriculture", "Sustainability"]
  },
  {
    id: "p2",
    title: "Deep learning methods for protein structure prediction",
    authors: "Qin, Y., Chen, Z., Peng, Y., Xiao, Y., Zhong, T., & Yu, X.",
    journal: "MedComm – Future Medicine, 3(3), e96",
    year: 2024,
    doi: "10.1002/mef2.96",
    tags: ["Deep Learning", "Protein Structure"]
  },
  {
    id: "p3",
    title: "Preparation of a thermosensitive and antibacterial in situ gel using poloxamer-quaternized chitosan for sustained ocular delivery of Levofloxacin hydrochloride",
    authors: "Chen, Z., Wang, A., Qin, Y., Chen, X., Feng, X., He, G., Zhu, X., Xiao, Y., Yu, X., Zhong, T., & Zhang, K.",
    journal: "International Journal of Biological Macromolecules, 283, 137479",
    year: 2024,
    doi: "10.1016/j.ijbiomac.2024.137479",
    tags: ["Hydrogels", "Drug Delivery"]
  },
  {
    id: "p4",
    title: "Nanocellulose from agro-industrial wastes: A review on sources, production, applications, and current challenges",
    authors: "Wang, Y., Wang, Z., Lin, Y., Qin, Y., He, R., Wang, M., Sun, Q., & Peng, Y.",
    journal: "Food Research International, 192, 114741",
    year: 2024,
    doi: "10.1016/j.foodres.2024.114741",
    tags: ["Sustainability", "Nanocellulose"]
  }
];

// --- STORY SECTION DATA ---

export const STORY_HERO = {
  headline: "The Observer & The Wanderer",
  subtitle: "Mountains are mountains.\nMountains are not mountains.\nMountains are mountains again.",
  body: "Under the microscope, I am an observer; beneath the stars, I am a wanderer. This journey transcends the discovery of scientific truth—it is about finding my own coordinates in an uncertain world. I have accepted that no one can bear my burdens but me, so I choose to live with reckless intensity. I want to experience every fleeting moment, witness the vastness of the cosmos, and above all, cultivate a heart that is pure, kind, burning, and fiercely resilient."
};

export const STORY_TIMELINE = [
  {
    id: "t1",
    theme: "bitter",
    tag: "The Valley of Doubt",
    text: "I am not a fearless voyager. I have known the weight of anxiety and the urge to flee. But in the dead of night, when hypotheses crumbled and data stayed silent, I learned that science is a labyrinth. Here, I learned the hardest lesson: how to sit with failure, breathe in the dark, and take the next step before the light returns."
  },
  {
    id: "t2",
    theme: "spicy",
    tag: "Breaking the Shell",
    text: "Growth is a violent reconstruction. It is walking on thin ice, shouting into the gale, and trekking through a solitary desert. It felt like tearing myself apart to let something new in. Every error was a physical blow, but it was only by ripping open the boundaries of my mind that the new light could finally flood in."
  },
  {
    id: "t3",
    theme: "sweet",
    tag: "The Quiet Resonance",
    text: "Perhaps error is the only path to truth. I used to fear being a 'jack of all trades,' but now I embrace the breadth of the journey. I refuse to miss the flowers by the roadside or the thunder in the sky. The sweetness lies in knowing that after a thousand sails have passed, I still remember exactly why I set out."
  }
];

export const STORY_TRACES = [
  {
    id: "tr1",
    title: "The World Outside",
    caption: "The world is noisy, but here, it is silent.",
    placeholderColor: "bg-emerald-950"
  },
  {
    id: "tr2",
    title: "Fuel for the Soul",
    caption: "Caring for the vessel before changing the world.",
    placeholderColor: "bg-orange-950"
  },
  {
    id: "tr3",
    title: "The Cycle",
    caption: "Recording the aging of kin, the growth of the young, and my own maturity.",
    placeholderColor: "bg-slate-800"
  }
];


export const DOWNLOADS: DownloadItem[] = [
  {
    id: "d1",
    name: "CV_YimingQin_2025.pdf",
    type: "PDF",
    size: "1.2 MB",
    description: "Full Academic Curriculum Vitae.",
    url: "#"
  },
  {
    id: "d2",
    name: "BRP_Synthesis_Poster.pdf",
    type: "PDF",
    size: "5.4 MB",
    description: "Poster presentation on Anti-obesity Peptide Biosynthesis.",
    url: "#"
  },
  {
    id: "d3",
    name: "Smart_Film_Supplementary.zip",
    type: "ZIP",
    size: "24 MB",
    description: "Supplementary data and code for the Smart Food Preservation Film project.",
    url: "#"
  }
];