/* ============================================================
   DECEMBER 2026 plan · built from "Mess Menu December'2026"
   The mess menu repeats every week, so this is one Mon–Sun template
   that applies to every date from `from` until the next plan starts.
   Training focus from December: FAT LOSS, fit not bulky. Three full-body
   MACHINE sessions (Mon/Wed/Fri: light-moderate weight, 12–15 reps, short
   rests) to keep muscle while dieting, plus cardio on the other days.
   NEVER reorder items in a past plan: ticks are saved by position.
   ============================================================ */
PLANS.push({
  id: '2026-12',
  from: '2026-12-01',
  label: 'December 2026',
  menu: 'Mess menu · December 2026',
  days: [
  /* ---------------- MONDAY ---------------- */
  {
    dow: 'mon', type: 'strength',
    title: 'Machines A · Full Body',
    sub: 'Machine circuit for the whole body, then 30 min incline walk',
    note: 'Measuring day: weigh in AND measure your waist before breakfast. In the gym: light-to-moderate weights, 12–15 smooth reps, short rests. This keeps your muscle while you lose fat; it will not make you bulky. Lunch has soya chunks curry, so take 1½ katori.',
    meals: [
      { id: 'b', slot: 'Breakfast', time: '8:15 am', where: 'Mess',
        items: [
          M('Aloo-onion / aloo-garlic paratha', '1, ask for less butter', 250, 6),
          M('Boiled sprouts', '1 full katori', 100, 7),
          PROTEIN_MILK,
          M('Orange', '1', 60, 1),
        ],
        skip: ['2nd paratha', 'Brown bread + butter + jam', 'Chocos', 'Bournvita', 'Tea / coffee'],
        tip: 'Curd is served too. ½ katori is fine if you are hungry, but the sprouts are the better protein.' },
      { id: 'l', slot: 'Lunch', time: '1:00 pm', where: 'Mess',
        items: [
          M('Sambhara salad', '1 bowl, eat first', 60, 1),
          M('Tomato dal', '1 katori', 120, 6),
          M('Soya chunks curry', '1½ katori, mostly chunks', 240, 18),
          M('Lauki chana dry', '½ katori', 80, 3),
          M('Chapati', '2, no ghee', 220, 6),
          M('Buttermilk', '1 glass', 50, 2),
        ],
        skip: ['Jeera rice', 'Fryums'] },
      { id: 'p', slot: 'Pre-workout', time: '4:45 pm', where: 'Room', items: [SATTU],
        skip: ['Aloo bonda (deep-fried)', 'Banana milkshake (sugar)', 'Chai'] },
      { id: 'q', slot: 'Post-workout', time: '7:35 pm', where: 'Room', items: [SHAKE] },
      { id: 'd', slot: 'Dinner', time: '8:30 pm', where: 'Mess', dinner: true,
        A: { label: 'Mess plate',
          items: [
            M('Green salad', '1 bowl', 40, 1),
            M('Dal panchratni', '1½ katori (five dals, good protein)', 200, 11),
            M('Chapati', '2, no ghee', 220, 6),
          ],
          skip: ['Methi matar malai (cream)', 'Steamed rice', 'Manchow soup with fried noodles'],
          tip: 'Tomato soup without croutons is fine as a starter.' },
        B: DINNER_B },
    ],
    workout: {
      title: 'Machines A · Full Body', time: '5:45 – 7:30 pm', where: 'Gym', mins: 95,
      blocks: [
        WARM_FULL,
        { name: 'Machine circuit', mins: 40, ex: [
          { x: 'leg_press', s: 3, r: '12–15', rest: 60, kg: true },
          { x: 'chest_machine', s: 3, r: '12–15', rest: 60, kg: true },
          { x: 'lat_pulldown', s: 3, r: '12–15', rest: 60, kg: true },
          { x: 'seated_leg_curl', s: 2, r: '12–15', rest: 45, kg: true },
          { x: 'machine_shoulder_press', s: 2, r: '12–15', rest: 45, kg: true },
          { x: 'crunch_machine', s: 2, r: '15', rest: 45, kg: true },
        ] },
        { name: 'Cardio', mins: 30, ex: [{ x: 'incline_walk', s: 1, r: '30 min · 5.0 km/h · incline 6–8%' }] },
        COOL_FULL,
      ],
    },
  },

  /* ---------------- TUESDAY ---------------- */
  {
    dow: 'tue', type: 'cardio',
    title: 'Cardio Machines + Core',
    sub: 'Incline walk + bike + elliptical at a steady pace, then core',
    note: 'Fat-burning day. Keep the pace where you can still talk in short sentences. Breakfast is pongal (rice + moong dal), so you have bread with peanut chutney instead.',
    meals: [
      { id: 'b', slot: 'Breakfast', time: '8:15 am', where: 'Mess',
        items: [
          M('Brown bread', '2 slices, no butter, no jam', 140, 5),
          M('Peanut chutney', '1 tbsp, spread on the bread', 60, 2),
          PROTEIN_MILK,
          M('Banana', '1', 100, 1),
        ],
        skip: ['Pongal (rice)', 'Butter + jam', 'Chocos', 'Bournvita', 'Omelette (egg)'] },
      { id: 'l', slot: 'Lunch', time: '1:00 pm', where: 'Mess',
        items: [
          M('Green salad', '1 bowl, eat first', 40, 1),
          M('Dal palak', '1 katori', 130, 7),
          M('White matar masala', '1 katori', 170, 8),
          M('Shahi paneer', '½ katori: take the paneer, leave the gravy', 160, 7),
          M('Chapati', '2, no ghee', 220, 6),
          M('Plain curd', '1 katori', 100, 6),
        ],
        skip: ['Plain rice', 'Fryums', 'Extra shahi paneer gravy'] },
      { id: 'p', slot: 'Pre-workout', time: '4:45 pm', where: 'Room', items: [SATTU],
        skip: ['Chocolate / butter maska bun', 'Guava crush (sugar)', 'Tea / coffee'] },
      { id: 'q', slot: 'Post-workout', time: '7:05 pm', where: 'Room', items: [SHAKE] },
      { id: 'd', slot: 'Dinner', time: '8:30 pm', where: 'Mess', dinner: true,
        A: { label: 'Mess plate',
          items: [
            M('Sambhara salad', '1 bowl', 60, 1),
            M('Dal makhani', '1 katori (rich, so no second helping)', 220, 9),
            M('Veg jaipuri', '½ katori', 100, 2),
            M('Chapati', '2, no ghee', 220, 6),
          ],
          skip: ['Steamed rice', 'Moong dal halwa / mohanthal'] },
        B: DINNER_B },
    ],
    workout: {
      title: 'Cardio Machines + Core', time: '5:45 – 7:00 pm', where: 'Gym', mins: 75,
      blocks: [
        { name: 'Warm-up', mins: 5, ex: [{ x: 'treadmill_walk', s: 1, r: '5 min @ 5 km/h' }] },
        { name: 'Cardio', mins: 45, ex: [
          { x: 'incline_walk', s: 1, r: '20 min · 5.0 km/h · incline 6%' },
          { x: 'bike_steady', s: 1, r: '15 min · steady' },
          { x: 'elliptical_steady', s: 1, r: '10 min · moderate resistance' },
        ] },
        { name: 'Core', mins: 12, ex: [
          { x: 'dead_bug', s: 3, r: '8 / side', rest: 45 },
          { x: 'plank', s: 3, r: '30 s', rest: 45 },
          { x: 'side_plank', s: 2, r: '20 s / side', rest: 30 },
        ] },
        { name: 'Stretch', mins: 10, ex: [{ x: 'stretch_flow', s: 1, r: '10 min' }] },
      ],
    },
  },

  /* ---------------- WEDNESDAY ---------------- */
  {
    dow: 'wed', type: 'strength',
    title: 'Machines B · Full Body',
    sub: 'Different machines for the whole body, then 30 min bike',
    note: 'Check “Last time” on each machine. When all sets reach 15 reps easily, go up one plate next week. Lunch has kadhi pakoda and dinner has biryani: skip both, the dal and chana keep you full.',
    meals: [
      { id: 'b', slot: 'Breakfast', time: '8:15 am', where: 'Mess',
        items: [
          M('Puri', '2 only, press off the oil with a tissue', 240, 4),
          M('Aloo sabji', '½ katori', 80, 1),
          M('Boiled sprouts', '1 full katori', 100, 7),
          PROTEIN_MILK,
        ],
        skip: ['3rd puri', 'White bread + butter + jam', 'Cornflakes', 'Boost', 'Ginger tea / coffee'] },
      { id: 'l', slot: 'Lunch', time: '1:00 pm', where: 'Mess',
        items: [
          M('Carrot-cucumber salad', '1 bowl, eat first', 40, 1),
          M('Mix dal', '1½ katori', 190, 10),
          M('Sarson ka saag', '1 katori, no extra butter', 120, 4),
          M('Chapati', '2, no ghee', 220, 6),
          M('Buttermilk', '1 glass', 50, 2),
        ],
        skip: ['Punjabi kadhi pakoda (fried)', 'Plain rice', 'Rice papad'] },
      { id: 'p', slot: 'Pre-workout', time: '4:45 pm', where: 'Room', items: [SATTU],
        skip: ['Grilled aloo matar sandwich', 'Iced tea (sugar)'] },
      { id: 'q', slot: 'Post-workout', time: '7:35 pm', where: 'Room', items: [SHAKE] },
      { id: 'd', slot: 'Dinner', time: '8:30 pm', where: 'Mess', dinner: true,
        A: { label: 'Mess plate',
          items: [
            M('Sambhara salad', '1 bowl', 60, 1),
            M('Mix dal', '1½ katori', 190, 10),
            M('Aloo chana sabzi', '1 katori, pick mostly chana', 150, 7),
            M('Chapati', '2, no ghee', 220, 6),
          ],
          skip: ['Veg dum biryani', 'Sev boondi / boondi laddu'] },
        B: DINNER_B },
    ],
    workout: {
      title: 'Machines B · Full Body', time: '5:45 – 7:30 pm', where: 'Gym', mins: 95,
      blocks: [
        WARM_FULL,
        { name: 'Machine circuit', mins: 40, ex: [
          { x: 'leg_extension', s: 3, r: '12–15', rest: 45, kg: true },
          { x: 'seated_cable_row', s: 3, r: '12–15', rest: 60, kg: true },
          { x: 'pec_deck', s: 3, r: '12–15', rest: 45, kg: true },
          { x: 'hip_abductor', s: 2, r: '15', rest: 45, kg: true },
          { x: 'hip_adductor', s: 2, r: '15', rest: 45, kg: true },
          { x: 'back_extension', s: 2, r: '12', rest: 45 },
          { x: 'plank', s: 2, r: '30 s', rest: 45 },
        ] },
        { name: 'Cardio', mins: 30, ex: [{ x: 'bike_steady', s: 1, r: '30 min · steady (or elliptical)' }] },
        COOL_FULL,
      ],
    },
  },

  /* ---------------- THURSDAY ---------------- */
  {
    dow: 'thu', type: 'cardio',
    title: 'Running Ground',
    sub: 'Walk-jog intervals + core + mobility',
    note: 'No weights today. Jog SLOWLY: short jogs are kinder to your knees than one long run. Stop jogging if your knees or shins hurt and finish by walking.',
    meals: [
      { id: 'b', slot: 'Breakfast', time: '8:15 am', where: 'Mess',
        items: [
          M('Idli', '3', 210, 6),
          M('Sambhar', '1½ katori', 150, 6),
          PROTEIN_MILK,
        ],
        skip: ['Extra peanut chutney', 'White bread + butter + jam', 'Cornflakes', 'Bournvita', 'Adrak-elaichi tea'] },
      { id: 'l', slot: 'Lunch', time: '1:00 pm', where: 'Mess',
        items: [
          M('Kachumbar salad', '1 bowl, eat first', 40, 1),
          M('Dal tadka', '1 katori', 140, 7),
          M('Kala chana masala', '1 katori', 180, 8),
          M('Baingan masala', '½ katori', 70, 1),
          M('Chapati', '2, no ghee', 220, 6),
          M('Plain curd', '½ katori', 50, 3),
        ],
        skip: ['Jeera rice', 'Ramakada (fried)'] },
      { id: 'p', slot: 'Pre-workout', time: '4:45 pm', where: 'Room', items: [SATTU],
        skip: ['Masala vegetable Maggi', 'Lemonade (sugar)'] },
      { id: 'q', slot: 'Post-workout', time: '7:05 pm', where: 'Room', items: [SHAKE] },
      { id: 'd', slot: 'Dinner', time: '8:30 pm', where: 'Mess', dinner: true,
        A: { label: 'Mess plate',
          items: [
            M('Mix salad', '1 bowl', 40, 1),
            M('Urad dal', '1½ katori', 200, 11),
            M('Achari paneer', '½ katori, mostly paneer (the veg option, not egg curry)', 170, 8),
            M('Chapati', '2, no ghee', 220, 6),
          ],
          skip: ['Steamed rice', 'Seviyaan kheer / rice kheer'] },
        B: DINNER_B },
    ],
    workout: {
      title: 'Cardio + Core', time: '5:45 – 7:00 pm', where: 'Running ground', mins: 70,
      blocks: [
        { name: 'Warm-up', mins: 10, ex: [{ x: 'walk_drills', s: 1, r: '10 min' }] },
        { name: 'Intervals', mins: 24, ex: [{ x: 'walk_jog', s: 8, r: '1 min jog + 2 min brisk walk' }] },
        { name: 'Steady', mins: 10, ex: [{ x: 'brisk_walk', s: 1, r: '10 min' }] },
        { name: 'Core circuit · 3 rounds', mins: 15, circuit: true, ex: [
          { x: 'plank', s: 3, r: '30 s' },
          { x: 'side_plank', s: 3, r: '20 s / side' },
          { x: 'bird_dog', s: 3, r: '8 / side' },
          { x: 'leg_raise', s: 3, r: '10' },
          { x: 'glute_bridge', s: 3, r: '15', rest: 60 },
        ] },
        { name: 'Mobility', mins: 10, ex: [{ x: 'mobility_full', s: 1, r: '10 min' }] },
      ],
    },
  },

  /* ---------------- FRIDAY ---------------- */
  {
    dow: 'fri', type: 'strength',
    title: 'Machines C · Full Body',
    sub: 'Machine circuit with arms, then bike intervals',
    note: 'Last machine day of the week: same rule, 12–15 smooth reps, short rests. Dinner is pav bhaji: one pav, no extra butter, and bring your sprout chaat.',
    meals: [
      { id: 'b', slot: 'Breakfast', time: '8:15 am', where: 'Mess',
        items: [
          M('Moong cheela', '2, with green chutney', 220, 12),
          PROTEIN_MILK,
          M('Guava', '1', 70, 1),
        ],
        skip: ['White bread + butter + jam', 'Chocos', 'Chocolate powder'] },
      { id: 'l', slot: 'Lunch', time: '1:00 pm', where: 'Mess',
        items: [
          M('Mix green salad', '1 bowl, eat first', 40, 1),
          M('Sambhar / rasam', '1 katori', 100, 4),
          M('Mix kathod', '1½ katori (mixed pulses, great protein)', 250, 13),
          M('Gobi masala fry', '½ katori', 90, 2),
          M('Chapati', '2, no ghee', 220, 6),
          M('Buttermilk', '1 glass', 50, 2),
        ],
        skip: ['Plain rice', 'Fried papad'] },
      { id: 'p', slot: 'Pre-workout', time: '4:45 pm', where: 'Room', items: [CHANA],
        skip: ['Samosa / samosa chaat', 'Masala chai'],
        tip: 'Jaljeera from the mess is fine, it is almost zero calories.' },
      { id: 'q', slot: 'Post-workout', time: '7:35 pm', where: 'Room', items: [SHAKE] },
      { id: 'd', slot: 'Dinner', time: '8:30 pm', where: 'Mess + own', dinner: true,
        A: { label: 'Mess + sprouts',
          items: [
            M('Onion-tomato salad', '1 bowl', 40, 1),
            M('Bhaji', '1 katori, no extra butter on top', 180, 4),
            M('Pav', '1, not butter-toasted if you can ask', 150, 4),
            M('Raita', '1 katori', 90, 4),
            O('Sprout chaat', '1 bowl (bring from your room)', 160, 10),
          ],
          skip: ['2nd pav', 'Masala bhat', 'Gulab jamun'] },
        B: DINNER_B },
    ],
    workout: {
      title: 'Machines C · Full Body', time: '5:45 – 7:30 pm', where: 'Gym', mins: 95,
      blocks: [
        WARM_FULL,
        { name: 'Machine circuit', mins: 40, ex: [
          { x: 'leg_press', s: 3, r: '12–15', rest: 60, kg: true },
          { x: 'lat_pulldown_close', s: 3, r: '12–15', rest: 60, kg: true },
          { x: 'chest_machine', s: 2, r: '12–15', rest: 60, kg: true },
          { x: 'reverse_pec_deck', s: 2, r: '15', rest: 45, kg: true },
          { x: 'triceps_pushdown', s: 2, r: '12–15', rest: 0, kg: true, ss: true },
          { x: 'machine_curl', s: 2, r: '12–15', rest: 45, kg: true },
          { x: 'calf_press', s: 2, r: '15', rest: 45, kg: true },
        ] },
        { name: 'Cardio', mins: 25, ex: [
          { x: 'bike_intervals', s: 8, r: '30 s hard + 90 s easy' },
          { x: 'incline_walk', s: 1, r: '5 min easy cool-down walk' },
        ] },
        COOL_FULL,
      ],
    },
  },

  /* ---------------- SATURDAY ---------------- */
  {
    dow: 'sat', type: 'cardio',
    title: 'Long Cardio',
    sub: 'The week’s biggest calorie burn: incline walk + bike + stair climber + rower',
    note: 'No weights today, just a long steady burn. Lunch is chole-bhature. The chole is great protein. Have ONE bhatura as this week’s treat (or skip it and take 1 extra katori of chole).',
    meals: [
      { id: 'b', slot: 'Breakfast', time: '8:15 am', where: 'Mess',
        items: [
          M('Tari poha', '1 plate, onion yes, sev no', 250, 5),
          M('Boiled chana', '1 full katori', 150, 8),
          PROTEIN_MILK,
        ],
        skip: ['Sev topping', 'Brown bread + butter + jam', 'Cornflakes', 'Bournvita', 'Ginger tea / coffee'] },
      { id: 'l', slot: 'Lunch', time: '1:00 pm', where: 'Mess',
        items: [
          M('Onion salad', '1 bowl, eat first', 40, 1),
          M('Arhar dal', '1 katori', 130, 7),
          M('Chhole', '1½ katori', 270, 12),
          M('Bhatura', 'ONE, this week’s treat', 300, 6),
        ],
        skip: ['2nd bhatura', 'Kesar lassi (sugar)', 'Jeera aloo', 'Plain rice', 'Rice papad'] },
      { id: 'p', slot: 'Pre-workout', time: '4:45 pm', where: 'Mess snacks',
        items: [M('Boiled corn', '1 cup, lemon + masala, no butter', 130, 4)],
        skip: ['Corn chaat with butter', 'Chocolate milkshake (sugar)', 'Masala chai'] },
      { id: 'q', slot: 'Post-workout', time: '7:20 pm', where: 'Room', items: [SHAKE] },
      { id: 'd', slot: 'Dinner', time: '8:30 pm', where: 'Mess', dinner: true,
        A: { label: 'Mess plate',
          items: [
            M('Kachumbar salad', '1 bowl', 40, 1),
            M('Dal tadka', '1 katori', 140, 7),
            M('Paneer angara', '¾ katori, mostly paneer', 200, 10),
            M('Chapati', '2, no ghee', 220, 6),
          ],
          skip: ['Bagara rice', 'Vanilla / butterscotch ice cream'] },
        B: DINNER_B },
    ],
    workout: {
      title: 'Long Cardio', time: '5:45 – 7:15 pm', where: 'Gym', mins: 90,
      blocks: [
        { name: 'Warm-up', mins: 5, ex: [{ x: 'treadmill_walk', s: 1, r: '5 min @ 5 km/h' }] },
        { name: 'Cardio', mins: 65, ex: [
          { x: 'incline_walk', s: 1, r: '30 min · 5.0 km/h · incline 6–8%' },
          { x: 'bike_steady', s: 1, r: '20 min · steady' },
          { x: 'stair_climber', s: 1, r: '5 min (add 1 min each week)' },
          { x: 'rower', s: 1, r: '10 min · easy, learn the technique' },
        ] },
        { name: 'Core', mins: 8, ex: [
          { x: 'dead_bug', s: 3, r: '8 / side', rest: 45 },
          { x: 'side_plank', s: 2, r: '20 s / side', rest: 30 },
        ] },
        { name: 'Stretch', mins: 10, ex: [{ x: 'stretch_flow', s: 1, r: '10 min' }] },
      ],
    },
  },

  /* ---------------- SUNDAY ---------------- */
  {
    dow: 'sun', type: 'recovery',
    title: 'Active Recovery',
    sub: 'Long brisk walk + full-body stretch, no gym',
    note: 'Muscles grow while they recover. The long walk keeps fat-burning going without adding fatigue. Aim for 10,000 steps today. Tonight: make sprouts for the week and check your protein stock.',
    meals: [
      { id: 'b', slot: 'Breakfast', time: '8:30 am', where: 'Mess',
        items: [
          M('Onion dosa', '1 (choose over masala dosa)', 180, 4),
          M('Sambhar', '1 katori', 100, 4),
          O('Moong sprouts', '1 katori from your own stock', 100, 7),
          PROTEIN_MILK,
        ],
        skip: ['Masala dosa (potato filling)', 'Extra peanut chutney', 'White bread + butter + jam', 'Chocos', 'Boost'] },
      { id: 'l', slot: 'Lunch', time: '1:00 pm', where: 'Mess',
        items: [
          M('Mix salad', '1 bowl, eat first', 40, 1),
          M('Dal fry', '1 katori', 140, 7),
          M('Rajma masala', '1½ katori', 250, 12),
          M('Chapati', '2, no ghee', 220, 6),
          M('Plain curd', '1 katori', 100, 6),
        ],
        skip: ['Veg korma (cream)', 'Pudina rice', 'Ramkada'] },
      { id: 'p', slot: 'Evening snack', time: '4:45 pm', where: 'Room',
        items: [O('Roasted makhana', '25 g', 90, 2)],
        skip: ['Apple / mint crush (sugar)', 'Extra sev on pani puri'],
        tip: 'Saturday’s bhatura was this week’s treat. If you skipped it, 6 pani puri today is fine instead of makhana.' },
      { id: 'q', slot: 'Protein', time: '7:00 pm', where: 'Room', items: [O('Plant protein shake', '1 scoop in 300 ml water. You still need it on rest days for your protein target', 120, 24)] },
      { id: 'd', slot: 'Dinner', time: '8:30 pm', where: 'Mess', dinner: true,
        A: { label: 'Mess plate',
          items: [
            M('Sprout salad', '1 full bowl', 100, 6),
            M('Arhar dal', '1½ katori', 190, 10),
            M('Aloo palak', '½ katori', 80, 2),
            M('Chapati', '2, no ghee', 220, 6),
          ],
          skip: ['Veg fried rice', 'Kesar jalebi'] },
        B: DINNER_B },
    ],
    workout: {
      title: 'Active Recovery', time: '5:30 – 6:45 pm', where: 'Ground / campus', mins: 70,
      blocks: [
        { name: 'Walk', mins: 55, ex: [{ x: 'brisk_walk', s: 1, r: '50–60 min · ~6,000 steps' }] },
        { name: 'Stretch', mins: 15, ex: [{ x: 'stretch_flow', s: 1, r: '15 min' }] },
      ],
    },
  },
  ],
});
