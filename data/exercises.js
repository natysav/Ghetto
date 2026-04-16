const PROGRAM = {
  athlete: "Natalia Savinova",
  phase: "Phase 1",
  startDate: "2025-04-06",
  coach: "Harry Williams",

  sessions: [
    {
      id: "wrist-warmup",
      name: "Wrist Warm Up",
      category: "Warm Up",
      blocks: [
        {
          rounds: "1-3", rest: "No rest", note: "Only do more than 1 round if wrists need it",
          exercises: [
            { id: "ww-a1", code: "A1", name: "First knuckle raises / heel raises", prescription: "x 20", notes: "Steady pace, focus on forearm contractions while pushing up and down." },
            { id: "ww-a2", code: "A2", name: "Fin pushups", prescription: "x 12", notes: "Exaggerate both ends. Bottom: draw chest to hands. Top: tense tricep, externally rotate." },
            { id: "ww-a3", code: "A3", name: "Wrist rolls", prescription: "x 8", notes: "More weight in knuckles than fingers. Exaggerate ulnar and radial deviation." }
          ]
        }
      ]
    },
    {
      id: "shoulder-warmup",
      name: "Shoulder Warm Up",
      category: "Warm Up",
      blocks: [
        {
          rounds: "1", rest: "No rest",
          exercises: [
            { id: "sw-a1", code: "A1", name: "Passive hang", prescription: "x 60-120 sec", notes: "Accumulated as needed. Minimise chalk — challenge grip and forearms." },
            { id: "sw-a2", code: "A2", name: "Pec stretch", prescription: "x 30 sec/side", notes: "Use body rotation for pressure. Keep anterior delt/pec glued to floor." },
            { id: "sw-a3", code: "A3", name: "Pray to the handstand gods", prescription: "x 60 sec", notes: "Tucked tailbone, weight in shoulders not spine. 30s normal, 20s arch, last 10s re-tuck." }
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
          rounds: "1", rest: "No rest",
          exercises: [
            { id: "em1-a1", code: "A1", name: "Supine bodyline drill", prescription: "x 60 sec", notes: "Lumbar spine connected, open up. Every muscle tight. 1.25-2.5kg weight." },
            { id: "em1-a2", code: "A2", name: "Figure 4 rotations", prescription: "x 60 sec", notes: "Sit upright, rotate through hips, both glutes pressed to floor." },
            { id: "em1-a3", code: "A3", name: "Prone bodyline drill", prescription: "x 60 sec", notes: "Shoulders to ears, arms straight, everything tight, push tops of feet into floor." },
            { id: "em1-a4", code: "A4", name: "Weighted & resisted tailors", prescription: "x 60 sec", notes: "Let weight win 60s, then 5x5s resist up, then actively push knees to ground 5s." }
          ]
        },
        {
          rounds: "3", rest: "60 sec between rounds", restBefore: "180 sec",
          exercises: [
            { id: "em1-b1", code: "B1", name: "Chest to wall handstand", prescription: "x 40-60 sec", notes: "Add 1 sec to all rounds each week. Stay still, stare at same spot. Only toes touch wall.", progressive: "+1 sec/week" },
            { id: "em1-b2", code: "B2", name: "Straddle ups", prescription: "x 5 (5 sec hold each)", notes: "Hold in standing upright split. Contract glutes/quads to minimise anterior pelvic tilt." }
          ]
        },
        {
          rounds: "1", rest: "Rest as required", restBefore: "120 sec",
          exercises: [
            { id: "em1-c1", code: "C1", name: "Heel pull from the wall", prescription: "x 20-40 accumulated", notes: "Heel to wall, belly to spine, curled fingers. Drive fingertips into floor. Hold pause before lowering.", progressive: "+1 rep/session" }
          ]
        },
        {
          rounds: "3", rest: "60 sec between rounds", restBefore: "180 sec",
          exercises: [
            { id: "em1-d1", code: "D1", name: "Shoulder line push-up from wall", prescription: "x 5-10", notes: "Toe to wall, shoulders in front of wrists, pull hips forwards.", progressive: "+1 rep to 1 round/session" },
            { id: "em1-d2", code: "D2", name: "Middle split pulses", prescription: "30 sec pulses + 20 sec hold", notes: "Weight in legs. Squeeze adductors up, squeeze butt and quads down." }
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
          rounds: "1", rest: "No rest",
          exercises: [
            { id: "em2-a1", code: "A1", name: "Supine bodyline drill", prescription: "x 60 sec", notes: "Lumbar spine connected, open up. Every muscle tight. 1.25-2.5kg weight." },
            { id: "em2-a2", code: "A2", name: "Banded pull to knee extension", prescription: "x 3 (5 sec hold each)", notes: "3 reps with 5 sec hold in each position." },
            { id: "em2-a3", code: "A3", name: "Prone bodyline drill", prescription: "x 60 sec", notes: "Shoulders to ears, arms straight, everything tight, push tops of feet into floor." },
            { id: "em2-a4", code: "A4", name: "Dynamic quad stretch", prescription: "x 60 sec alternating", notes: "Alternate between forward relaxed position through hip flexor and heavy posterior pelvic tilt. 5-10 sec each side." }
          ]
        },
        {
          rounds: "3", rest: "60 sec between rounds", restBefore: "180 sec",
          exercises: [
            { id: "em2-b1", code: "B1", name: "Chest to wall handstand", prescription: "x 40-60 sec", notes: "Add 1 sec to all rounds each week. Stay still, stare at same spot.", progressive: "+1 sec/week" },
            { id: "em2-b2", code: "B2", name: "Jefferson Curl", prescription: "x 5 + 10 sec hold", notes: "Lighter bar/weight. Focus on articulating spine, legs straight. Controlled tempo." }
          ]
        },
        {
          rounds: "1", rest: "Rest as required", restBefore: "120 sec",
          exercises: [
            { id: "em2-c1", code: "C1", name: "Heel pull from the wall", prescription: "x 20-40 accumulated", notes: "Add 1 rep per session.", progressive: "+1 rep/session" }
          ]
        },
        {
          rounds: "3", rest: "60 sec between rounds", restBefore: "180 sec",
          exercises: [
            { id: "em2-d1", code: "D1", name: "Shoulder line push-up from wall", prescription: "x 5-10", notes: "Add 1 rep to 1 round per session.", progressive: "+1 rep to 1 round/session" },
            { id: "em2-d2", code: "D2", name: "Thoracic extension", prescription: "x 60 sec", notes: "Elevated shoulders, middle of scapula to edge of box, drive butt down towards floor." }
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
          rounds: "1", rest: "No rest",
          exercises: [
            { id: "em3-a1", code: "A1", name: "Supine bodyline drill", prescription: "x 60 sec", notes: "Lumbar spine connected, open up. Every muscle tight. 1.25-2.5kg weight." },
            { id: "em3-a2", code: "A2", name: "Figure 4 rotations", prescription: "x 60 sec", notes: "Sit upright, rotate through hips, both glutes pressed to floor." },
            { id: "em3-a3", code: "A3", name: "Prone bodyline drill", prescription: "x 60 sec", notes: "Shoulders to ears, arms straight, everything tight, push tops of feet into floor." },
            { id: "em3-a4", code: "A4", name: "Seated GM (Good Morning)", prescription: "x 10 + 10 sec hold", notes: "Knees far apart, actively arch as you fold forwards." }
          ]
        },
        {
          rounds: "3", rest: "60 sec between rounds", restBefore: "180 sec",
          exercises: [
            { id: "em3-b1", code: "B1", name: "Chest to wall handstand", prescription: "x 40-60 sec", notes: "Add 1 sec to all rounds each week.", progressive: "+1 sec/week" },
            { id: "em3-b2", code: "B2", name: "Straddled Jefferson curls", prescription: "x 3 + 10 sec hold", notes: "Narrow straddle, use weight to pull pelvis around femur." }
          ]
        },
        {
          rounds: "1", rest: "Rest as required", restBefore: "120 sec",
          exercises: [
            { id: "em3-c1", code: "C1", name: "Heel pull from the wall", prescription: "x 20-40 accumulated", notes: "Add 1 rep per session.", progressive: "+1 rep/session" }
          ]
        },
        {
          rounds: "3", rest: "60 sec between rounds", restBefore: "180 sec",
          exercises: [
            { id: "em3-d1", code: "D1", name: "Shoulder line push-up from wall", prescription: "x 5-10", notes: "Add 1 rep to 1 round per session.", progressive: "+1 rep to 1 round/session" },
            { id: "em3-d2", code: "D2", name: "Butt elevated weighted pancake", prescription: "x 5 (5 sec hold each)", notes: "Butt elevated so small of back is horizontal each rep. Watch distal hamstrings." }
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
          rounds: "5", rest: "30-60 sec between movements",
          exercises: [
            { id: "bas-a1", code: "A1", name: "Pike push-ups", prescription: "x 3-5", tempo: "32X1", notes: "Hips above wrists. Lower hairline to triangle of hand heels. Elevate feet if too easy.", progressive: "+1 rep to 1 round/session" },
            { id: "bas-a2", code: "A2", name: "(Weighted) ring chin up", prescription: "x 3-5", tempo: "2222", notes: "Start +3-5kg. Max out rep scheme then reset with more weight.", progressive: "+1 rep to 1 round/session", weighted: true }
          ]
        },
        {
          rounds: "3", rest: "60 sec between movements", restBefore: "180 sec",
          exercises: [
            { id: "bas-b1", code: "B1", name: "Pseudo planche push ups + scapula push ups", prescription: "x 5/5 to 8/8", tempo: "32X1 / controlled", notes: "P.bars if wrists aren't ready. Feet elevated to hand height. Keep protraction. Straight arms on scap push ups.", progressive: "+1 rep of both to 1 round/session" },
            { id: "bas-b2", code: "B2", name: "Bar row + scapula pull ups", prescription: "x 5/5 to 8/8", tempo: "31X2 / controlled", notes: "Back dominant! Active scapula, drive chest to bar, lower controlled.", progressive: "+1 rep of both/session" }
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
          rounds: "3", rest: "90 sec between rounds",
          exercises: [
            { id: "l1-a1", code: "A1", name: "Seated to explosive stiff leg box jumps", prescription: "x 5", notes: "Lower boxes, stiff leg landing. Be 'off' during sit. Focus concentric triple extension. Sit 3 sec before each jump." }
          ]
        },
        {
          rounds: "3", rest: "120 sec between movements", restBefore: "120 sec", note: "First round 20% lighter",
          exercises: [
            { id: "l1-b1", code: "B1", name: "Back squat", prescription: "x 8", notes: "Start ~8RM. First round 20% lighter. Controlled tempo.", progressive: "+2.5-5% to 1 round/session/week", weighted: true },
            { id: "l1-b2", code: "B2", name: "Deadlift", prescription: "x 8", notes: "Start ~8RM. First round 20% lighter. Controlled tempo.", progressive: "+2.5-5% to 1 round/session/week", weighted: true }
          ]
        },
        {
          rounds: "3", rest: "60 sec between movements", restBefore: "180 sec",
          exercises: [
            { id: "l1-c1", code: "C1", name: "Weighted back hyperextensions", prescription: "x 6", notes: "Pause at top 1 sec, butt tight entire concentric. Weight on chest. Controlled tempo.", progressive: "+2.5-5% weight to 1 round/session", weighted: true },
            { id: "l1-c2", code: "C2", name: "GHD / full ROM (weighted) sit ups", prescription: "x 6", notes: "Pause at top, full extension. Roll spine up, don't swing. Weight in front of head. Chin to chest.", weighted: true },
            { id: "l1-c3", code: "C3", name: "Explosive weighted unilateral calf raises", prescription: "x 8", notes: "Push up aggressively to peak then lower. Close to failure at 8 reps.", progressive: "+1 kg to 1 round/session", weighted: true }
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
          rounds: "1", rest: "No rest between exercises",
          exercises: [
            { id: "l2-a1", code: "A1a", name: "Bilateral reverse hops", prescription: "x 20", notes: "Good trainers on grass/track. Slap floor, 'hot potato' contact time." },
            { id: "l2-a2", code: "A1b", name: "Bilateral forwards hops", prescription: "x 20", notes: "Keep rebounds similar size." },
            { id: "l2-a3", code: "A1c", name: "Unilateral reverse hops", prescription: "x 20/foot", notes: "Each foot." },
            { id: "l2-a4", code: "A1d", name: "Unilateral forwards hops", prescription: "x 20", notes: "Each foot." },
            { id: "l2-a5", code: "A1e", name: "Unilateral medial hops", prescription: "x 20/foot", notes: "Each foot." }
          ]
        },
        {
          rounds: "3", rest: "90 sec between rounds", restBefore: "180 sec",
          exercises: [
            { id: "l2-b1", code: "B1", name: "Medicine ball vertical throw/jump", prescription: "x 6", notes: "6-10kg ball. Use stretch reflex at bottom, throw everything vertical. Triple extension. Alt: Med ball 'dunk' x6 (5-12kg).", weighted: true }
          ]
        },
        {
          rounds: "3", rest: "90 sec between movements", restBefore: "180 sec",
          exercises: [
            { id: "l2-c1", code: "C1", name: "Rack pulls", prescription: "x 6", notes: "Neutral grip, keep explosive. Heavier than deadlift on Legs 1. Controlled tempo.", weighted: true },
            { id: "l2-c2", code: "C2", name: "Barbell jumps", prescription: "x 6", notes: "Reset feet between reps. Stay at empty bar.", weighted: true }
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
          rounds: "4", rest: "60 sec between movements",
          exercises: [
            { id: "sas-a1", code: "A1", name: "Swiss ball roll", prescription: "x 4-8", notes: "Feet on ball, exaggerate both ends.", progressive: "+1 rep to 1 round/session" },
            { id: "sas-a2", code: "A2", name: "Arched hang to crunch", prescription: "x 3-5 (3 sec hold each)", notes: "Don't allow scap to change position on crunch." }
          ]
        },
        {
          rounds: "3", rest: "30-45 sec between movements", restBefore: "180 sec",
          exercises: [
            { id: "sas-c1", code: "C1", name: "Ring support", prescription: "x 15-30 sec", notes: "Straighten arms, turn out, look forwards.", progressive: "+2 sec to 1 round/session" },
            { id: "sas-c2", code: "C2", name: "German hang", prescription: "x 15-30 sec", notes: "Toe support ok. Keep body straight, look forwards, sink in shoulders but never turn off.", progressive: "+2 sec to 1 round/session" },
            { id: "sas-c3", code: "C3", name: "Planche sliders", prescription: "x 2-5 + 10 sec", tempo: "2222", notes: "Protract-retract-protract-shift forward-knees in-extend-line back up.", progressive: "+1 rep to 1 round/week" },
            { id: "sas-c5", code: "C5", name: "HLR (Hanging Leg Raises)", prescription: "x 5-10", tempo: "2122", notes: "No lats, all core, face chest forwards.", progressive: "+1 rep to 1 round/session" }
          ]
        }
      ]
    }
  ]
};
