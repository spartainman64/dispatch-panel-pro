// Pre-arrival instruction cards (CPR, choking, airway) from the dispatch team's text document.
// Keyed by card id. Step text may use {{Card Title}} links.
import type { InstructionContent } from "./guideCards";

export const INSTRUCTION_UNIVERSAL =
  "Confirm location and callback; dispatch immediately for unresponsiveness, absent/abnormal breathing, or severe choking. Keep caller on speakerphone and give instructions while help is en route.";

export const INSTRUCTION_CONTENT: Record<string, { keywords: string[]; instruction: InstructionContent }> = {
  "medical-CRA-ADULT": {
    "keywords": [
      "Adult CPR Instructions",
      "CPR",
      "chest compressions",
      "not breathing",
      "no pulse",
      "cardiac arrest",
      "AED",
      "rescue breaths",
      "adult"
    ],
    "instruction": {
      "useWhen": "Unresponsive adult, not breathing normally or only gasping.",
      "steps": [
        "Confirm no response and no normal breathing within 10 seconds. Gasping is NOT normal breathing.",
        "Have someone retrieve an AED. Put the phone on speaker. Lay the patient face-up on a firm, flat surface.",
        "Place the heel of one hand in the center of the chest and the other hand on top. Keep arms straight.",
        "Push hard and fast, at 100–120 compressions per minute, at least 2 inches deep; let the chest fully recoil. Count 30 compressions.",
        "If willing and able, open the airway with head tilt/chin lift, pinch the nose, seal over the mouth, and give 2 breaths of about 1 second each, just enough to see chest rise. Resume compressions immediately.",
        "Repeat 30 compressions and 2 breaths. If unable or unwilling to give breaths, continue uninterrupted compressions.",
        "Turn on the AED as soon as available; follow its voice prompts, clear everyone for analysis and shock, and resume CPR when prompted."
      ],
      "note": "Do not delay CPR to search for a pulse. Continue until normal breathing/signs of life return, responders take over, scene becomes unsafe, or rescuer cannot continue."
    }
  },
  "medical-CRA-CHILD": {
    "keywords": [
      "Child CPR Instructions",
      "CPR",
      "chest compressions",
      "not breathing",
      "no pulse",
      "cardiac arrest",
      "AED",
      "rescue breaths",
      "child"
    ],
    "instruction": {
      "useWhen": "Unresponsive child approximately age 1 to puberty, not breathing normally.",
      "steps": [
        "Check responsiveness and normal breathing for no more than 10 seconds. Gasping is not normal breathing.",
        "Have someone bring an AED; place child face-up on a firm, flat surface.",
        "Place the heel of one or two hands in the center of the chest, depending on the child’s size.",
        "Give 30 compressions at 100–120 per minute, about 2 inches deep (one-third of chest depth); allow full recoil.",
        "Tilt the head slightly back, lift the chin, and give 2 gentle breaths of about 1 second each, watching for chest rise.",
        "Continue cycles of 30 compressions and 2 breaths. If breaths cannot be given, continue chest compressions.",
        "Use an AED as soon as available; use pediatric pads/settings if available and follow prompts."
      ],
      "note": "A lone rescuer without a phone who must leave to call for help may need to give about 2 minutes of CPR first; in this dispatch setting, maintain the 911 call and send someone else for an AED if possible."
    }
  },
  "medical-CRA-INFANT": {
    "keywords": [
      "Infant CPR Instructions",
      "CPR",
      "chest compressions",
      "not breathing",
      "no pulse",
      "cardiac arrest",
      "AED",
      "rescue breaths",
      "infant",
      "baby"
    ],
    "instruction": {
      "useWhen": "Unresponsive infant younger than 1 year, not breathing normally.",
      "steps": [
        "Check response by calling out and tapping the bottom of the foot. Check normal breathing for no more than 10 seconds.",
        "Have someone bring an AED. Lay infant face-up on a firm, flat surface.",
        "Put both thumbs side by side in the center of the chest just below the nipple line; wrap fingers around the chest to support the back.",
        "Give 30 compressions at 100–120 per minute, about 1.5 inches deep (one-third of chest depth); allow recoil.",
        "Open the airway with the head in a neutral position. Cover the infant’s mouth and nose with your mouth and give 2 small breaths, about 1 second each, just enough for chest rise.",
        "Repeat 30 compressions and 2 breaths. If breaths cannot be given, continue compressions.",
        "Use an AED as soon as available, with pediatric pads/settings if available; follow prompts."
      ],
      "note": "Do not tilt an infant’s head far backward or give forceful breaths. Newborn resuscitation immediately after delivery requires a separate childbirth/newborn protocol."
    }
  },
  "medical-CHKNG-ADULT": {
    "keywords": [
      "Adult Choking Instructions",
      "choke",
      "choking",
      "heimlich",
      "back blows",
      "abdominal thrusts",
      "chest thrusts",
      "airway blocked",
      "object stuck",
      "adult"
    ],
    "instruction": {
      "useWhen": "Responsive adult with severe airway obstruction.",
      "steps": [
        "Ask: Can you speak, cough forcefully, or breathe? If yes, encourage coughing and monitor.",
        "If unable to speak, breathe, or cough effectively, stand to the side and slightly behind; support the chest and lean the person forward.",
        "Give 5 distinct, firm back blows between the shoulder blades with the heel of your hand.",
        "If not relieved, stand behind and place a fist just above the navel; grasp it with the other hand and give 5 quick inward-and-upward abdominal thrusts.",
        "Alternate 5 back blows and 5 abdominal thrusts until the obstruction clears or the person becomes unresponsive.",
        "If pregnant or unable to encircle the abdomen, use chest thrusts instead of abdominal thrusts.",
        "If unresponsive, lower onto a firm surface and go to {{Adult CPR Instructions}}. Look in the mouth before breaths; remove an object only if clearly visible."
      ],
      "note": "Never perform blind finger sweeps. Even if the object clears, the person may need medical evaluation."
    }
  },
  "medical-CHKNG-CHILD": {
    "keywords": [
      "Child Choking Instructions",
      "choke",
      "choking",
      "heimlich",
      "back blows",
      "abdominal thrusts",
      "chest thrusts",
      "airway blocked",
      "object stuck",
      "child"
    ],
    "instruction": {
      "useWhen": "Responsive child age 1 or older with severe airway obstruction.",
      "steps": [
        "If child can cough forcefully, cry, or speak, encourage coughing and observe.",
        "If unable to breathe, speak, cry, or cough effectively, stand or kneel to the side and slightly behind the child. Support the chest and lean the child forward.",
        "Give 5 separate back blows between the shoulder blades with the heel of the hand.",
        "If not relieved, stand or kneel behind; place a fist just above the navel and give 5 quick inward-and-upward abdominal thrusts.",
        "Repeat 5 back blows and 5 abdominal thrusts until the object clears or child becomes unresponsive.",
        "If unresponsive, lower onto a firm surface and go to {{Child CPR Instructions}}. Before breaths, remove an object only if clearly visible."
      ],
      "note": "Do not use abdominal thrusts on an infant under 1 year. Do not do blind finger sweeps."
    }
  },
  "medical-CHKNG-INFANT": {
    "keywords": [
      "Infant Choking Instructions",
      "choke",
      "choking",
      "heimlich",
      "back blows",
      "abdominal thrusts",
      "chest thrusts",
      "airway blocked",
      "object stuck",
      "infant",
      "baby"
    ],
    "instruction": {
      "useWhen": "Responsive infant younger than 1 year with severe airway obstruction.",
      "steps": [
        "If the infant can cough strongly or cry, observe closely and allow coughing.",
        "If the infant cannot cry, cough effectively, or breathe, support the head and jaw; place the infant face-down along your forearm with the head lower than the chest.",
        "Give 5 distinct firm back blows between the shoulder blades with the heel of the hand.",
        "Supporting the head and neck, turn the infant face-up with the head still lower than the chest.",
        "Using two fingers in the center of the chest just below the nipple line, give 5 quick chest thrusts about 1.5 inches deep.",
        "Alternate 5 back blows and 5 chest thrusts until the object clears or infant becomes unresponsive.",
        "If unresponsive, place on a firm surface and go to {{Infant CPR Instructions}}. Remove an object from the mouth only if clearly visible."
      ],
      "note": "Never use abdominal thrusts, shake the infant, hold upside down by the feet, or perform a blind finger sweep."
    }
  },
  "medical-UNCON-AIRWAY-NT": {
    "keywords": [
      "Airway Control (Non-Trauma)",
      "recovery position",
      "unresponsive",
      "unconscious",
      "head tilt",
      "chin lift"
    ],
    "instruction": {
      "useWhen": "Unresponsive patient breathing normally, with no suspected head, neck, or spinal injury.",
      "steps": [
        "Confirm the patient is unresponsive but breathing normally. Check breathing for no more than 10 seconds.",
        "Keep the airway open. If lying on the back, gently tilt the head back and lift the chin.",
        "If breathing normally, place the person on their side in a recovery position to help keep the airway clear.",
        "Position the mouth downward so fluids can drain. Support the head and bend the upper knee to prevent rolling onto the stomach.",
        "Stay with the patient; continuously watch chest movement and listen for changes in breathing.",
        "If breathing stops or becomes only gasping, roll onto the back on a firm surface and go to {{Cardiac or Respiratory Arrest}} and the appropriate CPR card."
      ],
      "note": "Do not give food, drink, or medications. If injury is suspected, use [Airway Control (Trauma)] instead."
    }
  },
  "medical-UNCON-AIRWAY-T": {
    "keywords": [
      "Airway Control (Trauma)",
      "recovery position",
      "unresponsive",
      "unconscious",
      "head tilt",
      "chin lift"
    ],
    "instruction": {
      "useWhen": "Unresponsive patient breathing normally, with possible head, neck, or spinal injury.",
      "steps": [
        "Confirm responsiveness and whether the patient is breathing normally; check no longer than 10 seconds.",
        "Tell the caller not to move the patient unnecessarily. Keep the head, neck, and torso aligned as found.",
        "If the patient is breathing normally and the airway is clear, leave in the position found and continuously monitor breathing.",
        "If the airway is obstructed, vomit or blood threatens breathing, or positioning is essential, prioritize the airway. If possible, have helpers turn the head, neck, and body together as one unit onto the side.",
        "Avoid unnecessary twisting or bending of the neck. Do not remove an embedded object or reposition an injured person merely for comfort.",
        "If the patient stops breathing normally or only gasps, place face-up on a firm surface as safely as possible and go to {{Cardiac or Respiratory Arrest}} and the appropriate CPR card."
      ],
      "note": "Airway and breathing take priority over suspected spinal injury. Do not delay lifesaving CPR because of possible neck/back injury."
    }
  },
  "medical-OVDSE-NALOXONE": {
    "keywords": [
      "Naloxone / Narcan Instructions",
      "narcan",
      "naloxone",
      "opioid",
      "fentanyl",
      "heroin",
      "overdose",
      "OD",
      "nasal spray"
    ],
    "instruction": {
      "useWhen": "Suspected opioid overdose; dispatch immediately.",
      "steps": [
        "Check responsiveness and normal breathing. Gasping is not normal breathing.",
        "Ask someone to bring naloxone; follow the directions on the available product.",
        "For nasal spray: place the tip in one nostril and press the plunger firmly.",
        "If no response after 2–3 minutes, give another dose with a new device if available.",
        "If unresponsive and not breathing normally, begin CPR with breaths and use an AED when available."
      ],
      "note": "Naloxone may wear off. Continue breathing checks and follow CPR instructions; never delay CPR to find naloxone."
    }
  },
  "medical-TRMTIC-OPENCHEST": {
    "keywords": [
      "Open Chest Wound Instructions",
      "sucking chest wound",
      "chest wound",
      "pneumothorax",
      "stab chest",
      "gunshot chest"
    ],
    "instruction": {
      "useWhen": "Penetrating or open injury to the chest.",
      "steps": [
        "Keep the patient still and call for immediate help.",
        "Leave the wound open to air, or loosely cover with clean, dry, non-airtight gauze.",
        "Do not improvise an airtight seal or remove an embedded object.",
        "If a dressing is used, monitor breathing; loosen or remove it if breathing worsens.",
        "Monitor responsiveness and breathing until responders arrive."
      ],
      "note": "A vented chest seal is a specialized device for trained responders. Avoid improvised airtight dressings."
    }
  },
  "medical-BLDNG-AMPUTATION": {
    "keywords": [
      "Amputation / Severed Body Part Instructions",
      "amputation",
      "severed",
      "cut off",
      "finger",
      "limb",
      "detached"
    ],
    "instruction": {
      "useWhen": "Traumatic loss of a finger, limb, or other body part.",
      "steps": [
        "Control severe bleeding with firm direct pressure; for life-threatening arm or leg bleeding, use a commercial tourniquet if available and trained.",
        "Keep the patient still and warm; do not delay bleeding control to search for the part.",
        "If safe, wrap the severed part in clean, slightly damp gauze or cloth and place it in a sealed plastic bag.",
        "Place the sealed bag in a second container with ice and water; do not place tissue directly on ice or in water.",
        "Give the packaged part to responders and report the approximate time of injury."
      ],
      "note": "Do not attempt to reattach a completely severed part or remove a partially attached part."
    }
  },
  "medical-BLDNG-WOUNDPACK": {
    "keywords": [
      "Wound Packing Instructions",
      "pack wound",
      "hemostatic",
      "gauze",
      "pressure",
      "severe bleeding"
    ],
    "instruction": {
      "useWhen": "Life-threatening bleeding where a tourniquet cannot be applied.",
      "steps": [
        "Apply firm direct pressure immediately.",
        "If trained and the wound is suitable, firmly pack hemostatic gauze or clean gauze into the bleeding wound, filling the space.",
        "Maintain continuous firm pressure according to the dressing instructions or until bleeding is controlled.",
        "Keep pressure in place until responders take over; do not pull out packed material."
      ],
      "note": "Do not pack chest or abdominal wounds. Packing is best directed by an approved protocol and a trained provider."
    }
  },
  "medical-CHSTPN-ASPIRIN": {
    "keywords": [
      "Aspirin Instructions",
      "aspirin",
      "heart attack",
      "chew",
      "blood thinner"
    ],
    "instruction": {
      "useWhen": "Alert adult with suspected cardiac chest pain not caused by injury.",
      "steps": [
        "Dispatch EMS immediately and have the patient stop activity.",
        "Confirm the patient is an adult, alert, and able to chew and swallow.",
        "Ask about aspirin allergy, active serious bleeding, or advice from a clinician not to take aspirin.",
        "If permitted under your approved protocol, have the patient chew 162–325 mg aspirin (for example, two 81-mg tablets or one 325-mg tablet).",
        "Monitor breathing and responsiveness."
      ],
      "note": "Do not give aspirin for suspected stroke, traumatic chest pain, or to someone unable to swallow. If uncertain, defer to EMS/medical control."
    }
  },
  "medical-BRNS-CHEMICAL": {
    "keywords": [
      "Chemical Exposure Instructions",
      "chemical",
      "acid",
      "hazmat",
      "rinse",
      "chemical burn",
      "fumes"
    ],
    "instruction": {
      "useWhen": "Chemical contact with skin or eyes, or suspected toxic fumes.",
      "steps": [
        "Do not enter a contaminated area; move to fresh air only if safe. Notify Fire/HazMat for an unsafe scene.",
        "Avoid touching contaminated clothing or substances without protection.",
        "For skin contact, remove contaminated clothing if safe and rinse affected skin with running water for at least 15 minutes.",
        "For eye exposure, gently flush with lukewarm running water for at least 15–20 minutes, keeping the affected eye lower if possible.",
        "Keep the product name or container information for responders; contact Poison Control when appropriate."
      ],
      "note": "Do not mix chemicals or attempt chemical neutralization. Dry powders may require brushing off before rinsing; follow product-specific guidance."
    }
  },
  "medical-DRWN-DROWNCPR": {
    "keywords": [
      "Drowning CPR Instructions",
      "drowning",
      "water rescue",
      "pulled from water",
      "pool"
    ],
    "instruction": {
      "useWhen": "Unresponsive person removed from water.",
      "steps": [
        "Do not enter unsafe water. Have trained rescuers remove the patient.",
        "Once on firm ground, check responsiveness and normal breathing.",
        "If unresponsive and not breathing normally, start CPR with rescue breaths using the appropriate age-specific CPR card.",
        "Have someone bring an AED; dry the chest and follow AED prompts as soon as available.",
        "Continue CPR until responders take over or the patient breathes normally."
      ],
      "note": "Do not attempt to drain water from the lungs or delay CPR for abdominal thrusts."
    }
  },
  "medical-PRGNC-CHILDBIRTH": {
    "keywords": [
      "Emergency Childbirth Instructions",
      "birth",
      "delivery",
      "labor",
      "baby coming",
      "crowning",
      "water broke"
    ],
    "instruction": {
      "useWhen": "Birth is imminent before EMS arrival.",
      "steps": [
        "Keep the caller calm; have the mother lie or recline in a safe, clean place. Wash hands if possible.",
        "Do not pull on the baby or cord. Support the baby gently as the head and body emerge.",
        "If the baby is born, dry thoroughly, remove wet cloth, and place skin-to-skin on the mother; cover both with a dry blanket.",
        "Check whether the baby is breathing or crying. If not, go to {{Newborn Assessment / Resuscitation Instructions}}.",
        "Do not pull on the placenta or cut the cord unless directed by an approved protocol."
      ],
      "note": "Heavy maternal bleeding, abnormal presentation, or a baby not breathing requires urgent updates to EMS."
    }
  },
  "medical-PRGNC-NEWBORN": {
    "keywords": [
      "Newborn Assessment / Resuscitation Instructions",
      "newborn",
      "baby not breathing",
      "neonatal",
      "just born"
    ],
    "instruction": {
      "useWhen": "Immediate assessment of a newly delivered baby.",
      "steps": [
        "Dry the baby, remove wet towels, and keep the baby warm.",
        "Check whether the baby is breathing or crying and has good movement.",
        "If breathing normally, place skin-to-skin with the mother, cover, and monitor.",
        "If not breathing or only gasping, gently position the head neutrally and stimulate by rubbing the back or soles briefly.",
        "If breathing does not begin promptly, follow approved newborn resuscitation instructions with ventilation; do not substitute an adult CPR script."
      ],
      "note": "Newborn resuscitation differs from infant CPR. Dispatchers need a medically approved neonatal ventilation protocol for detailed coaching."
    }
  },
  "medical-TRMTIC-CRUSH": {
    "keywords": [
      "Entrapment / Crush Injury Instructions",
      "trapped",
      "pinned",
      "crushed",
      "extrication",
      "entrapment",
      "heavy object"
    ],
    "instruction": {
      "useWhen": "Person trapped by a vehicle, machinery, debris, or heavy object.",
      "steps": [
        "Confirm the scene is safe; do not approach unstable machinery, structures, traffic, or electrical hazards.",
        "Notify Fire/Rescue for extrication and give the number and location of trapped patients.",
        "Do not move heavy objects or release machinery unless needed to prevent immediate danger and safe to do so.",
        "If accessible and safe, control severe external bleeding with direct pressure.",
        "Keep the patient still and monitor breathing and responsiveness."
      ],
      "note": "Prolonged compression may cause serious complications when pressure is released. Coordinate release with trained rescuers."
    }
  },
  "medical-ALRGRC-EPIPEN": {
    "keywords": [
      "Epinephrine Auto-Injector",
      "epipen",
      "epinephrine",
      "auto-injector",
      "anaphylaxis",
      "allergy shot"
    ],
    "instruction": {
      "useWhen": "Suspected severe allergic reaction with airway symptoms or collapse.",
      "steps": [
        "Call for immediate EMS response; ask whether the patient has a prescribed auto-injector.",
        "If available, help the patient use their own device following its printed instructions and approved local protocol.",
        "Place the device against the outer mid-thigh through clothing if permitted by its instructions; activate and hold for the product-specified time.",
        "Keep the patient resting; if breathing is difficult, allow a comfortable position. Do not let a faint patient stand or walk.",
        "Monitor breathing; follow the arrest card if the patient becomes unresponsive and is not breathing normally."
      ],
      "note": "Different auto-injector brands have different steps. A second dose may be needed under approved instructions if symptoms persist."
    }
  },
  "medical-HTCDEX-FROSTBITE": {
    "keywords": [
      "Frostbite Instructions",
      "frostbite",
      "frozen",
      "cold injury",
      "numb fingers",
      "freezing"
    ],
    "instruction": {
      "useWhen": "Suspected freezing injury to fingers, toes, ears, or skin.",
      "steps": [
        "Move the patient out of the cold and remove wet clothing if safe.",
        "Protect the frozen area from rubbing, pressure, and further cold.",
        "Remove rings or tight items before swelling if easy to do.",
        "Do not rub, massage, or use direct heat; do not thaw if the area may refreeze.",
        "Cover loosely with clean, dry dressings and seek medical care."
      ],
      "note": "If definitive care is delayed and refreezing can be prevented, rewarming may be appropriate under medical guidance."
    }
  },
  "medical-HTCDEX-HEATSTROKE": {
    "keywords": [
      "Heatstroke / Rapid Cooling Instructions",
      "heatstroke",
      "heat stroke",
      "overheated",
      "hot",
      "cooling",
      "heat exhaustion"
    ],
    "instruction": {
      "useWhen": "Suspected heatstroke: heat exposure with confusion, collapse, or seizure.",
      "steps": [
        "Move the patient to shade or a cooler place and activate emergency response.",
        "Begin rapid cooling immediately: immerse in cool/cold water if safely possible, keeping the head above water and continuously supervised.",
        "If immersion is unavailable, wet the skin with cool water, apply cold packs to neck/armpits/groin, and fan continuously.",
        "Remove excess clothing and continue cooling while monitoring responsiveness and breathing.",
        "Do not give anything by mouth if confused, drowsy, or unable to swallow safely."
      ],
      "note": "Heatstroke is time-critical; cooling should begin before EMS arrival when safe."
    }
  },
  "medical-HTCDEX-HYPOTHERMIA": {
    "keywords": [
      "Hypothermia Instructions",
      "hypothermia",
      "cold",
      "freezing",
      "shivering",
      "exposure"
    ],
    "instruction": {
      "useWhen": "Suspected dangerously low body temperature.",
      "steps": [
        "Move the patient gently to a warm, sheltered area if safe.",
        "Remove wet clothing and dry the patient; cover with blankets, including head and neck.",
        "Insulate from cold ground and shield from wind.",
        "Warm the trunk gradually with blankets or wrapped warm packs; avoid direct heat, vigorous rubbing, or unnecessary movement.",
        "Monitor breathing closely; if unresponsive and not breathing normally, follow CPR instructions."
      ],
      "note": "Handle gently. Do not give alcohol. Offer a warm nonalcoholic drink only if fully alert and able to swallow."
    }
  },
  "medical-DIBTCP-LOWSUGAR": {
    "keywords": [
      "Low Blood Sugar Instructions",
      "hypoglycemia",
      "low sugar",
      "glucose",
      "juice",
      "diabetic"
    ],
    "instruction": {
      "useWhen": "Suspected hypoglycemia in a conscious patient.",
      "steps": [
        "Check whether the patient is awake, following commands, and able to swallow safely.",
        "If yes, give fast-acting sugar such as glucose tablets or juice (about 15–20 g of carbohydrate for an adult).",
        "Have the patient rest; recheck symptoms or glucose after about 15 minutes if possible.",
        "If still low or symptomatic and able to swallow, repeat sugar according to an approved protocol.",
        "If the patient becomes confused, has a seizure, or cannot swallow, give nothing by mouth and update EMS immediately."
      ],
      "note": "Do not give insulin. Do not put food or liquid in the mouth of an unresponsive patient."
    }
  },
  "medical-BRTHP-CO": {
    "keywords": [
      "CO / Inhalation",
      "carbon monoxide",
      "CO",
      "smoke inhalation",
      "gas",
      "fumes",
      "toxic",
      "inhalation"
    ],
    "instruction": {
      "useWhen": "Suspected carbon monoxide, smoke, gas, or toxic inhalation.",
      "steps": [
        "Do not enter a contaminated building or confined space; move to fresh air only if safe.",
        "Notify Fire/HazMat and report the possible source and number of people affected.",
        "Keep everyone away from the source; do not re-enter for belongings or pets.",
        "Have the patient rest and monitor breathing and responsiveness.",
        "If unresponsive and not breathing normally, follow the appropriate CPR instructions once in a safe location."
      ],
      "note": "Carbon monoxide may be present without smell. A normal pulse oximeter reading does not rule out CO poisoning."
    }
  },
  "medical-TRMTIC-FRACTURE": {
    "keywords": [
      "Fractures / Dislocations",
      "broken bone",
      "fracture",
      "dislocated",
      "sprain",
      "splint",
      "deformity"
    ],
    "instruction": {
      "useWhen": "Suspected broken bone, joint dislocation, or severe sprain.",
      "steps": [
        "Keep the injured part still in the position found; do not straighten or push a joint back into place.",
        "Control bleeding with direct pressure around the injury; cover open wounds with a clean dressing.",
        "Remove rings or tight jewelry if easy before swelling develops.",
        "Apply a wrapped cold pack for up to 20 minutes if tolerated, without delaying care.",
        "If there is severe bleeding, numbness, a cold/pale limb, or major deformity, update EMS immediately."
      ],
      "note": "Do not move the patient unnecessarily if a head, neck, back, pelvis, or major leg injury is suspected."
    }
  },
  "medical-BLDNG-TOURNIQUET": {
    "keywords": [
      "Tourniquet Instructions",
      "tourniquet",
      "severe bleeding",
      "arterial bleed",
      "limb bleeding",
      "spurting",
      "hemorrhage",
      "bleed out"
    ],
    "instruction": {
      "useWhen": "Life-threatening bleeding from an arm or leg; a commercial tourniquet is available.",
      "steps": [
        "\"Apply firm pressure to the wound while you get the tourniquet ready.\"",
        "\"Place the tourniquet 2 to 3 inches above the wound, toward the body. Do not place it over a joint.\"",
        "\"Pull the strap tight, then twist the rod until the bleeding stops. Secure the rod.\"",
        "\"If bleeding continues despite fully tightening it, apply a second tourniquet above the first, if available.\"",
        "\"Tell me the time it was applied. Do not loosen or remove it.\""
      ],
      "prompt": "Monitor breathing and responsiveness. If unresponsive and not breathing normally, go to the appropriate CPR card.",
      "note": "For severe bleeding from locations other than a limb, use direct pressure and the appropriate bleeding-control instructions. Follow the device instructions and approved protocols."
    }
  },
  "medical-CRA-AED": {
    "keywords": [
      "AED Instructions",
      "AED",
      "defibrillator",
      "shock",
      "pads",
      "cardiac arrest",
      "automated external defibrillator"
    ],
    "instruction": {
      "useWhen": "Patient is unresponsive and not breathing normally; an AED is available.",
      "steps": [
        "\"Keep doing CPR while someone gets the AED. Turn it on and follow its voice instructions.\"",
        "\"Expose the chest and dry it if wet. Attach the pads exactly as the pictures show. Use pediatric pads or mode for a child if available.\"",
        "\"When the AED says to analyze, make sure nobody touches the patient.\"",
        "\"If it says to shock, make sure everyone is clear, then press the shock button if instructed.\"",
        "\"Immediately resume CPR after the shock, or if no shock is advised. Follow the AED's next prompts.\""
      ],
      "prompt": "Continue the appropriate Adult, Child, or Infant CPR card. For a small child or infant, use the device's pediatric instructions; do not allow pads to touch.",
      "note": "Never touch the patient during rhythm analysis or shock delivery. Do not delay CPR while waiting for the AED."
    }
  },
  "medical-EYEIN-EYEWASH": {
    "keywords": [
      "Eye Irrigation Instructions",
      "eye wash",
      "flush eye",
      "chemical in eye",
      "eye splash",
      "irrigation",
      "debris in eye",
      "dust in eye"
    ],
    "instruction": {
      "useWhen": "Chemical splash in the eye, or loose dust/debris without penetrating injury.",
      "steps": [
        "\"Move away from the source of exposure. Do not rub the eye.\"",
        "\"If a chemical entered the eye, begin flushing immediately with clean, lukewarm running water or saline.\"",
        "\"Tilt the head so the injured eye is lower. Let water run gently from the inner corner outward, away from the other eye.\"",
        "\"Hold the eyelids open as best you can. Remove contact lenses if easy to do, without delaying flushing.\"",
        "\"Keep flushing until responders take over. Tell them what chemical was involved, if known.\""
      ],
      "prompt": "If an object is embedded in the eye or the injury was high-speed/penetrating, DO NOT irrigate or remove it; prevent pressure on the eye and seek urgent care.",
      "note": "Do not use neutralizing chemicals or eye drops unless directed by a medical professional. Report vision loss, severe pain, or persistent symptoms."
    }
  }
};
