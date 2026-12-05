/* Grade 7 Integrated Science — sub-strands follow the KICD Junior School Grade 7
   Integrated Science curriculum design (first published 2022, revised 2024).
   Fact questions come from banks written to the design's content; calculation
   questions are generated and their answers computed, never typed in by hand. */
(function (G) {
  'use strict';
  const H = G.H;
  const { f, mcq, fact, fmt } = H.G;
  const add = (t) => H.addTopic(Object.assign({ grade: 7, subject: 'sci' }, t));

  /* ============ 1.1 INTRODUCTION TO INTEGRATED SCIENCE ============ */
  add({
    id: 'g7s-intro', strand: 'Scientific Investigation', sub: '1.1', title: 'Introduction to Integrated Science',
    lesson: `
<p><b>Integrated Science</b> brings together the main branches of science so that you study them as one subject. Science is a way of finding out about the natural world by observing, asking questions, testing ideas and using evidence.</p>
<h4>Components of Integrated Science</h4>
<ul><li><b>Biology</b> — the study of living things: plants, animals, the human body and health.</li>
<li><b>Chemistry</b> — the study of substances: what they are made of, how they mix, separate and react.</li>
<li><b>Physics</b> — the study of matter, force and energy: electricity, magnetism, motion, heat, light and sound.</li></ul>
<h4>Importance of science in daily life</h4>
<ul><li><b>Health</b> — vaccines, medicines, hospital machines, clean water and good hygiene.</li>
<li><b>Agriculture</b> — better seeds, fertilisers, pest control and animal care.</li>
<li><b>Industry</b> — making cement, soap, steel, plastics and medicines.</li>
<li><b>Transport</b> — engines, fuels, bicycles, cars, trains and aeroplanes.</li>
<li><b>Food and textiles</b> — preserving food, packaging, and making and dyeing cloth.</li>
<li><b>Careers</b> — doctor, nurse, pharmacist, engineer, laboratory technician, agricultural officer, pilot, and many more.</li></ul>
<h4>Science at Senior School</h4>
<p>Integrated Science prepares you for the <b>STEM pathway</b> at Senior School, where you can take pure sciences (Physics, Chemistry, Biology), applied sciences, technical and engineering subjects, and careers and technology studies.</p>`,
    gens: [
      (r) => fact(r, [
        ['Which branch of science is the study of living things?', 'Biology', ['Chemistry', 'Physics', 'Geography'], 'Biology studies living things such as plants, animals and the human body.'],
        ['Which branch of science studies substances and how they mix, separate and react?', 'Chemistry', ['Biology', 'Physics', 'History'], 'Chemistry is the study of substances and how they change.'],
        ['Which branch of science studies force, energy, electricity and magnetism?', 'Physics', ['Biology', 'Chemistry', 'Agriculture'], 'Physics is the study of matter, force and energy.'],
        ['Integrated Science brings together which three branches of science?', 'Biology, Chemistry and Physics', ['Biology, History and Physics', 'Chemistry, Geography and Music', 'Physics, Agriculture and Business'], 'The three main components are Biology, Chemistry and Physics.'],
      ]),
      (r) => fact(r, [
        ['A farmer uses certified seeds and the right fertiliser to get a bigger harvest. Which area of science is this?', 'Agriculture', ['Transport', 'Textiles', 'Industry'], 'Better seeds and fertilisers come from science applied to agriculture.'],
        ['Vaccines that protect children from measles and polio are an example of science in…', 'health', ['transport', 'textiles', 'entertainment'], 'Vaccines and medicines are uses of science in health.'],
        ['Engines that burn fuel to move matatus and trains are an example of science in…', 'transport', ['health', 'food', 'textiles'], 'Engines and fuels are uses of science in transport.'],
        ['Making soap, cement and steel in factories is an example of science in…', 'industry', ['transport', 'health', 'sport'], 'Factories use science to turn raw materials into products.'],
        ['Dyeing cloth and making synthetic fibres for clothes is an example of science in…', 'textiles', ['transport', 'agriculture', 'health'], 'Making and dyeing cloth uses chemistry.'],
        ['Refrigerating, drying and canning to keep food from going bad is science used in…', 'food preservation', ['transport', 'textiles', 'mining'], 'Preserving food uses science to stop decay.'],
      ]),
      (r) => fact(r, [
        ['Which of these careers needs a strong background in science?', 'Pharmacist', ['Tour guide', 'Shopkeeper', 'Musician'], 'A pharmacist prepares and gives out medicines, which needs chemistry and biology.'],
        ['Which career uses Physics most directly?', 'Electrical engineer', ['Librarian', 'Tailor', 'Accountant'], 'Electrical engineers use physics of electricity every day.'],
        ['Which career works mainly with living things and their health?', 'Veterinary doctor', ['Civil engineer', 'Pilot', 'Banker'], 'A veterinary doctor treats animals, which is Biology.'],
        ['A person who prepares apparatus and chemicals for experiments in a school laboratory is a…', 'laboratory technician', ['receptionist', 'driver', 'cashier'], 'Laboratory technicians prepare and look after laboratory apparatus.'],
        ['At Senior School, Integrated Science best prepares you for which pathway?', 'STEM', ['Arts and Sports Science', 'Social Sciences only', 'Languages only'], 'Integrated Science leads to the STEM (Science, Technology, Engineering and Mathematics) pathway.'],
      ]),
      (r) => fact(r, [
        ['Which statement best describes science?', 'Finding out about the natural world using observation, testing and evidence', ['Learning stories passed down from elders', 'Memorising the names of famous people', 'Guessing answers without checking them'], 'Science uses observation, experiments and evidence to explain the natural world.'],
        ['Why is it useful to study Biology, Chemistry and Physics together in Integrated Science?', 'Many real problems need ideas from all three branches', ['They are the same subject with different names', 'It means there is no need for experiments', 'It avoids learning about the human body'], 'Real problems such as health or farming use ideas from all branches.'],
      ]),
    ],
  });

  /* ============ 1.2 LABORATORY SAFETY ============ */
  const HAZ = {
    flammable: `<svg viewBox="0 0 80 80" class="haz" role="img" aria-label="hazard symbol"><path d="M40 4 76 40 40 76 4 40z" fill="#fff" stroke="#c00" stroke-width="5"/><path d="M40 20c6 9 13 15 9 26 4-3 5-7 4-11 5 7 4 17-4 22-6 3-15 3-20-2-5-6-4-14 1-19 0 4 2 7 5 8-3-9 1-17 5-24z" fill="#111"/><path d="M24 58h32" stroke="#111" stroke-width="3"/></svg>`,
    toxic: `<svg viewBox="0 0 80 80" class="haz" role="img" aria-label="hazard symbol"><path d="M40 4 76 40 40 76 4 40z" fill="#fff" stroke="#c00" stroke-width="5"/><ellipse cx="40" cy="33" rx="11" ry="10" fill="#111"/><rect x="33" y="40" width="14" height="7" rx="2" fill="#111"/><circle cx="36" cy="32" r="3" fill="#fff"/><circle cx="44" cy="32" r="3" fill="#fff"/><path d="M24 50 56 60M56 50 24 60" stroke="#111" stroke-width="4" stroke-linecap="round"/></svg>`,
    corrosive: `<svg viewBox="0 0 80 80" class="haz" role="img" aria-label="hazard symbol"><path d="M40 4 76 40 40 76 4 40z" fill="#fff" stroke="#c00" stroke-width="5"/><path d="M22 24h12l-2 6h-8zM46 24h12l-2 6h-8z" fill="#111"/><path d="M28 32v6M52 32v6" stroke="#111" stroke-width="2" stroke-dasharray="2 2"/><path d="M20 42h16v5H20zM44 42c4 0 10 0 14 3v3H44z" fill="#111"/><path d="M18 54h44" stroke="#111" stroke-width="4"/></svg>`,
    health: `<svg viewBox="0 0 80 80" class="haz" role="img" aria-label="hazard symbol"><path d="M40 4 76 40 40 76 4 40z" fill="#fff" stroke="#c00" stroke-width="5"/><circle cx="40" cy="24" r="6" fill="#111"/><path d="M28 60V40c0-6 5-9 12-9s12 3 12 9v20z" fill="#111"/><path d="M40 37l2 5 5-1-3 4 3 4-5-1-2 5-2-5-5 1 3-4-3-4 5 1z" fill="#fff"/></svg>`,
    radioactive: `<svg viewBox="0 0 80 80" class="haz" role="img" aria-label="hazard symbol"><path d="M40 6 76 70H4z" fill="#fde047" stroke="#111" stroke-width="4"/><circle cx="40" cy="48" r="4" fill="#111"/><path d="M40 48 32 34a16 16 0 0 1 16 0zM40 48l16 0a16 16 0 0 1-8 14zM40 48l-8 14a16 16 0 0 1-8-14z" fill="#111"/></svg>`,
  };
  add({
    id: 'g7s-safety', strand: 'Scientific Investigation', sub: '1.2', title: 'Laboratory Safety',
    lesson: `
<p>A <b>laboratory</b> is a room for doing science experiments. It has chemicals, glassware, heat and electricity, so it can be dangerous if rules are not followed. A <b>hazard</b> is anything that can cause harm.</p>
<h4>Common hazard symbols</h4>
<div class="hazrow">
<figure>${HAZ.flammable}<figcaption><b>Flammable</b> — catches fire easily (e.g. spirit, petrol). Keep away from flames.</figcaption></figure>
<figure>${HAZ.corrosive}<figcaption><b>Corrosive</b> — eats away skin and metals (e.g. concentrated acids). Wear gloves and goggles.</figcaption></figure>
<figure>${HAZ.toxic}<figcaption><b>Toxic</b> — poisonous if swallowed, breathed in or absorbed through the skin.</figcaption></figure>
<figure>${HAZ.health}<figcaption><b>Carcinogenic</b> — can cause cancer after exposure (health hazard).</figcaption></figure>
<figure>${HAZ.radioactive}<figcaption><b>Radioactive</b> — gives off harmful radiation.</figcaption></figure>
</div>
<h4>Common laboratory accidents and First Aid</h4>
<table class="pv"><tr><th>Accident</th><th>Common causes</th><th>First Aid</th></tr>
<tr><td><b>Burns and scalds</b> (burn = dry heat or flame; scald = hot liquid or steam)</td><td>Touching hot apparatus, careless use of the burner, spilling hot liquids</td><td>Cool the area under clean running cold water for at least 10 minutes; cover loosely with a clean, non-fluffy cloth. Do not apply oil, butter or toothpaste and do not burst blisters.</td></tr>
<tr><td><b>Cuts</b></td><td>Broken glassware, sharp tools</td><td>Press a clean cloth on the wound to stop bleeding, clean it with clean water and cover with a sterile dressing. Report it to the teacher.</td></tr>
<tr><td><b>Swallowing harmful substances</b> (ingestion)</td><td>Tasting chemicals, eating in the lab, pipetting by mouth</td><td>Rinse the mouth with water, do not make the person vomit, and get medical help fast. Take the chemical's container or label along.</td></tr></table>
<h4>Safety measures in the laboratory</h4>
<ul><li>Enter only with the teacher's permission and follow all instructions.</li>
<li>Never eat, drink or taste anything in the laboratory.</li>
<li>Wear a lab coat and goggles; tie back long hair.</li>
<li>Read labels before using any chemical; never smell chemicals directly — waft the gas towards your nose.</li>
<li>Point test tubes away from yourself and others when heating.</li>
<li>Report every accident and breakage at once.</li>
<li>Know where the First Aid kit, fire extinguisher and exits are.</li>
<li>Clean up, dispose of waste as instructed and wash your hands before leaving.</li></ul>`,
    gens: [
      (r) => {
        const set = [['flammable', 'Flammable'], ['corrosive', 'Corrosive'], ['toxic', 'Toxic'], ['health', 'Carcinogenic'], ['radioactive', 'Radioactive']];
        const [k, name] = r.pick(set);
        const wrong = set.filter((s) => s[0] !== k).map((s) => s[1]);
        return { q: `<div class="hazq">${HAZ[k]}</div>What does this hazard symbol mean?`, ans: mcq(r, name, r.shuffle(wrong)), answerText: name, ctx: { kind: 'words' },
          steps: [{ flammable: 'A flame shows a substance that catches fire easily.', corrosive: 'Liquid dripping onto a hand and a surface shows a substance that eats away skin and metals.', toxic: 'A skull and crossbones shows a poisonous substance.', health: 'A person with a star on the chest shows a long-term health hazard such as causing cancer.', radioactive: 'The three-bladed trefoil on a yellow triangle shows radiation.' }[k]] };
      },
      (r) => fact(r, [
        ['A bottle of spirit has a flame symbol. What should you do?', 'Keep it away from any flame or burner', ['Heat it directly to make it work faster', 'Taste a little to identify it', 'Store it next to the burner'], 'Flammable substances catch fire easily, so keep them away from flames.'],
        ['Which substance is most likely to carry a corrosive label?', 'Concentrated acid', ['Distilled water', 'Table sugar', 'Sand'], 'Concentrated acids eat away skin and metals.'],
        ['Which symbol warns that a substance is a poison?', 'Skull and crossbones', ['A flame', 'A tick', 'A trefoil on yellow'], 'The skull and crossbones means toxic (poisonous).'],
        ['Why should you read the label before using a chemical?', 'To know what it is and what hazards it has', ['To find out its price', 'Because labels make chemicals safer', 'To decide how it tastes'], 'Labels give the name and hazard of a chemical.'],
      ]),
      (r) => fact(r, [
        ['A learner spills hot water on her hand. What is the correct First Aid?', 'Hold the hand under clean running cold water for at least 10 minutes', ['Apply butter or cooking oil', 'Burst any blisters', 'Rub the hand with a dry cloth'], 'Cooling with running water reduces damage; oil, butter or bursting blisters can cause infection.'],
        ['A learner cuts a finger on broken glass. What should be done first?', 'Press a clean cloth on the cut to stop the bleeding', ['Pour concentrated acid on it to kill germs', 'Leave it open and continue the experiment', 'Rub soil on it'], 'First stop the bleeding with pressure, then clean and cover it.'],
        ['A learner accidentally swallows a chemical. Which action is correct?', 'Rinse the mouth with water and get medical help quickly', ['Make the learner vomit', 'Give the learner more of the chemical to dilute it', 'Wait to see if anything happens'], 'Do not induce vomiting; rinse the mouth and get medical help, taking the label along.'],
        ['What is the difference between a burn and a scald?', 'A burn is from dry heat; a scald is from hot liquid or steam', ['A burn is from steam; a scald is from fire', 'They are caused by electricity only', 'There is no difference'], 'Burns come from dry heat or flames; scalds from hot liquids or steam.'],
        ['Why should you take the chemical container to hospital after someone swallows a chemical?', 'The label tells the doctor what was swallowed', ['To return it to the shop', 'So the doctor can taste it', 'It is not necessary'], 'The label helps the doctor choose the right treatment.'],
      ]),
      (r) => fact(r, [
        ['Which of these is a laboratory safety rule?', 'Never eat or drink in the laboratory', ['Run to finish experiments quickly', 'Smell gases by putting your nose over the test tube', 'Hide broken glassware'], 'Food and drink can become contaminated with chemicals.'],
        ['When heating a liquid in a test tube, you should…', 'point the mouth of the test tube away from yourself and others', ['look straight down into it', 'fill it to the top', 'seal it tightly with a cork'], 'Hot liquid can spurt out of the test tube.'],
        ['How should you smell a gas in the laboratory?', 'Waft it gently towards your nose with your hand', ['Put your nose right into the container', 'Breathe in deeply over it', 'Taste it instead'], 'Wafting lets you detect a smell without breathing in a large amount.'],
        ['Why should long hair be tied back in the laboratory?', 'It could catch fire or fall into chemicals', ['It makes you work faster', 'So the teacher can see your face', 'It is only a fashion rule'], 'Loose hair can catch fire at a burner or dip into chemicals.'],
        ['What should you do if you break a beaker?', 'Report it to the teacher at once', ['Hide the pieces in the bin', 'Pick up the pieces with bare hands and continue', 'Leave it on the floor'], 'Reporting lets broken glass be cleared safely so no one gets cut.'],
        ['Which item should every school laboratory have for emergencies?', 'A First Aid kit and a fire extinguisher', ['A television', 'A sofa', 'A kitchen stove'], 'First Aid kits and fire extinguishers are needed in emergencies.'],
      ]),
    ],
  });

  /* ============ 1.3 LABORATORY APPARATUS AND INSTRUMENTS ============ */
  const BASE = [['length', 'metre', 'm'], ['mass', 'kilogram', 'kg'], ['time', 'second', 's'], ['electric current', 'ampere', 'A'], ['temperature', 'kelvin', 'K'], ['amount of substance', 'mole', 'mol'], ['light intensity', 'candela', 'cd']];
  add({
    id: 'g7s-apparatus', strand: 'Scientific Investigation', sub: '1.3', title: 'Laboratory Apparatus and Instruments',
    lesson: `
<p>Scientists use <b>basic science skills</b> to investigate: <b>manipulative</b> (handling apparatus), <b>observation</b>, <b>measurement</b>, <b>classification</b>, <b>prediction</b>, <b>communication</b> and drawing <b>conclusions</b>.</p>
<h4>Apparatus and what they measure</h4>
<table class="pv"><tr><th>Quantity</th><th>Apparatus</th></tr>
<tr><td>Length</td><td>Metre rule, tape measure</td></tr><tr><td>Mass</td><td>Beam balance, electronic balance</td></tr>
<tr><td>Weight (a force, in newtons)</td><td>Spring balance</td></tr><tr><td>Volume of a liquid</td><td>Measuring cylinder, burette, pipette</td></tr>
<tr><td>Temperature</td><td>Thermometer</td></tr><tr><td>Time</td><td>Stopwatch, stop clock</td></tr>
<tr><td>Heating</td><td>Bunsen burner, spirit lamp (with a tripod stand and wire gauze)</td></tr>
<tr><td>Magnification</td><td>Hand lens, light microscope</td></tr></table>
<h4>The light microscope</h4>
<p><b>Eyepiece lens</b> — the lens you look through. <b>Objective lenses</b> — magnify the specimen. <b>Stage</b> — holds the slide, with <b>clips</b>. <b>Mirror</b> or lamp — directs light through the specimen. <b>Diaphragm</b> — controls the amount of light. <b>Coarse adjustment knob</b> — focuses roughly; <b>fine adjustment knob</b> — sharp focus. <b>Arm</b> and <b>base</b> — for carrying and support.</p>
<p>Total magnification = eyepiece magnification × objective magnification. Care: carry it with one hand on the arm and the other under the base; clean lenses only with lens paper; store it covered.</p>
<h4>The Bunsen burner</h4>
<p>Parts: <b>base</b>, <b>gas inlet</b>, <b>jet</b>, <b>collar</b>, <b>air hole</b> and <b>barrel (chimney)</b>. Air hole <b>closed</b> → yellow, sooty <b>luminous</b> flame. Air hole <b>open</b> → blue, hotter <b>non-luminous</b> flame, used for heating.</p>
<h4>SI units</h4>
<table class="pv"><tr><th>Basic quantity</th><th>SI unit</th><th>Symbol</th></tr>${BASE.map(([q, u, s]) => `<tr><td>${q}</td><td>${u}</td><td>${s}</td></tr>`).join('')}</table>
<p><b>Derived quantities</b> are made from basic ones: <b>area</b> = length × width (m²); <b>volume</b> = length × width × height (m³); <b>speed</b> = distance ÷ time (m/s); <b>density</b> = mass ÷ volume (kg/m³ or g/cm³).</p>
<div class="example"><b>Example:</b> A stone of mass 60 g has a volume of 20 cm³. Density = mass ÷ volume<pre>= 60 ÷ 20
= 3 g/cm³</pre></div>`,
    gens: [
      function density(r) {
        const d = r.pick([0.8, 1.2, 2, 2.5, 3, 4, 7.8, 8.9, 11.3]);
        const v = r.pick([5, 10, 20, 25, 40, 50]);
        const m = Math.round(d * v * 10) / 10;
        const things = { 0.8: 'block of wood', 1.2: 'piece of rubber', 2: 'stone', 2.5: 'piece of glass', 3: 'stone', 4: 'mineral sample', 7.8: 'piece of iron', 8.9: 'piece of copper', 11.3: 'piece of lead' };
        return { q: `A ${things[d]} has a mass of <b>${fmt(m)} g</b> and a volume of <b>${v} cm³</b>. Calculate its density in g/cm³.`, ans: { type: 'num', value: f(Math.round(d * 10), 10) }, answerText: fmt(d) + ' g/cm³',
          steps: ['Density = mass ÷ volume', `= ${fmt(m)} ÷ ${v}`, `= ${fmt(d)} g/cm³`] };
      },
      function speed(r) {
        const s = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25]);
        const t = r.pick([5, 8, 10, 12, 15, 20, 30, 40, 50, 60]);
        const d = s * t;
        const who = r.pick(['A cyclist', 'A runner', 'A toy car', 'A boda boda', 'A learner walking']);
        if (r.next() < 0.6) return { q: `${who} covers <b>${d} m</b> in <b>${t} s</b>. Calculate the speed in m/s.`, ans: { type: 'num', value: f(s) }, answerText: s + ' m/s',
          steps: ['Speed = distance ÷ time', `= ${d} ÷ ${t}`, `= ${s} m/s`] };
        return { q: `${who} moves at a steady <b>${s} m/s</b> for <b>${t} s</b>. How far does it go, in metres?`, ans: { type: 'num', value: f(d) }, answerText: d + ' m',
          steps: ['Distance = speed × time', `= ${s} × ${t}`, `= ${d} m`] };
      },
      function areaVolume(r) {
        if (r.next() < 0.5) {
          const l = r.int(2, 12), w = r.int(2, 9);
          return { q: `A rectangular laboratory bench top is <b>${l} m</b> long and <b>${w} m</b> wide. Find its area in m².`, ans: { type: 'num', value: f(l * w) }, answerText: l * w + ' m²',
            steps: ['Area = length × width', `= ${l} × ${w}`, `= ${l * w} m²`] };
        }
        const l = r.int(2, 10), w = r.int(2, 8), h = r.int(2, 6);
        return { q: `A block is <b>${l} cm</b> long, <b>${w} cm</b> wide and <b>${h} cm</b> high. Find its volume in cm³.`, ans: { type: 'num', value: f(l * w * h) }, answerText: l * w * h + ' cm³',
          steps: ['Volume = length × width × height', `= ${l} × ${w} × ${h}`, `= ${l * w * h} cm³`] };
      },
      function convert(r) {
        const k = r.int(0, 3);
        if (k === 0) { const cm = r.int(12, 950); return { q: `Convert <b>${cm} cm</b> to metres (the SI unit of length).`, ans: { type: 'num', value: f(cm, 100) }, answerText: fmt(cm / 100) + ' m', steps: ['100 cm = 1 m', `${cm} ÷ 100 = ${fmt(cm / 100)} m`] }; }
        if (k === 1) { const g = r.int(150, 9500); return { q: `Convert <b>${g} g</b> to kilograms (the SI unit of mass).`, ans: { type: 'num', value: f(g, 1000) }, answerText: fmt(g / 1000) + ' kg', steps: ['1000 g = 1 kg', `${g} ÷ 1000 = ${fmt(g / 1000)} kg`] }; }
        if (k === 2) { const mn = r.int(2, 9), s = r.int(1, 59); return { q: `A stopwatch shows <b>${mn} min ${s} s</b>. Write this time in seconds.`, ans: { type: 'num', value: f(mn * 60 + s) }, answerText: mn * 60 + s + ' s', steps: ['1 min = 60 s', `${mn} × 60 + ${s} = ${mn * 60} + ${s} = ${mn * 60 + s} s`] }; }
        const e = r.pick([5, 10, 15]), o = r.pick([4, 10, 40, 100]);
        return { q: `A microscope has an eyepiece lens of <b>×${e}</b> and an objective lens of <b>×${o}</b>. What is the total magnification?`, ans: { type: 'num', value: f(e * o) }, answerText: String(e * o), steps: ['Total magnification = eyepiece × objective', `= ${e} × ${o}`, `= ${e * o}`] };
      },
      (r) => {
        const [q, u, s] = r.pick(BASE);
        if (r.next() < 0.5) return { q: `What is the SI unit of <b>${q}</b>?`, ans: mcq(r, `${u} (${s})`, r.shuffle(BASE.filter((b) => b[0] !== q).map((b) => `${b[1]} (${b[2]})`))), answerText: `${u} (${s})`, ctx: { kind: 'words' }, steps: [`The SI unit of ${q} is the ${u}, symbol ${s}.`] };
        return { q: `The SI unit <b>${u}</b> (${s}) measures which basic quantity?`, ans: mcq(r, q, r.shuffle(BASE.filter((b) => b[0] !== q).map((b) => b[0]))), answerText: q, ctx: { kind: 'words' }, steps: [`The ${u} is the SI unit of ${q}.`] };
      },
      (r) => fact(r, [
        ['Which apparatus measures the volume of a liquid?', 'Measuring cylinder', ['Beam balance', 'Thermometer', 'Stopwatch'], 'A measuring cylinder measures liquid volume.'],
        ['Which instrument measures weight in newtons?', 'Spring balance', ['Metre rule', 'Beam balance', 'Hand lens'], 'Weight is a force, measured with a spring balance in newtons.'],
        ['Which apparatus measures mass?', 'Beam balance', ['Spring balance', 'Measuring cylinder', 'Thermometer'], 'A beam or electronic balance measures mass.'],
        ['Which part of a microscope is used to get a sharp, clear focus?', 'Fine adjustment knob', ['Base', 'Mirror', 'Arm'], 'The fine adjustment knob gives a sharp focus.'],
        ['Which part of a microscope directs light through the specimen?', 'Mirror', ['Eyepiece', 'Stage clip', 'Arm'], 'The mirror reflects light up through the specimen.'],
        ['What is the correct way to carry a microscope?', 'One hand on the arm and the other under the base', ['By the eyepiece only', 'By the stage with one hand', 'Upside down'], 'Holding the arm and base stops it falling.'],
        ['A Bunsen burner gives a yellow, sooty flame. What is the state of the air hole?', 'Closed', ['Fully open', 'Removed', 'Blocked with water'], 'With the air hole closed the flame is luminous: yellow and sooty.'],
        ['Why is the non-luminous (blue) flame used for heating?', 'It is hotter and does not leave soot', ['It is brighter', 'It uses no gas', 'It is cooler and safer'], 'The non-luminous flame burns completely, so it is hotter and clean.'],
        ['Sorting leaves into groups by their shape is which science skill?', 'Classification', ['Measurement', 'Prediction', 'Manipulation'], 'Classifying means grouping things by shared features.'],
        ['Saying what you think will happen before an experiment is which skill?', 'Prediction', ['Observation', 'Conclusion', 'Measurement'], 'A prediction is a statement of what you expect to happen.'],
      ]),
    ],
  });

  /* ============ 2.1 MIXTURES ============ */
  add({
    id: 'g7s-mixtures', strand: 'Mixtures, Elements and Compounds', sub: '2.1', title: 'Mixtures',
    lesson: `
<p>A <b>mixture</b> is two or more substances mixed but not chemically joined. In a <b>homogeneous</b> mixture the parts are evenly spread and you cannot see them separately (salt dissolved in water, air, brass). In a <b>heterogeneous</b> mixture you can see the different parts (sand and water, beans and maize).</p>
<p>A <b>solution</b> forms when a <b>solute</b> (e.g. salt) dissolves in a <b>solvent</b> (e.g. water). Examples of homogeneous mixtures: solid–solid (brass alloy), solid–liquid (salt solution), liquid–liquid (ethanol and water), gas–gas (air).</p>
<h4>Separating homogeneous mixtures</h4>
<table class="pv"><tr><th>Method</th><th>How it works</th><th>Example</th></tr>
<tr><td><b>Evaporation</b></td><td>Heat the solution until all the solvent turns to vapour; the solid stays behind.</td><td>Salt from salt water</td></tr>
<tr><td><b>Crystallisation</b></td><td>Heat to make the solution concentrated, then let it cool slowly so crystals form.</td><td>Copper(II) sulphate crystals; sugar</td></tr>
<tr><td><b>Simple distillation</b></td><td>Boil the solution; the vapour is cooled in a condenser and collected as pure liquid (the distillate).</td><td>Pure water from salt water</td></tr>
<tr><td><b>Fractional distillation</b></td><td>Separates liquids that mix, using their different boiling points and a fractionating column.</td><td>Ethanol from water; crude oil into petrol, diesel, etc.</td></tr>
<tr><td><b>Sublimation</b></td><td>Some solids change straight to gas on heating and back to solid on a cool surface.</td><td>Iodine or ammonium chloride from sand or salt</td></tr>
<tr><td><b>Solvent extraction</b></td><td>A solvent dissolves one part (e.g. oil) out of a solid, then the solvent is evaporated.</td><td>Oil from nuts or seeds</td></tr>
<tr><td><b>Chromatography</b></td><td>A solvent moves up paper and carries different dyes different distances.</td><td>Dyes in ink; colours in food</td></tr></table>
<h4>Uses in daily life</h4>
<p>Salt making from sea water (evaporation), sugar making (crystallisation), making distilled water for car batteries and hospitals (distillation), refining crude oil and making spirits (fractional distillation), extracting cooking oil from seeds (solvent extraction) and testing for banned dyes in food or drugs in sport (chromatography).</p>`,
    gens: [
      (r) => fact(r, [
        ['Which method gets salt out of salt water?', 'Evaporation', ['Sublimation', 'Chromatography', 'Fractional distillation'], 'Heating drives off the water and leaves the salt behind.'],
        ['Which method gets pure water from salt water?', 'Simple distillation', ['Evaporation', 'Chromatography', 'Sublimation'], 'The water boils off, is cooled in a condenser and is collected as pure water.'],
        ['Which method separates ethanol from water?', 'Fractional distillation', ['Evaporation', 'Sublimation', 'Solvent extraction'], 'Ethanol and water mix completely but boil at different temperatures.'],
        ['Which method separates iodine from sand?', 'Sublimation', ['Simple distillation', 'Chromatography', 'Crystallisation'], 'Iodine changes straight from solid to gas when heated; sand does not.'],
        ['Which method separates the different dyes in black ink?', 'Chromatography', ['Evaporation', 'Sublimation', 'Simple distillation'], 'The solvent carries different dyes different distances up the paper.'],
        ['Which method gets cooking oil out of crushed groundnuts?', 'Solvent extraction', ['Sublimation', 'Chromatography', 'Simple distillation'], 'A solvent dissolves the oil out of the nuts and is then evaporated.'],
        ['Which method produces large copper(II) sulphate crystals from its solution?', 'Crystallisation', ['Sublimation', 'Chromatography', 'Fractional distillation'], 'A concentrated solution is cooled slowly so crystals grow.'],
        ['Which method separates crude oil into petrol, paraffin and diesel?', 'Fractional distillation', ['Evaporation', 'Chromatography', 'Sublimation'], 'The parts of crude oil have different boiling points.'],
      ]),
      (r) => fact(r, [
        ['Which of these is a homogeneous mixture?', 'Salt dissolved in water', ['Sand and water', 'Beans and maize', 'Oil and water'], 'In salt solution the salt is spread evenly and cannot be seen.'],
        ['Which of these is a heterogeneous mixture?', 'Sand and water', ['Air', 'Sugar solution', 'Brass'], 'You can see the sand separately from the water.'],
        ['Air is an example of which kind of homogeneous mixture?', 'Gas–gas', ['Solid–solid', 'Solid–liquid', 'Liquid–liquid'], 'Air is a mixture of gases such as nitrogen and oxygen.'],
        ['Brass (copper and zinc) is an example of which kind of homogeneous mixture?', 'Solid–solid', ['Gas–gas', 'Liquid–liquid', 'Solid–gas'], 'Brass is an alloy: a solid–solid mixture.'],
        ['Ethanol mixed with water is an example of which kind of homogeneous mixture?', 'Liquid–liquid', ['Solid–liquid', 'Gas–gas', 'Solid–solid'], 'Ethanol and water are both liquids that mix completely.'],
      ]),
      (r) => {
        const [solute, solvent] = r.pick([['sugar', 'water'], ['salt', 'water'], ['iodine', 'ethanol'], ['copper(II) sulphate', 'water'], ['coffee powder', 'hot water']]);
        const ask = r.pick(['solute', 'solvent', 'solution']);
        const ansT = ask === 'solute' ? solute : ask === 'solvent' ? solvent : `the ${solute} and ${solvent} together`;
        const opts = [solute, solvent, `the ${solute} and ${solvent} together`, 'the container'];
        return { q: `When <b>${solute}</b> dissolves in <b>${solvent}</b>, what is the <b>${ask}</b>?`, ans: mcq(r, ansT, opts.filter((o) => o !== ansT)), answerText: ansT, ctx: { kind: 'words' },
          steps: ['The solute is the substance that dissolves.', 'The solvent is the liquid it dissolves in.', 'The solution is the mixture of the two.', `So the ${ask} is ${ansT}.`] };
      },
      (r) => fact(r, [
        ['Which part of the distillation apparatus turns vapour back into liquid?', 'Condenser', ['Thermometer', 'Tripod stand', 'Evaporating dish'], 'Cold water around the condenser cools the vapour into liquid.'],
        ['In distillation, the pure liquid collected is called the…', 'distillate', ['residue', 'solute', 'filtrate'], 'The collected liquid is the distillate.'],
        ['Fractional distillation works because the liquids have different…', 'boiling points', ['colours', 'masses', 'smells'], 'Each liquid boils off at its own boiling point.'],
        ['In chromatography, why do the dyes in ink separate?', 'They move different distances with the solvent', ['They have different smells', 'The paper burns them', 'Light splits them'], 'Each dye is carried by the solvent at a different rate.'],
        ['Distilled water is used in car batteries because…', 'it has no dissolved salts', ['it is coloured', 'it is cheaper than tap water', 'it contains acid already'], 'Dissolved salts in tap water would damage the battery.'],
        ['Making salt from sea water at the coast uses which method?', 'Evaporation', ['Chromatography', 'Sublimation', 'Solvent extraction'], 'The sun evaporates the water and leaves the salt.'],
      ]),
    ],
  });

  /* ============ 2.2 ACIDS, BASES AND INDICATORS ============ */
  const ACID = ['lemon juice', 'vinegar', 'sour milk', 'orange juice', 'tomato juice', 'soda water'];
  const BASIC = ['soap solution', 'baking soda solution', 'wood ash solution', 'toothpaste solution', 'antacid solution', 'detergent solution'];
  const NEUTRAL = ['pure (distilled) water', 'salt solution', 'sugar solution'];
  add({
    id: 'g7s-acids', strand: 'Mixtures, Elements and Compounds', sub: '2.2', title: 'Acids, Bases and Indicators',
    lesson: `
<p><b>Acids</b> are substances that taste sour (e.g. lemon juice, vinegar, sour milk). <b>Bases</b> are substances that taste bitter and feel slippery or soapy (e.g. soap, baking soda, wood ash). Substances that are neither are <b>neutral</b> (e.g. pure water, salt solution). <i>Never taste or touch chemicals in the laboratory.</i></p>
<h4>Indicators</h4>
<p>An <b>indicator</b> shows by its colour whether a substance is an acid or a base.</p>
<table class="pv"><tr><th></th><th>Blue litmus</th><th>Red litmus</th></tr>
<tr><td><b>Acid</b></td><td>turns <b>red</b></td><td>stays red</td></tr>
<tr><td><b>Base</b></td><td>stays blue</td><td>turns <b>blue</b></td></tr>
<tr><td><b>Neutral</b></td><td>stays blue</td><td>stays red</td></tr></table>
<h4>Indicators from plant extracts</h4>
<p>Crush coloured petals or leaves (e.g. red cabbage, hibiscus, bougainvillea, beetroot) and soak them in water or ethanol, then filter. The coloured liquid has one colour in acids and a different colour in bases. Use flowers sparingly and dispose of waste responsibly.</p>
<h4>Uses</h4>
<ul><li><b>Antacids</b> (bases) relieve stomach upsets caused by too much acid.</li>
<li><b>Lime</b> (a base) is added to acidic soils; some fertilisers make soil more acidic.</li>
<li>Bases are used in soaps and detergents; acids in car batteries, and vinegar to preserve food.</li>
<li>Indicators are used to test soils, water and foods.</li></ul>
<p><b>pH scale:</b> below 7 = acidic, 7 = neutral, above 7 = basic (measured with universal indicator).</p>`,
    gens: [
      (r) => {
        const kind = r.pick(['acid', 'base', 'neutral']);
        const s = r.pick(kind === 'acid' ? ACID : kind === 'base' ? BASIC : NEUTRAL);
        const paper = r.pick(['blue', 'red']);
        const res = kind === 'acid' ? (paper === 'blue' ? 'turns red' : 'stays red') : kind === 'base' ? (paper === 'red' ? 'turns blue' : 'stays blue') : `stays ${paper}`;
        const opts = ['turns red', 'turns blue', 'stays red', 'stays blue', 'turns green'];
        const valid = paper === 'blue' ? ['turns red', 'stays blue', 'turns green'] : ['turns blue', 'stays red', 'turns green'];
        return { q: `A drop of <b>${s}</b> is put on <b>${paper} litmus paper</b>. What happens?`, ans: mcq(r, res, valid.filter((o) => o !== res).concat(opts.filter((o) => !valid.includes(o)).slice(0, 1))), answerText: res, ctx: { kind: 'words' },
          steps: [`${s[0].toUpperCase() + s.slice(1)} is ${kind === 'neutral' ? 'neutral' : kind === 'acid' ? 'an acid' : 'a base'}.`, kind === 'acid' ? 'Acids turn blue litmus red.' : kind === 'base' ? 'Bases turn red litmus blue.' : 'Neutral substances do not change litmus.', `So the ${paper} litmus ${res}.`] };
      },
      (r) => {
        const kind = r.pick(['acid', 'base']);
        const s = r.pick(kind === 'acid' ? ACID : BASIC);
        const a = kind === 'acid' ? 'Acidic' : 'Basic';
        return { q: `Is <b>${s}</b> acidic, basic or neutral?`, ans: mcq(r, a, ['Acidic', 'Basic', 'Neutral'].filter((x) => x !== a)), answerText: a, ctx: { kind: 'words' },
          steps: [kind === 'acid' ? `${s} tastes sour and turns blue litmus red, so it is acidic.` : `${s} feels soapy and turns red litmus blue, so it is basic.`] };
      },
      (r) => fact(r, [
        ['Which is a physical property of acids?', 'They taste sour', ['They feel soapy', 'They taste bitter', 'They turn red litmus blue'], 'Acids taste sour (never taste chemicals in the lab).'],
        ['Which is a physical property of bases?', 'They feel slippery or soapy', ['They taste sour', 'They turn blue litmus red', 'They are always gases'], 'Bases feel soapy and taste bitter.'],
        ['A solution has a pH of 3. It is…', 'acidic', ['basic', 'neutral', 'pure water'], 'A pH below 7 means acidic.'],
        ['A solution has a pH of 7. It is…', 'neutral', ['acidic', 'basic', 'corrosive'], 'pH 7 is neutral.'],
        ['A solution has a pH of 11. It is…', 'basic', ['acidic', 'neutral', 'sour'], 'A pH above 7 means basic.'],
        ['Which liquid would NOT change the colour of either litmus paper?', 'Pure water', ['Vinegar', 'Soap solution', 'Lemon juice'], 'Pure water is neutral.'],
      ]),
      (r) => fact(r, [
        ['Why do people take antacid tablets?', 'To neutralise extra acid in the stomach', ['To make the stomach more acidic', 'To kill all bacteria', 'To add vitamins'], 'Antacids are bases that cancel out excess stomach acid.'],
        ['A farmer’s soil is too acidic. What should the farmer add?', 'Lime', ['Vinegar', 'Lemon juice', 'More acidic fertiliser'], 'Lime is a base that reduces soil acidity.'],
        ['Which household product contains a base?', 'Soap', ['Vinegar', 'Lemon juice', 'Sour milk'], 'Soaps and detergents are made with bases.'],
        ['Vinegar is used to keep vegetables from going bad because…', 'its acid stops germs from growing', ['it is a base', 'it adds sugar', 'it is neutral'], 'Most germs cannot grow in acidic conditions.'],
        ['What is an indicator?', 'A substance that changes colour to show acids and bases', ['A substance that makes acids stronger', 'A type of base', 'A measuring cylinder'], 'Indicators show acid or base by their colour.'],
      ]),
      (r) => fact(r, [
        ['Which can be used to make an acid–base indicator at home?', 'Red cabbage or hibiscus petals', ['Sand', 'Table salt', 'Cooking oil'], 'Coloured plant extracts change colour in acids and bases.'],
        ['How is a plant-extract indicator prepared?', 'Crush coloured petals, soak in water or ethanol, then filter', ['Burn the petals and keep the ash', 'Dry the petals in the sun', 'Boil the petals in oil'], 'Crushing and soaking brings out the coloured substance; filtering removes the solids.'],
        ['A plant-extract indicator turns pink in lemon juice and green in soap solution. What colour would it show in vinegar?', 'Pink', ['Green', 'Colourless', 'Black'], 'Vinegar is an acid like lemon juice, so it gives the same colour.'],
        ['Why should you use flowers sparingly when making indicators?', 'To protect plants in the environment', ['Because flowers are poisonous', 'So the indicator is weaker', 'Because flowers are acids'], 'Using only what you need protects the environment.'],
      ]),
    ],
  });

  /* ============ 3.1 HUMAN REPRODUCTIVE SYSTEM ============ */
  const PARTS = [
    ['testis', 'male', 'produces sperm cells and the male hormone'],
    ['penis', 'male', 'passes urine and deposits sperm in the female body'],
    ['urethra (male)', 'male', 'carries urine and semen out of the body'],
    ['ovary', 'female', 'produces egg cells (ova) and female hormones'],
    ['oviduct', 'female', 'carries the egg to the uterus; fertilisation happens here'],
    ['uterus', 'female', 'where the baby develops during pregnancy'],
    ['cervix', 'female', 'ring of muscle at the neck of the uterus that opens during birth'],
    ['vagina', 'female', 'receives sperm and is the birth canal'],
  ];
  add({
    id: 'g7s-repro', strand: 'Living Things and their Environment', sub: '3.1', title: 'Human Reproductive System',
    lesson: `
<p>Reproduction is how living things produce young ones. In humans, the <b>male</b> and <b>female reproductive systems</b> work together.</p>
<h4>Parts and their functions</h4>
<table class="pv"><tr><th>Part</th><th>System</th><th>Function</th></tr>${PARTS.map(([p, s, fn]) => `<tr><td><b>${p}</b></td><td>${s}</td><td>${fn}</td></tr>`).join('')}</table>
<h4>Changes during adolescence</h4>
<p><b>Adolescence</b> is the stage between childhood and adulthood (about 10–19 years). The body starts to produce sex hormones, causing changes.</p>
<ul><li><b>Boys:</b> voice deepens, hair grows on the face, chest, armpits and pubic area, shoulders and chest broaden, muscles grow, wet dreams may happen.</li>
<li><b>Girls:</b> breasts develop, hips widen, hair grows in the armpits and pubic area, menstruation (periods) begins.</li>
<li><b>Both:</b> a growth spurt, pimples (acne), more sweating, strong emotions and mood swings, interest in the opposite sex.</li></ul>
<p>These changes mean the body can now reproduce, so they have <b>social and reproductive implications</b>: decisions about relationships and sex matter a lot.</p>
<h4>Managing developmental challenges</h4>
<ul><li><b>Physical:</b> bathe daily, use clean sanitary towels and change them regularly, eat a balanced diet, exercise and rest.</li>
<li><b>Social:</b> choose friends wisely, resist negative peer pressure, abstain from sex, avoid drugs and alcohol.</li>
<li><b>Emotional:</b> talk to a parent, teacher, counsellor or another trusted adult; accept that changes are normal and happen at different times for different people.</li></ul>`,
    gens: [
      (r) => {
        const [p, , fn] = r.pick(PARTS);
        const others = PARTS.filter((x) => x[0] !== p);
        if (r.next() < 0.5) return { q: `What is the function of the <b>${p}</b>?`, ans: mcq(r, fn, r.shuffle(others.map((x) => x[2]))), answerText: fn, ctx: { kind: 'words' }, steps: [`The ${p} ${fn}.`] };
        return { q: `Which part ${fn}?`, ans: mcq(r, p, r.shuffle(others.map((x) => x[0]))), answerText: p, ctx: { kind: 'words' }, steps: [`The ${p} ${fn}.`] };
      },
      (r) => {
        const [p, sys] = r.pick(PARTS.filter((x) => !x[0].includes('(')));
        const a = sys === 'male' ? 'Male reproductive system' : 'Female reproductive system';
        return { q: `The <b>${p}</b> is part of which system?`, ans: mcq(r, a, ['Male reproductive system', 'Female reproductive system', 'Urinary system only', 'Digestive system'].filter((x) => x !== a)), answerText: a, ctx: { kind: 'words' }, steps: [`The ${p} belongs to the ${sys} reproductive system.`] };
      },
      (r) => fact(r, [
        ['Which change happens in boys during adolescence?', 'The voice deepens', ['Menstruation begins', 'Breasts develop', 'The hips widen'], 'A deeper voice is a change in boys.'],
        ['Which change happens in girls during adolescence?', 'Menstruation begins', ['Facial hair grows thickly', 'The voice breaks and deepens', 'Wet dreams'], 'The start of periods is a change in girls.'],
        ['Which change happens in BOTH boys and girls during adolescence?', 'Pubic and armpit hair grows', ['Breasts develop', 'Beard grows', 'Hips widen'], 'Hair in the armpits and pubic area grows in both.'],
        ['Adolescence is the stage between…', 'childhood and adulthood', ['birth and walking', 'adulthood and old age', 'pregnancy and birth'], 'Adolescence is roughly 10 to 19 years.'],
        ['What causes the body changes during adolescence?', 'Sex hormones', ['Eating more sugar', 'Lack of sleep', 'Germs'], 'Hormones from the testes and ovaries cause the changes.'],
      ]),
      (r) => fact(r, [
        ['A learner feels pressure from friends to start a sexual relationship. What is the best response?', 'Say no firmly and talk to a trusted adult', ['Agree so as to keep the friends', 'Keep it secret and give in', 'Skip school to avoid them'], 'Abstaining and getting support protects your health and future.'],
        ['Which is a good way to manage pimples during adolescence?', 'Wash the face gently with clean water and avoid squeezing them', ['Squeeze them hard', 'Apply cooking oil', 'Stop drinking water'], 'Squeezing spreads germs and causes scars.'],
        ['A girl starts her periods for the first time. Which is good hygiene?', 'Use clean sanitary towels and change them regularly', ['Use the same towel all day and night', 'Stop bathing during periods', 'Stay at home every month'], 'Regular changing and bathing prevent infection and odour.'],
        ['Why is it helpful to talk to a trusted adult about adolescence?', 'They can give correct information and support', ['They will always laugh at you', 'It makes the changes stop', 'It is not helpful'], 'Trusted adults help you cope and make good choices.'],
        ['Why do the changes of adolescence have reproductive implications?', 'The body can now produce sperm or eggs, so pregnancy is possible', ['They stop the body from growing', 'They only affect the voice', 'They make a person sick'], 'Once sperm or eggs are produced, sexual activity can lead to pregnancy.'],
      ]),
    ],
  });

  /* ============ 3.2 HUMAN EXCRETORY SYSTEM ============ */
  add({
    id: 'g7s-excretion', strand: 'Living Things and their Environment', sub: '3.2', title: 'Human Excretory System',
    lesson: `
<p><b>Excretion</b> is the removal of waste products made by the body's cells. If wastes build up they poison the body.</p>
<h4>Excretory organs</h4>
<table class="pv"><tr><th>Organ</th><th>Waste removed</th></tr>
<tr><td><b>Skin</b></td><td>Sweat: water and excess salts (and a little urea)</td></tr>
<tr><td><b>Lungs</b></td><td>Carbon(IV) oxide and water vapour</td></tr>
<tr><td><b>Kidneys</b></td><td>Urine: water, excess salts and urea</td></tr></table>
<h4>The skin</h4>
<p><b>Epidermis</b> — the outer layer that protects the body. <b>Dermis</b> — the inner layer with blood vessels, sweat glands and hair. <b>Sweat gland</b> — makes sweat from water and salts. <b>Sweat duct</b> — carries sweat to the surface. <b>Sweat pore</b> — the opening where sweat leaves the skin. Hairs grow out of the skin from the dermis. You can see hairs and pores with a hand lens.</p>
<h4>The urinary system</h4>
<p><b>Kidneys</b> (two, bean-shaped) filter the blood and make urine. The <b>renal artery</b> brings blood to each kidney; the <b>renal vein</b> carries the cleaned blood away. The <b>ureter</b> carries urine from each kidney to the <b>bladder</b>, which stores it. The <b>urethra</b> carries urine out of the body.</p>
<h4>Kidney disorders and their causes</h4>
<ul><li><b>Kidney stones</b> — not drinking enough water, too much salt.</li>
<li><b>Kidney infections</b> — germs reaching the kidneys, often from holding urine for long or poor hygiene.</li>
<li><b>Kidney failure</b> — long-term high blood pressure, diabetes, misuse of painkillers, alcohol and drug abuse.</li></ul>
<h4>Healthy skin and kidneys</h4>
<p>Drink enough clean water, eat less salt, eat a balanced diet, exercise, do not hold urine for long, avoid self-medication and alcohol, bathe daily and avoid harmful skin-lightening cosmetics. Keep a <b>daily log</b> of water drunk and healthy habits.</p>`,
    gens: [
      (r) => fact(r, [
        ['Which organ removes carbon(IV) oxide from the body?', 'Lungs', ['Kidneys', 'Skin', 'Bladder'], 'Carbon(IV) oxide is breathed out by the lungs.'],
        ['Which organ makes urine?', 'Kidney', ['Bladder', 'Lung', 'Skin'], 'The kidneys filter blood and make urine.'],
        ['Sweat contains mainly…', 'water and excess salts', ['carbon(IV) oxide', 'blood cells', 'oxygen'], 'Sweat is mostly water with some salts.'],
        ['What is excretion?', 'Removing waste products made by body cells', ['Taking in food', 'Breathing in oxygen', 'Producing young ones'], 'Excretion removes cell wastes that would poison the body.'],
        ['Which waste is found in urine but is made mainly in the body from extra proteins?', 'Urea', ['Carbon(IV) oxide', 'Oxygen', 'Starch'], 'Urea is a nitrogen waste removed in urine.'],
      ]),
      (r) => fact(r, [
        ['Which part of the skin is the outer protective layer?', 'Epidermis', ['Dermis', 'Sweat gland', 'Sweat duct'], 'The epidermis is the outer layer.'],
        ['Which part of the skin produces sweat?', 'Sweat gland', ['Sweat pore', 'Epidermis', 'Hair'], 'Sweat glands in the dermis make sweat.'],
        ['Which part carries sweat to the surface of the skin?', 'Sweat duct', ['Sweat gland', 'Renal artery', 'Ureter'], 'The sweat duct is a tube from the gland to the surface.'],
        ['Through which opening does sweat leave the skin?', 'Sweat pore', ['Ureter', 'Sweat gland', 'Dermis'], 'Sweat comes out through the pores.'],
        ['In which layer of the skin are the sweat glands found?', 'Dermis', ['Epidermis', 'Bladder', 'Hair'], 'Sweat glands and blood vessels are in the dermis.'],
        ['Which apparatus helps you see hairs and sweat pores on your skin?', 'Hand lens', ['Thermometer', 'Measuring cylinder', 'Spring balance'], 'A hand lens magnifies the skin surface.'],
      ]),
      (r) => fact(r, [
        ['Which tube carries urine from the kidney to the bladder?', 'Ureter', ['Urethra', 'Renal vein', 'Oviduct'], 'Each kidney has a ureter leading to the bladder.'],
        ['Which organ stores urine?', 'Bladder', ['Kidney', 'Ureter', 'Lung'], 'The bladder stores urine until it is passed out.'],
        ['Which tube carries urine out of the body?', 'Urethra', ['Ureter', 'Renal artery', 'Sweat duct'], 'The urethra leads from the bladder to the outside.'],
        ['Which blood vessel brings blood to the kidney to be cleaned?', 'Renal artery', ['Renal vein', 'Ureter', 'Urethra'], 'The renal artery carries blood with wastes into the kidney.'],
        ['Which blood vessel carries cleaned blood away from the kidney?', 'Renal vein', ['Renal artery', 'Ureter', 'Bladder'], 'The renal vein takes filtered blood back to the body.'],
        ['Put the path of urine in order.', 'Kidney → ureter → bladder → urethra', ['Bladder → kidney → urethra → ureter', 'Kidney → urethra → bladder → ureter', 'Ureter → kidney → bladder → urethra'], 'Urine is made in the kidney, flows down the ureter, is stored in the bladder and leaves through the urethra.'],
      ]),
      (r) => fact(r, [
        ['Which habit can lead to kidney stones?', 'Drinking too little water', ['Drinking enough water', 'Eating fruits', 'Regular exercise'], 'Too little water makes urine concentrated, so stones can form.'],
        ['Which habit keeps the kidneys healthy?', 'Drinking enough clean water every day', ['Eating a lot of salt', 'Holding urine for many hours', 'Taking painkillers often'], 'Water helps the kidneys flush out wastes.'],
        ['Which is a cause of kidney damage?', 'Misuse of painkillers and alcohol', ['Bathing daily', 'Drinking water', 'Eating vegetables'], 'Some drugs and alcohol harm the kidneys.'],
        ['Which practice promotes healthy skin?', 'Bathing daily and avoiding harmful skin-lightening creams', ['Never bathing', 'Using bleaching creams', 'Sharing razors'], 'Clean skin and avoiding harmful cosmetics protect the skin.'],
        ['Why is keeping a daily log of water intake useful?', 'It helps you check that you drink enough for healthy kidneys', ['It makes you thirsty', 'It replaces exercise', 'It is only for doctors'], 'A log helps you build and keep healthy habits.'],
      ]),
    ],
  });

  /* ============ 4.1 ELECTRICAL ENERGY ============ */
  add({
    id: 'g7s-electric', strand: 'Force and Energy', sub: '4.1', title: 'Electrical Energy',
    lesson: `
<h4>Sources of electricity</h4>
<p>Hydro-electric power (moving water at dams), geothermal (steam from hot rocks underground, e.g. Olkaria), solar, wind, tidal waves, nuclear, fossil fuels (diesel, coal), biomass, natural gas and electrical cells (batteries). <b>Renewable</b> sources will not run out: solar, wind, hydro, geothermal, tidal and biomass. <b>Non-renewable</b> sources can run out: fossil fuels, natural gas and nuclear fuel.</p>
<h4>Flow of electric current</h4>
<p>Electric current flows only in a <b>complete (closed) circuit</b>: a cell, connecting wires, a switch and a bulb in a bulb holder. Opening the switch breaks the circuit and the bulb goes off.</p>
<ul><li><b>Series circuit:</b> bulbs are in one loop, one after another. If one bulb breaks, all go off. Adding more bulbs makes each one dimmer.</li>
<li><b>Parallel circuit:</b> each bulb has its own branch. If one bulb breaks, the others stay on, and each bulb is as bright as a single bulb.</li></ul>
<p>Cells joined in series add up their voltages: two 1.5 V cells give 3 V.</p>
<h4>Common electrical appliances</h4>
<p>Electric cooker, pressure cooker, kettle, iron box, blender, fan, air conditioner, oven, refrigerator, washing machine, television, speaker, electric guitar, lamp and torch.</p>
<h4>Safety measures</h4>
<ul><li>Never touch switches or appliances with wet hands.</li>
<li>Do not overload sockets with many plugs.</li>
<li>Do not push objects into sockets.</li>
<li>Switch off and unplug before cleaning or repairing an appliance.</li>
<li>Replace worn-out or bare cables; do not fly kites near power lines.</li></ul>
<h4>Uses of electricity</h4><p>Lighting, cooking, heating, cooling, charging phones, running machines, communication and entertainment.</p>`,
    gens: [
      (r) => fact(r, [
        ['At Olkaria, electricity is produced from steam from hot rocks underground. This source is…', 'geothermal', ['solar', 'tidal', 'nuclear'], 'Heat from inside the earth is geothermal energy.'],
        ['Electricity from water stored behind a dam turning turbines is…', 'hydro-electric power', ['geothermal power', 'solar power', 'nuclear power'], 'Moving water turns turbines to make hydro-electric power.'],
        ['Which source of electricity is renewable?', 'Solar', ['Diesel', 'Coal', 'Natural gas'], 'Sunlight will not run out.'],
        ['Which source of electricity is non-renewable?', 'Fossil fuels', ['Wind', 'Solar', 'Hydro'], 'Fossil fuels such as coal and diesel can run out.'],
        ['A torch gets its electricity from…', 'electrical cells (dry cells)', ['wind turbines', 'geothermal steam', 'tidal waves'], 'Torches use dry cells.'],
        ['Turbines turned by moving air produce…', 'wind power', ['tidal power', 'solar power', 'biomass power'], 'Wind turns the blades of wind turbines.'],
      ]),
      (r) => fact(r, [
        ['For a bulb to light, the circuit must be…', 'complete (closed)', ['open', 'broken', 'without a cell'], 'Current flows only around a complete circuit.'],
        ['Three bulbs are connected in series. One bulb breaks. What happens?', 'All the bulbs go off', ['The others get brighter', 'Only the broken one goes off', 'Nothing changes'], 'In series there is only one path, so breaking it stops the current.'],
        ['Three bulbs are connected in parallel. One bulb breaks. What happens?', 'The other bulbs stay on', ['All the bulbs go off', 'The cell explodes', 'The other bulbs go dim'], 'Each bulb in parallel has its own path.'],
        ['Which component is used to open and close a circuit?', 'Switch', ['Bulb', 'Bulb holder', 'Cell'], 'A switch breaks or completes the circuit.'],
        ['Why are the lights in a house connected in parallel?', 'Each can be switched on and off on its own', ['To make them dimmer', 'To save wire only', 'So all go off together'], 'Parallel branches work independently.'],
        ['Adding more bulbs in series to the same cells makes each bulb…', 'dimmer', ['brighter', 'the same', 'flash'], 'The same cells push current through more bulbs, so each gets less.'],
      ]),
      function cells(r) {
        const n = r.int(2, 6), v = r.pick([1.5, 1.5, 2]);
        return { q: `<b>${n}</b> cells, each of <b>${v} V</b>, are joined in series. What is the total voltage?`, ans: { type: 'num', value: f(Math.round(n * v * 10), 10) }, answerText: fmt(n * v) + ' V',
          steps: ['Cells in series add up their voltages.', `Total = ${n} × ${v}`, `= ${fmt(n * v)} V`] };
      },
      (r) => fact(r, [
        ['Which is a safe practice with electricity?', 'Switch off and unplug an appliance before cleaning it', ['Touch switches with wet hands', 'Push a pin into a socket', 'Plug many appliances into one socket'], 'Unplugging stops current flowing while you work.'],
        ['Why should you not touch switches with wet hands?', 'Water conducts electricity and can cause a shock', ['Water damages the paint', 'It makes the bulb brighter', 'It is only a school rule'], 'Wet skin lets current pass more easily.'],
        ['Why should you not fly a kite near power lines?', 'The string can carry current and cause a shock', ['The kite will fly too high', 'Birds will attack it', 'It wastes electricity'], 'Touching or nearing power lines can cause electrocution.'],
        ['What is the danger of plugging many appliances into one socket?', 'The socket overheats and can start a fire', ['The appliances work better', 'Electricity becomes cheaper', 'There is no danger'], 'Overloading draws too much current and causes overheating.'],
        ['Which appliance changes electrical energy mainly to heat?', 'Electric kettle', ['Electric fan', 'Television', 'Speaker'], 'A kettle heats water.'],
        ['Which appliance changes electrical energy mainly to movement?', 'Electric fan', ['Iron box', 'Electric kettle', 'Lamp'], 'The fan motor turns the blades.'],
        ['Which appliance changes electrical energy mainly to sound?', 'Speaker', ['Iron box', 'Refrigerator', 'Kettle'], 'A speaker produces sound.'],
      ]),
    ],
  });

  /* ============ 4.2 MAGNETISM ============ */
  const MAGNETIC = ['iron nail', 'steel pin', 'steel paper clip', 'nickel', 'cobalt', 'iron filings'];
  const NONMAG = ['copper wire', 'aluminium foil', 'plastic ruler', 'wooden pencil', 'glass marble', 'rubber eraser', 'paper', 'brass key', 'silver ring'];
  add({
    id: 'g7s-magnets', strand: 'Force and Energy', sub: '4.2', title: 'Magnetism',
    lesson: `
<h4>Properties of a magnet</h4>
<ul><li><b>Attraction:</b> a magnet attracts magnetic materials such as iron, steel, nickel and cobalt.</li>
<li><b>Poles:</b> every magnet has a north (N) pole and a south (S) pole. Magnetic strength is greatest at the poles — iron filings cluster at the ends.</li>
<li><b>Direction:</b> a freely suspended magnet comes to rest pointing north–south. This is how a compass works.</li>
<li><b>Basic law of magnetism:</b> <b>like poles repel</b> (N–N, S–S) and <b>unlike poles attract</b> (N–S).</li></ul>
<p>Repulsion is the only sure test that an object is a magnet, because a magnet will attract any magnetic material.</p>
<h4>Magnetic and non-magnetic materials</h4>
<p><b>Magnetic:</b> ${MAGNETIC.join(', ')}. <b>Non-magnetic:</b> ${NONMAG.join(', ')}. Not all metals are magnetic: copper, aluminium, brass and silver are not.</p>
<h4>Uses of magnets</h4>
<p>Compasses for finding direction, refrigerator door seals, radio and phone speakers, separating iron from mixtures (e.g. scrap metal), magnetic toys, and holding notices on boards.</p>`,
    gens: [
      (r) => {
        const isMag = r.next() < 0.5;
        const ans = r.pick(isMag ? MAGNETIC : NONMAG);
        const wrong = r.sample(isMag ? NONMAG : MAGNETIC, 3);
        return { q: `Which of these is ${isMag ? 'attracted' : '<b>not</b> attracted'} by a magnet?`, ans: mcq(r, ans, wrong), answerText: ans, ctx: { kind: 'words' },
          steps: [isMag ? `A ${ans} contains iron, steel, nickel or cobalt, so it is magnetic.` : `A ${ans} is not made of iron, steel, nickel or cobalt, so it is non-magnetic.`] };
      },
      (r) => {
        const pairs = [['N', 'N', 'repel'], ['S', 'S', 'repel'], ['N', 'S', 'attract'], ['S', 'N', 'attract']];
        const [a, b, res] = r.pick(pairs);
        const A = res === 'attract' ? 'They attract' : 'They repel';
        return { q: `The <b>${a}</b> pole of one magnet is brought near the <b>${b}</b> pole of another. What happens?`, ans: mcq(r, A, ['They attract', 'They repel', 'Nothing happens', 'Both lose their magnetism'].filter((x) => x !== A)), answerText: A, ctx: { kind: 'words' },
          steps: [res === 'repel' ? 'Like poles repel.' : 'Unlike poles attract.', `${a} and ${b} are ${res === 'repel' ? 'like' : 'unlike'} poles, so they ${res}.`] };
      },
      (r) => fact(r, [
        ['Where is a bar magnet strongest?', 'At its poles (ends)', ['In the middle', 'Equally everywhere', 'Only at the north pole'], 'Iron filings cluster at the two ends.'],
        ['A bar magnet is hung freely from a thread. How does it come to rest?', 'Pointing north–south', ['Pointing east–west', 'Spinning all the time', 'Pointing up–down'], 'A freely suspended magnet lines up north–south.'],
        ['What is the only sure test that an object is a magnet?', 'It repels a pole of another magnet', ['It attracts a magnet', 'It is made of metal', 'It is heavy'], 'A magnetic material is attracted but never repelled; only a magnet can repel.'],
        ['Which metal is NOT magnetic?', 'Copper', ['Iron', 'Nickel', 'Cobalt'], 'Copper is a metal but is not attracted to magnets.'],
        ['Which statement is the basic law of magnetism?', 'Like poles repel and unlike poles attract', ['Like poles attract and unlike poles repel', 'All poles attract', 'All poles repel'], 'This is the basic law of magnetism.'],
      ]),
      (r) => fact(r, [
        ['Which instrument uses a magnet to find direction?', 'Compass', ['Thermometer', 'Stopwatch', 'Measuring cylinder'], 'A compass needle is a small magnet that points north.'],
        ['How can iron filings be separated from sand?', 'Pass a magnet over the mixture', ['Add water and boil', 'Use chromatography', 'Burn the mixture'], 'The magnet attracts the iron filings and leaves the sand.'],
        ['Why do refrigerator doors stay tightly closed?', 'There is a magnetic strip in the door seal', ['The door is very heavy', 'Glue holds it', 'Cold air pulls it'], 'A magnetic strip attracts the steel body of the fridge.'],
        ['Which device uses a magnet to produce sound?', 'Speaker', ['Electric kettle', 'Bulb', 'Iron box'], 'Speakers contain magnets that make the cone vibrate.'],
        ['Scrap metal dealers use large magnets to…', 'separate iron and steel from other metals', ['melt copper', 'weigh aluminium', 'clean plastic'], 'Magnets pick up iron and steel only.'],
      ]),
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
