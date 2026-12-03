/* LabMate data: experiments, compound library, and reaction presets.
   Molar masses are computed from IUPAC standard atomic weights (g/mol). */

const COMPOUNDS = [
  { id: "salicylic", name: "Salicylic acid", formula: "C7H6O3", mw: 138.12, state: "solid" },
  { id: "ac2o", name: "Acetic anhydride", formula: "C4H6O3", mw: 102.09, state: "liquid", density: 1.08 },
  { id: "aspirin", name: "Aspirin (acetylsalicylic acid)", formula: "C9H8O4", mw: 180.16, state: "solid" },
  { id: "cuoac", name: "Copper(II) acetate monohydrate", formula: "Cu(CH3COO)2·H2O", mw: 199.65, state: "solid" },
  { id: "glycine", name: "Glycine", formula: "C2H5NO2", mw: 75.07, state: "solid" },
  { id: "cugly", name: "Copper(II) glycinate monohydrate", formula: "Cu(C2H4NO2)2·H2O", mw: 229.68, state: "solid" },
  { id: "cuso4", name: "Copper(II) sulfate pentahydrate", formula: "CuSO4·5H2O", mw: 249.69, state: "solid" },
  { id: "haucl4", name: "Gold(III) chloride trihydrate", formula: "HAuCl4·3H2O", mw: 393.83, state: "solid" },
  { id: "citrate", name: "Trisodium citrate dihydrate", formula: "Na3C6H5O7·2H2O", mw: 294.10, state: "solid" },
  { id: "stearic", name: "Stearic acid", formula: "C18H36O2", mw: 284.48, state: "solid" },
  { id: "luminol", name: "Luminol", formula: "C8H7N3O2", mw: 177.16, state: "solid" },
  { id: "naoh", name: "Sodium hydroxide", formula: "NaOH", mw: 40.00, state: "solid" },
  { id: "nacl", name: "Sodium chloride", formula: "NaCl", mw: 58.44, state: "solid" },
  { id: "mch", name: "1-Methylcyclohexene", formula: "C7H12", mw: 96.17, state: "liquid", density: 0.811 },
  { id: "nbs", name: "N-Bromosuccinimide (NBS)", formula: "C4H4BrNO2", mw: 177.98, state: "solid" },
  { id: "bromohydrin", name: "2-Bromo-1-methylcyclohexan-1-ol", formula: "C7H13BrO", mw: 193.08, state: "liquid" },
  { id: "hmda", name: "Hexamethylenediamine", formula: "C6H16N2", mw: 116.21, state: "solid" },
  { id: "sebacoyl", name: "Sebacoyl chloride", formula: "C10H16Cl2O2", mw: 239.14, state: "liquid", density: 1.12 },
  { id: "nylon610", name: "Nylon 6,10 (repeat unit)", formula: "C16H30N2O2", mw: 282.42, state: "solid" },
  { id: "ethanol", name: "Ethanol", formula: "C2H5OH", mw: 46.07, state: "liquid", density: 0.789 },
  { id: "water", name: "Water", formula: "H2O", mw: 18.02, state: "liquid", density: 1.00 }
];

/* Reaction presets for the limiting-reagent / yield calculator.
   coef = stoichiometric coefficient in the balanced equation. */
const REACTIONS = {
  aspirin: {
    name: "Aspirin synthesis",
    equation: "C7H6O3 + C4H6O3 → C9H8O4 + CH3COOH",
    reactants: [{ id: "salicylic", coef: 1 }, { id: "ac2o", coef: 1 }],
    product: { id: "aspirin", coef: 1 }
  },
  cugly: {
    name: "Copper(II) glycinate synthesis",
    equation: "Cu(OAc)2·H2O + 2 C2H5NO2 → Cu(gly)2·H2O + 2 CH3COOH",
    reactants: [{ id: "cuoac", coef: 1 }, { id: "glycine", coef: 2 }],
    product: { id: "cugly", coef: 1 }
  },
  bromohydrin: {
    name: "Bromohydrin formation",
    equation: "C7H12 + NBS + H2O → C7H13BrO + succinimide",
    reactants: [{ id: "mch", coef: 1 }, { id: "nbs", coef: 1 }],
    product: { id: "bromohydrin", coef: 1 }
  },
  nylon: {
    name: "Nylon 6,10 (per repeat unit)",
    equation: "n C6H16N2 + n C10H16Cl2O2 → [C16H30N2O2]n + 2n HCl",
    reactants: [{ id: "hmda", coef: 1 }, { id: "sebacoyl", coef: 1 }],
    product: { id: "nylon610", coef: 1 }
  }
};

const EXPERIMENTS = [
  {
    id: "aspirin",
    title: "Synthesis of Aspirin",
    course: "General Chemistry",
    type: "Synthesis",
    duration: "3 h",
    difficulty: "Intermediate",
    summary: "Acetylate salicylic acid with acetic anhydride under acid catalysis, then purify and test the product.",
    concept: "Esterification: the phenolic –OH of salicylic acid attacks acetic anhydride. An acid catalyst activates the anhydride. Unreacted salicylic acid gives a purple color with FeCl3 because it still has a free phenol.",
    reagents: [
      { name: "Salicylic acid", role: "Limiting reactant" },
      { name: "Acetic anhydride", role: "Acetylating agent (excess)" },
      { name: "Conc. H3PO4 or H2SO4", role: "Catalyst (a few drops)" },
      { name: "Ice-cold water", role: "Quench and crystallization" },
      { name: "1% FeCl3 solution", role: "Purity test" }
    ],
    hazards: [
      { level: "high", text: "Acetic anhydride is corrosive, a lachrymator, and flammable. Dispense only in the fume hood." },
      { level: "high", text: "Concentrated acids cause severe burns. Add dropwise and keep the bottle capped." },
      { level: "med", text: "Hot water bath. Use tongs or heat-resistant gloves when moving the flask." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves", "Fume hood"],
    checklist: [
      "Read the full procedure and mark the steps done in the hood",
      "Calculate the theoretical yield from your salicylic acid mass",
      "Prepare an ice bath before starting the reaction",
      "Weigh salicylic acid and record the exact mass",
      "Measure acetic anhydride in the fume hood",
      "Run the FeCl3 test on crude and purified product",
      "Dry the product completely before the final weighing",
      "Record the melting point and compare with the literature (about 135 °C)"
    ],
    preset: "aspirin"
  },
  {
    id: "cugly",
    title: "Copper(II) Glycinate Complex",
    course: "General Chemistry",
    type: "Synthesis",
    duration: "2.5 h",
    difficulty: "Beginner",
    summary: "Form a chelate complex between Cu2+ and glycine and compare the cis and trans isomers.",
    concept: "Glycine binds Cu2+ through both N and O, forming five-membered chelate rings. The cis isomer forms faster (kinetic product). Heating converts it to the more stable trans isomer (thermodynamic product).",
    reagents: [
      { name: "Copper(II) acetate monohydrate", role: "Cu2+ source" },
      { name: "Glycine", role: "Bidentate ligand (2 equiv.)" },
      { name: "Hot deionized water", role: "Solvent" },
      { name: "Ethanol", role: "Lowers solubility to precipitate product" }
    ],
    hazards: [
      { level: "med", text: "Copper salts are harmful if swallowed and toxic to aquatic life. Collect all copper waste separately." },
      { level: "med", text: "Hot plate and hot solutions. Never leave heating unattended." },
      { level: "med", text: "Ethanol is flammable. Keep it away from the hot plate surface." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves"],
    checklist: [
      "Calculate the 1 : 2 Cu : glycine mole ratio",
      "Dissolve copper acetate in hot water before adding glycine",
      "Cool slowly and note the color of the first precipitate",
      "Filter and wash with cold ethanol",
      "Split the product if you will convert part of it to the trans isomer",
      "Pour copper waste into the heavy-metal container",
      "Record the final mass and calculate the percent yield"
    ],
    preset: "cugly"
  },
  {
    id: "aunp",
    title: "Gold Nanoparticle Synthesis",
    course: "General Chemistry",
    type: "Nanomaterials",
    duration: "2 h",
    difficulty: "Intermediate",
    summary: "Reduce HAuCl4 with sodium citrate (Turkevich method) and follow the color change from yellow to ruby red.",
    concept: "Citrate reduces Au(III) to Au(0) and also caps the particles so they stay dispersed. The red color comes from localized surface plasmon resonance, which gives an absorption peak near 520 nm for small spherical particles.",
    reagents: [
      { name: "HAuCl4 solution", role: "Gold precursor" },
      { name: "Trisodium citrate solution", role: "Reducing and capping agent" },
      { name: "Deionized water", role: "Solvent (glassware must be very clean)" }
    ],
    hazards: [
      { level: "high", text: "HAuCl4 is corrosive and stains skin purple. Wear gloves and clean spills immediately." },
      { level: "med", text: "The solution is kept at a rolling boil. Watch for bumping and use a stir bar." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves"],
    checklist: [
      "Clean all glassware thoroughly and rinse with deionized water",
      "Bring the HAuCl4 solution to a full boil with stirring",
      "Add citrate quickly in one portion",
      "Record the color sequence and the time of each change",
      "Cool the dispersion before measuring UV-Vis",
      "Note the wavelength of maximum absorbance"
    ],
    preset: null
  },
  {
    id: "avogadro",
    title: "Measuring Avogadro's Number",
    course: "General Chemistry",
    type: "Physical",
    duration: "2 h",
    difficulty: "Beginner",
    summary: "Spread a stearic acid monolayer on water and estimate Avogadro's number from the film area.",
    concept: "Stearic acid forms a single molecular layer on water with the polar head down. From the film area and the cross-sectional area per molecule, you can count molecules and compare with the moles delivered.",
    reagents: [
      { name: "Stearic acid in hexane", role: "Film-forming solution" },
      { name: "Hexane", role: "Solvent for calibration" },
      { name: "Water in a large dish", role: "Subphase" }
    ],
    hazards: [
      { level: "high", text: "Hexane is highly flammable and a neurotoxin. Use only in a well-ventilated area or hood, away from flames." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves"],
    checklist: [
      "Calibrate the dropper: count drops per 1 mL of hexane",
      "Make sure the water surface is clean before each trial",
      "Add drops until the film no longer spreads",
      "Measure the film diameter carefully",
      "Repeat at least three trials and average",
      "Compare your result with 6.022 × 10^23 and discuss error sources"
    ],
    preset: null
  },
  {
    id: "chemilum",
    title: "Chemiluminescence of Luminol",
    course: "General Chemistry",
    type: "Analysis",
    duration: "1.5 h",
    difficulty: "Beginner",
    summary: "Oxidize luminol in basic solution and study how conditions change the light emission.",
    concept: "Luminol is oxidized to an excited-state aminophthalate. When it relaxes to the ground state it releases a photon (blue light, about 425 nm). Catalysts such as ferricyanide speed up the oxidation.",
    reagents: [
      { name: "Luminol", role: "Chemiluminescent compound" },
      { name: "NaOH solution", role: "Base" },
      { name: "Hydrogen peroxide (3%)", role: "Oxidant" },
      { name: "Potassium ferricyanide", role: "Catalyst" }
    ],
    hazards: [
      { level: "high", text: "NaOH is corrosive to skin and eyes." },
      { level: "med", text: "Hydrogen peroxide is an oxidizer. Keep it away from organic materials." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves"],
    checklist: [
      "Prepare solutions A (luminol + base) and B (oxidant + catalyst)",
      "Plan which variable you will change (concentration, temperature, catalyst)",
      "Darken the room before mixing",
      "Record brightness and duration for each condition",
      "Neutralize basic waste before disposal"
    ],
    preset: null
  },
  {
    id: "tlc",
    title: "TLC and UV-Vis Analysis",
    course: "General Chemistry",
    type: "Analysis",
    duration: "2 h",
    difficulty: "Beginner",
    summary: "Separate a mixture by thin-layer chromatography and confirm the components by UV-Vis spectroscopy.",
    concept: "Compounds move up the TLC plate at different rates depending on their polarity relative to the eluent. Rf = distance moved by spot ÷ distance moved by solvent front.",
    reagents: [
      { name: "Silica TLC plates", role: "Stationary phase" },
      { name: "Eluent (e.g. hexane / ethyl acetate)", role: "Mobile phase" },
      { name: "Sample solutions", role: "Analytes" }
    ],
    hazards: [
      { level: "med", text: "Organic eluents are flammable. Keep the developing chamber covered and away from heat." },
      { level: "med", text: "UV lamp can damage eyes. Never look directly into the lamp." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves"],
    checklist: [
      "Draw the baseline in pencil, not pen",
      "Keep spots small and above the solvent level",
      "Saturate the chamber before developing",
      "Mark the solvent front immediately after removing the plate",
      "Calculate Rf for each spot",
      "Blank the UV-Vis with the same solvent as your sample"
    ],
    preset: null
  },
  {
    id: "bromohydrin",
    title: "Bromohydrin Formation with NBS",
    course: "Organic Chemistry",
    type: "Synthesis",
    duration: "4 h",
    difficulty: "Advanced",
    summary: "Convert 1-methylcyclohexene to a bromohydrin with NBS in aqueous solvent, then purify by column chromatography.",
    concept: "NBS provides Br+ which forms a bromonium ion with the alkene. Water attacks the more substituted carbon (Markovnikov) from the opposite face (anti addition), giving 2-bromo-1-methylcyclohexan-1-ol.",
    reagents: [
      { name: "1-Methylcyclohexene", role: "Alkene substrate" },
      { name: "N-Bromosuccinimide (NBS)", role: "Electrophilic bromine source" },
      { name: "Water / organic co-solvent", role: "Nucleophile and solvent" },
      { name: "Silica gel and eluent", role: "Column chromatography" }
    ],
    hazards: [
      { level: "high", text: "NBS is an irritant and oxidizer. Weigh quickly and store away from light." },
      { level: "high", text: "Organic solvents for the column are flammable. Work in the fume hood." },
      { level: "med", text: "Some co-solvents (e.g. DMSO) carry chemicals through skin. Change gloves if contaminated." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves", "Fume hood"],
    checklist: [
      "Draw the mechanism and predict the regio- and stereochemistry",
      "Calculate equivalents of NBS relative to the alkene",
      "Monitor the reaction by TLC",
      "Decide the eluent ratio for the column from TLC Rf values",
      "Combine pure fractions and remove solvent",
      "Prepare the NMR sample in deuterated solvent",
      "Record the mass and calculate the percent yield"
    ],
    preset: "bromohydrin"
  },
  {
    id: "nylon",
    title: "Nylon 6,10 Interfacial Polymerization",
    course: "General Chemistry",
    type: "Polymer",
    duration: "1 h",
    difficulty: "Beginner",
    summary: "Pull a continuous nylon rope from the interface between an aqueous diamine and an organic acid chloride.",
    concept: "Step-growth condensation: the amine attacks the acid chloride to form an amide bond and release HCl. NaOH in the aqueous layer neutralizes HCl so the amine stays reactive.",
    reagents: [
      { name: "Hexamethylenediamine + NaOH in water", role: "Aqueous phase" },
      { name: "Sebacoyl chloride in hexane", role: "Organic phase" }
    ],
    hazards: [
      { level: "high", text: "Sebacoyl chloride is corrosive and reacts with moisture to release HCl." },
      { level: "high", text: "Hexamethylenediamine and NaOH are corrosive." },
      { level: "high", text: "Hexane is highly flammable. No open flames." }
    ],
    ppe: ["Goggles", "Lab coat", "Nitrile gloves", "Fume hood"],
    checklist: [
      "Pour the organic layer gently down the side so the layers do not mix",
      "Grab the film at the center with tweezers",
      "Wind the rope slowly and steadily",
      "Rinse the nylon with water before touching it",
      "Dry and weigh the polymer"
    ],
    preset: "nylon"
  }
];
