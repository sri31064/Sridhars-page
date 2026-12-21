export interface Article {
  title: string;
  url: string;
  topic: string;
  source: string;
  year: number;
  summary: string;
}

export interface WeeklySet {
  /** Week number on Sridhar's Page. Week 1 is the week of 23 November 2026. */
  week: number;
  articles: Article[];
}

export const ARTICLES_PER_WEEK = 5;

/**
 * One entry per week of Sridhar's Page, in order. Add a new set every Monday
 * with five new articles.
 *
 * If no suitable new articles can be found for a week, leave that week out.
 * The page will then repeat the latest published set and label the week as a
 * repeat, rather than silently wrapping around to older articles.
 */
export const weeklySets: WeeklySet[] = [
  {
    week: 1,
    articles: [
      {
        title:
          "High-throughput and data-driven machine learning techniques for discovering high-entropy alloys",
        url: "https://www.nature.com/articles/s43246-024-00487-3",
        topic: "New materials & alloys",
        source: "Communications Materials (Nature)",
        year: 2024,
        summary:
          "High-entropy alloys (HEAs) mix five or more principal elements, opening up a vast compositional space that cannot be explored by traditional trial-and-error methods. This open-access review surveys how the materials genome strategy — combining high-throughput synthesis, characterization, and computation — is accelerating the discovery of new HEAs with desirable properties. It covers combinatorial fabrication routes such as laser metal deposition, which can produce libraries of many alloy compositions in a single build, alongside high-throughput computational screening. The authors then examine data-driven machine learning models that link composition and structure to properties, allowing promising candidates to be predicted before they are made. The review closes with current challenges and future directions for machine-learning-guided alloy design.",
      },
      {
        title:
          "Corrosion challenges in petroleum refinery operations: Sources, mechanisms, mitigation, and future outlook",
        url: "https://link.springer.com/article/10.1016/j.jscs.2021.101370",
        topic: "Corrosion mechanisms",
        source: "Journal of Saudi Chemical Society",
        year: 2021,
        summary:
          "Corrosion is the leading cause of equipment degradation in petroleum refineries, costing the industry billions of dollars every year. This open-access review catalogues the main sources and mechanisms of refinery corrosion, from low-temperature electrochemical attack by acids and salts to high-temperature sulfidation and naphthenic acid corrosion. It links several real refinery accidents — including fires at the Golden Eagle, Richmond, and Chevron refineries — to corrosion failures, showing the safety consequences of inadequate control. Mitigation methods such as materials selection, cathodic protection, corrosion inhibitors, and metal coatings are compared. The authors also identify knowledge gaps and research directions, noting that processing increasingly acidic crudes will make refinery corrosion problems worse.",
      },
      {
        title:
          "Corrosion by Polythionic Acid in the Oil and Gas Sector: A Brief Overview",
        url: "https://www.mdpi.com/1996-1944/16/21/7043",
        topic: "Corrosion mechanisms",
        source: "Materials (MDPI)",
        year: 2023,
        summary:
          "Polythionic acid (PTA) corrosion is a damaging refinery mechanism that causes intergranular stress corrosion cracking of sensitized austenitic stainless steels and nickel-based alloys. This open-access review explains how PTA forms when sulfide scales on equipment react with moisture and oxygen, typically during shutdowns and turnarounds. It examines the origin, progression, and mechanism of the attack, and identifies the refinery components and operating factors most susceptible to it. Practical prevention strategies — such as alkaline washing, excluding air and moisture during idle periods, and proper material selection — are discussed. The paper is a useful guide for engineers who need to protect refinery equipment during shutdowns and safeguard long-term plant integrity.",
      },
      {
        title:
          "Probabilistic and Statistical Techniques to Study the Impact of Localized Corrosion Defects in Oil and Gas Pipelines: A Review",
        url: "https://www.mdpi.com/2075-4701/12/4/576",
        topic: "Pipeline integrity",
        source: "Metals (MDPI)",
        year: 2022,
        summary:
          "Localized corrosion defects are a major cause of leaks and ruptures in oil and gas pipelines, yet buried lines stretching hundreds of miles make every defect difficult to locate and size. This open-access review surveys the probabilistic and statistical methods used to assess the integrity of corroded pipelines under this uncertainty. It covers three main areas: statistical estimation of defect depths and corrosion growth rates, Bayesian updating of defect distributions as new inspection data arrives, and reliability-based estimation of failure probability and remaining life. The authors compare the strengths and limitations of these approaches for real integrity-management decisions. The review is a practical entry point to how pipeline operators turn imperfect inspection data into defensible fitness-for-service assessments.",
      },
      {
        title:
          "The Public Inquiry into the Piper Alpha Disaster (Cullen Report, Volume 1)",
        url: "https://www.hse.gov.uk/offshore/assets/docs/piper-alpha-public-inquiry-volume1.pdf",
        topic: "Incidents & safety",
        source: "UK Health and Safety Executive",
        year: 1990,
        summary:
          "On 6 July 1988 a gas leak and explosion destroyed the Piper Alpha offshore platform in the UK North Sea, killing 167 men — the deadliest disaster in offshore oil and gas history. Lord Cullen's public inquiry report, freely available from the UK Health and Safety Executive, reconstructs the initial condensate leak, the explosion, and the escalation as interconnected pipelines fed the fire. It exposes failures in the permit-to-work system, shift handovers, emergency training, and the operator's management of safety. The inquiry's recommendations transformed offshore regulation, replacing prescriptive rules with the safety-case regime. This volume remains essential reading on how organizational weaknesses can turn a small leak into a catastrophe.",
      },
    ],
  },
  {
    week: 2,
    articles: [
      {
        title:
          "Corrosion problems during oil and gas production and its mitigation",
        url: "https://link.springer.com/article/10.1186/2228-5547-4-35",
        topic: "Corrosion mechanisms",
        source: "International Journal of Industrial Chemistry",
        year: 2013,
        summary:
          "This open-access review gives a comprehensive account of the corrosion problems encountered during oil and gas production and how to mitigate them at low cost. It explains the chemistry of the main corroding agents — carbon dioxide (sweet corrosion), hydrogen sulfide (sour corrosion), oxygen, and organic acids — and the electrochemical mechanisms behind each. The various forms of attack, including mesa attack, pitting, and hydrogen embrittlement of drill pipe, are classified by appearance, mechanism, and industry section. Factors such as temperature, pressure, flow velocity, and water chemistry that govern each corrosion type are presented. The paper concludes with practical mitigation measures available with current technology, making it a good foundation for production and pipeline engineers.",
      },
      {
        title:
          "Comprehensive review on fitness-for-service assessment of corroded pipelines — focus on model validation and industry applications",
        url: "https://doi.org/10.1016/j.jpse.2025.100362",
        topic: "Pipeline integrity",
        source: "Journal of Pipeline Science and Engineering",
        year: 2026,
        summary:
          "Fitness-for-service (FFS) assessment determines whether a corroded pipeline can safely continue operating at its working pressure. This open-access review compares more than 40 assessment codes, models, and techniques — including ASME B31G and its modifications — for estimating the remaining strength and serviceability of corroded pipelines. Drawing on over 50 years of research, it evaluates how model accuracy varies with defect geometry, material grade, and operating conditions, supported by experimental validation and field data. Particular attention is given to the joint API/ASME FFS standard and its practical use in industry. The authors identify knowledge gaps and research directions for improving the reliability of corrosion assessment in the oil, gas, petrochemical, and nuclear sectors.",
      },
      {
        title:
          "Analysis and prediction of pipeline corrosion defects based on data analytics of in-line inspection",
        url: "https://link.springer.com/article/10.1186/s43065-023-00081-w",
        topic: "Pipeline integrity",
        source: "Journal of Infrastructure Preservation and Resilience",
        year: 2023,
        summary:
          "In-line inspection (ILI) with magnetic flux leakage tools is the backbone of pipeline integrity management, but raw ILI data is often unmatched and imbalanced between inspection runs. This open-access study analyses three ILI datasets (2005, 2012, and 2016) from a 12-mile steel pipeline to evaluate its external corrosion defects. Statistical analysis reveals the distributions of corrosion depth and defect counts along the pipeline segments and girth welds. The authors address the difficulty of matching defects across inspections and building defect-growth models from poor-quality data. The work shows how data analytics can turn periodic inspection records into predictions of corrosion growth, supporting better repair and re-inspection planning.",
      },
      {
        title:
          "Investigation of Explosion and Fire at Buncefield Oil Terminal, 11 December 2005",
        url: "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/61860/InvestigationsandProsecutionsIncidentExplosionandFireatBuncefieldOilTerminal11December2005.pdf",
        topic: "Incidents & safety",
        source: "UK HSE / Major Incident Investigation Board",
        year: 2006,
        summary:
          "In the early hours of 11 December 2005, overfilling a petrol tank at the Buncefield oil storage depot released a large flammable vapour cloud that exploded with unexpected violence. The blast devastated nearby homes and businesses, and the resulting fire engulfed 23 large fuel storage tanks and burned for days; 43 people were injured, but fortunately none fatally. This free UK government report describes the incident, the Major Incident Investigation Board's findings, and its five key areas of concern, including tank design and operation, emergency preparedness, and land-use planning. It explains why the severity of the explosion was not anticipated by any prior major-hazard assessment of the site. The report is a landmark process-safety case study showing how loss of primary containment at a simple storage site can escalate into a major disaster.",
      },
      {
        title:
          "Advances in Nickel-Containing High-Entropy Alloys: From Fundamentals to Additive Manufacturing",
        url: "https://www.mdpi.com/1996-1944/17/15/3826",
        topic: "New materials & alloys",
        source: "Materials (MDPI)",
        year: 2024,
        summary:
          "Nickel-containing high-entropy alloys combine outstanding strength, ductility, and oxidation resistance, making them candidates for aerospace, automotive, and energy applications. This open-access review covers the fundamental principles of these multi-principal-element alloys and the strategies used to design them. It examines how composition and valence electron concentration control crystal structure, and how aluminium content governs the formation of protective oxide scales. Additive manufacturing of nickel-based high-entropy alloys is reviewed as a route to complex components with tailored microstructures. The authors outline potential industrial applications and the research challenges that must be solved to realize the full potential of these advanced materials.",
      },
    ],
  },
  {
    week: 3,
    articles: [
      {
        title:
          "Surface-engineered nanostructured high-entropy alloys for advanced electrocatalysis",
        url: "https://www.nature.com/articles/s43246-025-00838-8",
        topic: "New materials & alloys",
        source: "Communications Materials (Nature)",
        year: 2025,
        summary:
          "High-entropy alloys (HEAs) are promising electrocatalysts because their highly tunable compositions can be tailored for specific reactions. This open-access review argues that since catalysis happens at the surface, surface engineering is the key to getting the most from nanostructured HEAs. It surveys strategies such as composition regulation, phase engineering, dimensional control, heterogeneity design, and defect engineering for tuning surface properties. Examples span water electrolysis, carbon- and nitrogen-based conversions, and the conversion of small organic molecules. The authors close with the challenges and opportunities for using these surface-designed alloys in sustainable energy technologies.",
      },
      {
        title:
          "Flow-Assisted Corrosion and Nondestructive Testing of Multi-Medium Transmission Pipelines: A Review",
        url: "https://www.mdpi.com/1996-1944/19/11/2272",
        topic: "Pipeline integrity",
        source: "Materials (MDPI)",
        year: 2026,
        summary:
          "Multi-medium transmission pipelines carry multiphase fluids at high temperature and pressure, conditions that make flow-assisted corrosion a serious threat to structural integrity and operational safety. This open-access review explains how aqueous wetting, mass transfer, and flow-induced shear stress drive corrosion evolution. It analyses how hydrodynamics, medium chemistry, and material properties combine to accelerate deterioration. The authors then compare ultrasonic guided-wave, magnetic flux leakage, and eddy-current testing for detecting the resulting wall loss, setting out the advantages and limitations of each. They conclude by outlining how artificial intelligence, machine learning, and digital twins could support intelligent inspection and full-life-cycle integrity management.",
      },
      {
        title:
          "A novel stacking ensemble learner for predicting residual strength of corroded pipelines",
        url: "https://www.nature.com/articles/s41529-024-00508-z",
        topic: "Pipeline integrity",
        source: "npj Materials Degradation (Nature)",
        year: 2024,
        summary:
          "Estimating the residual strength of a corroded pipeline is essential for deciding whether it can keep operating safely. This open-access study applies stacking ensemble learning — combining several models — rather than optimising a single model, using a dataset of 453 cases. Seven base learners were paired with three meta-learners, and automated hyperparameter tuning was used to find the best configuration. The strongest model used k-nearest neighbours as the meta-learner and reached a coefficient of determination of 0.959, outperforming individual models and generalising better. The authors note that accuracy remains limited for low-strength pipelines because few such samples exist, and the work points to ensemble design as a practical route to better integrity assessment.",
      },
      {
        title:
          "Corrosion of Gaseous CO2 Pipelines in Carbon Capture, Utilization, and Storage (CCUS): A Mechanistic Review",
        url: "https://www.mdpi.com/1996-1073/19/12/2814",
        topic: "Corrosion mechanisms",
        source: "Energies (MDPI)",
        year: 2026,
        summary:
          "Carbon capture, utilisation, and storage depends on pipelines that transport gaseous CO2 efficiently, but corrosion of these lines threatens both safety and operating cost. This open-access review examines the mechanisms and characteristics of gaseous CO2 corrosion in pipeline transport. It explains how impurities, temperature, pressure, flow velocity, and water content act together to influence wall corrosion. Corrosion products and the protective measures available for CO2 pipeline systems are then reviewed. The authors identify future research needs, including the combined effect of multiple impurities, the role of evolving product films in mass transfer, and more economical anti-corrosion technologies.",
      },
      {
        title:
          "Equinor – Statfjord A – Investigation of incident involving fire and fumes in tank",
        url: "https://www.havtil.no/en/supervision/investigation-reports/2024/equinor--statfjord-a--investigation-of-incident-involving-fire-and-fumes-in-tank/",
        topic: "Incidents & safety",
        source: "Norwegian Ocean Industry Authority (Havtil)",
        year: 2024,
        summary:
          "On 17 April 2024 a fire and fumes were discovered in a tank on Equinor's Statfjord A platform during a scheduled turnaround, while the processing facility was shut down and emptied of hydrocarbons. This investigation report from the Norwegian Ocean Industry Authority (Havtil) sets out what happened and identifies serious regulatory breaches, leading to an order for Equinor. It examines the work being carried out in the tank, the barriers that should have prevented the incident, and the weaknesses in planning and risk assessment that allowed it to occur. The report is a recent case study in how maintenance and turnaround work on offshore installations can create unexpected fire hazards even when the plant is apparently drained and safe.",
      },
    ],
  },
  {
    week: 4,
    articles: [
      {
        title:
          "Review of Prediction of Stress Corrosion Cracking in Gas Pipelines Using Machine Learning",
        url: "https://www.mdpi.com/2075-1702/12/1/42",
        topic: "Pipeline integrity",
        source: "Machines (MDPI)",
        year: 2024,
        summary:
          "Stress corrosion cracking (SCC) is a difficult-to-detect threat to gas pipeline integrity because it depends on interacting material, environment, and stress factors. This open-access review surveys how machine-learning methods are being used to predict SCC and other pipeline defects from corrosion-monitoring data that are often nonlinear, noisy, and multidimensional. It compares data-driven modelling approaches used for intelligent corrosion prediction and control, highlighting where they can outperform traditional assessment methods. The paper also discusses the practical limits of current models, including data quality and the need for representative inspection records. It is a useful bridge between pipeline integrity management and modern data-driven risk assessment.",
      },
      {
        title:
          "A Phase-Field Regularized Cohesion Model for Hydrogen-Assisted Cracking",
        url: "https://www.mdpi.com/2079-6412/14/2/202",
        topic: "Corrosion mechanisms",
        source: "Coatings (MDPI)",
        year: 2024,
        summary:
          "Hydrogen-assisted cracking can cause premature failure of metals and structural damage in hydrogen-containing environments, a growing concern for energy infrastructure. This open-access paper proposes a phase-field regularized cohesion model (PF-CZM) to simulate hydrogen-assisted cracking. The model includes a hydrogen-enhanced decohesion mechanism that reduces the critical energy release rate, allowing damage initiation and crack progression to be represented in a coupled chemo-mechanical setting. By combining mechanical loading with hydrogen transport effects, it offers a way to study how cracks start and grow under hydrogen exposure. The work is relevant to pipelines, pressure equipment, and other components being evaluated for hydrogen service.",
      },
      {
        title:
          "Effect of Nb Content on the Microstructure and Impact Toughness of High-Strength Pipeline Steel",
        url: "https://www.mdpi.com/2075-4701/14/1/42",
        topic: "New materials & alloys",
        source: "Metals (MDPI)",
        year: 2024,
        summary:
          "High-strength pipeline steels must balance strength with toughness so they can resist cracking in demanding service conditions. This open-access study examines how niobium (Nb) content affects X80 pipeline steel produced by thermo-mechanically controlled rolling. Using microstructural and impact-toughness testing, the authors show that increasing Nb lowers the Ar3 transformation temperature and promotes lath bainitic ferrite while limiting granular bainite. The work also reports changes in austenite stability and the resulting martensite-austenite constituents that influence toughness. It gives practical metallurgical evidence for how alloy design and processing can be tuned for pipeline-grade steel performance.",
      },
      {
        title:
          "Enhancement resistance to microbiologically influenced stress corrosion of Cu-bearing steel against Bacillus cereus",
        url: "https://www.nature.com/articles/s41529-024-00452-y",
        topic: "Corrosion mechanisms",
        source: "npj Materials Degradation (Nature)",
        year: 2024,
        summary:
          "Microorganisms can drive local corrosion and stress corrosion cracking (SCC), creating serious service-safety risks for steel infrastructure. This open-access study investigates how varying copper content in pipeline steel affects resistance to microbiologically influenced corrosion and SCC caused by the nitrate-reducing bacterium Bacillus cereus. Copper is known to add antibacterial behaviour and can reduce vulnerability to hydrogen embrittlement, but too little or too much may not give the best result. The authors compare Cu-modified steels to identify the composition that gives the strongest combined resistance to microbial attack and SCC. The findings provide a materials-design perspective for steels used in microbially active environments.",
      },
      {
        title:
          "Equinor – Mongstad – investigation of fire",
        url: "https://www.havtil.no/en/supervision/investigation-reports/2023/equinor--mongstad--investigation-of-fire/",
        topic: "Incidents & safety",
        source: "Norwegian Ocean Industry Authority (Havtil)",
        year: 2023,
        summary:
          "A fire broke out at Equinor's Mongstad refinery after a leak from a thermowell flange on a pipe carrying a mix of naphtha and hydrogen at about 520 C, which auto-ignited on contact with air. This Havtil investigation report states that no one was injured, but several process plants were shut down for nearly three weeks with substantial production loss. The fire occurred in an area not normally occupied; the report notes that a person in the area could have been exposed to fatally high heat radiation. As a public investigation report, it provides concrete lessons on high-temperature hydrocarbon/hydrogen leak scenarios, equipment integrity, and the consequences of flange failures at major process plants.",
      },
    ],
  },
  {
    week: 5,
    articles: [
      {
        title:
          "Aqueous corrosion of additively manufactured multi principal element alloys: a critical review",
        url: "https://www.nature.com/articles/s41529-025-00701-8",
        topic: "New materials & alloys",
        source: "npj Materials Degradation (Nature)",
        year: 2025,
        summary:
          "Multi-principal element alloys (MPEAs), including high-entropy alloys, are attractive for harsh service because their compositions can be tuned for strength and corrosion resistance. This open-access review focuses on how additive manufacturing changes that corrosion performance by altering grain size, phase distribution, and local nano-chemistry. It compares laser powder bed fusion, directed energy deposition, and electron beam melting, showing where as-built microstructures help or harm aqueous corrosion resistance. The authors summarise results across different corrosive environments and highlight the role of defects, segregation, and post-processing. It is a useful guide for judging when 3D-printed advanced alloys are ready for corrosion-critical applications.",
      },
      {
        title:
          "Corrosion and Environment-Assisted Degradation of Natural Gas Pipeline Steels: A Mechanism-Based Taxonomy, Critical Evidence Synthesis and Conceptual Integrity Assessment",
        url: "https://www.mdpi.com/2075-4701/16/12/1406",
        topic: "Corrosion mechanisms",
        source: "Metals (MDPI)",
        year: 2026,
        summary:
          "Natural gas pipeline steels can fail through several overlapping corrosion and cracking mechanisms, and the evidence is not always easy to interpret. This open-access critical review compares field, laboratory, and modelling studies across soil corrosion, coating shielding, cathodic protection, AC/DC interference, wet CO2/H2S corrosion, microbiologically influenced corrosion, and hydrogen-assisted cracking. It highlights recurring diagnostic traps, such as assuming stronger cathodic polarization always reduces damage or that microbial abundance alone proves a corrosion mechanism. The authors organise the evidence into a mechanism-based taxonomy and a conceptual integrity-assessment flowchart. The result is a practical framework for more defensible pipeline damage diagnosis and integrity decisions.",
      },
      {
        title:
          "Internal Corrosion of Supercritical CO2 Pipelines: Integrated Influencing Factors, Mitigation Strategies, and Future Perspectives",
        url: "https://www.mdpi.com/2076-3417/16/10/4943",
        topic: "Corrosion mechanisms",
        source: "Applied Sciences (MDPI)",
        year: 2026,
        summary:
          "Carbon capture and storage (CCS) systems depend on pipelines that can move dense or supercritical CO2 safely over long distances. This open-access review examines why internal corrosion remains a major integrity concern, noting that corrosion accounts for about 45% of reported CO2 pipeline failures. It explains how impurities such as water, SOx, NOx, H2S, and O2 interact with temperature, pressure, and flow to drive corrosion in supercritical CO2 service. Mitigation options including material selection, dehydration, impurity control, and corrosion inhibitors are compared. The paper also sets out research gaps that need to be closed before CO2 pipeline transport can be scaled up with confidence.",
      },
      {
        title:
          "A Review of Eddy Current In-Line Inspection Technology for Oil and Gas Pipelines",
        url: "https://www.mdpi.com/2227-9717/14/2/247",
        topic: "Pipeline integrity",
        source: "Processes (MDPI)",
        year: 2026,
        summary:
          "In-line inspection tools are central to finding pipeline defects before they become leaks or ruptures. This open-access review explains the principles of eddy current testing (ECT) and compares five practical variants: conventional, multi-frequency, remote-field, pulsed, and array eddy current methods. It evaluates how each method detects defects, what its technical limits are, and where it fits alongside other inspection technologies. The authors pay particular attention to challenges such as lift-off effects, signal interpretation, and inspection of complex pipeline conditions. The review is a clear introduction to where eddy-current inspection can strengthen oil and gas pipeline integrity programmes.",
      },
      {
        title:
          "Equinor – Sleipner B – investigation of fire",
        url: "https://havtil.no/en/supervision/investigation-reports/2025/equinor--sleipner-b--investigation-of-fire/",
        topic: "Incidents & safety",
        source: "Norwegian Ocean Industry Authority (Havtil)",
        year: 2025,
        summary:
          "On 22 October 2024, a fire broke out in the high-voltage room of Equinor's Sleipner B offshore production platform while no personnel were on board. Havtil's investigation report describes how smoke alarms led to emergency response actions, shutdown and depressurisation, but also how attempts to restore power were followed by renewed smoke development. The direct cause was uncertain, though the most likely cause was assessed as an electrical fault in a variable speed drive. Havtil identified serious regulatory breaches, including deficient risk management, emergency handling, and facility-specific training, and issued Equinor with an order. It is a recent offshore case study in fire response, decision-making, and barrier management.",
      },
    ],
  },
];
