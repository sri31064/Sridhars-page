export interface StandardLink {
  /** Display designation, e.g. "API RP 571". */
  label: string;
  /** Official API webstore product code (verified against API's live catalog). */
  code: string;
}

export interface OisdLink {
  /** Display designation, e.g. "OISD-STD-130". */
  label: string;
  /** Official OISD page for the document or catalogue. */
  url: string;
}

export interface Standard {
  links: StandardLink[];
  description: string;
  /** Closest OISD subject matches (OISD has no one-to-one equivalent for every API document). */
  oisd: {
    links: OisdLink[];
    description: string;
  };
}

const OISD_CATALOGUE = "https://oisd.gov.in/oisd-standards";
const OISD_INCIDENT_GUIDE = "https://oisd.gov.in/incident-reporting-guidelines";

function oisd(label: string, url = OISD_CATALOGUE): OisdLink {
  return { label, url };
}

export function standardUrl(code: string): string {
  return `https://www.apiwebstore.org/standards/${code}`;
}

/**
 * API standards shown in the Resources panel, paired with the closest OISD
 * documents covering the same subject. Grouped entries keep every
 * designation individually clickable. All product codes were verified
 * against API's live catalogue; OISD designations against OISD's official
 * standards list.
 */
export const standards: Standard[] = [
  {
    links: [{ label: "API RP 571", code: "571" }],
    description:
      "Describes the damage mechanisms affecting fixed equipment in the refining industry, with guidance on susceptible materials, critical factors, inspection, and mitigation.",
    oisd: {
      links: [oisd("OISD-STD-128"), oisd("OISD-STD-130"), oisd("OISD-STD-134")],
      description:
        "OISD's equipment-inspection standards cover damage mechanisms, inspection methods, and acceptance criteria for refinery fixed equipment; STD 134 explicitly cites API RP 571.",
    },
  },
  {
    links: [{ label: "API RP 585", code: "585" }],
    description:
      "Provides guidance for investigating pressure equipment integrity incidents and failures so that root causes are identified and recurrence is prevented.",
    oisd: {
      links: [oisd("OISD incident reporting & investigation", OISD_INCIDENT_GUIDE)],
      description:
        "OISD's free onsite incident reporting and investigation procedure sets out first-information reports, internal investigation reports, and dissemination of lessons learned.",
    },
  },
  {
    links: [
      { label: "API RP 970", code: "970" },
      { label: "API RP 941", code: "941" },
      { label: "API TR 942-A", code: "942-A" },
    ],
    description:
      "Corrosion control documents (970), steels for hydrogen service at elevated temperatures and pressures — the Nelson curves for high-temperature hydrogen attack (941), and materials, fabrication, and repair of hydrogen reformer furnace outlet pigtails and manifolds (942-A).",
    oisd: {
      links: [oisd("OISD-STD-188"), oisd("OISD-STD-133")],
      description:
        "STD 188 covers corrosion monitoring and control for onshore and offshore pipelines, while STD 133 covers inspection of fired heaters such as refinery reformers.",
    },
  },
  {
    links: [
      { label: "API RP 1160", code: "1160" },
      { label: "API RP 1176", code: "1176" },
      { label: "API Bull 1178", code: "1178" },
    ],
    description:
      "Managing system integrity for hazardous liquid pipelines (1160), assessment and management of cracking in pipelines (1176), and integrity data management and integration (1178).",
    oisd: {
      links: [
        oisd("OISD-STD-141"),
        oisd("OISD-STD-226"),
        oisd("OISD-STD-188"),
        oisd("OISD-STD-233"),
        oisd(
          "OISD SOP: Standard operating procedure for integrity assessment of Petroleum and Natural Gas pipelines",
          "https://www.scribd.com/document/469335476/Oisd-Sop-Pipeline",
        ),
      ],
      description:
        "OISD's pipeline standards cover integrity management of cross-country liquid and gas pipelines, corrosion monitoring, and inspection of non-piggable onshore lines.",
    },
  },
  {
    links: [{ label: "API RP 580", code: "580" }],
    description:
      "Sets out the elements of a risk-based inspection (RBI) program for developing and implementing inspection plans based on the risk of equipment failure.",
    oisd: {
      links: [oisd("OISD-GDN-206"), oisd("OISD-STD-134")],
      description:
        "OISD's safety-management guideline and equipment-inspection standards call for risk-based maintenance and inspection programmes, with RBI considered when setting inspection intervals.",
    },
  },
  {
    links: [{ label: "API RP 581", code: "581" }],
    description:
      "Provides the quantitative risk-based inspection methodology for calculating probability and consequence of failure to prioritize inspection of pressure equipment.",
    oisd: {
      links: [oisd("OISD-STD-134"), oisd("OISD-STD-128")],
      description:
        "OISD inspection standards allow risk-based inspection to determine inspection scope and intervals for pressure equipment and piping, with API RP 580/581 referenced in STD 134.",
    },
  },
  {
    links: [{ label: "API STD 579-1 / ASME FFS-1", code: "579-1" }],
    description:
      "The joint API/ASME Fitness-For-Service standard for assessing flaws and damage in pressurized equipment to determine whether it can continue in service safely.",
    oisd: {
      links: [oisd("OISD-STD-129"), oisd("OISD-STD-128")],
      description:
        "OISD has no separate fitness-for-service code; remaining-life, thickness, and repair evaluations are addressed within its tank and pressure-vessel inspection standards.",
    },
  },
  {
    links: [{ label: "API 570", code: "570" }],
    description:
      "The piping inspection code covering in-service inspection, rating, repair, and alteration of metallic and fiberglass-reinforced plastic piping systems.",
    oisd: {
      links: [oisd("OISD-STD-130")],
      description:
        "STD 130 sets minimum in-service inspection requirements, frequencies, and acceptance criteria for piping systems in oil and gas installations.",
    },
  },
  {
    links: [{ label: "API 510", code: "510" }],
    description:
      "The pressure vessel inspection code covering in-service inspection, repair, alteration, and rerating of pressure vessels and pressure-relieving devices.",
    oisd: {
      links: [oisd("OISD-STD-128")],
      description:
        "STD 128 sets minimum inspection requirements, frequencies, and repair rules for unfired pressure vessels.",
    },
  },
  {
    links: [{ label: "API STD 653", code: "653" }],
    description:
      "Covers the inspection, repair, alteration, and reconstruction of aboveground storage tanks built to API 650 and its predecessor API 12C.",
    oisd: {
      links: [oisd("OISD-STD-129")],
      description:
        "STD 129 covers inspection, repair, and hydrotesting of atmospheric and low-pressure storage tanks, including tank-bottom and settlement checks.",
    },
  },
  {
    links: [{ label: "API RP 574", code: "574" }],
    description:
      "Describes inspection practices for piping system components — pipe, tubing, fittings, valves, and flanges — to supplement the API 570 piping inspection code.",
    oisd: {
      links: [oisd("OISD-STD-130")],
      description:
        "STD 130 details practical inspection methods for piping components, including visual inspection, ultrasonic thickness surveys, and inspection records.",
    },
  },
  {
    links: [{ label: "API STD 5L8", code: "5L8" }],
    description:
      "Recommended practices for the field inspection and testing of new line pipe, including inspector qualification, inspection methods, and evaluation of imperfections.",
    oisd: {
      links: [oisd("OISD-STD-141"), oisd("OISD-STD-226")],
      description:
        "OISD's cross-country pipeline standards include requirements for line pipe material, field inspection, and protective coatings.",
    },
  },
  {
    links: [{ label: "API RP 651", code: "651" }],
    description:
      "Guidance on cathodic protection of aboveground petroleum storage tank bottoms to control external corrosion of the soil-side surface.",
    oisd: {
      links: [oisd("OISD-STD-129"), oisd("OISD-STD-108")],
      description:
        "STD 129 includes cathodic-protection checks for storage tanks, and STD 108 covers oil storage and handling facilities.",
    },
  },
  {
    links: [
      { label: "API Spec 5L", code: "5L" },
      { label: "API RP 5L2", code: "5L2" },
      { label: "API RP 5L7", code: "5L7" },
      { label: "API RP 5L9", code: "5L9" },
    ],
    description:
      "The line pipe manufacturing specification (5L) together with recommended practices for internal coating for non-corrosive gas service (5L2), unprimed internal fusion-bonded epoxy coating (5L7), and external fusion-bonded epoxy coating (5L9) of line pipe.",
    oisd: {
      links: [oisd("OISD-STD-141"), oisd("OISD-STD-226"), oisd("OISD-STD-188")],
      description:
        "OISD's pipeline standards specify line pipe and coating requirements, with STD 188 covering corrosion control and coating surveillance.",
    },
  },
  {
    links: [{ label: "API RP 652", code: "652" }],
    description:
      "Guidance on selection, application, and maintenance of linings for the internal bottoms of aboveground petroleum storage tanks to control product-side corrosion.",
    oisd: {
      links: [oisd("OISD-STD-129"), oisd("OISD-STD-108")],
      description:
        "STD 129 includes inspection of internal tank linings and paintings, supported by STD 108's oil storage and handling requirements.",
    },
  },
];
