// Boot Camp program: Mon (Upper) / Wed (Lower) / Sat (Full Body), supersets + finisher.
// Block A = Weeks 1-2 exercises, Block B = Weeks 3-4 exercises.
// Exercises that aren't in the library yet get added automatically the next time the app loads.

export const BOOTCAMP_EXERCISES = [
  { name: "Dumbbell Bench Press", muscle: "Chest", equipment: "Dumbbell", instructions: "Lie on a bench with a dumbbell in each hand at chest level, press up until the arms are straight, lower with control." },
  { name: "Dumbbell Curl", muscle: "Arms", equipment: "Dumbbell", instructions: "Stand tall with a dumbbell in each hand, curl up without swinging the body, lower slowly." },
  { name: "Plank Shoulder Tap", muscle: "Core", equipment: "Bodyweight", instructions: "From a high plank with feet wide, tap one shoulder with the opposite hand while keeping the hips square, alternate sides." },
  { name: "Dumbbell Romanian Deadlift", muscle: "Legs", equipment: "Dumbbell", instructions: "Soft knees, hinge at the hips pushing them back with the dumbbells sliding down the thighs, feel the hamstrings stretch, drive hips forward to stand." },
  { name: "Dumbbell Reverse Lunge", muscle: "Legs", equipment: "Dumbbell", instructions: "Holding dumbbells at your sides, step one foot back and lower until both knees are about 90 degrees, drive through the front heel to stand." },
  { name: "Dumbbell Sumo Squat", muscle: "Legs", equipment: "Dumbbell", instructions: "Wide stance with toes turned out, hold one dumbbell between the legs, squat down keeping the chest up, stand and squeeze the glutes." },
  { name: "Slider Hamstring Curl", muscle: "Legs", equipment: "Bodyweight", instructions: "Lie on your back with heels on sliders or towels, lift the hips, slide the heels out and curl them back in keeping the hips high." },
  { name: "Wall Sit", muscle: "Legs", equipment: "Bodyweight", instructions: "Back flat against a wall, slide down until the knees are at 90 degrees, hold for time with the weight through the heels." },
  { name: "Squat Jump", muscle: "Legs", equipment: "Bodyweight", instructions: "Squat down, explode upward into a jump, land softly back into the next squat." },
  { name: "Bent-Over Dumbbell Row", muscle: "Back", equipment: "Dumbbell", instructions: "Hinge forward with a flat back, dumbbells hanging, row both to the ribs squeezing the shoulder blades, lower with control." },
  { name: "Dumbbell Thruster", muscle: "Full Body", equipment: "Dumbbell", instructions: "Hold dumbbells at the shoulders, squat down, then drive up and press the weights overhead in one smooth motion." },
  { name: "Renegade Row", muscle: "Back", equipment: "Dumbbell", instructions: "High plank with hands on dumbbells and feet wide, row one dumbbell to the ribs without rotating the hips, alternate sides." },
  { name: "Dumbbell Push Press", muscle: "Shoulders", equipment: "Dumbbell", instructions: "Dumbbells at the shoulders, dip slightly at the knees, then drive up with the legs and press the weights overhead." },
  { name: "Bicycle Crunch", muscle: "Core", equipment: "Bodyweight", instructions: "Lying on your back with hands behind the head, bring opposite elbow to knee while extending the other leg, alternate in a pedaling motion." },
  { name: "Burpee", muscle: "Full Body", equipment: "Bodyweight", instructions: "Drop hands to the floor, kick the feet back to a plank, do a push-up, jump the feet in and finish with a jump." },
  { name: "Decline Push-Up", muscle: "Chest", equipment: "Bodyweight", instructions: "Feet elevated on a bench or box, hands under the shoulders, lower the chest to the floor keeping the body in a straight line, press back up. Slow the lowering for a tempo version." },
  { name: "Plank Up-Down", muscle: "Core", equipment: "Bodyweight", instructions: "From a forearm plank, press up onto one hand then the other into a high plank, lower back down one arm at a time, switch the lead arm each rep." },
  { name: "Dumbbell Hip Thrust", muscle: "Glutes", equipment: "Dumbbell", instructions: "Upper back against a bench with a dumbbell across the hips, drive the hips up squeezing the glutes at the top, lower with control." },
  { name: "Dumbbell Stiff-Leg Deadlift", muscle: "Legs", equipment: "Dumbbell", instructions: "Legs nearly straight, hinge at the hips lowering the dumbbells along the legs until you feel a deep hamstring stretch, stand tall." },
  { name: "Dumbbell Lateral Lunge", muscle: "Legs", equipment: "Dumbbell", instructions: "Step wide to one side, sit back into that hip keeping the other leg straight, push off to return to standing, alternate sides." },
  { name: "Kettlebell Sumo Deadlift", muscle: "Legs", equipment: "Kettlebell", instructions: "Wide stance with toes out, kettlebell between the feet, keep the chest tall and stand by driving through the floor." },
  { name: "Dumbbell Front Squat", muscle: "Legs", equipment: "Dumbbell", instructions: "Hold dumbbells at the shoulders with elbows forward, squat to at least parallel keeping the torso upright, drive back up." },
  { name: "Glute Bridge March", muscle: "Glutes", equipment: "Bodyweight", instructions: "Hold a glute bridge at the top and alternate lifting one knee toward the chest without letting the hips drop." },
  { name: "Single-Leg Calf Raise", muscle: "Legs", equipment: "Bodyweight", instructions: "Stand on one foot holding a wall for balance, rise as high as possible onto the toes, lower for a full stretch." },
  { name: "Skater Hop", muscle: "Legs", equipment: "Bodyweight", instructions: "Leap sideways from one foot to the other, landing softly on a bent knee with the trailing leg swinging behind." },
  { name: "Dumbbell Clean and Press", muscle: "Full Body", equipment: "Dumbbell", instructions: "Dumbbells at the thighs, explosively pull them to the shoulders, then press overhead, lower back down with control." },
  { name: "Goblet Reverse Lunge", muscle: "Legs", equipment: "Dumbbell", instructions: "Hold one dumbbell at the chest, step back into a lunge keeping the torso upright, drive through the front heel to stand." },
  { name: "Single-Arm Kettlebell Swing", muscle: "Full Body", equipment: "Kettlebell", instructions: "Hinge at the hips and swing the kettlebell with one hand to chest height using a hip snap, keep the core tight, switch hands as prescribed." },
  { name: "Dumbbell Squat to Row", muscle: "Full Body", equipment: "Dumbbell", instructions: "Hold dumbbells and squat down, as you stand hinge slightly and row both weights to the ribs, reset and repeat." },
  { name: "Plank Drag", muscle: "Core", equipment: "Bodyweight", instructions: "High plank with a light weight or towel beside one hand, drag it across the floor under the body with the opposite hand while keeping the hips still." },
  { name: "Dumbbell Step-Up to Curl", muscle: "Full Body", equipment: "Dumbbell", instructions: "Step up onto a box or bench, curl the dumbbells as you reach the top, lower the weights and step back down." },
  { name: "Tricep Kickback", muscle: "Arms", equipment: "Dumbbell", instructions: "Hinge forward with the upper arms pinned to the sides, extend the elbows straight back squeezing the triceps, lower with control." },
  { name: "Lying Leg Raise", muscle: "Core", equipment: "Bodyweight", instructions: "Lie on your back with legs straight, lift them to vertical keeping the lower back pressed down, lower slowly without touching the floor." },
];

// [exercise name, superset label] pairs. Each day = 5 superset pairs + a finisher.
// Finisher = { name, sets, reps } (fixed across weeks).
const BLOCKS = {
  A: [
    {
      name: "Monday — Upper Body A",
      pairs: [
        ["Dumbbell Bench Press", "Single-Arm Dumbbell Row"],
        ["Dumbbell Shoulder Press", "Band Pull-Apart"],
        ["Push-Up", "Inverted Row"],
        ["Dumbbell Curl", "Overhead Tricep Extension"],
        ["Lateral Raise", "Plank Shoulder Tap"],
      ],
      finisher: { name: "Mountain Climber", sets: 3, reps: "30 sec" },
    },
    {
      name: "Wednesday — Lower Body A",
      pairs: [
        ["Goblet Squat", "Glute Bridge"],
        ["Dumbbell Romanian Deadlift", "Dumbbell Reverse Lunge"],
        ["Dumbbell Step-Up", "Kettlebell Swing"],
        ["Dumbbell Sumo Squat", "Slider Hamstring Curl"],
        ["Standing Calf Raise", "Wall Sit"],
      ],
      finisher: { name: "Squat Jump", sets: 3, reps: "30 sec" },
    },
    {
      name: "Saturday — Full Body A",
      pairs: [
        ["Kettlebell Swing", "Push-Up"],
        ["Goblet Squat", "Bent-Over Dumbbell Row"],
        ["Dumbbell Thruster", "Renegade Row"],
        ["Dumbbell Reverse Lunge", "Dumbbell Push Press"],
        ["Dead Bug", "Bicycle Crunch"],
      ],
      finisher: { name: "Burpee", sets: 1, reps: "5 min AMRAP: 5 burpees + 10 air squats" },
    },
  ],
  B: [
    {
      name: "Monday — Upper Body B",
      pairs: [
        ["Incline Dumbbell Press", "Bent-Over Dumbbell Row"],
        ["Arnold Press", "Band Face Pull"],
        ["Decline Push-Up", "Renegade Row"],
        ["Hammer Curl", "Bench Dip"],
        ["Rear Delt Fly", "Plank Up-Down"],
      ],
      finisher: { name: "Battle Ropes", sets: 3, reps: "30 sec" },
    },
    {
      name: "Wednesday — Lower Body B",
      pairs: [
        ["Bulgarian Split Squat", "Dumbbell Hip Thrust"],
        ["Dumbbell Stiff-Leg Deadlift", "Dumbbell Lateral Lunge"],
        ["Curtsy Lunge", "Kettlebell Sumo Deadlift"],
        ["Dumbbell Front Squat", "Glute Bridge March"],
        ["Single-Leg Calf Raise", "Side Plank"],
      ],
      finisher: { name: "Skater Hop", sets: 3, reps: "30 sec" },
    },
    {
      name: "Saturday — Full Body B",
      pairs: [
        ["Dumbbell Clean and Press", "Goblet Reverse Lunge"],
        ["Push-Up", "Single-Arm Kettlebell Swing"],
        ["Dumbbell Squat to Row", "Plank Drag"],
        ["Dumbbell Step-Up to Curl", "Tricep Kickback"],
        ["Russian Twist", "Lying Leg Raise"],
      ],
      finisher: { name: "Kettlebell Swing", sets: 1, reps: "5 min AMRAP: 10 swings + 5 push-ups" },
    },
  ],
};

// Weekly progression. Block A is used in weeks 1-2, Block B in weeks 3-4.
const WEEKS = [
  { week: 1, block: "A", sets: 3, reps: "12", label: "Foundation", tip: "Moderate weight, focus on form." },
  { week: 2, block: "A", sets: 3, reps: "10-12", label: "Add Weight", tip: "Go up in weight from Week 1." },
  { week: 3, block: "B", sets: 4, reps: "8-10", label: "Heavier", tip: "Heavier weight, one extra round." },
  { week: 4, block: "B", sets: 4, reps: "10", label: "Finish Strong", tip: "Push the last round to near failure." },
];

const LETTERS = ["A", "B", "C", "D", "E"];

function buildWeek({ week, block, sets, reps, label, tip }) {
  return {
    id: `tpl-bootcamp-w${week}`,
    name: `Boot Camp — Week ${week}: ${label} (Block ${block})`,
    level: "All levels",
    description: `Boot Camp week ${week} of 4. Mon upper, Wed lower, Sat full body. Each exercise pair is a superset: do the two back to back (A1 then A2), rest 45-60 sec, repeat for all rounds. ${tip}`,
    days: BLOCKS[block].map((day) => ({
      name: day.name,
      exercises: [
        ...day.pairs.flatMap((pair, i) =>
          pair.map((exerciseName, j) => ({
            exerciseName,
            sets,
            reps: `${reps} (${LETTERS[i]}${j + 1})`,
          }))
        ),
        { exerciseName: day.finisher.name, sets: day.finisher.sets, reps: `Finisher: ${day.finisher.reps}` },
      ],
    })),
  };
}

export const BOOTCAMP_TEMPLATES = WEEKS.map(buildWeek);

// ============================================================
// Boot Camp: Machine Edition (for gyms with lots of machines and cables).
// Each superset pairs a machine/cable move with a free-weight or bodyweight move
// so a big group can split across stations and rotate without waiting on equipment.
const MACHINE_BLOCKS = {
  A: [
    {
      name: "Monday — Upper Body A (Machines)",
      pairs: [
        ["Machine Chest Press", "Single-Arm Dumbbell Row"],
        ["Lat Pulldown", "Dumbbell Shoulder Press"],
        ["Pec Deck Fly", "Inverted Row"],
        ["Cable Curl", "Rope Tricep Pushdown"],
        ["Reverse Pec Deck", "Pallof Press"],
      ],
      finisher: { name: "Assault Bike", sets: 3, reps: "30 sec hard / 30 sec easy" },
    },
    {
      name: "Wednesday — Lower Body A (Machines)",
      pairs: [
        ["Leg Press", "Dumbbell Reverse Lunge"],
        ["Lying Leg Curl", "Goblet Squat"],
        ["Hip Thrust Machine", "Wall Sit"],
        ["Leg Extension", "Dumbbell Romanian Deadlift"],
        ["Seated Calf Raise", "Reverse Crunch"],
      ],
      finisher: { name: "Rowing Machine", sets: 3, reps: "45 sec hard / 30 sec easy" },
    },
    {
      name: "Saturday — Full Body A (Machines)",
      pairs: [
        ["Trap Bar Deadlift", "Push-Up"],
        ["Cable Squat to Row", "Dumbbell Push Press"],
        ["Machine Shoulder Press", "Kettlebell Swing"],
        ["Walking Lunge", "Cable Face Pull to Row"],
        ["Cable Woodchop", "Hanging Knee Raise"],
      ],
      finisher: { name: "Sled Push", sets: 4, reps: "30 sec" },
    },
  ],
  B: [
    {
      name: "Monday — Upper Body B (Machines)",
      pairs: [
        ["Incline Machine Chest Press", "Chest-Supported Row"],
        ["Wide-Grip Lat Pulldown", "Arnold Press"],
        ["Cable Crossover", "Plate-Loaded Row"],
        ["Machine Bicep Curl", "Machine Tricep Extension"],
        ["Machine Lateral Raise", "Plank"],
      ],
      finisher: { name: "Battle Ropes", sets: 3, reps: "30 sec" },
    },
    {
      name: "Wednesday — Lower Body B (Machines)",
      pairs: [
        ["Hack Squat Machine", "Dumbbell Romanian Deadlift"],
        ["Single-Leg Leg Press", "Glute Bridge"],
        ["Glute Kickback Machine", "Dumbbell Lateral Lunge"],
        ["Seated Leg Curl", "Dumbbell Sumo Squat"],
        ["Hip Adductor Machine", "Standing Calf Raise"],
      ],
      finisher: { name: "StairMaster", sets: 3, reps: "45 sec fast pace" },
    },
    {
      name: "Saturday — Full Body B (Machines)",
      pairs: [
        ["Dumbbell Clean and Press", "Seated Row Machine"],
        ["Leg Press (High Foot)", "Dumbbell Bench Press"],
        ["Pallof Press", "Dumbbell Thruster"],
        ["Dumbbell Step-Up", "Close-Grip Lat Pulldown"],
        ["Russian Twist", "Captain's Chair Knee Raise"],
      ],
      finisher: { name: "SkiErg", sets: 4, reps: "30 sec hard / 30 sec easy" },
    },
  ],
};

function buildMachineWeek({ week, block, sets, reps, label, tip }) {
  return {
    id: `tpl-bootcamp-machines-w${week}`,
    name: `Boot Camp (Machines) — Week ${week}: ${label} (Block ${block})`,
    level: "All levels",
    description: `Boot Camp Machine Edition, week ${week} of 4. Mon upper, Wed lower, Sat full body. Each pair is a superset: do A1 then A2 back to back, rest 45-60 sec, repeat for all rounds. Pairs mix a machine/cable move with a free-weight or bodyweight move, so split the group between the two stations and rotate. ${tip}`,
    days: MACHINE_BLOCKS[block].map((day) => ({
      name: day.name,
      exercises: [
        ...day.pairs.flatMap((pair, i) =>
          pair.map((exerciseName, j) => ({
            exerciseName,
            sets,
            reps: `${reps} (${LETTERS[i]}${j + 1})`,
          }))
        ),
        { exerciseName: day.finisher.name, sets: day.finisher.sets, reps: `Finisher: ${day.finisher.reps}` },
      ],
    })),
  };
}

export const BOOTCAMP_MACHINE_TEMPLATES = WEEKS.map(buildMachineWeek);


// ============================================================
// Boot Camp: Warm-up + Gym Edition — 3 days/week, 60 min, small group.
// Warm-up (5-6 min) is done on the turf. The workout is in the gym: machines/cables + free weights,
// kettlebells, slam balls. Each pair mixes a machine/cable move with a free-weight or KB/slam ball move
// so the group can split between two stations and rotate.
//   Day 1 = Squat + Push | Day 2 = Hinge + Pull | Day 3 = Full Body + Conditioning
// Block A = weeks 1-2, Block B = weeks 3-4 (harder variations).
// ============================================================
const GYM_BLOCKS = {
  A: [
    {
      name: "Day 1 — Squat + Push",
      warmup: ["Jumping Jacks", "Inchworm", "World's Greatest Stretch", "Bodyweight Squat", "Plank Shoulder Tap"],
      pairs: [
        ["Goblet Squat", "Machine Chest Press"],
        ["Leg Press", "Dumbbell Shoulder Press"],
        ["Leg Extension", "Rope Tricep Pushdown"],
      ],
      core: ["Cable Crunch", "Plank"],
      finisher: { name: "Assault Bike", sets: 6, reps: "20 sec all-out / 40 sec easy" },
    },
    {
      name: "Day 2 — Hinge + Pull",
      warmup: ["High Knees", "World's Greatest Stretch", "Glute Bridge", "Bird Dog", "Band Pull-Apart"],
      pairs: [
        ["Dumbbell Romanian Deadlift", "Lat Pulldown"],
        ["Hip Thrust Machine", "Seated Cable Row"],
        ["Lying Leg Curl", "Reverse Pec Deck"],
      ],
      core: ["Reverse Crunch", "Side Plank"],
      finisher: { name: "Kettlebell Swing", sets: 8, reps: "20 sec on / 10 sec off" },
    },
    {
      name: "Day 3 — Full Body + Conditioning",
      warmup: ["Jumping Jacks", "Inchworm", "Bear Crawl", "Bodyweight Squat", "Skater Hop"],
      pairs: [
        ["Kettlebell Goblet Squat to Press", "Seated Cable Row"],
        ["Walking Lunge", "Machine Shoulder Press"],
        ["Slam Ball Slam", "Machine Lat Row (Neutral Grip)"],
      ],
      core: ["Suitcase Carry", "Cable Woodchop"],
      finisher: { name: "Slam Ball Burpee", sets: 1, reps: "5 min AMRAP: 6 slam ball burpees + 10 kettlebell swings, count rounds" },
    },
  ],
  B: [
    {
      name: "Day 1 — Squat + Push",
      warmup: ["Jumping Jacks", "Inchworm", "World's Greatest Stretch", "Cossack Squat", "Plank Shoulder Tap"],
      pairs: [
        ["Hack Squat Machine", "Incline Dumbbell Press"],
        ["Bulgarian Split Squat", "Machine Shoulder Press"],
        ["Leg Extension", "Cable Fly"],
      ],
      core: ["Captain's Chair Knee Raise", "Plank"],
      finisher: { name: "Assault Bike", sets: 8, reps: "20 sec all-out / 40 sec easy" },
    },
    {
      name: "Day 2 — Hinge + Pull",
      warmup: ["High Knees", "World's Greatest Stretch", "Glute Bridge", "Bird Dog", "Band Pull-Apart"],
      pairs: [
        ["Trap Bar Deadlift", "Wide-Grip Lat Pulldown"],
        ["Single-Leg RDL", "Chest-Supported Row"],
        ["Glute Kickback Machine", "Cable Rope Hammer Curl"],
      ],
      core: ["Hanging Knee Raise", "Superman"],
      finisher: { name: "Kettlebell Swing", sets: 1, reps: "EMOM 8 min: 15 swings, rest the rest of the minute" },
    },
    {
      name: "Day 3 — Full Body + Conditioning",
      warmup: ["Jumping Jacks", "Inchworm", "Bear Crawl", "Bodyweight Squat", "Skater Hop"],
      pairs: [
        ["Dumbbell Thruster", "Iso-Lateral Row"],
        ["Walking Lunge", "Incline Machine Chest Press"],
        ["Slam Ball Squat Throw", "Machine Lat Row (Neutral Grip)"],
      ],
      core: ["Farmer's Carry", "Cable Reverse Woodchop"],
      finisher: { name: "SkiErg", sets: 8, reps: "30 sec hard / 30 sec easy" },
    },
  ],
};

const GYM_WEEKS = [
  { week: 1, block: "A", sets: 3, reps: "12", core: "30 sec", label: "Foundation", tip: "Moderate weights, learn the movements." },
  { week: 2, block: "A", sets: 3, reps: "10-12", core: "30 sec", label: "Add Weight", tip: "Go heavier than Week 1 on the main pair." },
  { week: 3, block: "B", sets: 4, reps: "8-10", core: "40 sec", label: "Heavier", tip: "New variations, heavier weight, 4 rounds on the main pair." },
  { week: 4, block: "B", sets: 4, reps: "10", core: "40 sec", label: "Finish Strong", tip: "Push the last round close to failure." },
];

function buildGymWeek({ week, block, sets, reps, core, label, tip }) {
  return {
    id: `tpl-bootcamp-gym-w${week}`,
    name: `Boot Camp (Warm-up + Gym) — Week ${week}: ${label} (Block ${block})`,
    level: "All levels",
    description: `Boot Camp week ${week} of 4. 3 days/week, 60 min. Warm-up (W1-W5, on the turf): 5 moves back to back, 45 sec each, one round, about 6 min. Then in the gym: (A) main pair, (B, C) supersets, (D) core pair, finisher. Superset = do 1 then 2 back to back, rest 45-60 sec (60-75 on A), repeat all rounds. Each pair splits the group between a machine/cable and a free-weight/KB/slam ball station, so rotate. Time guide: warm-up 6 / A 14 / B 10 / C 9 / D 6 / finisher 8 / cool-down stretch 4-5. ${tip}`,
    days: GYM_BLOCKS[block].map((day) => ({
      name: day.name,
      exercises: [
        ...day.warmup.map((exerciseName, i) => ({
          exerciseName,
          sets: 1,
          reps: `Warm-up on turf: 45 sec (W${i + 1})`,
        })),
        ...day.pairs.flatMap((pair, i) =>
          pair.map((exerciseName, j) => ({
            exerciseName,
            sets: i === 0 ? sets : 3,
            reps: `${reps} (${LETTERS[i]}${j + 1})`,
          }))
        ),
        ...day.core.map((exerciseName, j) => ({
          exerciseName,
          sets: 3,
          reps: `${core} (D${j + 1})`,
        })),
        { exerciseName: day.finisher.name, sets: day.finisher.sets, reps: `Finisher: ${day.finisher.reps}` },
      ],
    })),
  };
}

export const BOOTCAMP_GYM_TEMPLATES = GYM_WEEKS.map(buildGymWeek);
