const PROGRAM = {
  athlete: "Natalia Savinova",
  phase: "Phase 1",
  startDate: "2025-04-06",
  coach: "Harry Williams",
  website: "ghettomovement.com/online-harrywilliams",

  sessions: [
    {
      id: "wrist-warmup",
      name: "Wrist Warm Up",
      category: "Warm Up",
      notes: "1-3 rounds, no rest. Only do more than 1 round if the wrists feel they need it.",
      blocks: [
        {
          id: "wrist-A",
          rounds: "1-3",
          rest: "No rest",
          exercises: [
            {
              id: "wrist-A1",
              code: "A1",
              name: "First knuckle raises / heel raises",
              defaultReps: 20,
              repType: "reps",
              notes: "Steady pace, focus on contractions in forearms while pushing up and down."
            },
            {
              id: "wrist-A2",
              code: "A2",
              name: "Fin pushups",
              defaultReps: 12,
              repType: "reps",
              notes: "Exaggerate both ends - draw chest to hands at bottom, tense tricep at top with external rotation."
            },
            {
              id: "wrist-A3",
              code: "A3",
              name: "Wrist rolls",
              defaultReps: 8,
              repType: "reps",
              notes: "Hold more weight in knuckles than fingers, exaggerate ulnar and radial deviation."
            }
          ]
        }
      ]
    },
    {
      id: "shoulder-warmup",
      name: "Shoulder Warm Up",
      category: "Warm Up",
      notes: "1 round, no rest.",
      blocks: [
        {
          id: "shoulder-A",
          rounds: "1",
          rest: "No rest",
          exercises: [
            {
              id: "shoulder-A1",
              code: "A1",
              name: "Passive hang",
              defaultReps: 60,
              repType: "seconds",
              notes: "60-120 sec accumulated. Minimise chalk use - challenge grip and forearms."
            },
            {
              id: "shoulder-A2",
              code: "A2",
              name: "Pec stretch",
              defaultReps: 30,
              repType: "seconds/side",
              notes: "30 sec each side. Use body rotation to apply pressure, keep anterior delt/pec glued to floor."
            },
            {
              id: "shoulder-A3",
              code: "A3",
              name: "Pray to the handstand gods",
              defaultReps: 60,
              repType: "seconds",
              notes: "Tucked tailbone, weight in shoulders not spine. 30s normal, 20s arch, last 10s re-tuck."
            }
          ]
        }
      ]
    },
    {
      id: "em1",
      name: "Equilibrium & Mobility 1",
      category: "E&M",
      blocks: [
        {
          id: "em1-A",
          rounds: "1",
          rest: "No rest",
          exercises: [
            {
              id: "em1-A1",
              code: "A1",
              name: "Supine bodyline drill",
              defaultReps: 60,
              repType: "seconds",
              notes: "Lumbar spine connected, open up. Every muscle tight with 1.25-2.5kg weight."
            },
            {
              id: "em1-A2",
              code: "A2",
              name: "Figure 4 rotations",
              defaultReps: 60,
              repType: "seconds",
              notes: "Sit upright, rotate through hips keeping both glutes pressed to floor."
            },
            {
              id: "em1-A3",
              code: "A3",
              name: "Prone bodyline drill",
              defaultReps: 60,
              repType: "seconds",
              notes: "Shoulders to ears, arms straight, everything tight, push tops of feet into floor."
            },
            {
              id: "em1-A4",
              code: "A4",
              name: "Weighted and resisted tailors",
              defaultReps: 60,
              repType: "seconds",
              notes: "60s letting weight win, then 5x5s resist up with weights/hands, then actively push knees to ground 5s."
            }
          ]
        },
        {
          id: "em1-B",
          rounds: "3",
          rest: "60 sec between rounds",
          restBefore: "180 sec",
          exercises: [
            {
              id: "em1-B1",
              code: "B1",
              name: "Chest to wall handstand",
              defaultReps: 40,
              repType: "seconds",
              notes: "40-60 sec. Add 1 sec to all rounds each week. Stay still, stare at same spot. Only toes touch wall.",
              progressive: "+1 sec/week to all rounds"
            },
            {
              id: "em1-B2",
              code: "B2",
              name: "Straddle ups",
              defaultReps: 5,
              repType: "reps",
              holdTime: 5,
              notes: "5 reps with 5 sec hold each. Hold done in standing upright split, contract glutes/quads to minimise anterior pelvic tilt."
            }
          ]
        },
        {
          id: "em1-C",
          rounds: "1",
          rest: "Rest as required",
          restBefore: "120 sec",
          exercises: [
            {
              id: "em1-C1",
              code: "C1",
              name: "Heel pull from the wall",
              defaultReps: 20,
              repType: "reps (accumulated)",
              notes: "20-40 accumulated. Heel to wall, belly to spine, curled fingers, do heel raise while driving fingertips into floor. Add 1 rep per session.",
              progressive: "+1 rep/session"
            }
          ]
        },
        {
          id: "em1-D",
          rounds: "3",
          rest: "60 sec between rounds",
          restBefore: "180 sec",
          exercises: [
            {
              id: "em1-D1",
              code: "D1",
              name: "Shoulder line push-up from wall",
              defaultReps: 5,
              repType: "reps",
              notes: "5-10 reps. Toe to wall, shoulders in front of wrists, pull hips forwards. Add 1 rep to 1 round per session.",
              progressive: "+1 rep to 1 round/session"
            },
            {
              id: "em1-D2",
              code: "D2",
              name: "Middle split pulses",
              defaultReps: 30,
              repType: "seconds pulses + 20 sec hold",
              notes: "30s pulses + 20s max depth hold. Hold weight in legs, squeeze adductors up, squeeze butt/quads down."
            }
          ]
        }
      ]
    },
    {
      id: "em2",
      name: "Equilibrium & Mobility 2",
      category: "E&M",
      blocks: [
        {
          id: "em2-A",
          rounds: "1",
          rest: "No rest",
          exercises: [
            {
              id: "em2-A1",
              code: "A1",
              name: "Supine bodyline drill",
              defaultReps: 60,
              repType: "seconds",
              notes: "Lumbar spine connected, open up. Every muscle tight with 1.25-2.5kg weight."
            },
            {
              id: "em2-A2",
              code: "A2",
              name: "Banded pull to knee extension",
              defaultReps: 3,
              repType: "reps",
              holdTime: 5,
              notes: "3 reps with 5 sec hold in each position."
            },
            {
              id: "em2-A3",
              code: "A3",
              name: "Prone bodyline drill",
              defaultReps: 60,
              repType: "seconds",
              notes: "Shoulders to ears, arms straight, everything tight, push tops of feet into floor."
            },
            {
              id: "em2-A4",
              code: "A4",
              name: "Dynamic quad stretch",
              defaultReps: 60,
              repType: "seconds",
              notes: "Alternate between forward relaxed position pushing through hip flexor, and heavy posterior pelvic tilt pushing small of back to wall. 5-10 sec each side."
            }
          ]
        },
        {
          id: "em2-B",
          rounds: "3",
          rest: "60 sec between rounds",
          restBefore: "180 sec",
          exercises: [
            {
              id: "em2-B1",
              code: "B1",
              name: "Chest to wall handstand",
              defaultReps: 40,
              repType: "seconds",
              notes: "40-60 sec. Add 1 sec to all rounds each week. Stay still, stare at same spot. Only toes touch wall.",
              progressive: "+1 sec/week to all rounds"
            },
            {
              id: "em2-B2",
              code: "B2",
              name: "Jefferson Curl",
              defaultReps: 5,
              repType: "reps + 10 sec hold",
              notes: "5 reps + 10 sec hold. Lighter bar/weight, focus on articulating spine, legs straight. Controlled tempo."
            }
          ]
        },
        {
          id: "em2-C",
          rounds: "1",
          rest: "Rest as required",
          restBefore: "120 sec",
          exercises: [
            {
              id: "em2-C1",
              code: "C1",
              name: "Heel pull from the wall",
              defaultReps: 20,
              repType: "reps (accumulated)",
              notes: "20-40 accumulated. Add 1 rep per session.",
              progressive: "+1 rep/session"
            }
          ]
        },
        {
          id: "em2-D",
          rounds: "3",
          rest: "60 sec between rounds",
          restBefore: "180 sec",
          exercises: [
            {
              id: "em2-D1",
              code: "D1",
              name: "Shoulder line push-up from wall",
              defaultReps: 5,
              repType: "reps",
              notes: "5-10 reps. Add 1 rep to 1 round per session.",
              progressive: "+1 rep to 1 round/session"
            },
            {
              id: "em2-D2",
              code: "D2",
              name: "Thoracic extension",
              defaultReps: 60,
              repType: "seconds",
              notes: "Elevated shoulders, middle of scapula to edge of box, drive butt down towards floor."
            }
          ]
        }
      ]
    },
    {
      id: "em3",
      name: "Equilibrium & Mobility 3",
      category: "E&M",
      blocks: [
        {
          id: "em3-A",
          rounds: "1",
          rest: "No rest",
          exercises: [
            {
              id: "em3-A1",
              code: "A1",
              name: "Supine bodyline drill",
              defaultReps: 60,
              repType: "seconds",
              notes: "Lumbar spine connected, open up. Every muscle tight with 1.25-2.5kg weight."
            },
            {
              id: "em3-A2",
              code: "A2",
              name: "Figure 4 rotations",
              defaultReps: 60,
              repType: "seconds",
              notes: "Sit upright, rotate through hips keeping both glutes pressed to floor."
            },
            {
              id: "em3-A3",
              code: "A3",
              name: "Prone bodyline drill",
              defaultReps: 60,
              repType: "seconds",
              notes: "Shoulders to ears, arms straight, everything tight, push tops of feet into floor."
            },
            {
              id: "em3-A4",
              code: "A4",
              name: "Seated GM (Good Morning)",
              defaultReps: 10,
              repType: "reps + 10 sec hold",
              notes: "10 reps + 10 sec hold. Knees far apart, actively arch as you fold forwards."
            }
          ]
        },
        {
          id: "em3-B",
          rounds: "3",
          rest: "60 sec between rounds",
          restBefore: "180 sec",
          exercises: [
            {
              id: "em3-B1",
              code: "B1",
              name: "Chest to wall handstand",
              defaultReps: 40,
              repType: "seconds",
              notes: "40-60 sec. Add 1 sec to all rounds each week.",
              progressive: "+1 sec/week to all rounds"
            },
            {
              id: "em3-B2",
              code: "B2",
              name: "Straddled Jefferson curls",
              defaultReps: 3,
              repType: "reps + 10 sec hold",
              notes: "3 reps + 10 sec hold. Narrow straddle, use weight to pull pelvis around femur."
            }
          ]
        },
        {
          id: "em3-C",
          rounds: "1",
          rest: "Rest as required",
          restBefore: "120 sec",
          exercises: [
            {
              id: "em3-C1",
              code: "C1",
              name: "Heel pull from the wall",
              defaultReps: 20,
              repType: "reps (accumulated)",
              notes: "20-40 accumulated. Add 1 rep per session.",
              progressive: "+1 rep/session"
            }
          ]
        },
        {
          id: "em3-D",
          rounds: "3",
          rest: "60 sec between rounds",
          restBefore: "180 sec",
          exercises: [
            {
              id: "em3-D1",
              code: "D1",
              name: "Shoulder line push-up from wall",
              defaultReps: 5,
              repType: "reps",
              notes: "5-10 reps. Add 1 rep to 1 round per session.",
              progressive: "+1 rep to 1 round/session"
            },
            {
              id: "em3-D2",
              code: "D2",
              name: "Butt elevated weighted pancake",
              defaultReps: 5,
              repType: "reps",
              holdTime: 5,
              notes: "5 reps with 5 sec hold each. Butt elevated so small of back is perfectly horizontal. Watch distal hamstrings."
            }
          ]
        }
      ]
    },
    {
      id: "bas",
      name: "Bent Arm Strength (BAS)",
      category: "Strength",
      blocks: [
        {
          id: "bas-A",
          rounds: "5",
          rest: "30-60 sec between movements",
          exercises: [
            {
              id: "bas-A1",
              code: "A1",
              name: "Pike push-ups",
              defaultReps: 3,
              repType: "reps",
              tempo: "32X1",
              notes: "3-5 reps. Hips above wrists, lower to hairline making triangle with hand heels. Elevate feet if too easy. Add 1 rep to 1 round per session.",
              progressive: "+1 rep to 1 round/session"
            },
            {
              id: "bas-A2",
              code: "A2",
              name: "(Weighted) ring chin up",
              defaultReps: 3,
              repType: "reps",
              tempo: "2222",
              notes: "3-5 reps. Start with +3-5kg. Add 1 rep to 1 round per session. Max out rep scheme then reset with more weight.",
              progressive: "+1 rep to 1 round/session",
              weighted: true
            }
          ]
        },
        {
          id: "bas-B",
          rounds: "3",
          rest: "60 sec between movements",
          restBefore: "180 sec",
          exercises: [
            {
              id: "bas-B1",
              code: "B1",
              name: "Pseudo planche push ups + scapula push ups",
              defaultReps: 5,
              defaultReps2: 5,
              repType: "reps/reps",
              tempo: "32X1 / controlled",
              notes: "5/5 to 8/8. P.bars if wrists aren't ready, feet elevated to hand height. Keep protraction. Straight arms on scap push ups. Add 1 rep of both to 1 round per session.",
              progressive: "+1 rep of both to 1 round/session"
            },
            {
              id: "bas-B2",
              code: "B2",
              name: "Bar row + scapula pull ups",
              defaultReps: 5,
              defaultReps2: 5,
              repType: "reps/reps",
              tempo: "31X2 / controlled",
              notes: "5/5 to 8/8. Back dominant, active scapula, drive chest to bar. Add 1 rep of both per session.",
              progressive: "+1 rep of both/session"
            }
          ]
        }
      ]
    },
    {
      id: "legs1",
      name: "Legs 1",
      category: "Strength",
      blocks: [
        {
          id: "legs1-A",
          rounds: "3",
          rest: "90 sec between rounds",
          exercises: [
            {
              id: "legs1-A1",
              code: "A1",
              name: "Seated to explosive stiff leg box jumps",
              defaultReps: 5,
              repType: "reps",
              notes: "Lower boxes, land stiff legs. Be 'off' during sit. Eliminate eccentric, focus concentric triple extension. Sit 3 sec before each jump."
            }
          ]
        },
        {
          id: "legs1-B",
          rounds: "3",
          rest: "120 sec between movements",
          restBefore: "120 sec",
          notes: "First round 20% lighter than other 3 rounds",
          exercises: [
            {
              id: "legs1-B1",
              code: "B1",
              name: "Back squat",
              defaultReps: 8,
              repType: "reps",
              notes: "Start at ~8RM. First round 20% lighter. Add 2.5-5% to 1 round per session per week. Controlled tempo.",
              progressive: "+2.5-5% to 1 round/session/week",
              weighted: true
            },
            {
              id: "legs1-B2",
              code: "B2",
              name: "Deadlift",
              defaultReps: 8,
              repType: "reps",
              notes: "Start at ~8RM. First round 20% lighter. Add 2.5-5% to 1 round per session per week. Controlled tempo.",
              progressive: "+2.5-5% to 1 round/session/week",
              weighted: true
            }
          ]
        },
        {
          id: "legs1-C",
          rounds: "3",
          rest: "60 sec between movements",
          restBefore: "180 sec",
          exercises: [
            {
              id: "legs1-C1",
              code: "C1",
              name: "Weighted back hyperextensions",
              defaultReps: 6,
              repType: "reps",
              notes: "Pause at top for 1 sec, butt tight on entire concentric. Hold weight on chest. Controlled tempo.",
              progressive: "+2.5-5% weight to 1 round/session",
              weighted: true
            },
            {
              id: "legs1-C2",
              code: "C2",
              name: "GHD / full ROM (weighted) sit ups",
              defaultReps: 6,
              repType: "reps",
              notes: "Pause at top, let abs go into full extension. Roll spine up don't swing. Weight in front of head. Chin to chest.",
              weighted: true
            },
            {
              id: "legs1-C3",
              code: "C3",
              name: "Explosive weighted unilateral calf raises",
              defaultReps: 8,
              repType: "reps",
              notes: "Push up aggressively to peak then lower. Close to failure at 8 reps.",
              progressive: "+1 kg to 1 round/session",
              weighted: true
            }
          ]
        }
      ]
    },
    {
      id: "legs2",
      name: "Legs 2",
      category: "Strength",
      blocks: [
        {
          id: "legs2-A",
          rounds: "1",
          rest: "No rest between exercises",
          exercises: [
            {
              id: "legs2-A1a",
              code: "A1",
              name: "Bilateral reverse hops",
              defaultReps: 20,
              repType: "reps",
              notes: "Use good trainers on grass/track. Slap the floor, treat contact time like 'hot potato'. Use upper body to propel and absorb."
            },
            {
              id: "legs2-A1b",
              code: "A1",
              name: "Bilateral forwards hops",
              defaultReps: 20,
              repType: "reps",
              notes: "Keep rebounds of similar size."
            },
            {
              id: "legs2-A1c",
              code: "A1",
              name: "Unilateral reverse hops",
              defaultReps: 20,
              repType: "reps/foot",
              notes: "Each foot."
            },
            {
              id: "legs2-A1d",
              code: "A1",
              name: "Unilateral forwards hops",
              defaultReps: 20,
              repType: "reps",
              notes: "Each foot."
            },
            {
              id: "legs2-A1e",
              code: "A1",
              name: "Unilateral medial hops",
              defaultReps: 20,
              repType: "reps/foot",
              notes: "Each foot."
            }
          ]
        },
        {
          id: "legs2-B",
          rounds: "3",
          rest: "90 sec between rounds",
          restBefore: "180 sec",
          exercises: [
            {
              id: "legs2-B1",
              code: "B1",
              name: "Medicine ball vertical throw/jump",
              defaultReps: 6,
              repType: "reps",
              notes: "6-10kg ball. Use stretch reflex at bottom, throw everything vertical, focus on triple extension. Alt: Medicine ball 'dunk' x6 with 5-12kg.",
              weighted: true
            }
          ]
        },
        {
          id: "legs2-C",
          rounds: "3",
          rest: "90 sec between movements",
          restBefore: "180 sec",
          exercises: [
            {
              id: "legs2-C1",
              code: "C1",
              name: "Rack pulls",
              defaultReps: 6,
              repType: "reps",
              notes: "Neutral grip, keep explosive. Heavier than deadlift on Legs 1. Controlled tempo.",
              weighted: true
            },
            {
              id: "legs2-C2",
              code: "C2",
              name: "Barbell jumps",
              defaultReps: 6,
              repType: "reps",
              notes: "Reset feet between reps. Stay at empty bar.",
              weighted: true
            }
          ]
        }
      ]
    },
    {
      id: "sas",
      name: "Straight Arm Strength (SAS)",
      category: "Strength",
      blocks: [
        {
          id: "sas-A",
          rounds: "4",
          rest: "60 sec between movements",
          exercises: [
            {
              id: "sas-A1",
              code: "A1",
              name: "Swiss ball roll",
              defaultReps: 4,
              repType: "reps",
              notes: "4-8 reps. Feet on ball, exaggerate both ends. Add 1 rep to 1 round per session.",
              progressive: "+1 rep to 1 round/session"
            },
            {
              id: "sas-A2",
              code: "A2",
              name: "Arched hang to crunch",
              defaultReps: 3,
              repType: "reps",
              holdTime: 3,
              notes: "3-5 reps with 3 sec hold each. Don't allow scap to change position on crunch."
            }
          ]
        },
        {
          id: "sas-C",
          rounds: "3",
          rest: "30-45 sec between movements",
          restBefore: "180 sec",
          exercises: [
            {
              id: "sas-C1",
              code: "C1",
              name: "Ring support",
              defaultReps: 15,
              repType: "seconds",
              notes: "15-30 sec. Straighten arms, turn out, look forwards. Add 2 sec to 1 round per session.",
              progressive: "+2 sec to 1 round/session"
            },
            {
              id: "sas-C2",
              code: "C2",
              name: "German hang",
              defaultReps: 15,
              repType: "seconds",
              notes: "15-30 sec. Toe support ok. Keep body straight, look forwards, sink in shoulders but never turn off. Add 2 sec to 1 round per session.",
              progressive: "+2 sec to 1 round/session"
            },
            {
              id: "sas-C3",
              code: "C3",
              name: "Planche sliders",
              defaultReps: 2,
              repType: "reps + 10 sec hold",
              tempo: "2222",
              notes: "2-5 reps + 10 sec. Protract-retract-protract-shift weight forward-knees in-extend-line shoulders back. Add 1 rep to 1 round per week.",
              progressive: "+1 rep to 1 round/week"
            },
            {
              id: "sas-C5",
              code: "C5",
              name: "HLR (Hanging Leg Raises)",
              defaultReps: 5,
              repType: "reps",
              tempo: "2122",
              notes: "5-10 reps. No lats, all core, face chest forwards. Add 1 rep to 1 round per session.",
              progressive: "+1 rep to 1 round/session"
            }
          ]
        }
      ]
    }
  ],

  weeklySchedule: {
    monday: { sessions: ["E&M 1/2/3", "BAS"], note: "Day after rest - can do both sessions even with heavy boxing" },
    tuesday: { sessions: ["E&M 2/3/1", "Legs 1"] },
    wednesday: { sessions: ["SAS"], note: "Skip E&M on heavy boxing day" },
    thursday: { sessions: ["E&M 3/1/2", "BAS"] },
    friday: { sessions: ["E&M 1/2/3", "Legs 2"] },
    saturday: { sessions: ["E&M 2/3/1", "SAS"], note: "Can do all sessions - Sunday is rest day" },
    sunday: { sessions: ["Rest"] }
  }
};
