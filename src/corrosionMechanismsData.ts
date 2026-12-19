export interface CorrosionMechanism {
  name: string;
  systems: string;
  description: string;
  differsFrom: string;
  imageUrl: string;
  imageLabel: string;
  imageSource: string;
  imageIsReal: boolean;
  imageFeatures: string[];
  caseContext: string;
  caseSourceLabel: string;
  caseSourceUrl: string;
}

export const corrosionMechanisms: CorrosionMechanism[] = [
  {
    name: "Uniform (general) corrosion",
    systems: "Ferrous and non-ferrous (carbon steel, copper, zinc, etc.)",
    description:
      "Uniform corrosion attacks the exposed metal surface relatively evenly, causing a fairly consistent loss of thickness over time. It is usually driven by a general electrochemical reaction between the metal and its environment (for example, steel rusting in moist air or acidic water). Because the damage is spread out, it is often the easiest form to predict by inspection, corrosion allowances, and corrosion-rate monitoring.",
    differsFrom:
      "Unlike localized forms (pitting/crevice), metal loss is broadly distributed rather than concentrated at small sites, so sudden penetration is less typical but overall section loss can be large.",
    imageUrl: "/mechanism-images/uniform-par1401-fig9.jpg",
    imageLabel:
      "NTSB/PAR-14/01, Figure 9 (PDF p. 33): External corrosion along longitudinal fracture, with boundary of visible corrosion indicated with arrows.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The corroded band follows the longitudinal rupture and covers a broad area rather than a single pinhole.",
      "Arrows mark the boundary of visible external corrosion, making the extent of general wall loss easy to see.",
      "The damage is on the outside of a buried steel gas-transmission pipe, where coating and cathodic-protection failures allow broad metal loss.",
    ],
    caseContext:
      "Columbia Gas Transmission Corporation pipeline rupture, Sissonville, West Virginia, December 11, 2012. NTSB/PAR-14/01 states that the 20-inch pipe ruptured in an area of heavy external corrosion along the bottom of the pipe. The probable cause was external corrosion due to deteriorated coating and ineffective cathodic protection, compounded by the pipeline not being inspected or tested after 1988.",
    caseSourceLabel: "NTSB/PAR-14/01 — Columbia Gas Transmission pipeline rupture, Sissonville, WV",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR1401.pdf",
  },
  {
    name: "Galvanic corrosion",
    systems: "Ferrous and non-ferrous (dissimilar-metal couples, e.g., carbon steel/stainless, Al/Cu, Zn/steel)",
    description:
      "Galvanic corrosion occurs when two dissimilar metals are electrically connected in an electrolyte. The less noble (more anodic) metal corrodes faster, while the more noble (more cathodic) metal is protected. The driving force is the potential difference between the metals; current flows through the electrolyte and the metallic contact. Area ratio matters: a small anode connected to a large cathode can suffer very rapid attack.",
    differsFrom:
      "It requires an electrical couple of different metals (or different phases) in the same electrolyte; unlike uniform corrosion, attack is concentrated on the anodic member of the couple.",
    imageUrl: "/mechanism-images/galvanic-par7203-fig5.jpg",
    imageLabel:
      "NTSB/PAR-72/03, Figure 5 (PDF p. 15): Broken galvanized steel gas service-line connection at the 6-inch gas main.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The failure is localized at the threaded service-line connection, not spread uniformly along the gas main.",
      "The figure identifies the zinc-coated (galvanized) service line, elbow, nipple, coupling, and saddle connection where dissimilar surfaces and moisture were present.",
      "The report's metallurgical examination found a brittle cleavage fracture consistent with hydrogen uptake from the zinc/iron galvanic cell.",
    ],
    caseContext:
      "Lone Star Gas Company explosion and fire, North Richland Hills, Texas, October 4, 1971. NTSB/PAR-72/03 concluded that metallic zinc coating adjacent to iron and exposed to water and oxygen formed a galvanic cell that released hydrogen at the iron surface; the absorbed hydrogen reduced notched tensile strength and ductility. The failed service-line connection released gas that ignited under the houses.",
    caseSourceLabel: "NTSB/PAR-72/03 — Lone Star Gas Company, North Richland Hills, TX",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR7203.pdf",
  },
  {
    name: "Pitting corrosion",
    systems: "Ferrous and non-ferrous (stainless steels, aluminum, copper alloys, carbon steel)",
    description:
      "Pitting is highly localized corrosion that creates small pits or cavities while the surrounding surface may show little damage. It often starts where a passive film breaks down locally (e.g., due to chlorides, deposits, or surface defects). Pits can grow deep and act as stress concentrators, making them dangerous even when total metal loss is small. Pitting is commonly assessed by pit depth, density, and growth rate.",
    differsFrom:
      "Unlike uniform corrosion, attack is focused at discrete points and can penetrate quickly. Unlike crevice corrosion, it can initiate on freely exposed surfaces where the passive film fails locally.",
    imageUrl: "/mechanism-images/pitting-par0301-fig8.jpg",
    imageLabel:
      "NTSB/PAR-03/01, Figure 8 (PDF p. 22): Corrosion pitting on inside of pipe near rupture site.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "Localized pit cavities are visible on the internal pipe surface near the rupture instead of even wall loss over the whole area.",
      "Pit mouths and undercut edges stand out against surrounding metal that is comparatively less attacked.",
      "The pits occurred at a low point where liquids could accumulate, explaining why attack concentrated at discrete sites.",
    ],
    caseContext:
      "El Paso Natural Gas pipeline rupture and fire near Carlsbad, New Mexico, August 19, 2000. NTSB/PAR-03/01 found that the 30-inch line failed after severe internal corrosion substantially reduced wall thickness. The report describes interconnecting pits with striations and undercutting; the probable cause was El Paso's inadequate internal corrosion control program.",
    caseSourceLabel: "NTSB/PAR-03/01 — Natural gas pipeline rupture and fire near Carlsbad, NM",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR0301.pdf",
  },
  {
    name: "Crevice corrosion",
    systems: "Ferrous and non-ferrous (stainless steels, nickel alloys, aluminum, titanium in some conditions)",
    description:
      "Crevice corrosion develops in shielded gaps where stagnant solution becomes different from the bulk environment — under gaskets, flanges, lap joints, deposits, or fasteners. Oxygen depletion inside the crevice, followed by acidification and chloride concentration, breaks down passivity and accelerates local attack. The crevice anode is driven by the larger cathodic area outside the crevice.",
    differsFrom:
      "It is driven by occluded/stagnant geometry. Unlike pitting, initiation is tied to a physical crevice or deposit; unlike galvanic corrosion, it does not require dissimilar metals.",
    imageUrl: "/mechanism-images/crevice-par9802-fig7.jpg",
    imageLabel:
      "NTSB/PAR-98/02, Figure 7 (PDF p. 18): Disbonded tape coating on 8-inch pipe extracted at accident site; arrows show the disbonded area under the tape.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The tape coating is lifted/disbonded from the pipe, forming the occluded, shielded interface where stagnant water and soil can collect.",
      "Arrows identify the disbonded area under the tape, which is the crevice-like geometry relevant to local attack.",
      "Nearby coated pipe shows why damage can be concentrated under the gap while the surrounding surface appears protected.",
    ],
    caseContext:
      "Koch Pipeline butane rupture and fire, Lively, Texas, August 24, 1996. NTSB/PAR-98/02 concluded that disbonded tape coating created locally shielded areas that prevented cathodic-protection current from reaching the pipe, and that stress cracks and disbonded tape coating created areas where microbial corrosion could potentially occur. This is a confirmed pipeline failure photo showing crevice-like shielding; the report did not isolate laboratory crevice corrosion as the sole mechanism.",
    caseSourceLabel: "NTSB/PAR-98/02 — Pipeline rupture, liquid butane release, and fire, Lively, TX",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR9802.pdf",
  },
  {
    name: "Stress corrosion cracking (SCC)",
    systems: "Ferrous and non-ferrous (austenitic SS/chlorides, carbon steel/caustics or carbonates, brass/ammonia, high-strength Al alloys)",
    description:
      "SCC is cracking caused by the combined action of tensile stress (applied or residual) and a specific corrosive environment on a susceptible material. Cracks may be intergranular or transgranular and can propagate with little visible general corrosion. Because it needs the three-part combination of susceptible material + tensile stress + specific environment, removing any one factor can prevent SCC.",
    differsFrom:
      "Unlike pitting/crevice corrosion, the main damage is cracking rather than metal-loss cavities. Unlike pure mechanical cracking, corrosion chemistry is essential; unlike corrosion fatigue, cyclic loading is not required.",
    imageUrl: "/mechanism-images/scc-par1201-fig15.jpg",
    imageLabel:
      "NTSB/PAR-12/01, Figure 15 (PDF p. 43): Transverse section through the top of the fracture showing multiple parallel cracks emanating from corrosion pits on the outside surface.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "Multiple parallel crack paths originate at corrosion pits on the outside pipe surface.",
      "Cracks extend inward from the external surface, showing that coating disbondment and outside-surface corrosion initiated the damage.",
      "The pattern is crack-like and branched/parallel rather than simple uniform wall thinning or isolated pits.",
    ],
    caseContext:
      "Enbridge Line 6B crude-oil pipeline rupture and release, Marshall, Michigan, July 25, 2010. NTSB/PAR-12/01 found corrosion fatigue cracks that grew and coalesced from crack and corrosion defects under disbonded polyethylene tape coating. The report notes the crack features were consistent with corrosion fatigue or near-neutral pH SCC; this figure is the report's transverse section documenting cracks emanating from outside-surface corrosion pits.",
    caseSourceLabel: "NTSB/PAR-12/01 — Enbridge Line 6B rupture and release, Marshall, MI",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR1201.pdf",
  },
  {
    name: "Hydrogen embrittlement / hydrogen-induced cracking (HIC)",
    systems: "Mainly high-strength ferrous alloys; also titanium, nickel alloys, and some other metals",
    description:
      "Hydrogen embrittlement occurs when atomic hydrogen enters metal and reduces ductility/toughness, causing cracking or sudden brittle failure under stress. Hydrogen can come from corrosion reactions, cathodic protection, pickling, welding, sour (H2S) service, or high-pressure hydrogen. Damage may appear as blistering, hydrogen-induced cracking (HIC), sulfide stress cracking (SSC), or delayed brittle fracture.",
    differsFrom:
      "The primary agent is hydrogen inside the metal, not wall-loss corrosion. Unlike SCC, some forms can occur with little anodic dissolution; unlike overload fracture, failure can happen below normal yield strength after hydrogen uptake.",
    imageUrl: "/mechanism-images/hic-pir22002-fig6.jpg",
    imageLabel:
      "NTSB/PIR-22/02, Figure 6 (PDF p. 20): East face of the fracture origin from the Enbridge Line 15 rupture.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The fracture-origin face shows the initiation area near the external surface, where the report found hydrogen-related damage.",
      "Scanning electron microscopy revealed intergranular fracture features produced by localized hydrogen embrittlement.",
      "The damage is a brittle crack path at the origin, not general external thinning or a simple surface pit.",
    ],
    caseContext:
      "Enbridge Line 15 natural-gas pipeline rupture and fire, Danville, Kentucky, August 1, 2019. NTSB/PIR-22/02 determined that a pre-existing hard spot, degraded coating, and ineffective cathodic protection after a 2014 flow reversal resulted in hydrogen-induced cracking at the outer surface and subsequent failure. The report says the flow reversal increased external corrosion and hydrogen evolution.",
    caseSourceLabel: "NTSB/PIR-22/02 — Enbridge Line 15 rupture and fire, Danville, KY",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PIR22002.pdf",
  },
  {
    name: "CO2 corrosion (sweet corrosion)",
    systems: "Primarily carbon and low-alloy steels in oil/gas production and pipelines",
    description:
      "CO2 corrosion happens when carbon dioxide dissolves in water to form carbonic acid, which lowers pH and promotes electrochemical attack on steel. It can appear as uniform thinning or localized mesa/pitting attack depending on temperature, CO2 partial pressure, flow, pH, and protective iron carbonate (FeCO3) scale formation. It is a major internal-corrosion mechanism in wet gas and oil production systems.",
    differsFrom:
      "It is driven by dissolved CO2/carbonic acid (sweet service), not by H2S. Compared with MIC or erosion-corrosion, the dominant driver is CO2-water chemistry; flow and scale stability control whether damage is uniform or localized.",
    imageUrl: "/mechanism-images/co2-par0301-fig9.jpg",
    imageLabel:
      "NTSB/PAR-03/01, Figure 9 (PDF p. 22): Microscopic view of corrosion pit showing striations.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The magnified pit shows striations/steps that record how the localized cavity advanced.",
      "Attack is concentrated in one pit rather than distributed evenly across the pipe wall.",
      "Pit morphology alone does not prove CO2 corrosion; the report tied this pipe's damage to several corrosive constituents including dissolved CO2.",
    ],
    caseContext:
      "El Paso Natural Gas pipeline rupture near Carlsbad, New Mexico, August 19, 2000. NTSB/PAR-03/01 explains that CO2 dissolves in water to form carbonic acid and concludes that corrosion at the rupture site was likely caused by a combination of microbes and moisture, chlorides, O2, CO2, and H2S. This microscopic pit is from that failed pipe; CO2 was a documented contributor, not an isolated laboratory CO2-corrosion case.",
    caseSourceLabel: "NTSB/PAR-03/01 — Natural gas pipeline rupture and fire near Carlsbad, NM",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR0301.pdf",
  },
  {
    name: "H2S corrosion (sour corrosion) and sulfide stress cracking",
    systems: "Carbon/low-alloy steels and some alloys in sour oil/gas service",
    description:
      "H2S corrosion occurs in wet environments containing hydrogen sulfide. H2S acidifies water and forms iron sulfide scales that can be partially protective or promote localized attack. More critically, sour service can generate atomic hydrogen and cause sulfide stress cracking (SSC) or HIC/SOHIC in susceptible steels. Material selection and hardness control (e.g., NACE/ISO 15156 practices) are central to managing sour-service risk.",
    differsFrom:
      "Unlike CO2 corrosion, the key species is H2S and sulfide films; the major consequence is often cracking/sulfide-related damage rather than only thickness loss. It overlaps with hydrogen embrittlement but is specifically tied to sour environments.",
    imageUrl: "/mechanism-images/co2-par0301-fig9.jpg",
    imageLabel:
      "NTSB/PAR-03/01, Figure 9 (PDF p. 22): Microscopic view of corrosion pit showing striations from the Carlsbad rupture pipe.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The image shows a deep localized pit with internal striations, consistent with aggressive localized internal corrosion.",
      "H2S was present in the transported gas; the report notes that dissolved H2S forms a weak acid and, with O2, can contribute to pitting.",
      "Visual pit morphology cannot separate H2S attack from CO2, chlorides, O2, or microbial effects without chemistry and operating data.",
    ],
    caseContext:
      "El Paso Natural Gas pipeline rupture near Carlsbad, New Mexico, August 19, 2000. NTSB/PAR-03/01 reports slam valves for high H2S and alarms for high CO2 on the system, and concludes that water plus contaminants including H2S and CO2 likely contributed to the internal corrosion and pitting that caused the rupture. H2S was a documented contributor in this real pipeline failure, not a standalone sour-service lab case.",
    caseSourceLabel: "NTSB/PAR-03/01 — Natural gas pipeline rupture and fire near Carlsbad, NM",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR0301.pdf",
  },
  {
    name: "Microbiologically influenced corrosion (MIC)",
    systems: "Ferrous and non-ferrous (carbon steel pipelines/tanks, stainless steels, copper alloys, etc.)",
    description:
      "MIC is corrosion influenced by microorganisms and their metabolic products. Biofilms can create local differential aeration cells, produce acids, generate sulfides (e.g., sulfate-reducing bacteria), or consume/alter corrosion products. MIC often appears as localized pitting/tubercles under deposits or biofilms in stagnant or low-flow water systems, pipelines, storage tanks, and cooling systems.",
    differsFrom:
      "The trigger is biological activity/biofilm chemistry, not just bulk fluid chemistry. It often looks like pitting/under-deposit corrosion, but root cause and control require microbiological assessment, cleaning, and biocide/flow management.",
    imageUrl: "/mechanism-images/mic-par0301-fig8.jpg",
    imageLabel:
      "NTSB/PAR-03/01, Figure 8 (PDF p. 22): Corrosion pitting on inside of pipe near rupture site — the pits showed features the report associated with microbial corrosion.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "Interconnecting localized pits, rather than uniform thinning, appear on the internal surface near the rupture.",
      "The report describes striations and undercutting at these pits as features often associated with microbial corrosion.",
      "Microbial involvement was inferred from morphology, corrosion-product chemistry, and sampled pit areas; visual appearance alone is not proof of MIC.",
    ],
    caseContext:
      "El Paso Natural Gas pipeline rupture near Carlsbad, New Mexico, August 19, 2000. NTSB/PAR-03/01 found that interconnecting pits at the rupture had striations and undercutting often associated with microbial corrosion, that all four tested microbe types were found in pit samples about 2,080 feet downstream, and that morphology and corrosion-product analysis suggested microbial activity contributed. The report says individual microbial contributions could not be estimated.",
    caseSourceLabel: "NTSB/PAR-03/01 — Natural gas pipeline rupture and fire near Carlsbad, NM",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAR0301.pdf",
  },
  {
    name: "Erosion-corrosion",
    systems: "Ferrous and non-ferrous (carbon steel, copper alloys, aluminum, stainless steels)",
    description:
      "Erosion-corrosion is accelerated damage caused by the combined action of corrosion and mechanical wear from moving fluid, droplets, or particles. High velocity, turbulence, impingement, and solids remove protective films and expose fresh metal, which then corrodes rapidly. It commonly affects elbows, reducers, pump impellers, exchanger inlets, and slurry lines, often showing directional grooves or horseshoe patterns.",
    differsFrom:
      "Unlike pure corrosion, mechanical flow/particle action is required; unlike pure erosion, chemical/electrochemical attack contributes. Damage pattern usually follows flow direction/turbulence rather than stagnant crevice geometry.",
    imageUrl: "/mechanism-images/erosion-pab1303-fig2.jpg",
    imageLabel:
      "NTSB/PAB-13/03, Figure 2 (PDF p. 7): External view of the hole in the bottom of the 34-inch-diameter oil pipeline.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The hole is localized on the bottom of the oil pipeline, directly below where the leaking water pipe was located.",
      "The outer surface deformed inward within about a 3-inch diameter, matching a localized impingement/erosion pattern.",
      "Small rocks and oil were found on the interior surface, supporting mechanical water-jet impingement at the damage site.",
    ],
    caseContext:
      "Enbridge crude-oil pipeline release near the Des Plaines River, Romeoville, Illinois, September 9, 2010. NTSB/PAB-13/03 determined the probable cause was erosion caused by water-jet impingement from a leaking 6-inch water pipe only 5 inches below the oil pipeline, with cathodic-protection currents interrupted by the improperly installed water pipe. The report established mechanical water-jet erosion in this pipeline failure; it is included here as the closest documented pipeline example of the erosion side of erosion-corrosion, not as an isolated electrochemical erosion-corrosion case.",
    caseSourceLabel: "NTSB/PAB-13/03 — Enbridge crude oil pipeline release, Romeoville, IL",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAB1303.pdf",
  },
  {
    name: "Intergranular corrosion",
    systems: "Ferrous and non-ferrous (sensitized stainless steels, aluminum alloys, nickel alloys)",
    description:
      "Intergranular corrosion attacks grain boundaries or adjacent zones, often because of sensitization (e.g., chromium carbide precipitation in stainless steel) or precipitate-free/solute-depleted regions. The grains themselves may remain relatively intact while boundaries dissolve, causing severe loss of strength and possible grain drop-out.",
    differsFrom:
      "Attack follows the microstructural grain boundary network rather than random pits or uniform thinning. It is often linked to heat treatment/welding history, unlike general corrosion.",
    imageUrl: "/mechanism-images/intergranular-pir2301-fig3.jpg",
    imageLabel:
      "NTSB/PIR-23/01, Figure 3 (PDF p. 7): Ejected pipe segment just after the rupture, showing longitudinal surface-breaking crack colonies.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "Colonies of longitudinal surface-breaking cracks are visible on the ejected 30-inch pipe segment.",
      "The NTSB examination found these cracks had propagated through the wall as intergranular cracking consistent with high-pH SCC.",
      "The crack colonies and through-wall propagation distinguish this from isolated pits or general wall thinning.",
    ],
    caseContext:
      "Kinder Morgan Line 2000 natural-gas pipeline rupture and explosion, Coolidge, Arizona, August 15, 2021. NTSB/PIR-23/01 states that the ejected pipe segment had colonies of longitudinal surface-breaking cracks that propagated through the wall as intergranular cracking consistent with high-pH SCC. The probable cause was tented tape wrap leading to SCC, a fracture at a longitudinal seam weld, and rupture. This is an intergranular SCC morphology from a real pipeline failure, not a generic stainless-steel IGC laboratory image.",
    caseSourceLabel: "NTSB/PIR-23/01 — Kinder Morgan pipeline explosion, Coolidge, AZ",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PIR2301.pdf",
  },
  {
    name: "Selective leaching (dealloying)",
    systems: "Mainly non-ferrous alloys (brass dezincification, bronze dealloying); also some other alloys",
    description:
      "Selective leaching removes one element preferentially from an alloy, leaving a porous, weakened residue enriched in the more noble element. Classic examples are dezincification of brass (loss of zinc) and graphitic corrosion of cast iron. The component may retain shape but lose strength and leak-tightness.",
    differsFrom:
      "Unlike uniform corrosion, one alloying element is removed preferentially; unlike pitting, damage can extend over broad areas while geometry appears unchanged. Composition/microstructure makes specific alloys susceptible.",
    imageUrl: "/mechanism-images/selective-leaching-pab1601-fig9.jpg",
    imageLabel:
      "NTSB/PAB-16/01, Figure 9 (PDF p. 11): SEM electron backscatter image of the gas-main fracture face showing graphitic corrosion.",
    imageSource: "NTSB public investigation report figure",
    imageIsReal: true,
    imageFeatures: [
      "The SEM image shows dark gray oxidized regions adjacent to the outer surface of the cast-iron fracture face.",
      "Graphitic corrosion leaves a graphite-rich network after iron is selectively oxidized, so the pipe can look intact while being weak and brittle.",
      "The damage is a microstructural/selective-leaching pattern, not a surface pit or a uniform rust layer.",
    ],
    caseContext:
      "Birmingham Public Housing gas explosion, Birmingham, Alabama, December 17, 2013. NTSB/PAB-16/01 states that the dark gray area on pipe segment A's fracture face adjacent to the outer surface indicated significant graphitic corrosion in the cast-iron gas main, reducing strength and making the pipe more brittle. Rock/root loading then cracked the corroded pipe. Graphitic corrosion is the classic cast-iron form of selective leaching.",
    caseSourceLabel: "NTSB/PAB-16/01 — Birmingham Public Housing gas explosion, Birmingham, AL",
    caseSourceUrl: "https://www.ntsb.gov/investigations/AccidentReports/Reports/PAB1601.pdf",
  },
];
