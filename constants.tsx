
import { BodyPartData, BodyPartId } from './types';

export const EMOTION_MAP: Record<string, BodyPartId> = {
  'misunderstood': 'throat', 'silenced': 'throat', 'judged': 'throat', 'shy': 'throat', 'ignored': 'throat', 'communication': 'throat',
  'understood': 'throat', 'heard': 'throat', 'authentic': 'throat', 'honest': 'throat', 'expressive': 'throat',
  'insecure': 'upper_thighs', 'worthless': 'upper_thighs', 'unstable': 'upper_thighs', 'unsupported': 'upper_thighs', 'weak': 'upper_thighs',
  'stable': 'upper_thighs', 'grounded': 'upper_thighs',
  'unloved': 'heart', 'lonely': 'heart', 'heartbroken': 'heart', 'guarded': 'heart', 'cold': 'arms', 'rejection': 'heart',
  'loved': 'heart', 'accepted': 'heart', 'confident': 'heart', 'happy': 'heart', 'excited': 'heart', 'bold': 'heart', 'proud': 'heart', 'brave': 'heart', 'vibrant': 'heart',
  'scared': 'belly', 'anxious': 'belly', 'panicked': 'belly', 'future-dread': 'belly', 'famine': 'belly', 'survival': 'belly',
  'peaceful': 'belly', 'safe': 'belly', 'calm': 'belly', 'joyful': 'belly', 'content': 'belly', 'relaxed': 'belly', 'playful': 'belly',
  'anger': 'solar_plexus', 'shame': 'solar_plexus', 'guilt': 'solar_plexus', 'controlled': 'solar_plexus', 'powerless': 'solar_plexus',
  'overwhelmed': 'shoulders', 'burdened': 'shoulders', 'heavy': 'shoulders', 'duty': 'shoulders', 'carrying': 'shoulders',
  'perfectionism': 'thumb_nail', 'micro-management': 'thumb_nail', 'doubt': 'thumb_nail', 'restlessness': 'thumb_nail', 'worry': 'thumb_nail',
  'inspired': 'head', 'creative': 'head', 'clear': 'head', 'focused': 'head', 'visionary': 'head'
};

export const SOMATIC_STATES: Record<string, BodyPartData> = {
  chest_radiance: {
    id: 'heart',
    type: 'positive',
    name: 'Metabolic Ignition',
    rootEmotion: 'Pride Posture (Confident / Brave / Bold)',
    explanation: 'Intercostal expansion and spinal elongation signaling self-actualization.',
    simpleTerms: 'This is "Pride Posture"—your body has stopped armoring. A level 10 intensity triggers a "Metabolic Flush," burning stored fuel for pure radiance.',
    toolkit: {
      fix: {
        soft: "Gentle 'Heart-Opening' breathing: Inhale, pull shoulders back slightly, exhale release.",
        hard: "Full Victory Pose for 2 minutes + Chest-thumping to vibrate the thymus gland."
      },
      mind: {
        soft: "Savor a single positive word (e.g., 'Capably') for 30 seconds.",
        hard: "Visualizing a supernova explosion in the heart-center coating your entire life in gold."
      },
      sense: {
        soft: "Diffuse light jasmine or vanilla scents.",
        hard: "Intense Bergamot inhalation + Cold water splash to the chest for thermal activation."
      },
      habit: {
        soft: "Subtle posture check every 60 minutes.",
        hard: "The 'Mirror Roar': Look yourself in the eyes and declare 'I AM POWER' before leaving the house."
      },
      fuel: {
        soft: "Warm herbal tea (Hibiscus).",
        hard: "High-cocoa dark chocolate + Cordyceps for sustained mitochondrial power."
      }
    },
    heatmapValue: 100
  },
  stomach_peace: {
    id: 'belly',
    type: 'positive',
    name: 'Metabolic Ignition',
    rootEmotion: 'Safe / Peaceful / Content',
    explanation: 'Total engagement of the ventral vagal complex, allowing for systemic cellular repair.',
    simpleTerms: 'Switching from survival-hoarding to rest-and-digest. At level 10, this signals a total digestive reset.',
    toolkit: {
      fix: {
        soft: "Soft belly breathing: Let your stomach expand naturally with no resistance.",
        hard: "Dynamic Vagal Reset: Gargle loudly for 60 seconds followed by deep abdominal massage."
      },
      mind: {
        soft: "Briefly list 3 items of gratitude.",
        hard: "The 'Abundance Loop': Spend 5 minutes mapping how your survival needs are over-met."
      },
      sense: {
        soft: "Soft, ambient nature sounds (forest birds).",
        hard: "Deep green light therapy + binaural beats at 432Hz."
      },
      habit: {
        soft: "5 deep breaths before every meal.",
        hard: "20-minute daily meditation focused solely on the warmth of the solar plexus."
      },
      fuel: {
        soft: "Chamomile or Peppermint tea.",
        hard: "Full-spectrum Probiotics + Magnesium Glycinate for total visceral relaxation."
      }
    },
    heatmapValue: 95
  },
  vocal_radiance: {
    id: 'throat',
    type: 'positive',
    name: 'Metabolic Ignition',
    rootEmotion: 'Understood / Authentic / Honest',
    explanation: 'Release of cricothyroid tension and optimization of thyroid perfusion.',
    simpleTerms: 'Speaking your truth vibrates the thyroid and wakes up your calorie-burning engine.',
    toolkit: {
      fix: {
        soft: "Subtle humming while exhaling slowly.",
        hard: "Lion's Breath: Exhale forcefully with tongue out and eyes wide to clear vocal blocks."
      },
      mind: {
        soft: "Acknowledge one small truth you've been avoiding.",
        hard: "The 'Truth Manifesto': Write down 10 core beliefs and read them aloud with conviction."
      },
      sense: {
        soft: "Sip of warm water with honey.",
        hard: "Topical Blue Tansy on throat + Gargling with warm salt water for vibrational clarity."
      },
      habit: {
        soft: "Check throat tension during difficult conversations.",
        hard: "Weekly 'Sing-Aloud' session: Drive and sing at max volume to discharge unexpressed energy."
      },
      fuel: {
        soft: "Lemon-Ginger infusion.",
        hard: "Selenium-rich foods (Brazil nuts) to boost the thyroid 'ignited' by your voice."
      }
    },
    heatmapValue: 88
  },
  heart_armor: {
    id: 'heart',
    type: 'armor',
    name: 'Somatic Armor',
    rootEmotion: 'Zone 3: Protection (Unloved / Heartbroken)',
    explanation: 'Micro-spasms in the intercostal muscles making the heart feel "shielded".',
    simpleTerms: 'Your body is adding a barrier because it feels a lack of external connection.',
    toolkit: {
      fix: {
        soft: "Gentle chest stretches against a doorway.",
        hard: "HIIT Session: Elevate heart rate to 80% max to physically shatter the 'Armor' with blood flow."
      },
      mind: {
        soft: "Self-compassion break: 'I am doing my best.'",
        hard: "The 'Forgiveness Letter': Write it to someone (or yourself) to discharge the guardedness."
      },
      sense: {
        soft: "Hold a warm mug in both hands.",
        hard: "Contrast Showers: 30s cold / 30s hot directly on the sternum."
      },
      habit: {
        soft: "One positive social interaction per day.",
        hard: "Volunteering: Force the 'Heart Engine' into service mode to break the isolation shell."
      },
      fuel: {
        soft: "Green tea for L-theanine.",
        hard: "High-dose Omega-3s + CoQ10 to physically soften the cardiac tissue."
      }
    },
    heatmapValue: 90
  },
  belly_armor: {
    id: 'belly',
    type: 'armor',
    name: 'Somatic Armor',
    rootEmotion: 'Zone 4: Survival (Fear of Future / Panic)',
    explanation: 'The body hoards energy in the visceral area because it perceives a crisis.',
    simpleTerms: 'Your body is hoarding energy because it thinks it\'s in a war zone or famine.',
    toolkit: {
      fix: {
        soft: "Gentle 'Belly Rub' in clockwise circles.",
        hard: "Heavy Compound Lifting (Deadlifts/Squats) to signal 'Structural Strength' to the primal brain."
      },
      mind: {
        soft: "Repeat: 'In this breath, I am safe.'",
        hard: "Financial/Resource Audit: Fact-check your survival fears with hard data."
      },
      sense: {
        soft: "Soft background music.",
        hard: "Acupressure mat on the abdomen for 15 minutes to force blood to the surface."
      },
      habit: {
        soft: "Regular meal times to establish safety.",
        hard: "The 'Survival Dash': Sprints for 30 seconds to simulate and then 'conclude' a flight response."
      },
      fuel: {
        soft: "Ginger water.",
        hard: "Eliminate refined sugar + 400mg Magnesium to stop the survival-hoarding signal."
      }
    },
    heatmapValue: 75
  },
  solar_plexus_tension: {
    id: 'solar_plexus',
    type: 'tension',
    name: 'Somatic Armor',
    rootEmotion: 'Zone 5: Power (Anger / Powerless)',
    explanation: 'Celiac plexus constriction causing a "knot" where agency is stored.',
    simpleTerms: 'A knot because you are trying to "stomach" anger or loss of control.',
    toolkit: {
      fix: {
        soft: "Child's Pose to gently compress and then release the core.",
        hard: "Core to Failure: Plank or Boat Pose until muscles tremble to discharge the anger."
      },
      mind: {
        soft: "Identify one small thing you can control.",
        hard: "The 'Boundary Mapping': List where you need to say 'No' to reclaim your power."
      },
      sense: {
        soft: "Warm compress on the upper abdomen.",
        hard: "Screaming into a pillow (Vocal Discharge) to release the celiac plexus 'Knot'."
      },
      habit: {
        soft: "Practice assertive 'I' statements.",
        hard: "Martial Arts or Boxing: Direct physical output of the power-loss aggression."
      },
      fuel: {
        soft: "Warm water with lemon.",
        hard: "Digestive Bitters + B-Complex to support the adrenal system under power-stress."
      }
    },
    heatmapValue: 60
  },
  throat_tension: {
    id: 'throat',
    type: 'tension',
    name: 'Expression Block',
    rootEmotion: 'Zone 1: Expression (Misunderstood / Ignored)',
    explanation: 'Cervical muscle constriction and thyroid suppression due to unexpressed truth.',
    simpleTerms: 'You feel a "lump in your throat" because you aren\'t saying what you truly feel, which physically slows you down.',
    toolkit: {
      fix: {
        soft: "High-volume humming (low pitch) and Lion’s Breath (exhaling with tongue extended).",
        hard: "Explosive vocal scream into a pillow followed by deep neck stretches."
      },
      mind: {
        soft: "Journal prompt: 'The conversation I am avoiding having with myself is...'",
        hard: "Write your rawest anger on paper, then safely burn or destroy it to discharge pressure."
      },
      sense: {
        soft: "Vibrational therapy: Place a tuning fork or vibrating device against the collarbone.",
        hard: "Apply intense topical cooling (Peppermint oil) or heat to the throat area."
      },
      habit: {
        soft: "Daily 'Truth Dump' voice recording to externalize any suppressed micro-emotions.",
        hard: "Engage in vocal training or improv to lower the barrier for spontaneous expression."
      },
      fuel: {
        soft: "Warm salt-water gargle to stimulate the thyroid area.",
        hard: "Iodine-rich foods and Zinc to support the metabolic engine being suppressed."
      }
    },
    heatmapValue: 45
  },
  upper_thighs_armor: {
    id: 'upper_thighs',
    type: 'armor',
    name: 'Somatic Armor',
    rootEmotion: 'Zone 2: Security (Insecure / Unsupported)',
    explanation: 'The body is building "padding" in the quads/psoas to ground you against a world perceived as unstable.',
    simpleTerms: 'Your legs feel heavy or "padded" because your body is trying to keep you from being knocked over by life.',
    toolkit: {
      fix: {
        soft: "Gentle grounding walks or slow standing yoga poses.",
        hard: "Explosive movements like Box Jumps or Squats to provide 'proof' of structural stability."
      },
      mind: {
        soft: "Identify 3 'Stable Anchors' in your life (e.g., a routines, a person, a place).",
        hard: "The 'Anchor Audit': Aggressively cut out sources of instability and chaos in your week."
      },
      sense: {
        soft: "Warm bath with Epsom salts focusing on the legs.",
        hard: "Deep pressure therapy: 10kg weighted blanket on thighs for 20 minutes."
      },
      habit: {
        soft: "Daily 'Earthing' (barefoot on grass) to remind the nervous system of physical support.",
        hard: "Consistent heavy leg training (weightlifting) to signal safety and power to the lower body."
      },
      fuel: {
        soft: "Potassium-rich foods (Bananas) for muscle firing reliability.",
        hard: "Creatine and Sodium balance to ensure maximum cellular hydration and stability."
      }
    },
    heatmapValue: 35
  },
  shoulders_tension: {
    id: 'shoulders',
    type: 'tension',
    name: 'Somatic Armor',
    rootEmotion: 'Zone 6: Responsibility (Overwhelmed / Duty)',
    explanation: 'Hyper-tonicity in the trapezius and levator scapulae as if physically carrying weight.',
    simpleTerms: 'Your shoulders are tight because you are literally "carrying" everyone else\'s problems on your back.',
    toolkit: {
      fix: {
        soft: "Gentle shoulder rolls and slow, deep neck rotations.",
        hard: "Dead hangs (hanging from a bar) to allow gravity to pull the 'weight' off your frame."
      },
      mind: {
        soft: "The 'Boundary Audit': What tasks on your list belong to someone else?",
        hard: "The 'Refusal Ritual': Identify one non-essential responsibility and formally delegate or drop it."
      },
      sense: {
        soft: "Warm wheat bag or heating pad on the trapezius.",
        hard: "Acupressure: Use a massage ball on the trigger points between the spine and blade."
      },
      habit: {
        soft: "The 'Shoulder Drop' alarm: Every hour, drop your shoulders and exhale 'Ha!'",
        hard: "Weight training focused on pulling (Rows, Pull-ups) to strengthen the 'frame' against weight."
      },
      fuel: {
        soft: "Relaxing magnesium tea at night.",
        hard: "Vitamin B-Complex and Adrenal support to manage the physical load of stress."
      }
    },
    heatmapValue: 55
  },
  thumb_nail_tension: {
    id: 'thumb_nail',
    type: 'tension',
    name: 'Somatic Armor',
    rootEmotion: 'Zone 7: Detail-Worry (Perfectionism / Doubt)',
    explanation: 'Peripheral nervous energy manifesting in micro-movements and fidgeting.',
    simpleTerms: 'You are picking at your nails because your brain is looping on small details it can\'t fix yet.',
    toolkit: {
      fix: {
        soft: "Slow, rhythmic finger touching exercises (thumb to each finger).",
        hard: "Complex hand-eye coordination tasks (Juggling or Piano) to force the brain off the loop."
      },
      mind: {
        soft: "The '80/20 Rule': Identify the one big thing that matters and ignore the micro-details.",
        hard: "The 'Worry Box': Write down all the micro-details and put them in a box to be ignored."
      },
      sense: {
        soft: "Rubbing smooth stones or textures in the hands.",
        hard: "Tactile distraction: Use a textured 'fidget' ring or heavy metal worry stone."
      },
      habit: {
        soft: "Schedule 'Worry Time' (15 mins) daily so it doesn't leak into your work.",
        hard: "Digital disconnect hours where no micro-adjustments or emails can be made."
      },
      fuel: {
        soft: "L-Theanine for calm focus.",
        hard: "Limit Caffeine and stimulants that exacerbate peripheral 'jittery' signals."
      }
    },
    heatmapValue: 25
  },
  head_tension: {
    id: 'head',
    type: 'tension',
    name: 'Somatic Armor',
    rootEmotion: 'Mental Overload / Frustration',
    explanation: 'Increased intracranial pressure and blood flow due to acute mental loops.',
    simpleTerms: 'Your head feels "hot" because your brain is red-lining trying to solve an unsolvable problem.',
    toolkit: {
      fix: {
        soft: "3-minute 'Brain Dump': Write down every single thought without filtering.",
        hard: "Submerge face in ice-cold water to trigger the mammalian dive reflex and slow the brain."
      },
      mind: {
        soft: "Listen to 15 minutes of white noise or brown noise.",
        hard: "Forced cognitive reset: Solve a difficult puzzle or learn something completely new."
      },
      sense: {
        soft: "Cool compress on the forehead and temples.",
        hard: "Listen to Binaural Beats (Alpha waves) to force the brain into a different frequency."
      },
      habit: {
        soft: "Digital Sunset: No screens 60 minutes before sleep.",
        hard: "Daily meditation specifically focused on 'emptiness' or silence."
      },
      fuel: {
        soft: "Chilled Hibiscus tea to naturally lower blood pressure.",
        hard: "Phosphatidylserine and Omega-3s to support the brain's recovery from overload."
      }
    },
    heatmapValue: 85
  }
};
