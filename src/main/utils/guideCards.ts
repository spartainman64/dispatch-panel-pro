// Content for the Guide Cards. Edit here to change wording; the screens just render this.

export type Question = {
  /** The exact words to say to the caller. */
  say: string;
  /** Extra note shown after the question, e.g. what to capture. */
  hint?: string;
};

/** Asked on every call, in this order, before choosing a service. */
export const ALL_CALLER_QUESTIONS: Question[] = [
  { say: "Where is your emergency?", hint: "Address or Location" },
  { say: "What is the number you are calling from?", hint: "Phone number or CIV callsign" },
  { say: "What is the emergency?" },
  { say: "What is your name?" },
];

export type ServiceId = "police" | "fire" | "medical";

export const SERVICES: { id: ServiceId; label: string; color: string }[] = [
  { id: "police", label: "POLICE", color: "#2563eb" },
  { id: "fire", label: "FIRE", color: "#dc2626" },
  { id: "medical", label: "MEDICAL", color: "#16a34a" },
];

/** A question with an optional jump to another card, e.g. "IF YES, Go to Bleeding". */
export type CardQuestion = Question & {
  /** Shown under the question when the answer is yes, e.g. "IF YES, Where?". */
  followUp?: string;
  /** Jump buttons to other cards (card titles or ids), e.g. "IF YES, Go to" Bleeding. */
  goTo?: { condition: string; links: string[]; suffix?: string };
};

/** The body of a guide card, in the same layout as the APCO-style reference cards. */
export type CardDetail = {
  /** Left column of the KEY QUESTIONS section. */
  keyQuestions: CardQuestion[];
  /** Optional right column of the KEY QUESTIONS section, e.g. "Indications of Shock". */
  sideList?: { title: string; items: string[] };
  /** DISPATCH section: one column per response level (e.g. "SIMULTANEOUS ALS/BLS", "BLS DISPATCH"). */
  dispatch: { title: string; items: string[] }[];
  /** Page 2: pre-arrival instructions, shown as paragraphs in one or two columns. */
  preArrival?: { title: string; columns: string[][] };
  /** Page 2: prompts for the call taker. */
  prompts?: string[];
  /** Page 2: small boxed reminder beside the prompts, e.g. air medical guidelines. */
  promptNote?: string;
};

/*
 * Inline text markup used in page-2 text:
 *   **bold**   *italic*   __underline__   {{Card Title}} or {{cardId|link text}} (jumps to that card)
 */

import { CARD_CONTENT } from "./guideCardContent";
import { INSTRUCTION_CONTENT } from "./guideInstructionContent";

/** A single-page pre-arrival instruction card (CPR, choking, airway control). */
export type InstructionContent = { useWhen: string; steps: string[]; prompt?: string; note?: string };

export type GuideCard = {
  id: string;
  /** Short CAD call nature code, e.g. "BRTHP". Instruction cards have none. */
  code?: string;
  title: string;
  /** One-line definition, shown as a hint on hover. */
  description: string;
  /** Instruction cards attached under this card (shown indented in yellow), e.g. CPR or choking steps. */
  instructions?: GuideCard[];
  /** Extra words the index search matches for this card (besides title, code and description). */
  keywords?: string[];
  /** The card's content. Cards without it open as "no content yet". */
  detail?: CardDetail;
  /** For instruction cards: numbered caller steps instead of the question/dispatch layout. */
  instruction?: InstructionContent;
};
/** `color` is a theme palette path (e.g. "error.main"), so it follows the selected theme. */
export type GuideCategory = { title: string; color: string; cards: GuideCard[] };

/** Index categories per service, built from the CAD call nature lists. */
export const INDEX_CATEGORIES: Record<ServiceId, GuideCategory[]> = {
  "police": [
    {
      "title": "Violent Crimes & Weapons",
      "color": "error.main",
      "cards": [
        {
          "id": "police-ASLT",
          "code": "ASLT",
          "title": "Assault",
          "description": "Assault or forced bodily injury by another party"
        },
        {
          "id": "police-FIGHT",
          "code": "FIGHT",
          "title": "Fight - In Progress",
          "description": "Physical altercation in progress"
        },
        {
          "id": "police-DISTV",
          "code": "DISTV",
          "title": "Disturbance - Violent",
          "description": "Disturbance occurring or just occurred resulting in assault or bodily injury"
        },
        {
          "id": "police-ARMP",
          "code": "ARMP",
          "title": "Armed Person",
          "description": "Person armed with a weapon"
        },
        {
          "id": "police-SHOTA",
          "code": "SHOTA",
          "title": "Active Shooter",
          "description": "Shooting with active threat still present"
        },
        {
          "id": "police-SHOTH",
          "code": "SHOTH",
          "title": "Shots Heard",
          "description": "Unconfirmed reports of shots fired"
        },
        {
          "id": "police-SHOTI",
          "code": "SHOTI",
          "title": "Shooting - Injuries",
          "description": "Shooting incident with injured party(ies) reported"
        },
        {
          "id": "police-STAB",
          "code": "STAB",
          "title": "Stabbing",
          "description": "Stabbing or cutting incident in progress or just occurred"
        },
        {
          "id": "police-ROBB",
          "code": "ROBB",
          "title": "Robbery - Business",
          "description": "Robbery of a commercial business in progress or just occurred"
        },
        {
          "id": "police-ROBC",
          "code": "ROBC",
          "title": "Robbery - Carjacking",
          "description": "Robbery of a vehicle by force in progress or just occurred"
        },
        {
          "id": "police-ROBP",
          "code": "ROBP",
          "title": "Robbery - Personal",
          "description": "Robbery of a person in progress or just occurred"
        },
        {
          "id": "police-HSTG",
          "code": "HSTG",
          "title": "Hostage Situation",
          "description": "Holding someone with force for personal gain"
        },
        {
          "id": "police-KDNP",
          "code": "KDNP",
          "title": "Kidnapping",
          "description": "Kidnapping of a person in progress or just occurred"
        },
        {
          "id": "police-ABDT",
          "code": "ABDT",
          "title": "Abduction",
          "description": "Abduction of child or person with guardianship by non-family member"
        },
        {
          "id": "police-BOMBS",
          "code": "BOMBS",
          "title": "Bomb Situation",
          "description": "Active bomb situation with confirmed explosives"
        },
        {
          "id": "police-BOMBT",
          "code": "BOMBT",
          "title": "Bomb Threat",
          "description": "Bomb threats made/reported"
        },
        {
          "id": "police-EXPL",
          "code": "EXPL",
          "title": "Explosion",
          "description": "Explosion reported"
        },
        {
          "id": "police-TERR",
          "code": "TERR",
          "title": "Terrorism",
          "description": "Incidents linked with terroristic activity reported"
        },
        {
          "id": "police-THRT",
          "code": "THRT",
          "title": "Threats / Harassment",
          "description": "Criminal threats or harassment in progress or just occurred"
        }
      ]
    },
    {
      "title": "Property & Other Crimes",
      "color": "warning.main",
      "cards": [
        {
          "id": "police-BURG",
          "code": "BURG",
          "title": "Burglary",
          "description": "Confirmed burglary of a business or residence"
        },
        {
          "id": "police-PBURG",
          "code": "PBURG",
          "title": "Possible Burglary",
          "description": "Unconfirmed reports of burglary in progress"
        },
        {
          "id": "police-GTA",
          "code": "GTA",
          "title": "Vehicle Theft",
          "description": "Robbery of a parked/stationary vehicle investigation"
        },
        {
          "id": "police-THEFT",
          "code": "THEFT",
          "title": "Theft / Larceny",
          "description": "Criminal theft or larceny in progress or just occurred"
        },
        {
          "id": "police-MSCHF",
          "code": "MSCHF",
          "title": "Criminal Mischief / Vandalism",
          "description": "Mischief or Vandalism in progress or just occurred"
        },
        {
          "id": "police-FRAUD",
          "code": "FRAUD",
          "title": "Fraud / Forgery",
          "description": "Fraud or Forgery investigation in progress or just occurred"
        },
        {
          "id": "police-IMPER",
          "code": "IMPER",
          "title": "Impersonation",
          "description": "Impersonation of govt official"
        },
        {
          "id": "police-RPROP",
          "code": "RPROP",
          "title": "Recovered Property",
          "description": "Recovered stolen property - return to owner"
        },
        {
          "id": "police-TRES",
          "code": "TRES",
          "title": "Trespassing",
          "description": "Report of a person criminally trespassing or keyholder would like person trespassed"
        },
        {
          "id": "police-UNWP",
          "code": "UNWP",
          "title": "Unwanted Person",
          "description": "Property keyholder would like a person removed"
        },
        {
          "id": "police-PCHCK",
          "code": "PCHCK",
          "title": "Property Check",
          "description": "Checking a property for suspicious activity or evidence of a crime"
        },
        {
          "id": "police-DRGF",
          "code": "DRGF",
          "title": "Drugs",
          "description": "Illegal drugs discovered/reported"
        },
        {
          "id": "police-LEWD",
          "code": "LEWD",
          "title": "Indecency / Lewdness",
          "description": "Indecent or Lewd behavior in progress or just occurred"
        },
        {
          "id": "police-ESCP",
          "code": "ESCP",
          "title": "Escape",
          "description": "Prisoner escaped from custody"
        },
        {
          "id": "police-ALRMC",
          "code": "ALRMC",
          "title": "Alarm - Commercial",
          "description": "Commercial building/burglary alarm"
        },
        {
          "id": "police-ALRMR",
          "code": "ALRMR",
          "title": "Alarm - Residential",
          "description": "Residential building/burglary alarm"
        },
        {
          "id": "police-ALRMS",
          "code": "ALRMS",
          "title": "Alarm - Silent",
          "description": "Silent alarm activated"
        },
        {
          "id": "police-ALRMV",
          "code": "ALRMV",
          "title": "Alarm - Vehicle",
          "description": "Vehicle theft alarm"
        }
      ]
    },
    {
      "title": "Persons & Disturbances",
      "color": "primary.main",
      "cards": [
        {
          "id": "police-DISTC",
          "code": "DISTC",
          "title": "Disturbance",
          "description": "Disturbance between two parties with no criminal behavior"
        },
        {
          "id": "police-DISTD",
          "code": "DISTD",
          "title": "Disturbance - Domestic",
          "description": "Disturbance between two household members"
        },
        {
          "id": "police-DISTO",
          "code": "DISTO",
          "title": "Disturbance - Other",
          "description": "Disturbance not meeting other Disturbance criteria"
        },
        {
          "id": "police-ABUS",
          "code": "ABUS",
          "title": "Abuse",
          "description": "Child, adult, or elderly abuse"
        },
        {
          "id": "police-ABDNT",
          "code": "ABDNT",
          "title": "Abandonment",
          "description": "Abandonment of child or person with guardianship"
        },
        {
          "id": "police-NGLT",
          "code": "NGLT",
          "title": "Neglect",
          "description": "Animal or person neglect by another party investigation"
        },
        {
          "id": "police-MTCOMP",
          "code": "MTCOMP",
          "title": "Mental Health",
          "description": "Person experiencing mental health emergency"
        },
        {
          "id": "police-SUIC",
          "code": "SUIC",
          "title": "Attempt Suicide",
          "description": "Active suicide attempt"
        },
        {
          "id": "police-MPC",
          "code": "MPC",
          "title": "Missing Person",
          "description": "Missing Person of critical individuals (children, those with illness)"
        },
        {
          "id": "police-WELC",
          "code": "WELC",
          "title": "Welfare Check",
          "description": "Check the welfare of a person"
        },
        {
          "id": "police-WANTP",
          "code": "WANTP",
          "title": "Wanted Person",
          "description": "Person with a warrant reported at a location"
        },
        {
          "id": "police-IMPP",
          "code": "IMPP",
          "title": "Impaired - Person",
          "description": "Person under the influence or otherwise impaired"
        },
        {
          "id": "police-SUSP",
          "code": "SUSP",
          "title": "Suspicious Activity - Person",
          "description": "Criminally suspicious activity by a person reported"
        },
        {
          "id": "police-SUSV",
          "code": "SUSV",
          "title": "Suspicious Activity - Vehicle",
          "description": "Criminally suspicious activity by a vehicle reported"
        },
        {
          "id": "police-DTHIN",
          "code": "DTHIN",
          "title": "Death Investigation",
          "description": "Investigation of dead body with no suspicious circumstances"
        },
        {
          "id": "police-DTHINH",
          "code": "DTHINH",
          "title": "Death Investigation - Homicide",
          "description": "Investigation of dead body with suspicious circumstances"
        },
        {
          "id": "police-ATLO",
          "code": "ATLO",
          "title": "Attempt to Locate",
          "description": "Attempt to locate car/person"
        }
      ]
    },
    {
      "title": "Traffic & Vehicles",
      "color": "info.main",
      "cards": [
        {
          "id": "police-TSTOP",
          "code": "TSTOP",
          "title": "Traffic Stop",
          "description": "Vehicle Traffic Stop by LEO"
        },
        {
          "id": "police-TVIO",
          "code": "TVIO",
          "title": "Traffic Violation / Complaint",
          "description": "Driver complaint or criminal violation reported"
        },
        {
          "id": "police-IMPD",
          "code": "IMPD",
          "title": "Impaired - Driver",
          "description": "Driver under the influence or otherwise impaired"
        },
        {
          "id": "police-RKDRV",
          "code": "RKDRV",
          "title": "Reckless Driver",
          "description": "Vehicle driving with no regard for public safety"
        },
        {
          "id": "police-RRAG",
          "code": "RRAG",
          "title": "Road Rage",
          "description": "2 or more drivers involved in an altercation in vehicles on a roadway"
        },
        {
          "id": "police-MVAI",
          "code": "MVAI",
          "title": "Motor Vehicle Accident - Injuries",
          "description": "A MVA with a patient complaining of injuries."
        },
        {
          "id": "police-MVANI",
          "code": "MVANI",
          "title": "Motor Vehicle Accident - No Injuries",
          "description": "Vehicle accident with no injuries reported"
        },
        {
          "id": "police-PURV",
          "code": "PURV",
          "title": "Pursuit - Vehicle",
          "description": "LEO chasing wanted suspect in a vehicle"
        },
        {
          "id": "police-PURF",
          "code": "PURF",
          "title": "Pursuit - Foot",
          "description": "LEO chasing wanted suspect on foot"
        },
        {
          "id": "police-PURM",
          "code": "PURM",
          "title": "Pursuit - Marine",
          "description": "LEO chasing wanted suspect in a boat or in water"
        },
        {
          "id": "police-ABVH",
          "code": "ABVH",
          "title": "Abandoned Vehicle",
          "description": "Illegally parked vehicle with no occupants"
        },
        {
          "id": "police-PARK",
          "code": "PARK",
          "title": "Parking Complaint",
          "description": "Illegally parked vehicle causing obstruction"
        },
        {
          "id": "police-STRTB",
          "code": "STRTB",
          "title": "Street Blockage",
          "description": "Object blocking lane of traffic or active roadway"
        },
        {
          "id": "police-TOW",
          "code": "TOW",
          "title": "Tow Request",
          "description": "Request for Tow by LEO"
        }
      ]
    },
    {
      "title": "Officer, Admin & Service",
      "color": "secondary.main",
      "cards": [
        {
          "id": "police-OFCE",
          "code": "OFCE",
          "title": "Officer Emergency",
          "description": "Officer down or requesting emergency assistance"
        },
        {
          "id": "police-OFCA",
          "code": "OFCA",
          "title": "Officer Assist",
          "description": "Assist an officer"
        },
        {
          "id": "police-ASTF",
          "code": "ASTF",
          "title": "Assist Agency - Fire/EMS",
          "description": "FD/EMS requesting LEO assistance"
        },
        {
          "id": "police-ASTO",
          "code": "ASTO",
          "title": "Assist Agency - Other",
          "description": "Other agency requesting LEO assistance"
        },
        {
          "id": "police-ASTT",
          "code": "ASTT",
          "title": "Assist Agency - Tow",
          "description": "Tow units requesting LEO assistance"
        },
        {
          "id": "police-OPRAT",
          "code": "OPRAT",
          "title": "Operation",
          "description": "Operation by LEO"
        },
        {
          "id": "police-MJRIN",
          "code": "MJRIN",
          "title": "Major Incident",
          "description": "MCI or other large incident"
        },
        {
          "id": "police-911HU",
          "code": "911HU",
          "title": "911 Hang-Up",
          "description": "Disconnected 911 call"
        },
        {
          "id": "police-ADMB",
          "code": "ADMB",
          "title": "Administrative - BOLO",
          "description": "Used to give dispatch BOLO information"
        },
        {
          "id": "police-ADMN",
          "code": "ADMN",
          "title": "Administrative - Other",
          "description": "Administrative message or duty"
        },
        {
          "id": "police-ADMNR",
          "code": "ADMNR",
          "title": "Administrative - Report",
          "description": "Used to store information for report"
        },
        {
          "id": "police-OCFS",
          "code": "OCFS",
          "title": "Other Call For Service",
          "description": "Other call not specified - details in MDT"
        },
        {
          "id": "police-MTNH",
          "code": "MTNH",
          "title": "Meet Complainant",
          "description": "Individual awaiting LEO to meet them to collect report"
        },
        {
          "id": "police-PUBSV",
          "code": "PUBSV",
          "title": "Public Service",
          "description": "Assisting a member of the public"
        },
        {
          "id": "police-ESCT",
          "code": "ESCT",
          "title": "Escort",
          "description": "Police Escort from one location to another"
        },
        {
          "id": "police-TRNSP",
          "code": "TRNSP",
          "title": "Transport",
          "description": "Transport of person to another location"
        },
        {
          "id": "police-INVST",
          "code": "INVST",
          "title": "Investigation",
          "description": "Misc. Investigation where specific call type criteria is not met"
        },
        {
          "id": "police-GUNI",
          "code": "GUNI",
          "title": "Firearm - Investigation",
          "description": "Misc. Investigation of a Firearm or Firearms activity"
        },
        {
          "id": "police-ANCV",
          "code": "ANCV",
          "title": "Animal Complaint / Violation",
          "description": "Loose/stray animals or other violations"
        },
        {
          "id": "police-NOISE",
          "code": "NOISE",
          "title": "Noise Complaint",
          "description": "Report Only - complaint of noise ordinance violations"
        },
        {
          "id": "police-PEDS",
          "code": "PEDS",
          "title": "Pedestrian Stop",
          "description": "Pedestrian stop by LEO"
        }
      ]
    }
  ],
  "fire": [
    {
      "title": "Fires",
      "color": "error.main",
      "cards": [
        {
          "id": "fire-APLFR",
          "code": "APLFR",
          "title": "Appliance Fire",
          "description": "Fire that is contained to one appliance."
        },
        {
          "id": "fire-BRSHFL",
          "code": "BRSHFL",
          "title": "Brush Fire - < 1 ACRE",
          "description": "Brush fire less than an acre."
        },
        {
          "id": "fire-BRSHFS",
          "code": "BRSHFS",
          "title": "Brush Fire - > 1 ACRE",
          "description": "Brush fire more than an acre."
        },
        {
          "id": "fire-MRNEFR",
          "code": "MRNEFR",
          "title": "Marine / Boat Fire",
          "description": "Fire on a marine vessel or an object in the water."
        },
        {
          "id": "fire-OTSDFT",
          "code": "OTSDFT",
          "title": "Trash Fire / Open Burning",
          "description": "Fire inside a dumpster or trash can."
        },
        {
          "id": "fire-STRFRCI",
          "code": "STRFRCI",
          "title": "Structure Fire - Commercial / Industrial",
          "description": "Structure fire in a commercial or industrial building."
        },
        {
          "id": "fire-STRFRHR",
          "code": "STRFRHR",
          "title": "Structure Fire - High Rise",
          "description": "Structure fire in a high rise (5+ floors)."
        },
        {
          "id": "fire-STRFRR",
          "code": "STRFRR",
          "title": "Structure Fire - Residential",
          "description": "Structure fire in a residential building."
        },
        {
          "id": "fire-TRNFR",
          "code": "TRNFR",
          "title": "Train Fire",
          "description": "Fire in a train car."
        },
        {
          "id": "fire-VFG",
          "code": "VFG",
          "title": "Vehicle Fire",
          "description": "Fire involving a vehicle less than 10' ft from structure."
        },
        {
          "id": "fire-HZMTF",
          "code": "HZMTF",
          "title": "HAZMAT - Fire",
          "description": "A hazardous material incident involving a fire."
        },
        {
          "id": "fire-FIREINV",
          "code": "FIREINV",
          "title": "Fire Investigation",
          "description": "Investigation after a fire incident."
        }
      ]
    },
    {
      "title": "Alarms & Investigations",
      "color": "warning.main",
      "cards": [
        {
          "id": "fire-FRALRMCI",
          "code": "FRALRMCI",
          "title": "Fire Alarm - Commercial / Industrial",
          "description": "Fire alarm in a commercial or industrial building."
        },
        {
          "id": "fire-FRALRMHR",
          "code": "FRALRMHR",
          "title": "Fire Alarm - High Rise",
          "description": "Fire alarm in a high rise (8+ floors)."
        },
        {
          "id": "fire-FRALRMR",
          "code": "FRALRMR",
          "title": "Fire Alarm - Residential",
          "description": "Fire alarm in a residential building."
        },
        {
          "id": "fire-COIN",
          "code": "COIN",
          "title": "CO Alarm w/ Symptoms",
          "description": "Carbon Monoxide alarm sounding with symptoms present."
        },
        {
          "id": "fire-CONI",
          "code": "CONI",
          "title": "CO Alarm w/o Symptoms",
          "description": "Carbon Monoxide alarm sounding with no symptoms present."
        },
        {
          "id": "fire-ODRINI",
          "code": "ODRINI",
          "title": "Odor Investigation Inside",
          "description": "Odor of smoke or other substance, excluding fuel or gas, inside of a building."
        },
        {
          "id": "fire-ODRINO",
          "code": "ODRINO",
          "title": "Odor Investigation Outside",
          "description": "Odor of smoke or other substance, excluding fuel or gas, outside."
        },
        {
          "id": "fire-SMKINI",
          "code": "SMKINI",
          "title": "Smoke Investigation - Indoors",
          "description": "Smoke investigation inside of a building."
        },
        {
          "id": "fire-SMKINO",
          "code": "SMKINO",
          "title": "Smoke Investigation - Outdoors",
          "description": "Smoke investigation from an outside source."
        }
      ]
    },
    {
      "title": "Rescue & Accidents",
      "color": "primary.main",
      "cards": [
        {
          "id": "fire-ENTRP",
          "code": "ENTRP",
          "title": "Extrication / Entrapment",
          "description": "Rescue of a trapped person."
        },
        {
          "id": "fire-STRCTCL",
          "code": "STRCTCL",
          "title": "Confined Space / Structure Collapse",
          "description": "Collapse of a structure or rescue of a patient in a confined space."
        },
        {
          "id": "fire-DBOX",
          "code": "DBOX",
          "title": "Sinking",
          "description": "Vehicle that is in the water and sinking with persons inside."
        },
        {
          "id": "fire-MVAE",
          "code": "MVAE",
          "title": "Motor Vehicle Accident - Entrapment",
          "description": "A MVA involving a patient who is trapped."
        },
        {
          "id": "fire-MVANI",
          "code": "MVANI",
          "title": "Motor Vehicle Accident - No Injuries",
          "description": "Vehicle accident with no injuries reported."
        },
        {
          "id": "fire-MRNEAC",
          "code": "MRNEAC",
          "title": "Marine Accident",
          "description": "An accident involving a marine vessel in the water."
        },
        {
          "id": "fire-SARM",
          "code": "SARM",
          "title": "Search & Rescue - Marine",
          "description": "Search and rescue of a person in a marine environment."
        },
        {
          "id": "fire-SARR",
          "code": "SARR",
          "title": "Search & Rescue - Rural",
          "description": "Search and rescue of a person in a rural environment."
        },
        {
          "id": "fire-SARU",
          "code": "SARU",
          "title": "Search & Rescue - Urban",
          "description": "Search and rescue of a person in an urban environment."
        },
        {
          "id": "fire-IACDNT",
          "code": "IACDNT",
          "title": "Industrial Accident",
          "description": "Factory or large scale incident including farm incidents."
        },
        {
          "id": "fire-DRAIL",
          "code": "DRAIL",
          "title": "Train Collision / Derailment",
          "description": "Train collision or derailment. excluding a train vs vehicle."
        },
        {
          "id": "fire-AIRCE",
          "code": "AIRCE",
          "title": "Aircraft Emergency",
          "description": "Aircraft crash or alert."
        },
        {
          "id": "fire-EXPLSN",
          "code": "EXPLSN",
          "title": "Explosion",
          "description": "Detonation of a device, or explosion from gas line or tank."
        }
      ]
    },
    {
      "title": "Hazards & Service",
      "color": "info.main",
      "cards": [
        {
          "id": "fire-GSLEAK",
          "code": "GSLEAK",
          "title": "Gas Leak / Odor",
          "description": "Confirmed gas leak or the smell of gas."
        },
        {
          "id": "fire-FUELSPL",
          "code": "FUELSPL",
          "title": "Fuel Spill",
          "description": "Confirmed fuel spill or the smell of fuel."
        },
        {
          "id": "fire-ELTRCHZ",
          "code": "ELTRCHZ",
          "title": "Electrical Hazard",
          "description": "Downed power lines, exposed wiring, sparking wires."
        },
        {
          "id": "fire-HZMTI",
          "code": "HZMTI",
          "title": "HAZMAT - Incident",
          "description": "A hazardous material incident."
        },
        {
          "id": "fire-WTRMNB",
          "code": "WTRMNB",
          "title": "Water Main Break",
          "description": "Water main that has broke."
        },
        {
          "id": "fire-CASTF",
          "code": "CASTF",
          "title": "Citizen Assist Fire",
          "description": "Assisting a member of the public."
        },
        {
          "id": "fire-CDENF",
          "code": "CDENF",
          "title": "Code Enforcement",
          "description": "Inspection of a building or enforcement of the fire code."
        },
        {
          "id": "fire-STBYP",
          "code": "STBYP",
          "title": "Standby",
          "description": "Standby of a police incident."
        },
        {
          "id": "fire-ADMN",
          "code": "ADMN",
          "title": "Administrative Message",
          "description": "Administrative Duty or Message"
        }
      ]
    }
  ],
  "medical": [
    {
      "title": "Medical Chief Complaint",
      "color": "primary.main",
      "cards": [
        {
          "id": "medical-ABDP",
          "code": "ABDP",
          "title": "Abdominal Pain / Problems",
          "description": "Complaint of abdominal pain or problems, that is atraumatic."
        },
        {
          "id": "medical-ALRGRC",
          "code": "ALRGRC",
          "title": "Allergic Reaction",
          "description": "Allergic reaction.",
          "instructions": [
            { "id": "medical-ALRGRC-EPIPEN", "title": "Epinephrine Auto-Injector", "description": "Suspected severe allergic reaction with airway symptoms or collapse." }
          ]
        },
        {
          "id": "medical-BCKPN",
          "code": "BCKPN",
          "title": "Back Pain",
          "description": "Complaint of back pain, that is not caused by a traumatic injury."
        },
        {
          "id": "medical-BRTHP",
          "code": "BRTHP",
          "title": "Breathing Problems",
          "description": "Person with difficulty breathing or low oxygen saturation.",
          "instructions": [
            { "id": "medical-BRTHP-CO", "title": "CO / Inhalation", "description": "Suspected carbon monoxide, smoke, gas, or toxic inhalation." }
          ]
        },
        {
          "id": "medical-CHSTPN",
          "code": "CHSTPN",
          "title": "Chest Pain",
          "description": "Complaint of chest pain, that is not caused by a traumatic injury.",
          "instructions": [
            { "id": "medical-CHSTPN-ASPIRIN", "title": "Aspirin Instructions", "description": "Alert adult with suspected cardiac chest pain not caused by injury." }
          ]
        },
        {
          "id": "medical-DIBTCP",
          "code": "DIBTCP",
          "title": "Diabetic Problems",
          "description": "Diabetic patient suffering from high or low glucose levels.",
          "instructions": [
            { "id": "medical-DIBTCP-LOWSUGAR", "title": "Low Blood Sugar Instructions", "description": "Suspected hypoglycemia in a conscious patient." }
          ]
        },
        {
          "id": "medical-HEDCHE",
          "code": "HEDCHE",
          "title": "Headache",
          "description": "Complaint of a headache, that is not caused by a traumatic injury."
        },
        {
          "id": "medical-HRTPLBM",
          "code": "HRTPLBM",
          "title": "Heart Problems / AICD",
          "description": "Complaint of racing heart, palpitations, or malfunctioning pacemaker."
        },
        {
          "id": "medical-SKPS",
          "code": "SKPS",
          "title": "Sick Person",
          "description": "Complaint of general sickness, including weakness, vomiting, flu, etc."
        },
        {
          "id": "medical-OVDSE",
          "code": "OVDSE",
          "title": "Overdose / Poisoning",
          "description": "Patient that took too much of a substance.",
          "instructions": [
            { "id": "medical-OVDSE-NALOXONE", "title": "Naloxone / Narcan Instructions", "description": "Suspected opioid overdose; dispatch immediately." }
          ]
        },
        {
          "id": "medical-PSYCH",
          "code": "PSYCH",
          "title": "Psychiatric Emergency",
          "description": "Patient that complains of psychiatric problems, this includes suicidal patients."
        },
        {
          "id": "medical-SEZUR",
          "code": "SEZUR",
          "title": "Seizures",
          "description": "Seizure like activity or convulsions."
        },
        {
          "id": "medical-STRKE",
          "code": "STRKE",
          "title": "Stroke / CVA",
          "description": "Complaint of stroke like symptoms."
        },
        {
          "id": "medical-UKNPB",
          "code": "UKNPB",
          "title": "Unknown Problem",
          "description": "Request for Fire/EMS with no chief complaint given."
        },
        {
          "id": "medical-MDCLALRM",
          "code": "MDCLALRM",
          "title": "Unknown Problem - Medical Alarm",
          "description": "Medical alarm push with no contact made."
        }
      ]
    },
    {
      "title": "Traumatic Injury",
      "color": "error.main",
      "cards": [
        {
          "id": "medical-ANMLB",
          "code": "ANMLB",
          "title": "Animal Bite",
          "description": "Attack caused by any animal."
        },
        {
          "id": "medical-ASLT",
          "code": "ASLT",
          "title": "Assault",
          "description": "Victim of an assault, battery, or domestic."
        },
        {
          "id": "medical-BLDNG",
          "code": "BLDNG",
          "title": "Bleeding",
          "description": "Internal or external bleeding.",
          "instructions": [
            { "id": "medical-BLDNG-AMPUTATION", "title": "Amputation / Severed Body Part Instructions", "description": "Traumatic loss of a finger, limb, or other body part." },
            { "id": "medical-BLDNG-WOUNDPACK", "title": "Wound Packing Instructions", "description": "Life-threatening bleeding where a tourniquet cannot be applied." },
            { "id": "medical-BLDNG-TOURNIQUET", "title": "Tourniquet Instructions", "description": "Life-threatening bleeding from an arm or leg; a commercial tourniquet is available." }
          ]
        },
        {
          "id": "medical-BRNS",
          "code": "BRNS",
          "title": "Burns",
          "description": "Those with a burn from any source.",
          "instructions": [
            { "id": "medical-BRNS-CHEMICAL", "title": "Chemical Exposure Instructions", "description": "Chemical contact with skin or eyes, or suspected toxic fumes." }
          ]
        },
        {
          "id": "medical-EYEIN",
          "code": "EYEIN",
          "title": "Eye Problems / Injuries",
          "description": "Complaint of a problem or injury to the eye.",
          "instructions": [
            { "id": "medical-EYEIN-EYEWASH", "title": "Eye Irrigation Instructions", "description": "Chemical splash in the eye, or loose dust/debris without penetrating injury." }
          ]
        },
        {
          "id": "medical-FAA",
          "code": "FAA",
          "title": "Falls",
          "description": "Any falls, regardless of distance."
        },
        {
          "id": "medical-GUNSHT",
          "code": "GUNSHT",
          "title": "Gunshot",
          "description": "Person shot with any type of firearm, including BB or Airsoft gun."
        },
        {
          "id": "medical-HTCDEX",
          "code": "HTCDEX",
          "title": "Heat / Cold Exposure",
          "description": "Exposure to heat or cold environments.",
          "instructions": [
            { "id": "medical-HTCDEX-FROSTBITE", "title": "Frostbite Instructions", "description": "Suspected freezing injury to fingers, toes, ears, or skin." },
            { "id": "medical-HTCDEX-HEATSTROKE", "title": "Heatstroke / Rapid Cooling Instructions", "description": "Suspected heatstroke: heat exposure with confusion, collapse, or seizure." },
            { "id": "medical-HTCDEX-HYPOTHERMIA", "title": "Hypothermia Instructions", "description": "Suspected dangerously low body temperature." }
          ]
        },
        {
          "id": "medical-MVAI",
          "code": "MVAI",
          "title": "Motor Vehicle Accident - Injuries",
          "description": "A MVA with a patient complaining of injuries."
        },
        {
          "id": "medical-STBNG",
          "code": "STBNG",
          "title": "Stabbing",
          "description": "A person that is assault with a sharp object."
        },
        {
          "id": "medical-TSZR",
          "code": "TSZR",
          "title": "Taser Injury",
          "description": "Taser evaluation or prong removal."
        },
        {
          "id": "medical-TRMTIC",
          "code": "TRMTIC",
          "title": "Traumatic Injuries",
          "description": "Any type of injury caused by a trauma to the body.",
          "instructions": [
            { "id": "medical-TRMTIC-OPENCHEST", "title": "Open Chest Wound Instructions", "description": "Penetrating or open injury to the chest." },
            { "id": "medical-TRMTIC-CRUSH", "title": "Entrapment / Crush Injury Instructions", "description": "Person trapped by a vehicle, machinery, debris, or heavy object." },
            { "id": "medical-TRMTIC-FRACTURE", "title": "Fractures / Dislocations", "description": "Suspected broken bone, joint dislocation, or severe sprain." }
          ]
        }
      ]
    },
    {
      "title": "Time / Life Critical",
      "color": "success.main",
      "cards": [
        {
          "id": "medical-CRA",
          "code": "CRA",
          "title": "Cardiac or Respiratory Arrest",
          "description": "Patient that is not conscious and not breathing.",
          "instructions": [
            {
              "id": "medical-CRA-ADULT",
              "title": "Adult CPR Instructions",
              "description": "Pre-arrival CPR instructions for an adult patient."
            },
            {
              "id": "medical-CRA-CHILD",
              "title": "Child CPR Instructions",
              "description": "Pre-arrival CPR instructions for a child patient."
            },
            {
              "id": "medical-CRA-INFANT",
              "title": "Infant CPR Instructions",
              "description": "Pre-arrival CPR instructions for an infant patient."
            },
            { "id": "medical-CRA-AED", "title": "AED Instructions", "description": "Patient is unresponsive and not breathing normally; an AED is available." }
          ]
        },
        {
          "id": "medical-CHKNG",
          "code": "CHKNG",
          "title": "Choking",
          "description": "Foreign body in the airway.",
          "instructions": [
            {
              "id": "medical-CHKNG-ADULT",
              "title": "Adult Choking Instructions",
              "description": "Pre-arrival choking instructions for an adult patient."
            },
            {
              "id": "medical-CHKNG-CHILD",
              "title": "Child Choking Instructions",
              "description": "Pre-arrival choking instructions for a child patient."
            },
            {
              "id": "medical-CHKNG-INFANT",
              "title": "Infant Choking Instructions",
              "description": "Pre-arrival choking instructions for an infant patient."
            }
          ]
        },
        {
          "id": "medical-DRWN",
          "code": "DRWN",
          "title": "Drowning",
          "description": "Person who is submerged or rescued from a body of water.",
          "instructions": [
            { "id": "medical-DRWN-DROWNCPR", "title": "Drowning CPR Instructions", "description": "Unresponsive person removed from water." }
          ]
        },
        {
          "id": "medical-ELTRCN",
          "code": "ELTRCN",
          "title": "Electrocution",
          "description": "Patient has suffered a shock from an electrical source."
        },
        {
          "id": "medical-PRGNC",
          "code": "PRGNC",
          "title": "Child Birth",
          "description": "Complaint of pregnancy complications, childbirth, or a miscarriage.",
          "instructions": [
            { "id": "medical-PRGNC-CHILDBIRTH", "title": "Emergency Childbirth Instructions", "description": "Birth is imminent before EMS arrival." },
            { "id": "medical-PRGNC-NEWBORN", "title": "Newborn Assessment / Resuscitation Instructions", "description": "Immediate assessment of a newly delivered baby." }
          ]
        },
        {
          "id": "medical-UNCON",
          "code": "UNCON",
          "title": "Unconscious / Fainting",
          "description": "Person who is unconscious or fainted.",
          "instructions": [
            {
              "id": "medical-UNCON-AIRWAY-NT",
              "title": "Airway Control (Non-Trauma)",
              "description": "Airway control instructions when no trauma is suspected."
            },
            {
              "id": "medical-UNCON-AIRWAY-T",
              "title": "Airway Control (Trauma)",
              "description": "Airway control instructions when trauma is suspected."
            }
          ]
        }
      ]
    },
    {
      "title": "Miscellaneous",
      "color": "warning.main",
      "cards": [
        {
          "id": "medical-FCLTTR",
          "code": "FCLTTR",
          "title": "Interfacility Transfer",
          "description": "A transfer from one hospital or skilled nursing facility to another."
        },
        {
          "id": "medical-LFTAST",
          "code": "LFTAST",
          "title": "Lift Assist",
          "description": "Lift assist, with no injuries or complaints."
        },
        {
          "id": "medical-MCI",
          "code": "MCI",
          "title": "Mass Casualty Incident",
          "description": "An incident with multiple casualties."
        }
      ]
    }
  ]
};

/** Looks a card up by id (including instruction cards), along with the category it sits in. */
export const findCard = (id: string): { card: GuideCard; category: GuideCategory; service: ServiceId } | null => {
  for (const service of Object.keys(INDEX_CATEGORIES) as ServiceId[]) {
    for (const category of INDEX_CATEGORIES[service]) {
      for (const card of category.cards) {
        if (card.id === id) return { card: withContent(card), category, service };
        const inner = card.instructions?.find((i) => i.id === id);
        if (inner) return { card: withContent(inner), category, service };
      }
    }
  }
  return null;
};

/**
 * Extra search words per card id. Add to these freely; the index search matches
 * them along with each card's title, code and description.
 */
export const CARD_KEYWORDS: Record<string, string[]> = {
  "medical-TRMTIC": ["trauma", "injury", "hurt", "fall", "fracture", "broken bone", "crush", "impaled", "wound", "accident"],
  "medical-BLDNG": ["blood", "hemorrhage", "laceration", "cut", "nosebleed", "bleeding out"],
  "medical-CRA": ["cpr", "not breathing", "no pulse", "cardiac arrest", "dead", "heart stopped", "aed"],
  "medical-CHKNG": ["choke", "choking", "airway blocked", "heimlich", "swallowed", "food stuck"],
  "medical-UNCON": ["passed out", "faint", "fainting", "unresponsive", "collapsed", "syncope"],
  "medical-DRWN": ["water", "pool", "submerged", "near drowning"],
};

export type SearchHit = { card: GuideCard; category: GuideCategory; service: ServiceId; parent?: GuideCard };

/** Searches every service's cards (and their instruction cards). Every word typed must match. */
export const searchCards = (query: string): SearchHit[] => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const hits: { hit: SearchHit; score: number }[] = [];
  const consider = (rawCard: GuideCard, category: GuideCategory, service: ServiceId, parent?: GuideCard) => {
    const card = withContent(rawCard);
    const title = card.title.toLowerCase();
    const extra = [card.code ?? "", card.description, ...(card.keywords ?? CARD_KEYWORDS[card.id] ?? [])]
      .join(" ")
      .toLowerCase();
    const hay = `${title} ${extra}`;
    if (!words.every((w) => hay.includes(w))) return;
    const score = words.reduce((n, w) => n + (title.startsWith(w) ? 0 : title.includes(w) ? 1 : 2), 0);
    hits.push({ hit: { card, category, service, parent }, score });
  };
  for (const service of Object.keys(INDEX_CATEGORIES) as ServiceId[]) {
    for (const category of INDEX_CATEGORIES[service]) {
      for (const card of category.cards) {
        consider(card, category, service);
        card.instructions?.forEach((i) => consider(i, category, service, card));
      }
    }
  }
  return hits.sort((a, b) => a.score - b.score || a.hit.card.title.localeCompare(b.hit.card.title)).map((h) => h.hit);
};

/** Adds the loaded content (keywords and detail) to a card. */
export const withContent = (card: GuideCard): GuideCard => {
  const c = CARD_CONTENT[card.id];
  const ins = INSTRUCTION_CONTENT[card.id];
  if (ins) return { ...card, keywords: ins.keywords, instruction: ins.instruction };
  return c ? { ...card, keywords: c.keywords, detail: c.detail } : card;
};

// Differently-worded links in card text, mapped to the card they mean (lowercase).
const LINK_ALIASES: Record<string, string> = {
  "pregnancy / childbirth": "child birth",
  "seizures / convulsions": "seizures",
  "stabbing / penetrating trauma": "stabbing",
  "gunshot wound": "gunshot",
  "psychiatric / behavioral": "psychiatric emergency",
  "poisoning / overdose": "overdose / poisoning",
  "chest pain / heart problems": "chest pain",
  "burns / chemical exposure": "burns",
  "heart problems": "heart problems / aicd",
  overdose: "overdose / poisoning",
};

/** Finds a card by id or by title (aliases allowed). Returns null if no such card has been added yet. */
export const resolveCardRef = (ref: string, preferService: ServiceId = "medical"): string | null => {
  const wanted = ref.trim().toLowerCase();
  const target = LINK_ALIASES[wanted] ?? wanted;
  let fallback: string | null = null;
  const order = [preferService, ...(Object.keys(INDEX_CATEGORIES) as ServiceId[]).filter((s) => s !== preferService)];
  for (const service of order) {
    for (const category of INDEX_CATEGORIES[service]) {
      for (const card of category.cards) {
        for (const c of [card, ...(card.instructions ?? [])]) {
          if (c.id.toLowerCase() === wanted) return c.id;
          if (c.title.toLowerCase() === target && !fallback) {
            if (service === preferService) return c.id;
            fallback = c.id;
          }
        }
      }
    }
  }
  return fallback;
};

// A link written as one name that really means several cards.
const LINK_EXPANSIONS: Record<string, string[]> = {
  "adult / child choking instructions": ["Adult Choking Instructions", "Child Choking Instructions"],
};
export const expandLinkRef = (ref: string): string[] | null => LINK_EXPANSIONS[ref.trim().toLowerCase()] ?? null;
