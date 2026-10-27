// Card content loaded from the dispatch team's text document. Generated; safe to regenerate.
// Keyed by card id. Text may use **bold**, *italic*, __underline__ and {{Card Title}} links.
import type { CardDetail } from "./guideCards";

export const CARD_CONTENT: Record<string, { keywords: string[]; detail: CardDetail }> = {
  "medical-ABDP": {
    "keywords": [
      "Abdominal Pain",
      "Stomach Pain",
      "Belly Pain",
      "Stomach Ache",
      "Abdominal Cramps",
      "Belly Cramps",
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Gastrointestinal",
      "GI Pain",
      "Rectal Bleeding",
      "Blood in Vomit",
      "Black Stool",
      "Severe Stomach Pain"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Where is the pain, and when did it begin?"
        },
        {
          "say": "Is the pain sudden or severe?"
        },
        {
          "say": "Is the patient vomiting blood or passing blood or black stools?"
        },
        {
          "say": "Is the patient faint, unusually weak, or pale and clammy?"
        },
        {
          "say": "Was there a recent injury to the abdomen?",
          "goTo": {
            "condition": "IF YES, Go to",
            "links": [
              "Traumatic Injuries"
            ]
          }
        },
        {
          "say": "Is pregnancy possible? (If applicable)"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Severe abdominal pain with signs of shock.",
            "Vomiting blood or significant rectal bleeding with weakness or fainting.",
            "Severe abdominal pain with fainting or near-fainting."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Mild to moderate abdominal pain without high-priority symptoms.",
            "Nausea, vomiting, or diarrhea without signs of shock.",
            "Other abdominal complaints without high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Indications of Shock",
        "items": [
          "Is the patient's skin pale, cool, or clammy?",
          "Is the patient feeling faint or unusually weak?",
          "Is the patient's breathing rapid or shallow?"
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient rest in a position of comfort.",
            "Do not give the patient anything to eat or drink."
          ],
          [
            "Do not give medications unless directed by an authorized medical professional.",
            "If vomiting, have the patient turn onto their side if safe to do so."
          ]
        ]
      },
      "prompts": [
        "If unconscious, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for appropriate age group.",
        "If severe bleeding is reported, go to {{Bleeding}}.",
        "If pregnancy-related complications are suspected, go to {{Pregnancy / Childbirth}}.",
        "If chest pain is also present, go to {{Chest Pain}}."
      ],
      "promptNote": "Reassess the patient's level of consciousness and breathing if the condition changes."
    }
  },
  "medical-ALRGRC": {
    "keywords": [
      "Allergic Reaction",
      "Allergy",
      "Anaphylaxis",
      "Anaphylactic Shock",
      "Hives",
      "Rash",
      "Itching",
      "Swelling",
      "Facial Swelling",
      "Swollen Tongue",
      "Throat Swelling",
      "Food Allergy",
      "Medication Allergy",
      "Bee Sting",
      "Insect Sting",
      "EpiPen",
      "Epinephrine"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What caused the reaction, and when did it start?"
        },
        {
          "say": "Is the patient having trouble breathing, speaking, or swallowing?"
        },
        {
          "say": "Is the tongue, throat, face, or lips swelling?"
        },
        {
          "say": "Does the patient have hives or a rash, or feel faint?"
        },
        {
          "say": "Does the patient have a prescribed epinephrine auto-injector?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Difficulty breathing or swallowing.",
            "Swelling of the tongue or throat.",
            "Suspected anaphylaxis.",
            "Fainting, collapse, or signs of shock."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Localized rash, itching, or hives without systemic symptoms.",
            "Minor localized swelling without airway involvement.",
            "Mild allergic reaction without breathing difficulties or signs of anaphylaxis."
          ]
        }
      ],
      "sideList": {
        "title": "Indications of Anaphylaxis",
        "items": [
          "Difficulty breathing, wheezing, or persistent coughing.",
          "Swelling of the tongue or throat.",
          "Difficulty speaking or swallowing.",
          "Fainting, collapse, or signs of shock.",
          "Rapid development of symptoms involving multiple body systems."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Keep the patient away from the suspected allergen if safe.",
            "Have the patient remain still and avoid unnecessary movement.",
            "Do not allow the patient to stand or walk if faint or weak."
          ],
          [
            "If the patient has a prescribed epinephrine auto-injector, follow {{Epinephrine Auto-Injector}} instructions.",
            "If the patient is faint or showing signs of shock, have them lie flat if breathing comfortably.",
            "If vomiting, position the patient on their side if safe."
          ]
        ]
      },
      "prompts": [
        "If unconscious, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for appropriate age group.",
        "If an insect sting is involved, determine the location and number of stings.",
        "If medication is involved, obtain the medication name if available.",
        "Do not delay dispatch while obtaining allergen information."
      ],
      "promptNote": "SUSPECTED ANAPHYLAXIS IS A LIFE-THREATENING EMERGENCY. EPINEPHRINE IS THE FIRST-LINE TREATMENT. FOLLOW APPROVED EPINEPHRINE AUTO-INJECTOR INSTRUCTIONS."
    }
  },
  "medical-BCKPN": {
    "keywords": [
      "Back Pain",
      "Lower Back Pain",
      "Upper Back Pain",
      "Spinal Pain",
      "Spine Pain",
      "Back Spasm",
      "Muscle Strain",
      "Sciatica",
      "Herniated Disc",
      "Back Injury",
      "Numb Legs",
      "Leg Weakness",
      "Paralysis",
      "Loss of Bladder Control"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Where is the pain, and when did it start?"
        },
        {
          "say": "Did it follow an injury or fall?",
          "goTo": {
            "condition": "IF YES, Go to",
            "links": [
              "Traumatic Injuries"
            ]
          }
        },
        {
          "say": "Is the pain sudden or severe, or accompanied by chest or abdominal pain?"
        },
        {
          "say": "Is there new numbness, weakness, or difficulty walking?"
        },
        {
          "say": "Is there new loss of bladder or bowel control, or numbness in the groin?"
        },
        {
          "say": "Is the patient having trouble breathing or feeling faint?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Sudden severe back pain with chest or abdominal pain.",
            "Severe back pain with fainting or signs of shock.",
            "New paralysis or significant weakness of the extremities.",
            "Severe back pain with difficulty breathing."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Mild to moderate back pain without high-priority symptoms.",
            "Muscle strain or spasms without neurological symptoms.",
            "Back pain without significant injury or other high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Indications of Serious Spinal or Neurological Problems",
        "items": [
          "New weakness or loss of movement in the extremities.",
          "Numbness in the groin or inner thighs.",
          "Sudden loss of bladder or bowel control.",
          "Severe back pain with fainting or signs of shock.",
          "Sudden severe back pain accompanied by chest or abdominal pain."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient remain in a position of comfort.",
            "Avoid unnecessary movement or physical exertion.",
            "Do not attempt to force the patient to stand or walk."
          ],
          [
            "Do not attempt to straighten or manipulate the patient's back.",
            "Do not move the patient unless necessary to escape an immediate hazard.",
            "Keep the patient comfortable while awaiting responders."
          ]
        ]
      },
      "prompts": [
        "If unconscious, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for appropriate age group.",
        "If an injury or fall is involved, go to {{Traumatic Injuries}}.",
        "If chest pain is present, go to {{Chest Pain}}.",
        "If abdominal pain is present, go to {{Abdominal Pain / Problems}}."
      ],
      "promptNote": "SUDDEN SEVERE BACK PAIN WITH CHEST OR ABDOMINAL PAIN MAY INDICATE A LIFE-THREATENING CONDITION. NEW NEUROLOGICAL DEFICITS OR LOSS OF BLADDER/BOWEL CONTROL REQUIRE URGENT MEDICAL EVALUATION."
    }
  },
  "medical-BRTHP": {
    "keywords": [
      "Breathing Problems",
      "Trouble Breathing",
      "Difficulty Breathing",
      "Shortness of Breath",
      "SOB",
      "Dyspnea",
      "Respiratory Distress",
      "Asthma",
      "Asthma Attack",
      "Wheezing",
      "Gasping",
      "Cannot Breathe",
      "Labored Breathing",
      "Respiratory Problem",
      "Oxygen Problem"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Can the patient speak in full sentences?"
        },
        {
          "say": "When did the breathing problem begin, and did it start suddenly?"
        },
        {
          "say": "Is there chest pain, choking, or swelling of the tongue or throat?"
        },
        {
          "say": "Does the patient have asthma or another breathing condition, and a prescribed inhaler?"
        },
        {
          "say": "Is the breathing worsening, or is the patient turning blue, faint, or confused?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Any patient reporting active difficulty breathing.",
            "Breathing difficulty accompanied by chest pain.",
            "History of asthma or respiratory illness with current breathing difficulty."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Cold symptoms without breathing difficulty.",
            "Nasal congestion or stuffy nose without respiratory distress.",
            "Empty oxygen supply without current breathing difficulty."
          ]
        }
      ],
      "sideList": {
        "title": "Signs of Severe Respiratory Distress",
        "items": [
          "Unable to speak in full sentences.",
          "Gasping, choking, or struggling to breathe.",
          "Blue or gray discoloration of lips or skin.",
          "Drooling or difficulty swallowing.",
          "Decreased level of consciousness."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Keep the patient calm and reassure them that help is coming.",
            "Have the patient rest and avoid physical exertion.",
            "Allow the patient to sit upright or remain in the position that makes breathing easiest."
          ],
          [
            "Loosen restrictive clothing if necessary.",
            "Gather the patient's medications and inhalers, if available.",
            "Do not give food or drink to a patient experiencing significant breathing difficulty."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for appropriate age group.",
        "If choking or a blocked airway is suspected, go to {{Choking}}.",
        "If an allergic reaction is suspected, go to {{Allergic Reaction}}.",
        "If exposure to smoke, gas, or chemicals is suspected, go to {{CO / Inhalation}}."
      ],
      "promptNote": "ACTIVE BREATHING DIFFICULTY REQUIRES PRIORITY ASSESSMENT. GASPING OR AGONAL RESPIRATIONS ARE NOT NORMAL BREATHING. FOLLOW APPROVED CPR INSTRUCTIONS WHEN INDICATED."
    }
  },
  "medical-CHSTPN": {
    "keywords": [
      "Chest Pain",
      "Chest Pressure",
      "Chest Tightness",
      "Heart Attack",
      "Myocardial Infarction",
      "MI",
      "Cardiac Pain",
      "Crushing Chest Pain",
      "Chest Discomfort",
      "Pain in Chest",
      "Angina",
      "Radiating Pain",
      "Jaw Pain",
      "Left Arm Pain"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Where is the chest pain, and when did it start?"
        },
        {
          "say": "Does the pain spread to the arm, back, neck, or jaw?"
        },
        {
          "say": "Is there shortness of breath, sweating, nausea, or faintness?"
        },
        {
          "say": "Is the heartbeat unusually fast or irregular?"
        },
        {
          "say": "Does the patient have a known heart condition or implanted heart device?"
        },
        {
          "say": "Has the patient recently used cocaine or another stimulant?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Chest pain in a patient over 35 years old.",
            "Chest pain at any age with critical cardiac symptoms.",
            "Chest pain associated with cocaine or stimulant use."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Chest pain in a patient under 35 years old without critical symptoms.",
            "Asymptomatic high blood pressure without other concerning symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Cardiac Symptoms",
        "items": [
          "Shortness of breath.",
          "Profuse sweating.",
          "Nausea or vomiting.",
          "Weakness, dizziness, or fainting.",
          "Rapid or irregular heartbeat."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient sit or lie down, whichever is more comfortable.",
            "Keep the patient calm and discourage physical activity.",
            "Loosen any tight or restrictive clothing."
          ],
          [
            "Ask whether the patient can take aspirin.",
            "If appropriate, follow {{Aspirin Instructions}}.",
            "Gather the patient's medications, if available."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If difficulty breathing is the primary complaint, go to {{Breathing Problems}}.",
        "If the patient has a ventricular assist device, notify responding personnel and follow device-specific emergency guidance.",
        "Do not delay dispatch while completing questions."
      ],
      "promptNote": "CHEST PAIN MAY INDICATE A HEART ATTACK OR OTHER LIFE-THREATENING CONDITION. ASPIRIN AND NITROGLYCERIN INSTRUCTIONS MUST FOLLOW APPROVED MEDICAL DISPATCH PROTOCOLS. DO NOT RULE OUT A CARDIAC EMERGENCY BASED ON AGE ALONE."
    }
  },
  "medical-DIBTCP": {
    "keywords": [
      "Diabetic Problems",
      "Diabetes",
      "Diabetic Emergency",
      "Low Blood Sugar",
      "High Blood Sugar",
      "Hypoglycemia",
      "Hyperglycemia",
      "Insulin",
      "Blood Glucose",
      "Blood Sugar",
      "Glucose Monitor",
      "CGM",
      "Diabetic Confusion",
      "Diabetic Seizure"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient diabetic, and are they acting normally?"
        },
        {
          "say": "Is the patient awake and able to swallow safely?"
        },
        {
          "say": "Is there shaking, sweating, severe weakness, vomiting, or a seizure?"
        },
        {
          "say": "Is a glucose reading available?",
          "followUp": "IF YES, What is it?"
        },
        {
          "say": "When did the patient last eat or take diabetes medication?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Confusion or unusual behavior.",
            "Seizure associated with diabetic problems.",
            "Severe weakness, fainting, or inability to swallow safely."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Conscious and alert without critical symptoms.",
            "Abnormal blood glucose reading without symptoms.",
            "General illness or discomfort without high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Signs of a Diabetic Emergency",
        "items": [
          "Confusion, unusual behavior, or difficulty responding.",
          "Profuse sweating, shaking, or sudden weakness.",
          "Dizziness, fainting, or decreased consciousness.",
          "Seizure activity.",
          "Vomiting, deep or rapid breathing, or unusual drowsiness."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient rest in a comfortable position.",
            "Do not give anything by mouth if the patient is unconscious, unable to swallow, or not alert enough to swallow safely.",
            "If the patient is alert and able to swallow, and low blood sugar is confirmed or suspected, follow {{Low Blood Sugar Instructions}}."
          ],
          [
            "Gather the patient's diabetes medications and glucose monitoring equipment, if available.",
            "Do not administer insulin or additional diabetes medication unless directed by an authorized medical professional.",
            "Continue monitoring the patient's breathing and level of consciousness."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If the patient is actively seizing, go to {{Seizures / Convulsions}}.",
        "If chest pain is present, go to {{Chest Pain}}.",
        "If the patient has stroke-like symptoms, go to {{Stroke / CVA}}."
      ],
      "promptNote": "ALTERED MENTAL STATUS IN A DIABETIC PATIENT MAY INDICATE A LIFE-THREATENING EMERGENCY. NEVER GIVE FOOD OR DRINK TO A PATIENT WHO CANNOT SWALLOW SAFELY. FOLLOW APPROVED LOW BLOOD SUGAR INSTRUCTIONS."
    }
  },
  "medical-HEDCHE": {
    "keywords": [
      "Headache",
      "Head Pain",
      "Migraine",
      "Severe Headache",
      "Sudden Headache",
      "Worst Headache",
      "Thunderclap Headache",
      "Head Pressure",
      "Blurred Vision",
      "Stiff Neck",
      "Light Sensitivity",
      "Neurological Symptoms"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "When did the headache begin? Was the onset sudden?"
        },
        {
          "say": "Is it the worst headache of their life or different from usual headaches?"
        },
        {
          "say": "Is there confusion, weakness, trouble speaking, or vision loss?"
        },
        {
          "say": "Is there fever with a stiff neck?"
        },
        {
          "say": "Was there a recent head injury, or does the patient take blood thinners?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Headache with altered mental status.",
            "Sudden onset of severe headache.",
            "Headache accompanied by new stroke-like symptoms."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Headache without critical symptoms.",
            "Recurring headache or migraine consistent with previous episodes, without new critical symptoms.",
            "Mild to moderate headache without neurological changes or other high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Headache Symptoms",
        "items": [
          "Sudden onset of severe headache.",
          "Worst headache ever experienced.",
          "Decreased level of consciousness.",
          "Confusion, disorientation, or unusual behavior.",
          "New visual disturbances without a history of migraines."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Allow the patient to rest in a comfortable position.",
            "Keep the patient calm and discourage unnecessary activity.",
            "Do not give the patient anything to eat or drink."
          ],
          [
            "Gather the patient's medications, if available.",
            "Continue monitoring the patient's breathing and level of consciousness.",
            "If the patient's condition changes, notify dispatch immediately."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If sudden weakness, facial drooping, speech difficulties, or other stroke symptoms are present, go to {{Stroke / CVA}}.",
        "If the headache followed an injury, go to {{Traumatic Injuries}}.",
        "If carbon monoxide exposure is suspected, go to {{CO / Inhalation}}."
      ],
      "promptNote": "A SUDDEN, SEVERE HEADACHE OR THE WORST HEADACHE OF THE PATIENT'S LIFE MAY INDICATE A LIFE-THREATENING CONDITION. NEW NEUROLOGICAL SYMPTOMS REQUIRE IMMEDIATE ATTENTION."
    }
  },
  "medical-HRTPLBM": {
    "keywords": [
      "Heart Problems",
      "Cardiac Problem",
      "AICD",
      "ICD",
      "Implanted Defibrillator",
      "Defibrillator Shock",
      "Pacemaker",
      "Pacemaker Problem",
      "Heart Palpitations",
      "Racing Heart",
      "Irregular Heartbeat",
      "Arrhythmia",
      "Rapid Heart Rate",
      "Slow Heart Rate",
      "Tachycardia",
      "Bradycardia",
      "LVAD",
      "Heart Device Alert"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What heart problem is happening, and when did it begin?"
        },
        {
          "say": "Is there chest pain or difficulty breathing?",
          "goTo": {
            "condition": "IF CHEST PAIN, Go to",
            "links": [
              "Chest Pain"
            ]
          }
        },
        {
          "say": "Is the patient faint, dizzy, weak, or unusually confused?"
        },
        {
          "say": "Does the heartbeat feel very fast, slow, or irregular?"
        },
        {
          "say": "Does the patient have an AICD, pacemaker, or LVAD?"
        },
        {
          "say": "Has an AICD delivered a shock?",
          "followUp": "IF YES, How many, and is the patient symptomatic?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Chest pain or pressure with critical cardiac symptoms.",
            "Fainting or near-fainting associated with a heart problem.",
            "Repeated AICD shocks."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Palpitations without critical cardiac symptoms.",
            "Cardiac device alert without acute symptoms.",
            "Other stable heart-related complaints without high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Cardiac Symptoms",
        "items": [
          "Chest pain or pressure.",
          "Shortness of breath.",
          "Profuse sweating, nausea, or vomiting.",
          "Severe weakness, dizziness, or fainting.",
          "Rapid, slow, or irregular heartbeat with symptoms."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient stop activity and rest in a comfortable position.",
            "Keep the patient calm and discourage physical exertion.",
            "Loosen tight or uncomfortable clothing."
          ],
          [
            "Do not attempt to deactivate, remove, or manipulate an implanted cardiac device.",
            "Gather the patient's medications and cardiac device identification card, if available.",
            "Stay with the patient and continue monitoring breathing and responsiveness."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If chest pain is present, go to {{Chest Pain}}.",
        "If breathing difficulty is the primary complaint, go to {{Breathing Problems}}.",
        "If the patient has an LVAD (Left Ventricular Assist Device), notify responding personnel and follow device-specific guidance."
      ],
      "promptNote": "AN AICD SHOCK MAY INDICATE A LIFE-THREATENING HEART RHYTHM. REPEATED SHOCKS OR SHOCKS WITH PERSISTENT SYMPTOMS REQUIRE IMMEDIATE EMERGENCY EVALUATION. A SINGLE SHOCK WITHOUT SYMPTOMS REQUIRES PROMPT DEVICE-SPECIFIC MEDICAL GUIDANCE."
    }
  },
  "medical-SKPS": {
    "keywords": [
      "Sick Person",
      "Feeling Sick",
      "Illness",
      "General Illness",
      "Not Feeling Well",
      "Flu Symptoms",
      "Flu Like Symptoms",
      "Fever",
      "Chills",
      "Nausea",
      "Vomiting",
      "Diarrhea",
      "Weakness",
      "Fatigue",
      "Malaise",
      "Dizziness",
      "Dehydration",
      "Infection",
      "Unknown Illness"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What symptoms are making the patient feel sick, and when did they begin?"
        },
        {
          "say": "Is the patient acting normally or unusually confused?"
        },
        {
          "say": "Is there difficulty breathing, chest pain, or severe abdominal pain?"
        },
        {
          "say": "Is there fever, vomiting, or diarrhea?"
        },
        {
          "say": "Is the patient faint, severely weak, or unable to keep fluids down?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness or new confusion.",
            "Difficulty breathing.",
            "Chest pain or other suspected cardiac symptoms.",
            "Fainting or severe weakness with signs of shock."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "General illness without critical symptoms.",
            "Fever or chills without high-priority symptoms.",
            "Nausea, vomiting, or diarrhea without signs of shock."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Illness Symptoms",
        "items": [
          "Confusion, disorientation, or decreased level of consciousness.",
          "Difficulty breathing.",
          "Severe weakness, fainting, or inability to remain awake.",
          "Pale, cool, clammy, or mottled skin.",
          "Severe abdominal or chest pain."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient rest in a comfortable position.",
            "Keep the patient calm and avoid unnecessary physical activity.",
            "Keep the patient in a comfortable environment."
          ],
          [
            "Do not give anything by mouth if the patient is unconscious, confused, or unable to swallow safely.",
            "If vomiting, have the patient sit forward or turn onto their side if safe.",
            "Gather the patient's medications and relevant medical information, if available."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If chest pain is present, go to {{Chest Pain}}.",
        "If difficulty breathing is the primary complaint, go to {{Breathing Problems}}.",
        "If significant abdominal pain is present, go to {{Abdominal Pain / Problems}}."
      ],
      "promptNote": "SICK PERSON IS A GENERAL MEDICAL CATEGORY. IF A MORE SPECIFIC OR HIGHER-PRIORITY COMPLAINT IS IDENTIFIED, FOLLOW THE APPROPRIATE GUIDE CARD. WATCH FOR ALTERED MENTAL STATUS, RESPIRATORY DISTRESS, AND SIGNS OF SHOCK."
    }
  },
  "medical-OVDSE": {
    "keywords": [
      "Overdose",
      "OD",
      "Poisoning",
      "Poison",
      "Drug Overdose",
      "Medication Overdose",
      "Accidental Ingestion",
      "Toxic Ingestion",
      "Drug Reaction",
      "Opioid Overdose",
      "Fentanyl",
      "Heroin",
      "Narcan",
      "Naloxone",
      "Alcohol Poisoning",
      "Intoxication",
      "Chemical Exposure",
      "Toxic Substance",
      "Pills",
      "Substance Ingestion"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What substance was involved, and how was the patient exposed?"
        },
        {
          "say": "Approximately when and how much was taken or involved?"
        },
        {
          "say": "Is the patient awake, acting normally, and breathing normally?"
        },
        {
          "say": "Is there a seizure, chest pain, severe vomiting, or difficulty swallowing?"
        },
        {
          "say": "Was the exposure intentional, and is there any ongoing danger?"
        },
        {
          "say": "If opioids may be involved, is naloxone available?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Altered level of consciousness following suspected overdose.",
            "Suspected opioid overdose with abnormal breathing or reduced responsiveness.",
            "Cocaine or other stimulant exposure with chest pain.",
            "Seizures, severe breathing difficulty, or signs of shock."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Reported medication or substance ingestion without critical symptoms, subject to Poison Control assessment.",
            "Third-party report of possible overdose with patient condition unconfirmed.",
            "Reported overdose where ingestion is denied or uncertain and no critical symptoms are identified."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Poisoning / Overdose Symptoms",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Slow, irregular, absent, or gasping respirations.",
          "Blue or gray lips or skin.",
          "Seizure activity.",
          "Chest pain following stimulant use."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Keep the patient in a safe area away from further exposure.",
            "Do not enter an area containing suspected toxic gas, fumes, or hazardous chemicals.",
            "Do not induce vomiting."
          ],
          [
            "If an opioid overdose is suspected and naloxone is available, go to {{Naloxone / Narcan Instructions}}.",
            "If the patient is unresponsive but breathing normally, follow {{Airway Control (Non-Trauma)}}.",
            "If a conscious patient is vomiting, have them lean forward; if unresponsive but breathing normally, use the recovery position when safe."
          ]
        ]
      },
      "prompts": [
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If actively seizing, go to {{Seizures / Convulsions}}.",
        "If exposed to carbon monoxide, smoke, or toxic fumes, go to {{CO / Inhalation}}.",
        "If chemical burns or skin exposure are present, go to {{Burns / Chemical Exposure}}.",
        "If intentional self-harm is suspected, consider {{Psychiatric / Behavioral}} and assess scene safety."
      ],
      "promptNote": "SUSPECTED OPIOID OVERDOSE WITH ABNORMAL BREATHING IS TIME-CRITICAL. NALOXONE DOES NOT REPLACE CPR OR EMERGENCY MEDICAL EVALUATION. NEVER INDUCE VOMITING."
    }
  },
  "medical-PSYCH": {
    "keywords": [
      "Psychiatric Emergency",
      "Mental Health Crisis",
      "Behavioral Emergency",
      "Psychiatric Crisis",
      "Suicidal",
      "Suicide Threat",
      "Suicide Attempt",
      "Self Harm",
      "Self Injury",
      "Homicidal Threat",
      "Threatening Others",
      "Aggressive Behavior",
      "Violent Behavior",
      "Psychosis",
      "Hallucinations",
      "Delusions",
      "Panic",
      "Severe Agitation",
      "Mental Breakdown",
      "Crisis Evaluation"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What is the patient doing or saying that concerns you?"
        },
        {
          "say": "Is anyone in immediate danger, or is the patient violent or threatening?"
        },
        {
          "say": "Are weapons or other means of harm accessible?"
        },
        {
          "say": "Has the patient threatened or attempted to harm themselves or others?"
        },
        {
          "say": "Is there an injury, overdose, abnormal breathing, confusion, or other medical distress?"
        },
        {
          "say": "Has the patient used alcohol or drugs?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Severe agitation with signs of medical distress.",
            "Suspected overdose, poisoning, or serious self-inflicted injury.",
            "Active self-harm attempt with injury or immediate medical danger."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Psychiatric or behavioral complaint without critical medical symptoms.",
            "Suicidal statements or threats without reported injury or acute medical symptoms; urgent safety assessment and appropriate crisis response still required.",
            "Unusual behavior with known psychiatric history and no critical medical symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Immediate Safety / Medical Warning Signs",
        "items": [
          "Current threats or attempts to harm self or others.",
          "Access to weapons or other dangerous means.",
          "Severe agitation, aggression, or uncontrollable behavior.",
          "Confusion, reduced consciousness, or abnormal breathing.",
          "Profuse sweating, overheating, or collapse."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Keep the caller and bystanders in a safe location.",
            "If anyone feels threatened, have them move away to safety.",
            "Speak calmly, using simple and reassuring language."
          ],
          [
            "If safe, remain with the patient and continue speaking calmly.",
            "Do not attempt to physically restrain the patient or take away a weapon.",
            "If safe to do so without confrontation, reduce access to dangerous objects or substances."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If self-inflicted injuries are present, go to {{Traumatic Injuries}} or {{Bleeding}}.",
        "If overdose or poisoning is suspected, go to {{Overdose / Poisoning}}.",
        "If diabetic complications are suspected, go to {{Diabetic Problems}}."
      ],
      "promptNote": "PRIORITIZE SCENE SAFETY AND IDENTIFICATION OF LIFE-THREATENING MEDICAL CONDITIONS. SUICIDAL THREATS REQUIRE SERIOUS ATTENTION EVEN WHEN NO INJURY IS REPORTED. USE NON-CONFRONTATIONAL COMMUNICATION AND FOLLOW LOCAL LAW ENFORCEMENT AND CRISIS RESPONSE PROCEDURES."
    }
  },
  "medical-SEZUR": {
    "keywords": [
      "Seizures",
      "Seizure",
      "Convulsions",
      "Convulsing",
      "Epilepsy",
      "Epileptic Seizure",
      "Shaking",
      "Uncontrolled Shaking",
      "Jerking",
      "Fits",
      "Grand Mal",
      "Tonic Clonic",
      "Status Epilepticus",
      "Postictal",
      "Febrile Seizure",
      "Seizure Disorder"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient seizing now?",
          "followUp": "IF YES, How long has it lasted?"
        },
        {
          "say": "Have there been repeated seizures without recovery between them?"
        },
        {
          "say": "Is the patient breathing normally and returning to their usual awareness?"
        },
        {
          "say": "Has the patient had seizures before, and is this one different?"
        },
        {
          "say": "Was there a head injury, suspected overdose, or diabetic problem?"
        },
        {
          "say": "Is the patient pregnant or recently postpartum? (If applicable)"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Active seizure lasting 5 minutes or longer.",
            "Multiple seizures or repeated seizures without recovery.",
            "First-time seizure or unknown seizure history."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Single seizure in a patient with a known seizure disorder, now breathing normally and recovering to baseline, without critical symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Seizure Indicators",
        "items": [
          "Seizure lasting 5 minutes or longer.",
          "Repeated seizures without regaining consciousness.",
          "First-time seizure or unknown seizure history.",
          "Difficulty breathing or failure to regain consciousness after seizure.",
          "Seizure associated with pregnancy or recent childbirth."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Move dangerous objects away from the patient.",
            "Protect the patient's head with something soft if available.",
            "Do not restrain the patient or try to stop their movements."
          ],
          [
            "After the seizure stops, check whether the patient is breathing normally.",
            "If breathing normally and safe to move, position the patient on their side.",
            "Remain with the patient and speak calmly as they recover."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If seizure-related trauma is suspected, go to {{Traumatic Injuries}}.",
        "If diabetic complications are suspected, go to {{Diabetic Problems}}.",
        "If overdose or poisoning is suspected, go to {{Overdose / Poisoning}}."
      ],
      "promptNote": "NEVER RESTRAIN A SEIZING PATIENT OR PLACE ANYTHING IN THEIR MOUTH. SEIZURES LASTING 5 MINUTES OR LONGER, REPEATED SEIZURES, OR ABNORMAL BREATHING REQUIRE IMMEDIATE EMERGENCY ATTENTION. FOLLOW APPROVED SEIZURE AND AIRWAY MANAGEMENT PROTOCOLS."
    }
  },
  "medical-STRKE": {
    "keywords": [
      "Stroke",
      "CVA",
      "Cerebrovascular Accident",
      "TIA",
      "Mini Stroke",
      "Facial Droop",
      "Slurred Speech",
      "Trouble Speaking",
      "One Sided Weakness",
      "Numbness",
      "Arm Drift",
      "Sudden Paralysis",
      "Vision Loss",
      "Balance Problems",
      "BE FAST",
      "FAST",
      "Last Known Well"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "When was the patient last known to be normal (last known well)?"
        },
        {
          "say": "Is there new facial drooping or weakness/numbness on one side?"
        },
        {
          "say": "Is speech slurred, or is the patient having trouble understanding?"
        },
        {
          "say": "Is there sudden vision loss, loss of balance, or a severe headache?"
        },
        {
          "say": "Have the symptoms improved or disappeared?"
        },
        {
          "say": "Is there a recent head injury or use of blood-thinning medication?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Marked decrease in level of consciousness.",
            "New one-sided weakness, numbness, or paralysis.",
            "New facial drooping or speech difficulties.",
            "Suspected stroke or TIA, even if symptoms have resolved."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "History of stroke with no new or worsening symptoms.",
            "Chronic neurological deficits without acute changes or other critical symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "BE-FAST Stroke Assessment",
        "items": [
          "BALANCE: Sudden loss of balance or coordination?",
          "EYES: Sudden vision loss, blurred vision, or double vision?",
          "FACE: Does one side of the face droop when smiling?",
          "ARMS: Does one arm drift downward when both arms are raised?",
          "SPEECH: Is speech slurred, abnormal, or difficult to understand?"
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient stop activity and remain in a comfortable, safe position.",
            "Keep the patient calm and discourage unnecessary movement.",
            "Do not allow the patient to walk or drive."
          ],
          [
            "If the patient is not fully alert, is drooling, or has difficulty swallowing, follow {{Airway Control (Non-Trauma)}} for safe positioning.",
            "Gather the patient's medications and medical information if readily available.",
            "Record the exact last known well time, if possible."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If sudden severe headache is the primary complaint, go to {{Headache}}.",
        "If symptoms followed a head injury, go to {{Traumatic Injuries}}.",
        "If diabetic complications are suspected, go to {{Diabetic Problems}}."
      ],
      "promptNote": "TIME IS CRITICAL IN SUSPECTED STROKE. RECORD THE LAST KNOWN WELL TIME AND REPORT ALL NEW NEUROLOGICAL DEFICITS. DO NOT GIVE FOOD, DRINK, OR ASPIRIN."
    }
  },
  "medical-UKNPB": {
    "keywords": [
      "Unknown Problem",
      "Unknown Medical",
      "Unknown Complaint",
      "Unknown Emergency",
      "Unresponsive Caller",
      "Silent 911 Call",
      "Open Line",
      "No Information",
      "Unable to Communicate",
      "Unexplained Collapse",
      "Found Down",
      "Person Down",
      "Medical Problem Unknown",
      "Unspecified Illness"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What is happening, and what can you see or hear?"
        },
        {
          "say": "Can anyone reach or speak to the patient safely?"
        },
        {
          "say": "Is the patient awake and breathing normally?"
        },
        {
          "say": "Is there obvious bleeding, injury, breathing difficulty, or unusual behavior?"
        },
        {
          "say": "Are there immediate hazards or another witness who can help?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Unresponsive patient with unknown condition.",
            "Severe breathing difficulty.",
            "Multiple fainting episodes."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Generalized weakness without critical symptoms.",
            "Patient assist without reported injury or acute illness.",
            "Unknown complaint with patient confirmed alert, breathing normally, and no high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Unknown Problem Indicators",
        "items": [
          "Unconscious or unresponsive patient.",
          "Absent, abnormal, or gasping respirations.",
          "Decreased level of consciousness.",
          "Serious bleeding or visible traumatic injuries.",
          "Severe breathing difficulty."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Keep the caller and bystanders in a safe location.",
            "If safe, have someone remain with the patient.",
            "Do not move the patient unnecessarily."
          ],
          [
            "If the patient is unresponsive, check for normal breathing.",
            "If unresponsive but breathing normally, follow {{Airway Control (Non-Trauma)}}.",
            "If unresponsive and not breathing normally, follow {{Cardiac or Respiratory Arrest}}."
          ]
        ]
      },
      "prompts": [
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If significant bleeding or injury is discovered, go to {{Traumatic Injuries}} or {{Bleeding}}.",
        "If breathing difficulty is identified, go to {{Breathing Problems}}.",
        "If chest pain is identified, go to {{Chest Pain}}."
      ],
      "promptNote": "UNKNOWN PROBLEM IS A GENERAL ASSESSMENT CATEGORY. PRIORITIZE LOCATION, RESPONSIVENESS, NORMAL BREATHING, AND SCENE SAFETY. DO NOT ASSUME AN UNKNOWN CONDITION IS LOW PRIORITY."
    }
  },
  "medical-MDCLALRM": {
    "keywords": [
      "Medical Alarm",
      "Medical Alert",
      "Life Alert",
      "Lifeline",
      "Emergency Pendant",
      "Medical Pendant",
      "Help Button",
      "Emergency Button",
      "Personal Emergency Response System",
      "PERS",
      "Fall Detection",
      "Fall Alert",
      "Alarm Activation",
      "Medical Alarm Company",
      "Monitoring Center",
      "No Contact",
      "Unanswered Alarm",
      "Accidental Activation",
      "Keyholder"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What location and type of medical alarm activated?"
        },
        {
          "say": "Has anyone made contact with the patient?"
        },
        {
          "say": "If contact is established, is the patient awake and breathing normally?"
        },
        {
          "say": "Was a fall, injury, illness, or other complaint reported?"
        },
        {
          "say": "When did the alarm activate, and is it confirmed accidental?"
        },
        {
          "say": "Is there a keyholder or safe entry information for responders?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Patient confirmed unconscious or unresponsive.",
            "Patient not breathing normally.",
            "Decreased level of consciousness.",
            "Patient reports chest pain, severe breathing difficulty, or stroke symptoms.",
            "Alarm activated following a serious fall or injury."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Medical alarm activation with no patient contact and unknown condition, pending further assessment.",
            "Medical alarm activation with patient requesting assistance but no critical symptoms.",
            "Automatic fall detection with patient awake, breathing normally, and no reported serious injury."
          ]
        }
      ],
      "sideList": {
        "title": "Medical Alarm Information",
        "items": [
          "Manual activation: Patient pressed an emergency button.",
          "Automatic activation: Fall detection or other sensor triggered.",
          "Voice contact: Patient can communicate with monitoring center.",
          "No voice contact: Patient's condition cannot be confirmed.",
          "Accidental activation: Patient confirms no assistance needed."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "If the patient can communicate, ask them to remain in a safe and comfortable position.",
            "Reassure the patient that assistance is being arranged.",
            "Advise the patient not to attempt to stand or walk if injured, dizzy, or weak."
          ],
          [
            "If the patient is unresponsive, have a person physically present check for normal breathing if safe.",
            "If unconscious but breathing normally, follow {{Airway Control (Non-Trauma)}}.",
            "If unconscious and not breathing normally, follow {{Cardiac or Respiratory Arrest}}."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If a fall or injury is confirmed, go to {{Traumatic Injuries}}.",
        "If chest pain is reported, go to {{Chest Pain}}.",
        "If breathing difficulty is reported, go to {{Breathing Problems}}."
      ],
      "promptNote": "AN UNANSWERED MEDICAL ALARM DOES NOT CONFIRM THAT THE PATIENT IS SAFE OR IN DISTRESS. DOCUMENT WHETHER THE PATIENT'S CONDITION IS VERIFIED OR UNKNOWN. USE CONFIRMED SYMPTOMS TO DETERMINE MEDICAL PRIORITY AND FOLLOW LOCAL PROCEDURES FOR UNVERIFIED ALARMS, ACCESS, AND CANCELLATION."
    }
  },
  "medical-ANMLB": {
    "keywords": [
      "Animal Bite",
      "Dog Bite",
      "Cat Bite",
      "Wildlife Bite",
      "Bitten",
      "Animal Attack",
      "Animal Scratch",
      "Dog Attack",
      "Cat Scratch",
      "Rabies",
      "Rabid Animal",
      "Stray Animal",
      "Wild Animal",
      "Raccoon Bite",
      "Bat Bite",
      "Bat Exposure",
      "Bite Wound",
      "Puncture Wound",
      "Animal Injury",
      "Venomous Bite",
      "Snake Bite",
      "Human-Animal Contact"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the animal still present or threatening anyone?"
        },
        {
          "say": "What animal was involved, and when did the bite occur?"
        },
        {
          "say": "Where is the injury, and is bleeding severe?"
        },
        {
          "say": "Is there trouble breathing, severe swelling, or faintness?"
        },
        {
          "say": "Did the bite break the skin, and is the animal wild, stray, or owned?"
        },
        {
          "say": "If venom is suspected, what animal caused the bite?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Severe or uncontrolled bleeding.",
            "Significant injuries involving the head, neck, or major blood vessels.",
            "Multiple serious bite wounds or extensive tissue damage."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Minor animal bite with controlled bleeding.",
            "Superficial scratches or puncture wounds without critical symptoms.",
            "Animal bite with localized pain or swelling and no systemic symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Animal Bite Indicators",
        "items": [
          "Severe or uncontrolled bleeding.",
          "Bite injuries to the head, neck, or face with significant trauma.",
          "Multiple deep bites or extensive tissue damage.",
          "Difficulty breathing or swallowing.",
          "Rapidly developing swelling involving the airway."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the patient and caller are safely separated from the animal.",
            "Do not attempt to capture, restrain, or approach an aggressive animal.",
            "If bleeding is present, apply firm, direct pressure with a clean cloth or dressing."
          ],
          [
            "For minor wounds with controlled bleeding, gently wash the wound with soap and running water.",
            "Cover the wound with a clean dressing after washing.",
            "Do not apply a tourniquet to a venomous snakebite."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If severe bleeding is present, go to {{Bleeding}}.",
        "If a serious traumatic injury is present, go to {{Traumatic Injuries}}.",
        "If difficulty breathing or severe allergic symptoms develop, go to {{Allergic Reaction}}."
      ],
      "promptNote": "PRIORITIZE SCENE SAFETY, BLEEDING CONTROL, AND RECOGNITION OF LIFE-THREATENING INJURIES. ANIMAL BITES CAN CAUSE SERIOUS INFECTIONS EVEN WHEN THE WOUND APPEARS MINOR. POTENTIAL RABIES EXPOSURES REQUIRE PROMPT MEDICAL ASSESSMENT."
    }
  },
  "medical-ASLT": {
    "keywords": [
      "Assault",
      "Assault and Battery",
      "Battery",
      "Physical Assault",
      "Attacked",
      "Beaten",
      "Beating",
      "Fight",
      "Fighting",
      "Fistfight",
      "Punched",
      "Kicked",
      "Struck",
      "Hit",
      "Jumped",
      "Mugging",
      "Robbery Injury",
      "Domestic Assault",
      "Domestic Violence",
      "Strangulation",
      "Choking Assault",
      "Blunt Force Trauma",
      "Head Injury",
      "Facial Injury",
      "Multiple Assailants",
      "Violent Altercation",
      "Physical Altercation",
      "Victim of Violence"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the attacker still present, and are weapons involved?"
        },
        {
          "say": "What happened, and how many people are injured?"
        },
        {
          "say": "Where is the patient injured, and is there severe bleeding?"
        },
        {
          "say": "Did the patient lose consciousness or suffer a head injury?"
        },
        {
          "say": "Was the neck compressed or was the patient strangled?"
        },
        {
          "say": "Is there difficulty breathing, confusion, or new weakness?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Severe or uncontrolled bleeding.",
            "Significant head injury with altered mental status.",
            "Difficulty breathing following an assault."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Minor assault injuries without critical symptoms.",
            "Superficial cuts, abrasions, or bruising with controlled bleeding.",
            "Localized pain or swelling without serious injury indicators."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Assault Indicators",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Severe or uncontrolled bleeding.",
          "Difficulty breathing or swallowing.",
          "Head injury with confusion, vomiting, or loss of consciousness.",
          "Suspected strangulation or compression of the neck."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the caller and patient are in a safe location away from the attacker.",
            "Do not approach or confront an armed or violent individual.",
            "If the scene is unsafe, move to safety if possible."
          ],
          [
            "If a head, neck, or spinal injury is suspected, minimize unnecessary movement.",
            "Do not attempt to straighten or manipulate an injured body part.",
            "Do not remove an object embedded in a wound."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If severe bleeding is present, go to {{Bleeding}}.",
        "If significant traumatic injuries are present, go to {{Traumatic Injuries}}.",
        "If a stabbing or penetrating injury is involved, go to {{Stabbing / Penetrating Trauma}}."
      ],
      "promptNote": "ASSAULT SCENES MAY REMAIN DANGEROUS AFTER THE INITIAL INCIDENT. PRIORITIZE SCENE SAFETY, LIFE-THREATENING BLEEDING, AIRWAY PROBLEMS, AND HEAD OR NECK INJURIES. STRANGULATION MAY CAUSE SERIOUS INTERNAL INJURIES EVEN WITHOUT VISIBLE MARKS OR IMMEDIATE SYMPTOMS."
    }
  },
  "medical-BLDNG": {
    "keywords": [
      "Bleeding",
      "Blood Loss",
      "Hemorrhage",
      "Haemorrhage",
      "Severe Bleeding",
      "Uncontrolled Bleeding",
      "Heavy Bleeding",
      "Excessive Bleeding",
      "Blood Everywhere",
      "Spurting Blood",
      "Gushing Blood",
      "Arterial Bleeding",
      "Venous Bleeding",
      "Cut",
      "Deep Cut",
      "Laceration",
      "Open Wound",
      "Puncture Wound",
      "Stab Wound",
      "Amputation",
      "Severed Limb",
      "Severed Finger",
      "Nosebleed",
      "Epistaxis",
      "Rectal Bleeding",
      "Vomiting Blood",
      "Coughing Blood",
      "Internal Bleeding",
      "Wound",
      "Injury",
      "Tourniquet"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Where is the bleeding coming from, and what caused it?"
        },
        {
          "say": "Is blood spurting, flowing heavily, or soaking through dressings?"
        },
        {
          "say": "Is the patient faint, confused, pale, or clammy?"
        },
        {
          "say": "Is there an embedded object or partially/fully severed body part?"
        },
        {
          "say": "Has direct pressure or a tourniquet been applied?",
          "followUp": "IF YES, Is bleeding controlled?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Severe or uncontrolled external bleeding.",
            "Significant bleeding with signs of shock.",
            "Traumatic amputation with substantial bleeding."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Minor cuts or lacerations with controlled bleeding.",
            "Superficial wounds without significant blood loss.",
            "Nosebleed without significant blood loss or signs of shock."
          ]
        }
      ],
      "sideList": {
        "title": "Signs of Life-Threatening Bleeding",
        "items": [
          "Blood spurting or flowing continuously from a wound.",
          "Large amounts of blood pooling on the ground.",
          "Blood rapidly soaking through clothing or dressings.",
          "Bleeding that cannot be controlled with firm direct pressure.",
          "Partial or complete traumatic amputation."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the scene is safe before approaching the patient.",
            "If available, have the person providing care wear disposable gloves.",
            "Expose the bleeding area enough to identify the wound."
          ],
          [
            "If life-threatening bleeding involves an arm or leg, follow {{Tourniquet Instructions}} when a commercial tourniquet is available.",
            "If severe bleeding involves an area where a tourniquet cannot be applied, continue firm direct pressure and follow approved {{Wound Packing Instructions}} if applicable.",
            "If the patient is faint or showing signs of shock, have them lie down if their injuries and breathing allow."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}} when an injury is involved.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If life-threatening bleeding involves an extremity, go to {{Tourniquet Instructions}}.",
        "If a body part has been amputated, go to {{Amputation / Severed Body Part Instructions}}.",
        "If bleeding follows a serious injury, go to {{Traumatic Injuries}}."
      ],
      "promptNote": "LIFE-THREATENING BLEEDING REQUIRES IMMEDIATE CONTROL. APPLY FIRM DIRECT PRESSURE TO EXTERNAL BLEEDING WOUNDS. FOR SEVERE EXTREMITY BLEEDING, FOLLOW APPROVED TOURNIQUET INSTRUCTIONS."
    }
  },
  "medical-BRNS": {
    "keywords": [
      "Burns",
      "Burn Injury",
      "Thermal Burn",
      "Chemical Burn",
      "Electrical Burn",
      "Scald",
      "Scalding",
      "Hot Water Burn",
      "Steam Burn",
      "Fire Burn",
      "Flame Burn",
      "Hot Oil Burn",
      "Grease Burn",
      "Contact Burn",
      "Hot Surface",
      "Acid Burn",
      "Alkali Burn",
      "Caustic Exposure",
      "Chemical Splash",
      "Electrocution",
      "Electric Shock",
      "Lightning Strike",
      "Flash Burn",
      "Explosion Burn",
      "Smoke Inhalation",
      "Singed Hair",
      "Blistering",
      "Skin Blisters",
      "Charred Skin",
      "Peeling Skin",
      "Severe Burn",
      "Sunburn"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What caused the burn, and is the source or scene still dangerous?"
        },
        {
          "say": "Where on the body is the burn, and approximately how much area is affected?"
        },
        {
          "say": "Is the patient having trouble breathing, or was smoke inhaled?"
        },
        {
          "say": "Does the skin look charred, leathery, white, or deeply damaged?"
        },
        {
          "say": "Was the burn caused by chemicals or electricity?"
        },
        {
          "say": "When did the burn happen?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Difficulty breathing or suspected airway burns.",
            "Serious electrical injury or lightning strike.",
            "Burns accompanied by serious traumatic injuries."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Small, superficial thermal burns without critical symptoms.",
            "Minor scalds with localized redness or blistering.",
            "Limited contact burns without signs of deep tissue injury."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Burn Indicators",
        "items": [
          "Difficulty breathing, swallowing, or speaking.",
          "Burns involving the face, mouth, or neck with suspected airway injury.",
          "Smoke inhalation or exposure to hot gases in an enclosed space.",
          "Extensive burns or burns involving multiple body regions.",
          "White, leathery, blackened, or charred skin."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the scene is safe before approaching the patient.",
            "Move the patient away from the source of the burn if safe.",
            "Do not enter an area containing smoke, hazardous chemicals, or exposed electrical equipment."
          ],
          [
            "For chemical exposure, follow {{Chemical Exposure Instructions}}.",
            "If dry chemical powder is present, avoid direct contact and follow substance-specific decontamination guidance.",
            "For liquid chemical burns, flush the affected skin with running water when safe and appropriate for the substance."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}} when associated trauma is suspected.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If smoke, carbon monoxide, or toxic fumes are involved, go to {{CO / Inhalation}}.",
        "If the patient has difficulty breathing, go to {{Breathing Problems}}.",
        "If a chemical caused the injury, go to {{Chemical Exposure Instructions}}."
      ],
      "promptNote": "BURNS MAY CAUSE SERIOUS INJURY EVEN WHEN THE SKIN APPEARS RELATIVELY NORMAL. AIRWAY INJURIES CAN WORSEN AFTER SMOKE OR HEAT EXPOSURE. COOL THERMAL BURNS WITH COOL RUNNING WATER WHEN SAFE, BUT PREVENT HYPOTHERMIA IN PATIENTS WITH EXTENSIVE BURNS."
    }
  },
  "medical-EYEIN": {
    "keywords": [
      "Eye Injury",
      "Eye Pain",
      "Eye Problem",
      "Vision Loss",
      "Sudden Blindness",
      "Blurred Vision",
      "Double Vision",
      "Diplopia",
      "Partial Vision Loss",
      "Flashing Lights",
      "Floaters",
      "Red Eye",
      "Eye Redness",
      "Eye Swelling",
      "Swollen Eyelid",
      "Eye Bleeding",
      "Eye Trauma",
      "Eye Burn",
      "Chemical in Eye",
      "Chemical Splash",
      "Foreign Object in Eye",
      "Something in Eye",
      "Scratched Eye",
      "Corneal Abrasion",
      "Punctured Eye",
      "Penetrating Eye Injury",
      "Eye Infection",
      "Conjunctivitis",
      "Pink Eye",
      "Eye Discharge",
      "Eye Irritation",
      "Contact Lens Problem",
      "Eye Pressure",
      "Detached Retina",
      "Glaucoma"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What happened to the eye, and when did it begin?"
        },
        {
          "say": "Is there sudden loss or change of vision?"
        },
        {
          "say": "Was there an injury, chemical splash, or object entering the eye?"
        },
        {
          "say": "Is anything still embedded in the eye?"
        },
        {
          "say": "Is there severe pain, bleeding, or swelling?"
        },
        {
          "say": "Are there new stroke-like symptoms, such as weakness or trouble speaking?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Sudden vision loss accompanied by suspected stroke symptoms.",
            "Severe eye injury with significant head or facial trauma.",
            "Penetrating eye injury with associated critical symptoms."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Isolated sudden vision loss without other critical symptoms; urgent medical evaluation required.",
            "Eye pain or visual disturbance without critical systemic symptoms.",
            "Minor eye injuries without critical symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Eye Problem Indicators",
        "items": [
          "Sudden partial or complete vision loss.",
          "Sudden vision changes with weakness, facial drooping, or speech difficulties.",
          "Severe eye pain accompanied by headache, nausea, or vomiting.",
          "Penetrating injury or an object embedded in the eye.",
          "Significant bleeding or visible damage to the eyeball."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient stop activity and remain in a safe, comfortable position.",
            "Advise the patient not to rub, press, or scratch the affected eye.",
            "Do not attempt to remove an object embedded in the eyeball."
          ],
          [
            "If a chemical entered the eye, immediately begin gentle irrigation with clean, lukewarm running water when safe.",
            "Continue irrigation for at least 20 minutes, or as directed by Poison Control or approved protocols.",
            "Direct the flow of water away from the unaffected eye."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally following trauma, go to {{Airway Control (Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If sudden vision loss is accompanied by weakness, facial drooping, or speech difficulties, go to {{Stroke / CVA}}.",
        "If the eye injury followed significant head or facial trauma, go to {{Traumatic Injuries}}.",
        "If chemicals entered the eye, go to {{Eye Irrigation Instructions}}."
      ],
      "promptNote": "SUDDEN VISION LOSS IS A TIME-SENSITIVE MEDICAL EMERGENCY EVEN WITHOUT PAIN. CHEMICAL EYE EXPOSURES REQUIRE IMMEDIATE IRRIGATION WHEN SAFE. NEVER APPLY PRESSURE TO A PENETRATED OR RUPTURED EYEBALL OR ATTEMPT TO REMOVE AN EMBEDDED OBJECT."
    }
  },
  "medical-FAA": {
    "keywords": [
      "Fall",
      "Fell",
      "Fallen",
      "Falling",
      "Slip and Fall",
      "Slipped",
      "Tripped",
      "Stumbled",
      "Ground Level Fall",
      "GLF",
      "Fall From Standing",
      "Fall From Height",
      "Elevated Fall",
      "Ladder Fall",
      "Stair Fall",
      "Fell Down Stairs",
      "Fell Out of Bed",
      "Fell From Chair",
      "Roof Fall",
      "Balcony Fall",
      "Trip and Fall",
      "Elderly Fall",
      "Senior Fall",
      "Unwitnessed Fall",
      "Found on Floor",
      "Found Down",
      "Lift Assist",
      "Patient Assist",
      "Can't Get Up",
      "Unable to Get Up",
      "Head Strike",
      "Hit Head",
      "Fall Injury",
      "Hip Injury",
      "Suspected Fracture",
      "Loss of Balance",
      "Collapse"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "From where and approximately how far did the patient fall?"
        },
        {
          "say": "What caused the fall: a trip, dizziness, or collapse?"
        },
        {
          "say": "Did the patient strike their head or lose consciousness?"
        },
        {
          "say": "Is there severe bleeding or significant pain?",
          "followUp": "IF YES, Where?"
        },
        {
          "say": "Is there neck/back pain, numbness, or difficulty moving?"
        },
        {
          "say": "Is the patient still on the ground or unable to get up?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Significant head injury with confusion, repeated vomiting, or neurological symptoms.",
            "Suspected spinal injury with new weakness, numbness, or paralysis.",
            "Severe or uncontrolled bleeding."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Ground-level fall with minor injuries and no critical symptoms.",
            "Minor bruising, abrasions, or localized pain following a fall.",
            "Suspected isolated extremity injury without critical symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Fall Indicators",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Absent or abnormal breathing.",
          "Loss of consciousness before or after the fall.",
          "Significant head injury or altered mental status.",
          "Severe neck or back pain following the fall."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the scene is safe before approaching the patient.",
            "Have the patient remain still until the extent of their injuries is assessed.",
            "Do not force the patient to stand or walk."
          ],
          [
            "If the patient is in immediate danger, assist them to safety only when necessary and safe.",
            "If the patient is trapped, do not attempt a hazardous rescue.",
            "Keep the patient warm and comfortable while awaiting responders."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If significant head, neck, or spinal injury is suspected, go to {{Traumatic Injuries}}.",
        "If severe bleeding is present, go to {{Bleeding}}.",
        "If an obvious fracture or dislocation is present, go to {{Fractures / Dislocations}}."
      ],
      "promptNote": "FALLS MAY RESULT FROM AN UNDERLYING MEDICAL EMERGENCY RATHER THAN A SIMPLE ACCIDENT. ALWAYS ASSESS WHETHER DIZZINESS, FAINTING, CHEST PAIN, SEIZURES, OR STROKE SYMPTOMS PRECEDED THE FALL. HEAD INJURIES CAN BE SERIOUS EVEN WITHOUT VISIBLE BLEEDING, PARTICULARLY IN PATIENTS TAKING BLOOD THINNERS."
    }
  },
  "medical-GUNSHT": {
    "keywords": [
      "Gunshot",
      "Gunshot Wound",
      "GSW",
      "Shot",
      "Shot in Chest",
      "Shot in Head",
      "Shot in Leg",
      "Shot in Arm",
      "Shooting",
      "Shot Multiple Times",
      "Multiple Gunshot Wounds",
      "Firearm Injury",
      "Bullet Wound",
      "Bullet Injury",
      "Gunfire",
      "Drive-By Shooting",
      "Accidental Discharge",
      "Accidental Shooting",
      "Self-Inflicted Gunshot",
      "Penetrating Trauma",
      "Penetrating Injury",
      "Ballistic Injury",
      "Grazed by Bullet",
      "Bullet Graze",
      "Gunshot Victim",
      "Active Shooter",
      "Shots Fired",
      "Wounded by Gunfire"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the shooter still present, and is the scene safe?"
        },
        {
          "say": "How many people were shot, and where are the wounds?"
        },
        {
          "say": "Is the patient awake and breathing normally?"
        },
        {
          "say": "Is there severe bleeding?",
          "followUp": "IF YES, Where?"
        },
        {
          "say": "Is there difficulty breathing or a wound to the chest, neck, head, or abdomen?"
        },
        {
          "say": "Is the patient faint, confused, or showing signs of shock?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Severe or uncontrolled external bleeding.",
            "Suspected internal bleeding.",
            "Difficulty breathing following a gunshot wound."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Superficial bullet graze without critical symptoms.",
            "Minor isolated extremity gunshot injury with controlled bleeding and no critical symptoms, subject to local protocol.",
            "Previously treated gunshot wound with a noncritical complaint and no new high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Gunshot Injury Indicators",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Absent, abnormal, or gasping respirations.",
          "Severe or uncontrolled bleeding.",
          "Gunshot wounds involving the head, neck, chest, abdomen, or pelvis.",
          "Difficulty breathing following a chest injury."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the caller and patient are in a safe location away from gunfire.",
            "Do not approach or confront an armed individual.",
            "Do not enter an unsecured or actively dangerous scene."
          ],
          [
            "If a penetrating chest wound is present, follow {{Open Chest Wound Instructions}}.",
            "Do not place an airtight improvised dressing over a chest wound.",
            "If a commercial vented chest seal is available, follow approved instructions for its use."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If severe external bleeding is present, go to {{Bleeding}}.",
        "If life-threatening bleeding involves an extremity, go to {{Tourniquet Instructions}}.",
        "If a penetrating chest wound is present, go to {{Open Chest Wound Instructions}}."
      ],
      "promptNote": "GUNSHOT WOUNDS CAN CAUSE LIFE-THREATENING INTERNAL INJURIES EVEN WHEN EXTERNAL BLEEDING APPEARS MINOR. PRIORITIZE SCENE SAFETY, CONTROL OF SEVERE EXTERNAL BLEEDING, BREATHING ASSESSMENT, AND RECOGNITION OF SHOCK. DO NOT ASSUME THAT A PATIENT IS STABLE BECAUSE THEY ARE CONSCIOUS AND SPEAKING."
    }
  },
  "medical-HTCDEX": {
    "keywords": [
      "Heat Exposure",
      "Cold Exposure",
      "Heat Exhaustion",
      "Heatstroke",
      "Heat Stroke",
      "Hyperthermia",
      "Hypothermia",
      "Frostbite",
      "Frostnip",
      "Heat Illness",
      "Heat Emergency",
      "Cold Emergency",
      "Overheating",
      "Overheated",
      "Heat Stress",
      "Heat Cramps",
      "Heat Syncope",
      "Heat Collapse",
      "Dehydration",
      "Sun Exposure",
      "Extreme Heat",
      "Extreme Cold",
      "Freezing",
      "Frozen",
      "Cold Injury",
      "Cold Water Immersion",
      "Ice Water",
      "Exposure to Elements",
      "Exposure Victim",
      "Found Outside",
      "Heat Wave",
      "Heat Fatigue",
      "Shivering",
      "Not Shivering",
      "Confusion in Heat",
      "Heat-Related Illness"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient exposed to extreme heat or cold right now?"
        },
        {
          "say": "What happened, and approximately how long was the exposure?"
        },
        {
          "say": "Is the patient confused, faint, seizing, or unusually drowsy?"
        },
        {
          "say": "Is the patient breathing normally?"
        },
        {
          "say": "Is the patient very hot, sweating heavily, shivering, or unusually cold?"
        },
        {
          "say": "Is there frostbite, a measured temperature, or another serious symptom?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Suspected heatstroke.",
            "Heat exposure accompanied by confusion, seizures, or collapse.",
            "Severe heat illness with signs of shock."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Mild heat exhaustion without altered mental status or critical symptoms.",
            "Heat cramps without other high-priority symptoms.",
            "Mild dehydration with patient awake, alert, and able to swallow normally."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Heat / Cold Exposure Indicators",
        "items": [
          "Confusion, disorientation, or decreased level of consciousness.",
          "Unconsciousness or abnormal breathing.",
          "Suspected heatstroke with altered mental status.",
          "Collapse or seizures associated with heat exposure.",
          "Very high body temperature with severe symptoms."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the scene is safe before approaching the patient.",
            "For heat exposure, move the patient to a cooler or shaded location if safe.",
            "Stop physical activity and have the patient rest."
          ],
          [
            "For cold exposure, move the patient to a warm, sheltered location if safe.",
            "Handle a patient with suspected severe hypothermia gently and minimize unnecessary movement.",
            "Remove wet clothing when practical and replace it with dry clothing or blankets."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If suspected heatstroke is present, go to {{Heatstroke / Rapid Cooling Instructions}}.",
        "If severe cold exposure is present, go to {{Hypothermia Instructions}}.",
        "If frostbite is suspected, go to {{Frostbite Instructions}}."
      ],
      "promptNote": "HEATSTROKE AND SEVERE HYPOTHERMIA ARE LIFE-THREATENING EMERGENCIES. SUSPECTED HEATSTROKE REQUIRES IMMEDIATE RAPID COOLING, ESPECIALLY WHEN HEAT EXPOSURE IS ACCOMPANIED BY ALTERED MENTAL STATUS. SEVERE HYPOTHERMIA MAY CAUSE DANGEROUSLY SLOW BREATHING AND HEART ACTIVITY."
    }
  },
  "medical-MVAI": {
    "keywords": [
      "Motor Vehicle Accident",
      "MVA",
      "MVC",
      "Motor Vehicle Collision",
      "Traffic Accident",
      "Traffic Collision",
      "Car Accident",
      "Car Crash",
      "Vehicle Crash",
      "Auto Accident",
      "Wreck",
      "Collision with Injuries",
      "PI Accident",
      "Personal Injury Accident",
      "Rollover",
      "Vehicle Rollover",
      "Head-On Collision",
      "Rear-End Collision",
      "T-Bone Collision",
      "Side Impact",
      "Multi-Vehicle Crash",
      "Highway Accident",
      "Motorcycle Accident",
      "Motorcycle Crash",
      "Semi Truck Accident",
      "Commercial Vehicle Crash",
      "Pedestrian Struck",
      "Pedestrian Hit by Car",
      "Bicyclist Struck",
      "Vehicle into Tree",
      "Vehicle into Pole",
      "Vehicle into Building",
      "Entrapment",
      "Trapped in Vehicle",
      "Ejection",
      "Thrown from Vehicle",
      "Airbag Deployment",
      "Windshield Damage",
      "Serious Crash",
      "High-Speed Collision"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the crash scene safe, or are there traffic, fire, fuel, or electrical hazards?"
        },
        {
          "say": "How many vehicles and injured people are involved?"
        },
        {
          "say": "Is anyone unconscious, not breathing normally, or bleeding severely?"
        },
        {
          "say": "Was anyone ejected, trapped, or struck as a pedestrian or cyclist?"
        },
        {
          "say": "Was there a rollover or major damage to the passenger compartment?"
        },
        {
          "say": "What injuries or symptoms are reported, especially head, neck, chest, or abdominal injuries?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Severe or uncontrolled bleeding.",
            "Significant head injury with altered mental status.",
            "Severe chest, abdominal, or pelvic injuries."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Minor injuries following a low-impact collision without critical symptoms.",
            "Minor cuts, bruises, or abrasions with controlled bleeding.",
            "Localized extremity pain without serious injury indicators."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Motor Vehicle Accident Indicators",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Absent, abnormal, or gasping respirations.",
          "Severe or uncontrolled bleeding.",
          "Ejection or partial ejection from a vehicle.",
          "Significant intrusion into the passenger compartment."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the caller is in a safe location away from moving traffic.",
            "Do not enter an active roadway or hazardous crash scene to reach a patient.",
            "Do not approach vehicles that are on fire, unstable, or surrounded by hazardous materials."
          ],
          [
            "If a patient is trapped or pinned, do not attempt a hazardous extrication.",
            "Do not move or manipulate a vehicle that is resting against or trapping a patient.",
            "If the patient is wearing a motorcycle helmet, do not remove it routinely; follow approved airway and helmet removal instructions when necessary."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If severe bleeding is present, go to {{Bleeding}}.",
        "If significant traumatic injuries are present, go to {{Traumatic Injuries}}.",
        "If a fracture or dislocation is suspected, go to {{Fractures / Dislocations}}."
      ],
      "promptNote": "MOTOR VEHICLE COLLISIONS MAY CAUSE SERIOUS INTERNAL INJURIES EVEN WHEN EXTERNAL INJURIES APPEAR MINOR. PRIORITIZE SCENE SAFETY, PATIENT RESPONSIVENESS, NORMAL BREATHING, SEVERE BLEEDING, AND SIGNS OF SHOCK. ENTRAPMENT, EJECTION, ROLLOVER, AND SIGNIFICANT VEHICLE DAMAGE ARE IMPORTANT MECHANISM-OF-INJURY DETAILS BUT DO NOT ALONE ESTABLISH PATIENT SEVERITY."
    }
  },
  "medical-STBNG": {
    "keywords": [
      "Stabbing",
      "Stab Wound",
      "Stabbed",
      "Knife Wound",
      "Knife Attack",
      "Knife Injury",
      "Cut with Knife",
      "Slashed",
      "Slashing",
      "Slash Wound",
      "Puncture Wound",
      "Penetrating Trauma",
      "Penetrating Injury",
      "Impalement",
      "Impaled",
      "Embedded Object",
      "Object Stuck in Body",
      "Sharp Object Injury",
      "Screwdriver Wound",
      "Scissors Injury",
      "Broken Glass Injury",
      "Multiple Stab Wounds",
      "Stabbed in Chest",
      "Stabbed in Back",
      "Stabbed in Abdomen",
      "Stabbed in Neck",
      "Stabbed in Leg",
      "Stabbed in Arm",
      "Self-Inflicted Stabbing",
      "Assault with Knife"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the attacker still present, and is the scene safe?"
        },
        {
          "say": "Where was the patient stabbed, and how many wounds are known?"
        },
        {
          "say": "Is the patient awake and breathing normally?"
        },
        {
          "say": "Is bleeding severe or difficult to control?"
        },
        {
          "say": "Is an object still embedded, or is tissue protruding from a wound?"
        },
        {
          "say": "Is there chest pain, trouble breathing, faintness, or confusion?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Penetrating injury involving the head, neck, chest, abdomen, back, or pelvis.",
            "Severe or uncontrolled external bleeding.",
            "Suspected internal bleeding."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Superficial cut or slash without critical symptoms.",
            "Minor isolated puncture wound with controlled bleeding and no critical symptoms.",
            "Minor isolated extremity injury without signs of serious bleeding, neurological damage, or shock, subject to local protocol."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Stabbing Injury Indicators",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Absent, abnormal, or gasping respirations.",
          "Severe or uncontrolled bleeding.",
          "Penetrating wounds involving the head, neck, chest, abdomen, back, or pelvis.",
          "Difficulty breathing following a penetrating chest injury."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the caller and patient are safe from the attacker and any weapons.",
            "Do not approach or confront an armed individual.",
            "Do not enter an unsecured or actively dangerous scene."
          ],
          [
            "If a penetrating chest wound is present, follow {{Open Chest Wound Instructions}}.",
            "Do not place an airtight improvised dressing over a chest wound.",
            "If a commercial vented chest seal is available, follow approved instructions for its use."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If severe external bleeding is present, go to {{Bleeding}}.",
        "If life-threatening bleeding involves an extremity, go to {{Tourniquet Instructions}}.",
        "If a penetrating chest wound is present, go to {{Open Chest Wound Instructions}}."
      ],
      "promptNote": "STAB WOUNDS CAN CAUSE LIFE-THREATENING INTERNAL BLEEDING AND ORGAN DAMAGE EVEN WHEN THE EXTERNAL WOUND APPEARS SMALL. DO NOT ATTEMPT TO REMOVE EMBEDDED OBJECTS OR DETERMINE THE DEPTH OF A WOUND. PENETRATING INJURIES TO THE CHEST, ABDOMEN, NECK, AND OTHER VITAL AREAS REQUIRE URGENT EVALUATION."
    }
  },
  "medical-TSZR": {
    "keywords": [
      "Taser Injury",
      "TASER",
      "Tased",
      "Tasered",
      "Taser Deployment",
      "Taser Exposure",
      "Taser Probe",
      "Taser Dart",
      "Taser Barb",
      "Conducted Electrical Weapon",
      "CEW",
      "Conducted Energy Device",
      "CED",
      "Stun Gun",
      "Stunned",
      "Electrical Weapon",
      "Electroshock Weapon",
      "Drive Stun",
      "Taser Wound",
      "Probe Embedded",
      "Embedded Dart",
      "Taser Removal",
      "Taser Complication",
      "Police Taser",
      "Less Lethal Weapon",
      "Less Lethal Injury",
      "Electrical Exposure",
      "Electrical Shock",
      "Neuromuscular Incapacitation"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the scene safe and the electrical weapon no longer discharging?"
        },
        {
          "say": "Is the patient awake, breathing normally, and acting normally?"
        },
        {
          "say": "Did the patient fall, strike their head, or lose consciousness?"
        },
        {
          "say": "Are probes still embedded?",
          "followUp": "IF YES, Where?"
        },
        {
          "say": "Is there chest pain, trouble breathing, seizure, or severe agitation?"
        },
        {
          "say": "Were there repeated or prolonged exposures?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Chest pain or suspected cardiac complications following exposure.",
            "Significant breathing difficulty.",
            "Seizure activity following exposure."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Isolated probe injury without critical symptoms.",
            "Minor localized pain or superficial injury following exposure.",
            "Patient awake, alert, and breathing normally without concerning medical symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Taser Injury Indicators",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Absent, abnormal, or gasping respirations.",
          "Chest pain, palpitations, or suspected cardiac complications.",
          "Difficulty breathing following electrical exposure.",
          "Seizure activity."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the scene is safe before approaching the patient.",
            "Do not approach an individual who remains violent or presents an immediate threat.",
            "Confirm the electrical weapon is no longer actively discharging."
          ],
          [
            "Keep the patient calm and discourage unnecessary physical activity.",
            "Monitor the patient's breathing and level of responsiveness.",
            "If the patient complains of chest pain, avoid unnecessary movement."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Non-Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If significant trauma occurred during a fall, go to {{Traumatic Injuries}}.",
        "If the patient is experiencing chest pain, go to {{Chest Pain}}.",
        "If the patient is experiencing breathing difficulty, go to {{Breathing Problems}}."
      ],
      "promptNote": "MOST BRIEF CONDUCTED ELECTRICAL WEAPON EXPOSURES DO NOT CAUSE SERIOUS MEDICAL COMPLICATIONS IN OTHERWISE ASYMPTOMATIC PATIENTS. HOWEVER, CHEST PAIN, DIFFICULTY BREATHING, LOSS OF CONSCIOUSNESS, SEIZURES, ALTERED MENTAL STATUS, AND SIGNIFICANT TRAUMATIC INJURIES REQUIRE URGENT ASSESSMENT. FALLS AND PENETRATING PROBE INJURIES MAY BE MORE SIGNIFICANT THAN THE ELECTRICAL EXPOSURE ITSELF."
    }
  },
  "medical-TRMTIC": {
    "keywords": [
      "Trauma",
      "Traumatic Injury",
      "Physical Injury",
      "Serious Injury",
      "Blunt Force Trauma",
      "Blunt Trauma",
      "Head Injury",
      "Head Trauma",
      "Concussion",
      "Neck Injury",
      "Spinal Injury",
      "Back Injury",
      "Chest Injury",
      "Abdominal Injury",
      "Pelvic Injury",
      "Extremity Injury",
      "Broken Bone",
      "Fracture",
      "Dislocation",
      "Crush Injury",
      "Crushed",
      "Pinned",
      "Entrapment",
      "Impalement",
      "Penetrating Injury",
      "Multiple Injuries",
      "Multiple Trauma",
      "Polytrauma",
      "Internal Bleeding",
      "Internal Injury",
      "Amputation",
      "Severed Limb",
      "Laceration",
      "Open Fracture",
      "Deformity",
      "Industrial Accident",
      "Workplace Injury",
      "Machinery Injury",
      "Heavy Object Fell on Patient",
      "Structural Collapse",
      "Blast Injury",
      "Explosion Injury"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What happened, and is the scene safe?"
        },
        {
          "say": "Where is the patient injured, and are there multiple injuries?"
        },
        {
          "say": "Is the patient awake and breathing normally?"
        },
        {
          "say": "Is there severe bleeding, an embedded object, or an amputation?"
        },
        {
          "say": "Is there a head, neck, back, chest, abdominal, or pelvic injury?"
        },
        {
          "say": "Is the patient trapped or crushed, or experiencing numbness, weakness, or faintness?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unconscious/not breathing normally.",
            "Decreased level of consciousness.",
            "Severe or uncontrolled bleeding.",
            "Significant head injury with altered mental status.",
            "Suspected spinal injury with neurological deficits."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Minor isolated traumatic injury without critical symptoms.",
            "Minor bruising, abrasions, or superficial wounds with controlled bleeding.",
            "Minor sprain, strain, or joint injury without serious injury indicators."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Trauma Indicators",
        "items": [
          "Unconsciousness or decreased level of consciousness.",
          "Absent, abnormal, or gasping respirations.",
          "Severe or uncontrolled bleeding.",
          "Significant head injury with confusion, repeated vomiting, or neurological symptoms.",
          "Suspected spinal injury with weakness, numbness, or paralysis."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Ensure the scene is safe before approaching the patient.",
            "Do not enter an unstable structure, hazardous work area, or other dangerous location.",
            "Have the patient remain still and avoid unnecessary movement."
          ],
          [
            "If a body part is crushed or trapped, do not attempt a hazardous rescue or move heavy machinery.",
            "If the patient is trapped, follow {{Entrapment / Crush Injury Instructions}}.",
            "If a fracture is suspected, support the injured area in the position found without forcing movement."
          ]
        ]
      },
      "prompts": [
        "If unconscious but breathing normally, go to {{Airway Control (Trauma)}}.",
        "If unconscious, NOT breathing normally, go to {{Cardiac or Respiratory Arrest}} for the appropriate age group.",
        "If severe bleeding is present, go to {{Bleeding}}.",
        "If life-threatening extremity bleeding is present, go to {{Tourniquet Instructions}}.",
        "If a fracture or dislocation is suspected, go to {{Fractures / Dislocations}}."
      ],
      "promptNote": "SERIOUS TRAUMATIC INJURIES MAY CAUSE INTERNAL BLEEDING, ORGAN DAMAGE, OR SPINAL INJURY EVEN WHEN EXTERNAL INJURIES APPEAR MINOR. PRIORITIZE SCENE SAFETY, RESPONSIVENESS, NORMAL BREATHING, CONTROL OF LIFE-THREATENING BLEEDING, AND SIGNS OF SHOCK. DO NOT ATTEMPT TO REMOVE EMBEDDED OBJECTS, STRAIGHTEN FRACTURES, OR MOVE PATIENTS UNNECESSARILY."
    }
  },
  "medical-CRA": {
    "keywords": [
      "Cardiac Arrest",
      "Respiratory Arrest",
      "CPR",
      "Cardiopulmonary Resuscitation",
      "Not Breathing",
      "Stopped Breathing",
      "Unresponsive",
      "Unconscious Not Breathing",
      "No Signs of Life",
      "Gasping",
      "Agonal Breathing",
      "AED",
      "Defibrillator",
      "Heart Stopped",
      "Pulseless",
      "Sudden Collapse",
      "Found Unresponsive",
      "Infant CPR",
      "Child CPR",
      "Adult CPR"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient awake and responding when you shout and tap them?"
        },
        {
          "say": "Is the patient breathing normally? (Gasping or occasional snorting breaths are NOT normal breathing.)"
        },
        {
          "say": "Approximately how old is the patient: infant, child, or adult?"
        },
        {
          "say": "Is anyone performing CPR right now?"
        },
        {
          "say": "Is an AED available or being brought to the patient?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Any suspected cardiac arrest.",
            "Any unresponsive patient not breathing normally, including gasping.",
            "Suspected respiratory arrest with absent or abnormal breathing.",
            "CPR in progress or AED use for a suspected arrest."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Not applicable for confirmed or suspected cardiac or respiratory arrest. Dispatch the highest-priority response according to local protocol."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Arrest Indicators",
        "items": [
          "Unresponsive and not breathing normally.",
          "Unresponsive with only gasping or occasional abnormal breaths.",
          "Witnessed sudden collapse followed by unresponsiveness.",
          "Suspected respiratory arrest, including after choking, drowning, or overdose.",
          "Patient becomes unresponsive and stops breathing normally during the call."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Confirm the scene is safe for the caller to approach.",
            "If the patient is unresponsive and not breathing normally, begin CPR instructions immediately; do not delay to check for a pulse.",
            "Have the caller place the patient on their back on a firm, flat surface when safe and practical."
          ],
          [
            "For a child or infant, immediately follow {{Child CPR Instructions}} or {{Infant CPR Instructions}}; rescue breaths are especially important in pediatric and breathing-related arrests.",
            "If an AED is available, have another person retrieve it without leaving the patient alone when possible.",
            "Turn on the AED and follow its spoken instructions. Expose and dry the chest as directed; use appropriate pads for the patient's size and age."
          ]
        ]
      },
      "prompts": [
        "If the patient is unresponsive and NOT breathing normally, immediately go to {{Adult CPR Instructions}}, {{Child CPR Instructions}}, or {{Infant CPR Instructions}} based on age.",
        "If an AED is available, go to {{AED Instructions}} while CPR continues whenever possible.",
        "If the patient is unresponsive but breathing normally, go to {{Airway Control (Non-Trauma)}} or {{Airway Control (Trauma)}} as appropriate; monitor breathing continuously.",
        "If opioid overdose is suspected and naloxone is available, follow {{Naloxone / Narcan Instructions}} without delaying CPR or AED use.",
        "Do not delay dispatch or CPR while gathering medical history, medication lists, or the cause of collapse."
      ],
      "promptNote": "UNRESPONSIVE WITH ABSENT OR ABNORMAL BREATHING, INCLUDING GASPING, SHOULD BE TREATED AS SUSPECTED CARDIAC ARREST. BEGIN AGE-APPROPRIATE CPR IMMEDIATELY AND USE AN AED AS SOON AS AVAILABLE. DO NOT INSTRUCT LAY CALLERS TO PERFORM A PULSE CHECK."
    }
  },
  "medical-CHKNG": {
    "keywords": [
      "Choking",
      "Choke",
      "Airway Obstruction",
      "Foreign Body Airway Obstruction",
      "Food Stuck",
      "Cannot Speak",
      "Cannot Cough",
      "Blocked Airway",
      "Heimlich",
      "Abdominal Thrusts",
      "Back Blows"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient awake and responsive?"
        },
        {
          "say": "Can the patient speak, cough forcefully, or breathe?"
        },
        {
          "say": "What is the patient's approximate age: infant, child, or adult?"
        },
        {
          "say": "What is the patient choking on, if known?"
        },
        {
          "say": "Has the obstruction cleared, or is the patient getting worse?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Severe choking with ineffective cough or inability to breathe/speak.",
            "Decreased consciousness or suspected arrest after choking.",
            "Persistent breathing difficulty after an obstruction clears."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Obstruction cleared, patient alert and breathing normally, without other critical symptoms; medical assessment as indicated."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Choking Indicators",
        "items": [
          "Unable to speak, cry, breathe, or cough effectively.",
          "Weak or silent cough, blue/gray skin, or decreasing responsiveness.",
          "Collapse or loss of consciousness."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Encourage forceful coughing if the patient can breathe and cough effectively; monitor closely.",
            "If severe choking, immediately follow {{Adult / Child Choking Instructions}} or {{Infant Choking Instructions}} based on age.",
            "Do not give food or drink or blindly sweep the mouth with fingers."
          ],
          [
            "If the patient becomes unresponsive, place them on a firm surface when safe and follow age-appropriate {{Cardiac or Respiratory Arrest}} and CPR instructions.",
            "Have someone bring an AED if available; follow {{AED Instructions}}.",
            "Continue reassessing breathing and responsiveness."
          ]
        ]
      },
      "prompts": [
        "Do not delay choking first aid to identify the object or obtain history.",
        "Use age-specific instructions; infants require different techniques from older children and adults.",
        "If the patient is unresponsive and not breathing normally, go to {{Cardiac or Respiratory Arrest}}.",
        "Update responders if the obstruction clears or the patient loses consciousness."
      ],
      "promptNote": "AN INEFFECTIVE COUGH OR INABILITY TO SPEAK OR BREATHE IS A TIME-CRITICAL AIRWAY EMERGENCY. USE APPROVED AGE-SPECIFIC CHOKING INSTRUCTIONS. DO NOT PERFORM BLIND FINGER SWEEPS."
    }
  },
  "medical-DRWN": {
    "keywords": [
      "Drowning",
      "Near Drowning",
      "Submersion",
      "Underwater",
      "Pulled From Water",
      "Pool Accident",
      "Lake Rescue",
      "Water Inhalation",
      "Submersion Injury",
      "Water Rescue"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient still in the water? Is it safe for rescuers to approach?"
        },
        {
          "say": "Is the patient awake and breathing normally?"
        },
        {
          "say": "Approximately how old is the patient?"
        },
        {
          "say": "How long was the patient underwater, if known?"
        },
        {
          "say": "Is the patient coughing, having difficulty breathing, or acting abnormally?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Any suspected drowning with abnormal breathing, altered responsiveness, or significant symptoms.",
            "Unresponsive patient or CPR in progress.",
            "Patient still submerged or needing technical water rescue; notify appropriate rescue resources."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Patient rescued, fully alert and breathing normally, with no current critical symptoms; assessment still required after suspected submersion."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Drowning Indicators",
        "items": [
          "Patient submerged or missing in water.",
          "Unresponsive, absent/abnormal breathing, or gasping.",
          "Ongoing cough, respiratory distress, confusion, or blue/gray color after rescue.",
          "Possible dive-related head or neck injury."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Do not enter unsafe water or put additional people at risk; use reach/throw assistance from a safe position when possible.",
            "Once safely out of the water, check responsiveness and normal breathing.",
            "If unresponsive and not breathing normally, begin age-appropriate CPR immediately, including rescue breaths as directed by {{Drowning CPR Instructions}}."
          ],
          [
            "Have another person retrieve an AED if available; follow its prompts once the chest is dried.",
            "If breathing normally but unresponsive, follow {{Airway Control (Non-Trauma)}} unless trauma is suspected.",
            "Keep the patient warm and monitor for worsening breathing."
          ]
        ]
      },
      "prompts": [
        "If the patient remains in water, coordinate water rescue and document last-seen location.",
        "If a dive, fall, or impact occurred, consider {{Traumatic Injuries}} and {{Airway Control (Trauma)}}.",
        "Do not attempt to expel water by abdominal thrusts or delay CPR to drain the lungs.",
        "Relay estimated submersion duration and changes in breathing to responders."
      ],
      "promptNote": "DROWNING IS PRIMARILY A BREATHING EMERGENCY. RESCUE BREATHS ARE IMPORTANT IN DROWNING-RELATED ARREST. NEVER DIRECT A CALLER INTO UNSAFE WATER."
    }
  },
  "medical-ELTRCN": {
    "keywords": [
      "Electrocution",
      "Electric Shock",
      "Electrical Injury",
      "Electrocuted",
      "Live Wire",
      "Power Line",
      "High Voltage",
      "Lightning Strike",
      "Arc Flash",
      "Electrical Burn",
      "Electrical Contact"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient still in contact with electricity or near a live wire?"
        },
        {
          "say": "Is the power disconnected and the scene confirmed safe?"
        },
        {
          "say": "Is the patient awake and breathing normally?"
        },
        {
          "say": "Was this a household electrical source, high-voltage line, or lightning strike?"
        },
        {
          "say": "Does the patient have burns, chest pain, weakness, or other injuries?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unresponsive or not breathing normally.",
            "High-voltage or lightning exposure, serious burns, or significant symptoms.",
            "Chest pain, fainting, seizure, or suspected associated trauma."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Brief low-voltage exposure with patient fully alert and no critical symptoms, subject to medical evaluation and local protocol."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Electrical Injury Indicators",
        "items": [
          "Energized wires, water near electrical equipment, or unknown power status.",
          "Unresponsiveness, abnormal breathing, collapse, or seizure.",
          "High-voltage exposure, lightning strike, or significant burns.",
          "Chest pain, palpitations, or serious trauma from a fall."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "DO NOT TOUCH the patient or electrical equipment until the power is confirmed off and the area safe.",
            "Keep everyone away from downed wires; notify the electric utility and appropriate fire responders.",
            "Once safe, assess responsiveness and normal breathing."
          ],
          [
            "If unresponsive and not breathing normally, follow {{Cardiac or Respiratory Arrest}} and {{AED Instructions}}.",
            "For burns, follow {{Burns}} after the electrical hazard is eliminated.",
            "Avoid moving the patient unnecessarily if a fall or spinal injury is suspected."
          ]
        ]
      },
      "prompts": [
        "Determine whether other people are exposed or injured.",
        "If the power cannot be isolated, keep callers clear and await trained personnel.",
        "For associated trauma, go to {{Traumatic Injuries}}.",
        "For seizure activity, go to {{Seizures}}.",
        "Relay voltage/source information only if safely known; do not delay dispatch."
      ],
      "promptNote": "ELECTRICAL SCENES CAN REMAIN LETHAL AFTER CONTACT ENDS. NEVER ASSUME A DOWNED WIRE IS DE-ENERGIZED. SCENE SAFETY COMES BEFORE PATIENT CONTACT."
    }
  },
  "medical-PRGNC": {
    "keywords": [
      "Childbirth",
      "Child Birth",
      "Labor",
      "Delivery",
      "Giving Birth",
      "Baby Coming",
      "Crowning",
      "Contractions",
      "Water Broke",
      "Pregnancy",
      "Birth",
      "Umbilical Cord",
      "Newborn",
      "Obstetric Emergency"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient pregnant and in labor, or has the baby already been delivered?"
        },
        {
          "say": "How many weeks pregnant is the patient, if known?"
        },
        {
          "say": "Is the baby visible or is there a strong urge to push?"
        },
        {
          "say": "Are contractions close together, or has the water broken?"
        },
        {
          "say": "Is there heavy bleeding, severe pain, seizure, or difficulty breathing?"
        },
        {
          "say": "If delivered: Is the baby crying or breathing normally?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Imminent delivery, delivery in progress, or birth just occurred with complications.",
            "Heavy bleeding, seizure, altered consciousness, or other critical maternal symptoms.",
            "Newborn with absent or abnormal breathing.",
            "Suspected cord prolapse, abnormal presentation, or other delivery complication."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Labor without imminent delivery or critical symptoms, according to local obstetric dispatch policy."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Childbirth Indicators",
        "items": [
          "Baby crowning or delivery occurring now.",
          "Heavy bleeding, seizure, collapse, or reduced responsiveness.",
          "Baby not breathing normally or not crying after delivery.",
          "Umbilical cord or another body part appearing before the baby's head.",
          "Premature labor or multiple births."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Keep the patient in a safe, private, comfortable place; do not have them drive.",
            "If birth appears imminent, follow {{Emergency Childbirth Instructions}} and prepare clean towels or blankets.",
            "Do not pull on the baby or umbilical cord or attempt to delay delivery."
          ],
          [
            "If the baby is born, dry and keep the newborn warm; follow {{Newborn Assessment / Resuscitation Instructions}} if not breathing normally.",
            "Monitor the mother's breathing, responsiveness, and bleeding.",
            "Do not pull on the placenta or cut the cord unless directed by an approved protocol."
          ]
        ]
      },
      "prompts": [
        "If the baby is not breathing normally, go to {{Newborn Assessment / Resuscitation Instructions}} immediately.",
        "If the mother becomes unresponsive and is not breathing normally, go to {{Cardiac or Respiratory Arrest}}.",
        "For significant bleeding, go to {{Bleeding}}.",
        "If a cord or limb appears first, notify responders immediately and follow approved obstetric emergency instructions.",
        "Obtain estimated due date and number of babies if readily available; do not delay dispatch."
      ],
      "promptNote": "IMMINENT DELIVERY AND OBSTETRIC COMPLICATIONS REQUIRE IMMEDIATE GUIDANCE. NEWBORN RESUSCITATION DIFFERS FROM ROUTINE CHILD OR INFANT CPR. FOLLOW AN APPROVED EMERGENCY CHILDBIRTH PROTOCOL."
    }
  },
  "medical-UNCON": {
    "keywords": [
      "Unconscious",
      "Unconcious",
      "Fainting",
      "Fainted",
      "Syncope",
      "Passed Out",
      "Loss of Consciousness",
      "LOC",
      "Unresponsive",
      "Collapse",
      "Found Down",
      "Near Syncope",
      "Dizzy",
      "Blacked Out"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient awake and responding now?"
        },
        {
          "say": "Is the patient breathing normally?"
        },
        {
          "say": "Did the patient faint briefly, or have they remained unconscious?"
        },
        {
          "say": "Did the patient fall, strike their head, or suffer an injury?"
        },
        {
          "say": "Is there chest pain, difficulty breathing, seizure activity, or new weakness?"
        },
        {
          "say": "When did the episode happen, and has it happened again?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unresponsive or decreased level of consciousness.",
            "Not breathing normally or suspected cardiac arrest.",
            "Fainting with chest pain, breathing difficulty, major trauma, seizure, or neurological symptoms.",
            "Repeated fainting or persistent confusion."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Single brief fainting episode, now fully alert and breathing normally, without critical symptoms or significant injury, per local policy."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Consciousness Indicators",
        "items": [
          "Unresponsive or difficult to awaken.",
          "Absent, abnormal, or gasping breathing.",
          "Fainting with chest pain, breathing difficulty, seizure, or serious injury.",
          "Persistent confusion or repeated episodes."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "If unresponsive, check normal breathing immediately.",
            "If unresponsive and not breathing normally, follow {{Cardiac or Respiratory Arrest}}.",
            "If unresponsive but breathing normally, follow {{Airway Control (Non-Trauma)}} or {{Airway Control (Trauma)}} if injury is suspected."
          ],
          [
            "If awake after fainting, have the patient rest lying down if comfortable and safe; do not allow sudden standing.",
            "Do not give food or drink until fully alert and able to swallow safely.",
            "Monitor for another episode or changes in breathing."
          ]
        ]
      },
      "prompts": [
        "If the episode followed injury, go to {{Traumatic Injuries}}.",
        "If seizure-like movements occurred, go to {{Seizures}}.",
        "If new stroke symptoms are present, go to {{Stroke / CVA}}.",
        "If chest pain is present, go to {{Chest Pain}}.",
        "Do not delay dispatch to obtain a detailed medical history."
      ],
      "promptNote": "UNRESPONSIVE WITH ABSENT OR ABNORMAL BREATHING REQUIRES IMMEDIATE CPR GUIDANCE. A PATIENT WHO REGAINS CONSCIOUSNESS MAY STILL HAVE A SERIOUS UNDERLYING CONDITION."
    }
  },
  "medical-FCLTTR": {
    "keywords": [
      "Interfacility Transfer",
      "IFT",
      "Hospital Transfer",
      "Facility Transfer",
      "Nursing Facility Transfer",
      "Medical Transport",
      "Ambulance Transfer",
      "Higher Level of Care",
      "Patient Transfer",
      "Hospital to Hospital",
      "Scheduled Transport"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What is the sending facility, exact pickup location, and receiving facility?"
        },
        {
          "say": "Is this an emergency transfer or a scheduled transport? What is the reason for transfer?"
        },
        {
          "say": "Is the patient currently stable, awake, and breathing normally?"
        },
        {
          "say": "Does the patient require oxygen, cardiac monitoring, IV medications, ventilator support, or other ongoing care?"
        },
        {
          "say": "Are there isolation precautions, mobility limitations, or special equipment needs?"
        },
        {
          "say": "Who is the sending clinician or callback contact, and is the receiving facility expecting the patient?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Acute life-threatening deterioration requiring emergency response, according to local protocol.",
            "Time-critical unstable transfer requiring advanced medical capabilities; coordinate appropriate transport resources."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Stable patient requiring stretcher or routine medical transport without advanced care needs, according to local policy."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Transfer Indicators",
        "items": [
          "Active instability, deteriorating consciousness, or abnormal breathing.",
          "Time-sensitive emergency requiring advanced care.",
          "Ventilator, continuous medication infusion, or advanced monitoring requirements.",
          "Infectious isolation or special transport hazards."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have sending-facility clinical staff continue patient care and monitoring until transfer of care.",
            "If the patient's condition deteriorates, instruct staff to activate their internal emergency response and immediately update dispatch."
          ],
          [
            "Confirm access, pickup unit/room, and safe transfer arrangements.",
            "Have clinical handoff information and required equipment ready for the transport crew."
          ]
        ]
      },
      "prompts": [
        "Determine the level of care requested by the sending clinician; do not assign BLS solely because the patient is awake.",
        "Confirm transfer acceptance and destination through established procedures.",
        "Relay infection precautions, bariatric needs, equipment, and escort requirements.",
        "If an active emergency develops, use the appropriate emergency call nature rather than treating it as routine IFT."
      ],
      "promptNote": "INTERFACILITY TRANSFERS REQUIRE CLINICAL TRANSPORT TRIAGE AND LOCAL SERVICE RULES. A STABLE APPEARANCE ALONE DOES NOT DETERMINE WHETHER BLS OR ALS TRANSPORT IS APPROPRIATE. STAFF AT THE SENDING FACILITY REMAIN RESPONSIBLE FOR PATIENT CARE UNTIL HANDOFF."
    }
  },
  "medical-LFTAST": {
    "keywords": [
      "Lift Assist",
      "Patient Lift",
      "Help Up",
      "Unable to Get Up",
      "Fallen Person",
      "Fall Without Injury",
      "Mobility Assist",
      "Bed Assist",
      "Chair Assist",
      "Non-Injury Fall",
      "Assistance Needed",
      "Person on Floor"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "Is the patient awake and breathing normally?"
        },
        {
          "say": "Did the patient fall, or do they simply need help moving?"
        },
        {
          "say": "Is there any pain, injury, bleeding, or head strike?"
        },
        {
          "say": "Why can the patient not get up? Is there new weakness, dizziness, or confusion?"
        },
        {
          "say": "Is the patient trapped, in an unsafe position, or unable to move normally?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Unresponsive or not breathing normally.",
            "Lift-assist request with acute neurological symptoms, chest pain, serious injury, or signs of shock.",
            "Significant medical instability or altered mental status."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Alert patient requesting assistance with no reported injury or acute medical symptoms, according to local policy.",
            "Minor injury or mobility difficulty without high-priority symptoms."
          ]
        }
      ],
      "sideList": {
        "title": "Critical Lift Assist Indicators",
        "items": [
          "New weakness, confusion, fainting, or difficulty breathing.",
          "Suspected fracture, head injury, or severe pain.",
          "Prolonged time on floor, entrapment, or possible crush injury.",
          "Repeated falls or inability to stand due to acute illness."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Have the patient remain in a safe, comfortable position.",
            "Do not force the patient to stand or walk.",
            "Do not attempt an unsafe lift or move someone with suspected serious injury."
          ],
          [
            "Keep the patient warm and monitor responsiveness and breathing.",
            "Clear access for responders if safe.",
            "If symptoms change, update dispatch immediately."
          ]
        ]
      },
      "prompts": [
        "If a fall occurred, consider {{Falls}} for injury screening.",
        "If stroke-like weakness or speech changes are present, go to {{Stroke / CVA}}.",
        "If the patient fainted, go to {{Unconscious / Fainting}}.",
        "Determine whether additional personnel or lifting equipment may be needed.",
        "A lift assist is not automatically a nonmedical call; screen for the reason the patient cannot rise."
      ],
      "promptNote": "NEVER ASSUME A PERSON ON THE FLOOR IS UNINJURED. NEW WEAKNESS, CONFUSION, PAIN, OR PROLONGED IMMOBILITY MAY INDICATE A MEDICAL EMERGENCY. FOLLOW LOCAL NON-TRANSPORT AND LIFT-ASSIST PROCEDURES."
    }
  },
  "medical-MCI": {
    "keywords": [
      "Mass Casualty Incident",
      "MCI",
      "Multiple Patients",
      "Multiple Casualties",
      "Mass Injury",
      "Mass Casualty",
      "Multi-Patient Incident",
      "Large Accident",
      "Disaster",
      "Multiple Victims",
      "Triage",
      "Incident Command"
    ],
    "detail": {
      "keyQuestions": [
        {
          "say": "What happened, and where is the incident located?"
        },
        {
          "say": "Is the scene safe? Are there fire, traffic, weapons, chemicals, or other hazards?"
        },
        {
          "say": "Approximately how many people are injured or potentially affected?"
        },
        {
          "say": "Are any patients unresponsive, not breathing normally, or bleeding severely?"
        },
        {
          "say": "Are patients trapped, inaccessible, or still exposed to danger?"
        },
        {
          "say": "Is an incident commander or responding agency already on scene?"
        }
      ],
      "dispatch": [
        {
          "title": "SIMULTANEOUS ALS/BLS",
          "items": [
            "Suspected or confirmed mass casualty incident with serious injuries or unknown severity.",
            "Multiple critical patients, significant mechanism, or rapidly escalating incident.",
            "Initiate local MCI notification, incident command, and mutual-aid procedures as appropriate."
          ]
        },
        {
          "title": "BLS DISPATCH",
          "items": [
            "Not a routine BLS-only classification. Resource levels and MCI activation are determined by incident scale, patient severity, and local policy."
          ]
        }
      ],
      "sideList": {
        "title": "Critical MCI Indicators",
        "items": [
          "Number of patients exceeds or may exceed routine response capacity.",
          "Multiple unresponsive, critically injured, or trapped patients.",
          "Ongoing threat, hazardous materials, fire, structural instability, or unsafe access.",
          "Need for incident command, triage, staging, or additional agencies."
        ]
      },
      "preArrival": {
        "title": "Pre-Arrival Instructions",
        "columns": [
          [
            "Direct callers and bystanders away from active hazards; do not enter an unsafe scene.",
            "If safe, encourage capable bystanders to apply direct pressure to life-threatening external bleeding.",
            "Do not ask untrained callers to enter hazardous areas or move seriously injured patients unnecessarily."
          ],
          [
            "Obtain safe access routes and potential staging locations if known.",
            "Ask callers to remain available for updates if safe.",
            "If assisting an individual critical patient, follow {{Bleeding}} or {{Cardiac or Respiratory Arrest}} as appropriate without delaying overall incident notification."
          ]
        ]
      },
      "prompts": [
        "Notify supervisor and appropriate fire, law enforcement, EMS, and specialty resources per local MCI plan.",
        "Record estimated patient count and update it as information changes; avoid presenting estimates as confirmed totals.",
        "Document hazards, access restrictions, trapped persons, and location of casualties.",
        "Coordinate with incident command; field responders conduct formal triage under the applicable system.",
        "Do not delay MCI activation while collecting detailed histories for individual patients."
      ],
      "promptNote": "AN MCI IS DEFINED OPERATIONALLY BY THE INCIDENT'S DEMAND RELATIVE TO AVAILABLE RESOURCES, NOT A UNIVERSAL FIXED PATIENT COUNT. PRIORITIZE SCENE SAFETY, EARLY NOTIFICATION, INCIDENT COMMAND, AND RESOURCE COORDINATION. THIS ROLEPLAY GUIDE IS NOT A SUBSTITUTE FOR A LOCAL MCI PLAN."
    }
  }
};
