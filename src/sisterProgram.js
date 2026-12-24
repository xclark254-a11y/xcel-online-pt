// Starter mass-gain program — 12 weeks, 3x/week, full body, true beginner (never trained).
// Machines first to learn the movements safely, then free weights. Low volume, plenty of rest,
// no extra cardio: the goal is to gain healthy weight (muscle) with a steady calorie surplus.
// Assign Block 1 now via "Start now", then use "Add to schedule" for Blocks 2 and 3.
// Set the Nutrition tab targets per block (see each block description).

export const STARTER_GAIN_TEMPLATES = [
  {
    id: "tpl-starter-gain-block1",
    name: "Starter Gain — Block 1: Learn the Machines (Wks 1-4)",
    level: "Beginner",
    description: "Weeks 1-4. 3 non-consecutive days/week (e.g. Mon/Wed/Fri), full body. 2 sets of 10-12, stop each set with 2-3 reps left in the tank, rest 60-90 sec. Start with 5 min easy bike. Focus on learning each machine and adding a little weight when all reps feel easy. No extra cardio. Nutrition tab targets: 2200 cal / 95g protein / 297g carbs / 70g fat.",
    days: [
      {
        name: "Day 1 — Full Body A",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Leg Press", sets: 2, reps: "12" },
          { exerciseName: "Machine Chest Press", sets: 2, reps: "12" },
          { exerciseName: "Lat Pulldown", sets: 2, reps: "12" },
          { exerciseName: "Seated Leg Curl", sets: 2, reps: "12" },
          { exerciseName: "Machine Shoulder Press", sets: 2, reps: "10" },
          { exerciseName: "Plank", sets: 2, reps: "20 sec" },
        ],
      },
      {
        name: "Day 2 — Full Body B",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Goblet Squat", sets: 2, reps: "10" },
          { exerciseName: "Seated Row Machine", sets: 2, reps: "12" },
          { exerciseName: "Hip Thrust Machine", sets: 2, reps: "12" },
          { exerciseName: "Incline Machine Chest Press", sets: 2, reps: "10" },
          { exerciseName: "Machine Bicep Curl", sets: 2, reps: "12" },
          { exerciseName: "Dead Bug", sets: 2, reps: "8 per side" },
        ],
      },
      {
        name: "Day 3 — Full Body C",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Dumbbell Romanian Deadlift", sets: 2, reps: "10" },
          { exerciseName: "Iso-Lateral Chest Press", sets: 2, reps: "12" },
          { exerciseName: "Machine Lat Row (Neutral Grip)", sets: 2, reps: "12" },
          { exerciseName: "Leg Extension", sets: 2, reps: "12" },
          { exerciseName: "Reverse Pec Deck", sets: 2, reps: "12" },
          { exerciseName: "Bird Dog", sets: 2, reps: "8 per side" },
        ],
      },
    ],
  },
  {
    id: "tpl-starter-gain-block2",
    name: "Starter Gain — Block 2: Build (Wks 5-8)",
    level: "Beginner",
    description: "Weeks 5-8. Same 3 days/week. Now 3 sets of 8-12 with more free weights. Rest 90 sec on the big lifts. Add weight whenever you hit the top of the rep range on every set. Nutrition tab targets: 2450 cal / 100g protein / 332g carbs / 80g fat.",
    days: [
      {
        name: "Day 1 — Full Body A",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Goblet Squat", sets: 3, reps: "10-12" },
          { exerciseName: "Dumbbell Bench Press", sets: 3, reps: "10-12" },
          { exerciseName: "Lat Pulldown", sets: 3, reps: "10-12" },
          { exerciseName: "Dumbbell Romanian Deadlift", sets: 3, reps: "10-12" },
          { exerciseName: "Dumbbell Shoulder Press", sets: 2, reps: "10" },
          { exerciseName: "Plank", sets: 3, reps: "30 sec" },
        ],
      },
      {
        name: "Day 2 — Full Body B",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Leg Press", sets: 3, reps: "10-12" },
          { exerciseName: "Single-Arm Dumbbell Row", sets: 3, reps: "10 per arm" },
          { exerciseName: "Hip Thrust", sets: 3, reps: "10-12" },
          { exerciseName: "Incline Dumbbell Press", sets: 3, reps: "10" },
          { exerciseName: "Dumbbell Curl", sets: 2, reps: "12" },
          { exerciseName: "Rope Tricep Pushdown", sets: 2, reps: "12" },
        ],
      },
      {
        name: "Day 3 — Full Body C",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Dumbbell Reverse Lunge", sets: 3, reps: "8 per leg" },
          { exerciseName: "Seated Cable Row", sets: 3, reps: "10-12" },
          { exerciseName: "Machine Chest Press", sets: 3, reps: "10-12" },
          { exerciseName: "Seated Leg Curl", sets: 3, reps: "12" },
          { exerciseName: "Lateral Raise", sets: 2, reps: "12-15" },
          { exerciseName: "Dead Bug", sets: 3, reps: "10 per side" },
        ],
      },
    ],
  },
  {
    id: "tpl-starter-gain-block3",
    name: "Starter Gain — Block 3: Get Stronger (Wks 9-12)",
    level: "Beginner",
    description: "Weeks 9-12. 3 days/week, 3-4 sets of 6-10 on the main lifts. Rest 2 min on the heavy lifts. Aim to add weight or a rep every week. Nutrition tab targets: 2700 cal / 105g protein / 372g carbs / 88g fat.",
    days: [
      {
        name: "Day 1 — Lower + Push",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Dumbbell Front Squat", sets: 4, reps: "8-10" },
          { exerciseName: "Dumbbell Bench Press", sets: 4, reps: "8-10" },
          { exerciseName: "Hip Thrust", sets: 3, reps: "10" },
          { exerciseName: "Dumbbell Shoulder Press", sets: 3, reps: "8-10" },
          { exerciseName: "Seated Calf Raise", sets: 3, reps: "12-15" },
          { exerciseName: "Plank", sets: 3, reps: "40 sec" },
        ],
      },
      {
        name: "Day 2 — Pull + Hinge",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Trap Bar Deadlift", sets: 4, reps: "6-8" },
          { exerciseName: "Assisted Pull-Up Machine", sets: 3, reps: "6-8" },
          { exerciseName: "Chest-Supported Row", sets: 3, reps: "10" },
          { exerciseName: "Seated Leg Curl", sets: 3, reps: "10-12" },
          { exerciseName: "Dumbbell Curl", sets: 3, reps: "10-12" },
          { exerciseName: "Bird Dog", sets: 3, reps: "10 per side" },
        ],
      },
      {
        name: "Day 3 — Full Body",
        exercises: [
          { exerciseName: "Stationary Bike", sets: 1, reps: "5 min easy warm-up" },
          { exerciseName: "Leg Press", sets: 4, reps: "8-10" },
          { exerciseName: "Incline Dumbbell Press", sets: 3, reps: "8-10" },
          { exerciseName: "Single-Arm Dumbbell Row", sets: 3, reps: "8-10 per arm" },
          { exerciseName: "Dumbbell Romanian Deadlift", sets: 3, reps: "8-10" },
          { exerciseName: "Lateral Raise", sets: 3, reps: "12-15" },
          { exerciseName: "Rope Tricep Pushdown", sets: 3, reps: "12" },
        ],
      },
    ],
  },
];
