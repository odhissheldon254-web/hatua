/* Grade 8 Integrated Science — sub-strands follow the KICD Junior School Grade 8
   Integrated Science curriculum design. Fact questions come from banks written to the
   design's content; calculation questions are generated and their answers computed. */
(function (G) {
  'use strict';
  const H = G.H;
  const { f, mcq, fact, fmt } = H.G;
  const add = (t) => H.addTopic(Object.assign({ grade: 8, subject: 'sci' }, t));

  /* first 20 elements: [name, symbol, atomic number, mass number of the common atom] */
  const EL = [['Hydrogen', 'H', 1, 1], ['Helium', 'He', 2, 4], ['Lithium', 'Li', 3, 7], ['Beryllium', 'Be', 4, 9], ['Boron', 'B', 5, 11], ['Carbon', 'C', 6, 12], ['Nitrogen', 'N', 7, 14], ['Oxygen', 'O', 8, 16], ['Fluorine', 'F', 9, 19], ['Neon', 'Ne', 10, 20],
    ['Sodium', 'Na', 11, 23], ['Magnesium', 'Mg', 12, 24], ['Aluminium', 'Al', 13, 27], ['Silicon', 'Si', 14, 28], ['Phosphorus', 'P', 15, 31], ['Sulphur', 'S', 16, 32], ['Chlorine', 'Cl', 17, 35], ['Argon', 'Ar', 18, 40], ['Potassium', 'K', 19, 39], ['Calcium', 'Ca', 20, 40]];
  const arrangement = (z) => { const s = []; for (const cap of [2, 8, 8, 2]) { if (z <= 0) break; s.push(Math.min(cap, z)); z -= cap; } return s.join('.'); };

  /* ============ 1.1 ELEMENTS AND COMPOUNDS ============ */
  add({
    id: 'g8s-elements', strand: 'Mixtures, Elements and Compounds', sub: '1.1', title: 'Elements and Compounds',
    lesson: `
<p>All matter is made of tiny particles called <b>atoms</b>. An <b>element</b> is a substance made of only one kind of atom, so it cannot be split into simpler substances by chemical means. Examples: oxygen, carbon, iron, copper.</p>
<p>A <b>compound</b> is formed when two or more elements combine chemically. Water is a compound of hydrogen and oxygen; carbon dioxide is a compound of carbon and oxygen; table salt (sodium chloride) is a compound of sodium and chlorine. A compound has different properties from the elements that made it.</p>
<p>A <b>molecule</b> is two or more atoms joined together, for example O₂ (oxygen gas) or H₂O (water).</p>
<h4>Symbols of elements</h4>
<p>Each element has a <b>symbol</b> of one or two letters. The first letter is always a capital and the second is small: H (hydrogen), He (helium), Na (sodium, from the Latin <i>natrium</i>), K (potassium, from <i>kalium</i>), Ca (calcium), Cl (chlorine).</p>
<h4>Structure of an atom</h4>
<table class="pv"><tr><th>Particle</th><th>Where it is</th><th>Charge</th></tr>
<tr><td>Proton</td><td>Nucleus (centre)</td><td>Positive (+)</td></tr><tr><td>Neutron</td><td>Nucleus</td><td>No charge (neutral)</td></tr><tr><td>Electron</td><td>Energy levels (shells) around the nucleus</td><td>Negative (−)</td></tr></table>
<p><b>Atomic number</b> = number of protons. In a neutral atom, electrons = protons.<br><b>Mass number</b> = protons + neutrons, so <b>neutrons = mass number − atomic number</b>.</p>
<div class="ex"><b>Example:</b> Sodium has atomic number 11 and mass number 23.
<pre>Protons = 11, Electrons = 11
Neutrons = 23 − 11 = 12</pre></div>
<h4>Electron arrangement</h4>
<p>Electrons fill energy levels from the inside: at most <b>2</b> in the first, then <b>8</b>, then <b>8</b> (for the first 20 elements). Sodium (11) is <b>2.8.1</b>; chlorine (17) is <b>2.8.7</b>; calcium (20) is <b>2.8.8.2</b>.</p>`,
    gens: [
      function symbol(r) {
        const e = r.pick(EL);
        if (r.next() < 0.5) {
          const wrong = r.shuffle(EL.filter((x) => x !== e && x[1][0] === e[1][0]).map((x) => x[1]).concat([e[1].toLowerCase(), e[0].slice(0, 2).toUpperCase(), e[0].slice(0, 2)].filter((w) => w !== e[1])));
          return { q: `What is the chemical symbol of <b>${e[0].toLowerCase()}</b>?`, ans: mcq(r, e[1], wrong), answerText: e[1], steps: [`${e[0]} has the symbol ${e[1]}. The first letter is a capital and any second letter is small.`] };
        }
        const wrong = r.sample(EL.filter((x) => x !== e), 3).map((x) => x[0]);
        return { q: `Which element has the symbol <b>${e[1]}</b>?`, ans: mcq(r, e[0], wrong), answerText: e[0], steps: [`${e[1]} is the symbol of ${e[0]}.`] };
      },
      function particles(r) {
        const e = r.pick(EL.slice(1)), [name, , Z, A] = e;
        const ask = r.int(0, 2);
        if (ask === 0) return { q: `${name} has atomic number ${Z} and mass number ${A}. How many <b>neutrons</b> are in one atom?`, ans: { type: 'num', value: f(A - Z) }, answerText: String(A - Z),
          steps: ['Neutrons = mass number − atomic number', `= ${A} − ${Z}`, `= ${A - Z}`] };
        if (ask === 1) return { q: `An atom of ${name} has ${Z} protons and ${A - Z} neutrons. What is its mass number?`, ans: { type: 'num', value: f(A) }, answerText: String(A),
          steps: ['Mass number = protons + neutrons', `= ${Z} + ${A - Z}`, `= ${A}`] };
        return { q: `A neutral atom of ${name} has mass number ${A} and ${A - Z} neutrons. How many <b>electrons</b> does it have?`, ans: { type: 'num', value: f(Z) }, answerText: String(Z),
          steps: ['Protons = mass number − neutrons', `= ${A} − ${A - Z}`, `= ${Z}`, `A neutral atom has as many electrons as protons, so electrons = ${Z}`] };
      },
      function electrons(r) {
        const e = r.pick(EL.slice(2)), Z = e[2], right = arrangement(Z);
        const wrong = [arrangement(Z + 1), arrangement(Z - 1), Z > 10 ? '2.' + (Z - 2) : '1.' + (Z - 1), Z > 2 ? '8.' + (Z - 8 > 0 ? Z - 8 : Z) : '2.1'].filter((w) => w !== right);
        return { q: `${e[0]} has atomic number ${Z}. What is its electron arrangement?`, ans: mcq(r, right, wrong), answerText: right,
          steps: [`${Z} electrons fill the levels 2, then 8, then 8: ${right}`] };
      },
      (r) => fact(r, [
        ['What is an element?', 'A substance made of only one kind of atom', ['Two substances mixed together', 'A substance made of two or more elements joined chemically', 'Any liquid'], 'An element has only one kind of atom and cannot be broken down chemically.'],
        ['What is a compound?', 'Two or more elements chemically combined', ['A single kind of atom', 'Substances mixed but not joined', 'A metal only'], 'In a compound the elements are joined chemically and cannot be separated by physical means.'],
        ['Which of these is a compound?', 'Water', ['Oxygen', 'Iron', 'Copper'], 'Water is hydrogen and oxygen chemically combined.'],
        ['Which of these is an element?', 'Carbon', ['Salt', 'Water', 'Carbon dioxide'], 'Carbon is made of only carbon atoms.'],
        ['Which elements make up carbon dioxide?', 'Carbon and oxygen', ['Carbon and hydrogen', 'Calcium and oxygen', 'Carbon only'], 'Carbon dioxide (CO₂) has one carbon atom and two oxygen atoms.'],
        ['Table salt is sodium chloride. Which elements does it contain?', 'Sodium and chlorine', ['Sodium and oxygen', 'Sulphur and chlorine', 'Calcium and chlorine'], 'Sodium chloride is made of sodium and chlorine.'],
        ['Which particle has a negative charge?', 'Electron', ['Proton', 'Neutron', 'Nucleus'], 'Electrons are negative, protons positive and neutrons neutral.'],
        ['Which particles are found in the nucleus of an atom?', 'Protons and neutrons', ['Electrons and protons', 'Electrons only', 'Electrons and neutrons'], 'The nucleus holds protons and neutrons; electrons move in energy levels around it.'],
        ['The atomic number of an element is the number of…', 'protons in its atom', ['neutrons in its atom', 'protons and neutrons', 'atoms in a molecule'], 'Atomic number = number of protons.'],
        ['Why is Na the symbol for sodium?', 'It comes from its Latin name, natrium', ['It is the first two letters of sodium', 'It was chosen at random', 'Na means metal'], 'Some symbols come from Latin names: Na (natrium), K (kalium), Fe (ferrum).'],
        ['What is the most a first energy level can hold?', '2 electrons', ['8 electrons', '1 electron', '18 electrons'], 'The first energy level holds at most 2 electrons.'],
        ['How is a compound different from the elements that formed it?', 'It has different properties', ['It has exactly the same properties', 'It is always a gas', 'It can be separated with a magnet'], 'Sodium is a reactive metal and chlorine a poisonous gas, but sodium chloride is table salt.'],
      ]),
    ],
  });

  /* ============ 1.2 PHYSICAL AND CHEMICAL CHANGES ============ */
  const CHANGES = [['melting ice', 0], ['boiling water', 0], ['dissolving sugar in tea', 0], ['breaking a glass', 0], ['freezing water into ice', 0], ['melting candle wax', 0], ['sublimation of iodine crystals when warmed', 0], ['cutting paper into pieces', 0], ['magnetising an iron nail', 0], ['condensation of steam on a cold window', 0], ['mixing sand and water', 0],
    ['burning paper', 1], ['rusting of an iron sheet', 1], ['cooking an egg', 1], ['souring of milk', 1], ['burning charcoal', 1], ['rotting of fruit', 1], ['digesting food', 1], ['baking a cake', 1], ['fermentation of sugar into alcohol', 1], ['burning a candle wick', 1], ['adding vinegar to baking soda, which fizzes', 1]];
  add({
    id: 'g8s-changes', strand: 'Mixtures, Elements and Compounds', sub: '1.2', title: 'Physical and Chemical Changes',
    lesson: `
<p>A <b>physical change</b> changes the form or state of a substance but makes <b>no new substance</b>. It is usually easy to reverse. Examples: melting ice, boiling water, dissolving sugar, breaking glass.</p>
<p>A <b>chemical change</b> makes <b>one or more new substances</b>. It is usually hard or impossible to reverse. Examples: burning paper, rusting, cooking an egg, souring of milk.</p>
<table class="pv"><tr><th>Physical change</th><th>Chemical change</th></tr>
<tr><td>No new substance formed</td><td>New substance(s) formed</td></tr>
<tr><td>Usually reversible</td><td>Usually not reversible</td></tr>
<tr><td>Little heat taken in or given out</td><td>Often large heat or light change</td></tr>
<tr><td>Mass of the substance stays the same</td><td>Mass of the original substance changes</td></tr></table>
<h4>Signs of a chemical change</h4>
<ul><li>A gas is given off (fizzing or bubbles)</li><li>A colour change that does not go back</li><li>Heat or light is given out (burning)</li><li>A new smell, such as sour milk</li><li>A solid (precipitate) forms when two liquids are mixed</li></ul>
<h4>Rusting</h4>
<p>Iron rusts when it is in contact with both <b>water</b> and <b>oxygen</b> (air). Rust is a new substance, so rusting is a chemical change. Painting, oiling, greasing and galvanising (coating with zinc) prevent rusting.</p>
<h4>A burning candle</h4>
<p>A burning candle shows both kinds: the wax <b>melts</b> (physical change) and the wax vapour <b>burns</b> to form carbon dioxide and water (chemical change).</p>`,
    gens: [
      function classify(r) {
        const [what, chem] = r.pick(CHANGES);
        const right = chem ? 'Chemical change' : 'Physical change';
        return { q: `Is <b>${what}</b> a physical change or a chemical change?`, ans: mcq(r, right, [chem ? 'Physical change' : 'Chemical change', 'Neither, nothing changes', 'Both, equally']), answerText: right,
          steps: [chem ? `A new substance is formed and the change is hard to reverse, so it is a chemical change.` : `No new substance is formed and the change can be reversed or is only a change of form, so it is a physical change.`] };
      },
      function pickOne(r) {
        const chem = r.next() < 0.5;
        const right = r.pick(CHANGES.filter((x) => x[1] === (chem ? 1 : 0)))[0];
        const wrong = r.sample(CHANGES.filter((x) => x[1] === (chem ? 0 : 1)), 3).map((x) => x[0]);
        return { q: `Which of these is a <b>${chem ? 'chemical' : 'physical'}</b> change?`, ans: mcq(r, right, wrong), answerText: right,
          steps: [`${right[0].toUpperCase() + right.slice(1)} ${chem ? 'forms a new substance' : 'forms no new substance'}; the others ${chem ? 'are physical changes' : 'are chemical changes'}.`] };
      },
      (r) => fact(r, [
        ['Which is a sign that a chemical change has happened?', 'A gas is given off and a new substance forms', ['The substance changes shape', 'Ice turns to water', 'Sugar disappears in water'], 'Gas given off, permanent colour change, and heat or light all suggest a chemical change.'],
        ['Which two things must be present for iron to rust?', 'Water and oxygen', ['Water and salt only', 'Oxygen and heat', 'Sunlight and air'], 'Rusting needs both water and oxygen.'],
        ['Which of these does NOT prevent rusting?', 'Keeping the iron wet', ['Painting', 'Oiling', 'Galvanising'], 'Water causes rust; painting, oiling and galvanising keep water and air away.'],
        ['Galvanising protects iron from rusting by coating it with…', 'zinc', ['paint', 'copper', 'water'], 'Galvanised iron sheets (mabati) are coated with zinc.'],
        ['When a candle burns, which part is a physical change?', 'The wax melting', ['The wax vapour burning', 'Carbon dioxide forming', 'Water vapour forming'], 'Melting wax is only a change of state.'],
        ['Why is cooking an egg a chemical change?', 'The egg cannot be uncooked; new substances form', ['The egg changes shape', 'The egg gets hot and can cool down', 'The shell breaks'], 'Heat changes the egg into new substances that do not change back.'],
        ['Which property describes most physical changes?', 'They are easily reversed', ['They form new substances', 'They always give off light', 'They cannot be reversed'], 'Physical changes such as melting and freezing are easily reversed.'],
        ['Salt is dissolved in water and the water is then evaporated. What is left?', 'The same salt', ['A new substance', 'Nothing at all', 'Sugar'], 'Dissolving is a physical change, so the salt can be recovered.'],
        ['Which change happens when milk turns sour?', 'Chemical change', ['Physical change', 'A change of state', 'Melting'], 'Bacteria turn milk sugar into an acid, a new substance.'],
      ]),
    ],
  });

  /* ============ 1.3 CLASSES OF FIRE ============ */
  add({
    id: 'g8s-fire', strand: 'Mixtures, Elements and Compounds', sub: '1.3', title: 'Classes of Fire',
    lesson: `
<p>Fire needs three things, shown by the <b>fire triangle</b>: <b>fuel</b> (something to burn), <b>heat</b> (to start it) and <b>oxygen</b> (from the air). Remove any one and the fire goes out.</p>
<table class="pv"><tr><th>Way of putting out fire</th><th>What it removes</th><th>Example</th></tr>
<tr><td>Starving</td><td>Fuel</td><td>Turn off the gas cylinder; clear dry grass ahead of a bush fire</td></tr>
<tr><td>Smothering</td><td>Oxygen</td><td>Cover with a fire blanket, sand or a damp sack</td></tr>
<tr><td>Cooling</td><td>Heat</td><td>Pour water on burning wood</td></tr></table>
<h4>Classes of fire</h4>
<table class="pv"><tr><th>Class</th><th>What is burning</th><th>Put out with</th></tr>
<tr><td>A</td><td>Ordinary solids: wood, paper, cloth, plastics</td><td>Water, foam, dry powder</td></tr>
<tr><td>B</td><td>Flammable liquids: petrol, paraffin, spirit, paint</td><td>Foam, carbon dioxide, dry powder — <b>not water</b></td></tr>
<tr><td>C</td><td>Flammable gases: cooking gas (LPG), biogas</td><td>Turn off the gas supply; dry powder</td></tr>
<tr><td>D</td><td>Burning metals: magnesium, sodium</td><td>Special dry powder or dry sand</td></tr>
<tr><td>Electrical</td><td>Live electrical equipment</td><td>Switch off the power; carbon dioxide or dry powder — <b>never water</b></td></tr>
<tr><td>F</td><td>Cooking oil and fat</td><td>Wet chemical extinguisher or fire blanket — <b>never water</b></td></tr></table>
<p>Water must never be used on burning oil (it spreads the fire violently) or on electrical fires (it conducts electricity and can cause shocks).</p>
<h4>If your clothes catch fire</h4>
<p><b>Stop, drop and roll</b>: stop moving, drop to the ground, cover your face and roll to put out the flames. In Kenya, call <b>999</b> or <b>112</b> for emergency services.</p>`,
    gens: [
      function whichClass(r) {
        const rows = [['burning wood and paper in a store', 'Class A'], ['a burning heap of old clothes', 'Class A'], ['burning petrol spilt at a garage', 'Class B'], ['a paraffin lamp that has fallen and caught fire', 'Class B'], ['a leaking cooking gas cylinder on fire', 'Class C'], ['burning biogas from a pipe', 'Class C'], ['burning magnesium ribbon in the laboratory', 'Class D'], ['a frying pan of cooking oil on fire', 'Class F'], ['burning cooking fat in a hotel kitchen', 'Class F']];
        const [what, cls] = r.pick(rows);
        const wrong = ['Class A', 'Class B', 'Class C', 'Class D', 'Class F'].filter((c) => c !== cls);
        return { q: `Which class of fire is <b>${what}</b>?`, ans: mcq(r, cls, r.shuffle(wrong)), answerText: cls, steps: [`${what[0].toUpperCase() + what.slice(1)} is ${cls}.`] };
      },
      (r) => fact(r, [
        ['What are the three parts of the fire triangle?', 'Fuel, heat and oxygen', ['Fuel, water and smoke', 'Heat, light and sound', 'Oxygen, carbon dioxide and water'], 'Fire needs fuel, heat and oxygen.'],
        ['Covering a small fire with a fire blanket puts it out by removing…', 'oxygen', ['fuel', 'heat', 'light'], 'This is smothering: the blanket cuts off the air.'],
        ['Pouring water on burning wood puts it out mainly by removing…', 'heat', ['fuel', 'oxygen', 'smoke'], 'This is cooling.'],
        ['Turning off the valve on a burning gas cylinder puts out the fire by…', 'starving it of fuel', ['cooling it', 'smothering it', 'adding oxygen'], 'Removing the fuel is called starving.'],
        ['Why must water never be used on an electrical fire?', 'Water conducts electricity and can cause electric shock', ['Water makes the fire smaller too slowly', 'Water is too expensive', 'Water turns into fuel'], 'Switch off the power and use carbon dioxide or dry powder.'],
        ['Why must water never be poured on burning cooking oil?', 'It spreads the burning oil violently', ['It cools the oil too quickly to work', 'Oil and water mix and burn longer', 'It makes poisonous gas'], 'The water sinks, boils instantly and throws burning oil out.'],
        ['Which extinguisher is best for a fire on a computer?', 'Carbon dioxide', ['Water', 'Wet chemical', 'Sand and water'], 'Carbon dioxide leaves no residue and does not conduct electricity.'],
        ['Your clothes catch fire. What should you do?', 'Stop, drop and roll', ['Run outside for help', 'Fan the flames', 'Pour paraffin on them'], 'Running fans the flames; rolling smothers them.'],
        ['Which number do you call for emergency services in Kenya?', '999 or 112', ['100', '911 only', '333'], 'Kenya uses 999 and 112 for emergencies.'],
        ['Clearing dry grass ahead of a bush fire stops it by…', 'removing its fuel', ['removing its heat', 'removing its oxygen', 'cooling the air'], 'Without fuel to burn, the fire cannot spread.'],
        ['Which extinguisher is made for Class F (cooking oil) fires?', 'Wet chemical', ['Water', 'Carbon dioxide only', 'Foam only'], 'Wet chemical extinguishers cool and seal the surface of burning oil.'],
      ]),
      (r) => fact(r, [
        ['Petrol, paraffin and methylated spirit fires are which class?', 'Class B', ['Class A', 'Class D', 'Class F'], 'Class B is flammable liquids.'],
        ['Burning metals such as sodium and magnesium are which class?', 'Class D', ['Class A', 'Class B', 'Class C'], 'Class D fires need special dry powder or dry sand.'],
        ['Fires of wood, paper and cloth are which class?', 'Class A', ['Class B', 'Class C', 'Class F'], 'Class A is ordinary solid materials.'],
        ['Liquefied petroleum gas (cooking gas) fires are which class?', 'Class C', ['Class A', 'Class D', 'Class F'], 'Class C is flammable gases.'],
        ['Which of these is a fire safety measure at school?', 'Keeping fire exits clear and holding fire drills', ['Locking all doors during lessons', 'Storing petrol in classrooms', 'Removing smoke alarms'], 'Clear exits and practice drills save lives.'],
      ]),
    ],
  });

  /* ============ 2.1 THE CELL ============ */
  add({
    id: 'g8s-cell', strand: 'Living Things and their Environment', sub: '2.1', title: 'The Cell',
    lesson: `
<p>The <b>cell</b> is the basic unit of life. All living things are made of one or more cells. Most cells are too small to see, so we use a <b>light microscope</b>.</p>
<h4>The light microscope</h4>
<table class="pv"><tr><th>Part</th><th>Job</th></tr>
<tr><td>Eyepiece lens</td><td>The lens you look through; magnifies the image</td></tr>
<tr><td>Objective lenses</td><td>Lenses near the specimen; low, medium and high power</td></tr>
<tr><td>Stage and clips</td><td>Hold the slide in place</td></tr>
<tr><td>Mirror or lamp</td><td>Sends light up through the specimen</td></tr>
<tr><td>Diaphragm</td><td>Controls how much light passes</td></tr>
<tr><td>Coarse and fine adjustment knobs</td><td>Bring the image into focus (coarse first, then fine)</td></tr></table>
<p class="big">Magnification = eyepiece magnification × objective magnification</p>
<div class="ex"><b>Example:</b> eyepiece ×10 and objective ×40 → magnification = 10 × 40 = 400.<br>Actual size = image size ÷ magnification.</div>
<h4>Parts of a cell</h4>
<table class="pv"><tr><th>Part</th><th>Job</th><th>Found in</th></tr>
<tr><td>Cell membrane</td><td>Controls what enters and leaves the cell</td><td>Plant and animal</td></tr>
<tr><td>Nucleus</td><td>Controls the cell's activities; carries hereditary material</td><td>Plant and animal</td></tr>
<tr><td>Cytoplasm</td><td>Jelly where most chemical reactions take place</td><td>Plant and animal</td></tr>
<tr><td>Mitochondria</td><td>Release energy from food (respiration)</td><td>Plant and animal</td></tr>
<tr><td>Cell wall</td><td>Made of cellulose; gives shape and support</td><td>Plant only</td></tr>
<tr><td>Chloroplasts</td><td>Contain chlorophyll; make food by photosynthesis</td><td>Plant only (green parts)</td></tr>
<tr><td>Large central vacuole</td><td>Stores cell sap; keeps the cell firm</td><td>Plant (animal cells have small, temporary vacuoles)</td></tr></table>
<h4>Specialised cells</h4>
<p>Cells are shaped for their jobs: <b>root hair cells</b> are long to absorb water; <b>red blood cells</b> have no nucleus and carry oxygen; <b>nerve cells</b> are long to carry messages; <b>sperm cells</b> have a tail to swim; <b>guard cells</b> open and close stomata.</p>`,
    gens: [
      function magnification(r) {
        const e = r.pick([5, 10, 15]), o = r.pick([4, 10, 40, 100]);
        if (r.next() < 0.5) return { q: `A microscope has an eyepiece lens of ×${e} and an objective lens of ×${o}. What is the total magnification?`, ans: { type: 'num', value: f(e * o) }, answerText: String(e * o),
          steps: ['Magnification = eyepiece × objective', `= ${e} × ${o}`, `= ${e * o}`] };
        return { q: `A total magnification of ×${e * o} is obtained with an eyepiece lens of ×${e}. What is the magnification of the objective lens?`, ans: { type: 'num', value: f(o) }, answerText: String(o),
          steps: ['Objective = total magnification ÷ eyepiece', `= ${e * o} ÷ ${e}`, `= ${o}`] };
      },
      (r) => fact(r, [
        ['Which part controls the activities of the cell?', 'Nucleus', ['Cytoplasm', 'Cell wall', 'Vacuole'], 'The nucleus controls the cell and carries hereditary material.'],
        ['Which part controls what enters and leaves the cell?', 'Cell membrane', ['Cell wall', 'Nucleus', 'Chloroplast'], 'The cell membrane lets some substances through and keeps others out.'],
        ['Where does photosynthesis take place in a plant cell?', 'Chloroplast', ['Mitochondrion', 'Nucleus', 'Vacuole'], 'Chloroplasts contain chlorophyll, which traps light.'],
        ['Which part releases energy from food?', 'Mitochondrion', ['Chloroplast', 'Cell wall', 'Vacuole'], 'Respiration takes place in the mitochondria.'],
        ['What is the plant cell wall made of?', 'Cellulose', ['Chlorophyll', 'Protein only', 'Starch'], 'The cell wall is made of cellulose.'],
        ['Which part is found in plant cells but NOT in animal cells?', 'Cell wall', ['Nucleus', 'Cell membrane', 'Cytoplasm'], 'Animal cells have no cell wall, so their shape is not fixed.'],
        ['Which part is found in both plant and animal cells?', 'Mitochondria', ['Cell wall', 'Chloroplasts', 'Large central vacuole'], 'Both kinds of cell respire, so both have mitochondria.'],
        ['What does the large vacuole of a plant cell contain?', 'Cell sap', ['Chlorophyll', 'Blood', 'Cellulose'], 'Cell sap keeps the cell firm.'],
        ['In which part of the cell do most chemical reactions happen?', 'Cytoplasm', ['Cell wall', 'Vacuole', 'Cell membrane'], 'The cytoplasm is where most reactions happen.'],
      ]),
      (r) => fact(r, [
        ['Which part of the microscope do you look through?', 'Eyepiece lens', ['Objective lens', 'Stage', 'Diaphragm'], 'The eyepiece is at the top, next to your eye.'],
        ['Which part of the microscope holds the slide?', 'Stage with clips', ['Eyepiece', 'Arm', 'Mirror'], 'The slide sits on the stage and the clips hold it.'],
        ['Which knob should you use first to focus a specimen?', 'Coarse adjustment knob', ['Fine adjustment knob', 'Diaphragm', 'Mirror'], 'Focus roughly with the coarse knob, then sharpen with the fine knob.'],
        ['What does the diaphragm of a microscope control?', 'The amount of light reaching the specimen', ['The magnification', 'The focus', 'The size of the slide'], 'Opening or closing the diaphragm lets more or less light through.'],
        ['Why do you start with the low-power objective lens?', 'It is easier to find the specimen', ['It magnifies most', 'It is the only lens that works', 'It makes the slide warm'], 'Low power shows a wider area, so it is easier to find what you want to see.'],
      ]),
      (r) => fact(r, [
        ['Which cell has no nucleus and carries oxygen?', 'Red blood cell', ['Nerve cell', 'Root hair cell', 'Guard cell'], 'Having no nucleus leaves more room for haemoglobin, which carries oxygen.'],
        ['Why is a root hair cell long and thin?', 'To give a large surface area for absorbing water', ['To carry messages', 'To swim', 'To make food'], 'A large surface area helps it take in water and mineral salts.'],
        ['Which cell is long and thin to carry messages around the body?', 'Nerve cell', ['Red blood cell', 'Egg cell', 'Root hair cell'], 'Nerve cells carry impulses.'],
        ['What is the tail of a sperm cell for?', 'Swimming to the egg', ['Making food', 'Storing water', 'Absorbing light'], 'The tail lets the sperm swim.'],
        ['Which cells open and close the stomata of a leaf?', 'Guard cells', ['Root hair cells', 'Red blood cells', 'Palisade cells'], 'A pair of guard cells surrounds each stoma.'],
      ]),
    ],
  });

  /* ============ 2.2 MOVEMENT OF MATERIALS IN AND OUT OF THE CELL ============ */
  add({
    id: 'g8s-transport', strand: 'Living Things and their Environment', sub: '2.2', title: 'Movement of Materials in and out of the Cell',
    lesson: `
<p>Cells must take in food, water and oxygen and get rid of wastes such as carbon dioxide. Two important ways materials move are <b>diffusion</b> and <b>osmosis</b>.</p>
<h4>Diffusion</h4>
<p><b>Diffusion</b> is the movement of particles from a region of <b>high concentration</b> to a region of <b>low concentration</b> until they are evenly spread. Examples:</p>
<ul><li>The smell of perfume or cooking spreading through a room</li><li>Purple potassium manganate(VII) spreading through water</li><li>Oxygen moving from the air sacs (alveoli) into the blood, and carbon dioxide moving out</li><li>Digested food moving from the small intestine into the blood</li></ul>
<p><b>Faster diffusion</b> happens with a bigger concentration difference, higher temperature, smaller particles, a larger surface area and a shorter distance.</p>
<h4>Osmosis</h4>
<p><b>Osmosis</b> is the movement of <b>water molecules</b> through a <b>selectively permeable membrane</b> from a dilute solution (more water) to a concentrated solution (less water).</p>
<ul><li>Root hair cells take in water from the soil by osmosis.</li><li>Raisins put in water swell up.</li><li>Salting fish or meat draws water out of bacteria, so it keeps longer.</li><li>Plants wilt when they lose more water than they take in.</li></ul>
<div class="ex"><b>Potato strip experiment:</b> a strip of potato put in <b>pure water</b> takes in water and becomes longer and firm. A strip put in <b>strong salt or sugar solution</b> loses water and becomes shorter and soft (flaccid).
<pre>Percentage change = (final − initial) ÷ initial × 100</pre></div>`,
    gens: [
      function potato(r) {
        const L0 = r.pick([40, 50, 60, 80]), pc = r.pick([5, 10, 15, 20]) * (r.next() < 0.5 ? 1 : -1);
        const L1 = L0 + (L0 * pc) / 100;
        const sol = pc > 0 ? 'distilled water' : 'a concentrated salt solution';
        return { q: `A potato strip ${L0} mm long was left in ${sol} for an hour. Its new length was ${fmt(L1)} mm. What is the percentage ${pc > 0 ? 'increase' : 'decrease'} in length?`, ans: { type: 'num', value: f(Math.abs(pc)) }, answerText: Math.abs(pc) + '%', unit: '%',
          steps: [`Change = ${pc > 0 ? fmt(L1) + ' − ' + L0 : L0 + ' − ' + fmt(L1)} = ${fmt(Math.abs(L1 - L0))} mm`, `Percentage = ${fmt(Math.abs(L1 - L0))}/${L0} × 100 = ${Math.abs(pc)}%`, pc > 0 ? 'The strip took in water by osmosis.' : 'The strip lost water by osmosis.'] };
      },
      (r) => fact(r, [
        ['What is diffusion?', 'Movement of particles from high to low concentration', ['Movement of water only through a membrane', 'Movement of particles from low to high concentration', 'Mixing by stirring'], 'Particles spread from where there are many to where there are few.'],
        ['What is osmosis?', 'Movement of water molecules through a selectively permeable membrane from a dilute to a concentrated solution', ['Movement of salt from a dilute to a concentrated solution', 'Movement of gases in the lungs', 'Movement of food in the blood'], 'Osmosis is a special kind of diffusion of water through a membrane.'],
        ['The smell of food cooking reaches the classroom. This is an example of…', 'diffusion', ['osmosis', 'photosynthesis', 'condensation'], 'The smell particles spread through the air.'],
        ['How do root hair cells take in water from the soil?', 'By osmosis', ['By photosynthesis', 'By burning', 'By evaporation'], 'Cell sap is more concentrated than soil water, so water moves in.'],
        ['Oxygen moves from the alveoli into the blood by…', 'diffusion', ['osmosis', 'digestion', 'excretion'], 'There is more oxygen in the alveoli than in the blood arriving at the lungs.'],
        ['Which condition makes diffusion faster?', 'A higher temperature', ['A smaller concentration difference', 'Larger particles', 'A longer distance'], 'Particles move faster when they are warmer.'],
        ['A potato strip is placed in a strong sugar solution. What happens to it?', 'It becomes shorter and soft', ['It becomes longer and firm', 'It does not change', 'It dissolves'], 'Water leaves the cells by osmosis.'],
        ['Why does salting fish preserve it?', 'Salt draws water out of bacteria by osmosis, so they die', ['Salt makes the fish cold', 'Salt adds water to the fish', 'Salt cooks the fish'], 'Bacteria cannot grow without water.'],
        ['Dried raisins are left in water overnight. What happens?', 'They swell because water enters by osmosis', ['They shrink', 'They dissolve completely', 'Nothing happens'], 'Raisins are more concentrated than water, so water moves in.'],
        ['Why does a plant wilt on a very hot day?', 'It loses more water than it takes in, so its cells lose firmness', ['It makes too much food', 'Its roots grow too fast', 'It takes in too much water'], 'Cells that lose water are no longer firm, so the plant droops.'],
        ['A drop of potassium manganate(VII) is put in still water. Over time the purple colour…', 'spreads evenly through the water', ['sinks and stays at the bottom', 'disappears completely', 'collects at the top'], 'The particles diffuse until they are evenly spread.'],
      ]),
    ],
  });

  /* ============ 2.3 REPRODUCTION IN HUMAN BEINGS ============ */
  add({
    id: 'g8s-repro', strand: 'Living Things and their Environment', sub: '2.3', title: 'Reproduction in Human Beings',
    lesson: `
<h4>Fertilisation and implantation</h4>
<p><b>Fertilisation</b> is the joining of a sperm cell and an egg cell (ovum). It happens in the <b>oviduct</b> (fallopian tube) and forms a <b>zygote</b>. The zygote divides many times as it moves to the <b>uterus</b>, where it attaches to the uterus wall. This is called <b>implantation</b>, and the start of pregnancy.</p>
<h4>Development of the foetus</h4>
<ul><li>The <b>placenta</b> lets food and oxygen pass from the mother's blood to the foetus, and carbon dioxide and other wastes pass back. The two bloods do not mix.</li>
<li>The <b>umbilical cord</b> joins the foetus to the placenta.</li>
<li>The <b>amnion</b> is a bag filled with <b>amniotic fluid</b>, which protects the foetus from knocks and keeps its temperature steady.</li></ul>
<p>Pregnancy lasts about <b>40 weeks</b> (about 9 months). Birth happens when the muscles of the uterus contract to push the baby out.</p>
<h4>The menstrual cycle</h4>
<p>The cycle is usually about <b>28 days</b>. Menstruation (the period) lasts about 3–7 days. <b>Ovulation</b>, the release of an egg from the ovary, happens about 14 days before the next period starts.</p>
<h4>Twins</h4>
<p><b>Identical twins</b> come from one zygote that splits into two; they have the same sex and look alike. <b>Fraternal (non-identical) twins</b> come from two eggs fertilised by two sperms.</p>
<h4>Care during pregnancy (prenatal care)</h4>
<p>A pregnant mother should attend antenatal clinics, eat a balanced diet, rest, and avoid alcohol, smoking and drugs not prescribed by a doctor, because these can harm the developing baby.</p>`,
    gens: [
      (r) => fact(r, [
        ['Where does fertilisation take place?', 'Oviduct (fallopian tube)', ['Uterus', 'Ovary', 'Vagina'], 'The sperm meets the egg in the oviduct.'],
        ['What is formed when a sperm fuses with an egg?', 'Zygote', ['Placenta', 'Ovary', 'Amnion'], 'The fertilised egg is a zygote.'],
        ['Where does implantation take place?', 'In the wall of the uterus', ['In the ovary', 'In the oviduct', 'In the placenta'], 'The embryo attaches to the uterus wall.'],
        ['What is implantation?', 'The attachment of the embryo to the uterus wall', ['The release of an egg', 'The joining of sperm and egg', 'The birth of the baby'], 'Implantation marks the start of pregnancy.'],
        ['What is the main job of the placenta?', 'To pass food and oxygen to the foetus and remove its wastes', ['To produce eggs', 'To push the baby out', 'To make sperm'], 'Materials are exchanged across the placenta without the bloods mixing.'],
        ['What joins the foetus to the placenta?', 'Umbilical cord', ['Oviduct', 'Amnion', 'Cervix'], 'Blood vessels in the umbilical cord carry materials to and from the foetus.'],
        ['What is the job of the amniotic fluid?', 'Protects the foetus from knocks and keeps its temperature steady', ['Feeds the foetus', 'Carries oxygen', 'Makes the baby grow hair'], 'The fluid cushions the foetus.'],
        ['About how long does a human pregnancy last?', '40 weeks', ['20 weeks', '12 weeks', '60 weeks'], 'Pregnancy lasts about 40 weeks, or about 9 months.'],
      ]),
      (r) => fact(r, [
        ['How long is a typical menstrual cycle?', 'About 28 days', ['About 7 days', 'About 14 days', 'About 60 days'], 'Most cycles are about 28 days long, but they can vary.'],
        ['What is ovulation?', 'The release of an egg from the ovary', ['Shedding of the uterus lining', 'Joining of sperm and egg', 'Birth of a baby'], 'Ovulation happens about 14 days before the next period.'],
        ['Identical twins develop from…', 'one zygote that splits into two', ['two eggs and two sperms', 'two zygotes joined together', 'one egg and two sperms'], 'Identical twins have the same genetic material.'],
        ['Fraternal (non-identical) twins develop from…', 'two eggs fertilised by two sperms', ['one zygote that splits', 'one egg and one sperm', 'two placentas joining'], 'They may be of different sexes.'],
        ['Why should a pregnant mother avoid alcohol and smoking?', 'They can harm the developing baby', ['They make the pregnancy shorter only', 'They make the baby bigger', 'They have no effect'], 'Harmful substances can cross the placenta.'],
        ['Why should a pregnant mother attend antenatal clinics?', 'So that the health of the mother and baby is checked', ['To choose the baby\'s sex', 'To end the pregnancy early', 'To avoid eating'], 'Clinics check growth, give supplements and spot problems early.'],
        ['What causes the baby to be pushed out at birth?', 'Contractions of the muscles of the uterus', ['The placenta', 'The amniotic fluid', 'The umbilical cord'], 'Strong contractions of the uterus wall push the baby out.'],
      ]),
    ],
  });

  /* ============ 3.1 TRANSFORMATION OF ENERGY ============ */
  const DEV = [['an electric bulb', 'Electrical → light (and heat)'], ['a dry cell powering a torch', 'Chemical → electrical'], ['a solar panel', 'Light → electrical'], ['a radio speaker', 'Electrical → sound'], ['a microphone', 'Sound → electrical'], ['a bicycle dynamo', 'Kinetic → electrical'], ['an electric motor', 'Electrical → kinetic'], ['an electric kettle', 'Electrical → heat'], ['burning charcoal in a jiko', 'Chemical → heat (and light)'], ['a green leaf making food', 'Light → chemical'], ['water falling from a waterfall', 'Potential → kinetic'], ['a catapult releasing a stone', 'Elastic potential → kinetic']];
  const FORMS = ['Electrical → light (and heat)', 'Chemical → electrical', 'Light → electrical', 'Electrical → sound', 'Sound → electrical', 'Kinetic → electrical', 'Electrical → kinetic', 'Electrical → heat', 'Chemical → heat (and light)', 'Light → chemical', 'Potential → kinetic', 'Elastic potential → kinetic', 'Heat → sound'];
  add({
    id: 'g8s-energy', strand: 'Force and Energy', sub: '3.1', title: 'Transformation of Energy',
    lesson: `
<p><b>Energy</b> is the ability to do work. It has many forms: <b>chemical</b> (in food, fuels and cells), <b>electrical</b>, <b>light</b>, <b>heat</b>, <b>sound</b>, <b>kinetic</b> (movement), <b>potential</b> (stored because of height or stretching) and <b>nuclear</b>.</p>
<p>Energy cannot be created or destroyed; it only changes from one form to another. This is the <b>law of conservation of energy</b>.</p>
<h4>Energy changes in devices</h4>
<table class="pv"><tr><th>Device</th><th>Energy change</th></tr>
<tr><td>Dry cell</td><td>Chemical → electrical</td></tr><tr><td>Solar panel</td><td>Light → electrical</td></tr>
<tr><td>Electric bulb</td><td>Electrical → light and heat</td></tr><tr><td>Speaker</td><td>Electrical → sound</td></tr>
<tr><td>Microphone</td><td>Sound → electrical</td></tr><tr><td>Dynamo / generator</td><td>Kinetic → electrical</td></tr>
<tr><td>Electric motor</td><td>Electrical → kinetic</td></tr><tr><td>Burning charcoal</td><td>Chemical → heat and light</td></tr>
<tr><td>Green plant</td><td>Light → chemical (photosynthesis)</td></tr></table>
<p>At a hydroelectric power station such as those on the Tana River, the <b>potential</b> energy of water held up by the dam becomes <b>kinetic</b> energy as it falls, then <b>electrical</b> energy in the generator.</p>
<h4>Useful and wasted energy</h4>
<p>No machine changes all its input into useful energy; some is wasted, usually as heat or sound.</p>
<p class="big">Efficiency = useful energy out ÷ energy in × 100%</p>
<div class="ex"><b>Example:</b> A bulb uses 200 J and gives 30 J of light. Efficiency = 30/200 × 100 = 15%. Wasted energy = 200 − 30 = 170 J (mostly heat).</div>
<h4>Renewable and non-renewable sources</h4>
<p><b>Renewable</b> sources are replaced naturally: sun, wind, flowing water, geothermal (Olkaria), biogas, wood that is replanted. <b>Non-renewable</b> sources run out: petroleum, coal, natural gas.</p>`,
    gens: [
      function device(r) {
        const [d, change] = r.pick(DEV);
        return { q: `What is the main energy change in <b>${d}</b>?`, ans: mcq(r, change, r.shuffle(FORMS.filter((x) => x !== change))), answerText: change, steps: [`In ${d} the energy change is ${change.toLowerCase()}.`] };
      },
      function efficiency(r) {
        const In = r.pick([100, 200, 250, 400, 500, 800, 1000, 2000]), pc = r.pick([10, 15, 20, 25, 30, 40, 60, 75, 80, 90]);
        const out = (In * pc) / 100;
        const k = r.int(0, 2);
        if (k === 0) return { q: `A machine is given ${In} J of energy and produces ${fmt(out)} J of useful energy. What is its efficiency?`, ans: { type: 'num', value: f(pc) }, answerText: pc + '%', unit: '%',
          steps: ['Efficiency = useful energy out ÷ energy in × 100', `= ${fmt(out)}/${In} × 100`, `= ${pc}%`] };
        if (k === 1) return { q: `An electric bulb uses ${In} J of electrical energy and gives out ${fmt(out)} J of light. How much energy is wasted?`, ans: { type: 'num', value: f(In - out) }, answerText: fmt(In - out) + ' J', unit: 'J',
          steps: ['Wasted energy = energy in − useful energy', `= ${In} − ${fmt(out)}`, `= ${fmt(In - out)} J`] };
        return { q: `A motor is ${pc}% efficient. It is given ${In} J of electrical energy. How much useful kinetic energy does it produce?`, ans: { type: 'num', value: f(out) }, answerText: fmt(out) + ' J', unit: 'J',
          steps: ['Useful energy = efficiency × energy in', `= ${pc}/100 × ${In}`, `= ${fmt(out)} J`] };
      },
      (r) => fact(r, [
        ['What does the law of conservation of energy say?', 'Energy cannot be created or destroyed, only changed from one form to another', ['Energy is always lost when used', 'Energy can be made from nothing', 'Only electrical energy can change form'], 'The total energy stays the same.'],
        ['Which energy is stored in food and fuels?', 'Chemical energy', ['Kinetic energy', 'Sound energy', 'Light energy'], 'Food and fuels store chemical energy.'],
        ['A stone held high above the ground has…', 'potential energy', ['sound energy', 'electrical energy', 'light energy'], 'It has stored energy because of its height.'],
        ['Which energy does a moving matatu have?', 'Kinetic energy', ['Potential energy only', 'Nuclear energy', 'Light energy'], 'Kinetic energy is the energy of movement.'],
        ['Which of these is a renewable source of energy?', 'Wind', ['Petroleum', 'Coal', 'Natural gas'], 'Wind is replaced naturally and will not run out.'],
        ['The geothermal power station at Olkaria uses energy from…', 'heat inside the earth', ['the wind', 'falling water', 'burning coal'], 'Geothermal energy is heat from hot rocks underground.'],
        ['In most machines, wasted energy is mainly in the form of…', 'heat', ['light', 'chemical energy', 'potential energy'], 'Friction turns some energy into heat.'],
        ['At a hydroelectric power station, which energy change happens in the generator?', 'Kinetic → electrical', ['Electrical → kinetic', 'Chemical → heat', 'Light → electrical'], 'The moving water turns turbines and the generator makes electricity.'],
      ]),
    ],
  });

  /* ============ 3.2 PRESSURE ============ */
  add({
    id: 'g8s-pressure', strand: 'Force and Energy', sub: '3.2', title: 'Pressure',
    lesson: `
<p><b>Pressure</b> is the force acting on a unit area (each square metre) of a surface.</p>
<p class="big">Pressure = force ÷ area</p>
<p>Force is in newtons (N) and area in square metres (m²), so pressure is in <b>N/m²</b>, also called <b>pascals (Pa)</b>. The weight of an object (in N) = mass (in kg) × 10.</p>
<div class="ex"><b>Example:</b> A box weighing 600 N rests on an area of 0.5 m².
<pre>Pressure = 600 ÷ 0.5
         = 1200 N/m²</pre>
Remember 1 m² = 10,000 cm², so an area of 200 cm² is 200 ÷ 10,000 = 0.02 m².</div>
<h4>Pressure in solids</h4>
<p>The <b>same force</b> gives a <b>bigger pressure on a smaller area</b>. A sharp knife, a drawing pin and a nail have tiny points to make big pressure. Tractors have wide tyres, camels have broad feet and buildings have wide foundations to spread the force and make the pressure small so they do not sink.</p>
<p>A brick gives its <b>greatest pressure</b> when standing on its <b>smallest face</b>, and its <b>least pressure</b> when lying on its <b>largest face</b>.</p>
<h4>Pressure in liquids</h4>
<ul><li>Pressure increases with <b>depth</b>: water spurts furthest from the lowest hole in a tin.</li><li>At the same depth it acts equally in <b>all directions</b>.</li><li>It depends on the <b>density</b> of the liquid.</li></ul>
<p class="big">Liquid pressure = depth × density × 10</p>
<p>This is why dam walls are thicker at the bottom and water tanks are raised high.</p>
<h4>Atmospheric pressure</h4>
<p>Air presses on everything around us. We use it when we drink with a straw, fill a syringe, and stick a rubber sucker to a wall. Atmospheric pressure is <b>lower at high altitude</b>, such as on Mount Kenya.</p>`,
    gens: [
      function pressureCalc(r) {
        const k = r.int(0, 2);
        if (k === 0) {
          const A = r.pick([0.2, 0.25, 0.4, 0.5, 2, 4, 5]), P = r.pick([100, 150, 200, 300, 400, 500, 600, 1000, 1500, 2000]);
          const F = P * A;
          return { q: `A force of ${fmt(F)} N acts on an area of ${fmt(A)} m². Calculate the pressure.`, ans: { type: 'num', value: f(P) }, answerText: P + ' N/m²', unit: 'N/m²',
            steps: ['Pressure = force ÷ area', `= ${fmt(F)} ÷ ${fmt(A)}`, `= ${P} N/m²`] };
        }
        if (k === 1) {
          const m = r.pick([20, 30, 40, 50, 60, 80]), Acm = r.pick([100, 200, 250, 400, 500]);
          const W = m * 10, A = Acm / 10000, P = W / A;
          return { q: `A box of mass ${m} kg rests on the floor on a face of area ${Acm} cm². Find the pressure it exerts on the floor. (Take weight = mass × 10.)`, ans: { type: 'num', value: f(P) }, answerText: fmt(P) + ' N/m²', unit: 'N/m²',
            steps: [`Weight = ${m} × 10 = ${W} N`, `Area = ${Acm} ÷ 10000 = ${fmt(A)} m²`, `Pressure = ${W} ÷ ${fmt(A)} = ${fmt(P)} N/m²`] };
        }
        const P = r.pick([500, 800, 1000, 2000, 2500, 4000]), A = r.pick([0.5, 1.5, 2, 3, 0.25]);
        return { q: `A pressure of ${P} N/m² acts on an area of ${fmt(A)} m². What force is acting?`, ans: { type: 'num', value: f(P * A) }, answerText: fmt(P * A) + ' N', unit: 'N',
          steps: ['Force = pressure × area', `= ${P} × ${fmt(A)}`, `= ${fmt(P * A)} N`] };
      },
      (r) => fact(r, [
        ['Why does a sharp knife cut better than a blunt one?', 'Its edge has a small area, so the pressure is greater', ['It is heavier', 'Its edge has a large area', 'It is made of better metal'], 'The same force on a smaller area gives a bigger pressure.'],
        ['Why do tractors have wide tyres?', 'To spread the weight over a large area so they do not sink', ['To make them go faster', 'To increase pressure on the soil', 'To use less fuel'], 'A larger area means less pressure on soft ground.'],
        ['How do a camel\'s broad feet help it in the desert?', 'They reduce the pressure, so it does not sink in sand', ['They increase pressure on the sand', 'They keep its feet warm', 'They help it run faster on roads'], 'A large area gives low pressure.'],
        ['Why is a dam wall built thicker at the bottom?', 'Water pressure increases with depth', ['To save cement at the top', 'Because water is lighter at the bottom', 'To make the water cooler'], 'The deepest water pushes hardest.'],
        ['Water spurts from three holes in a tall tin. Which hole sends water furthest?', 'The lowest hole', ['The highest hole', 'The middle hole', 'All go the same distance'], 'Pressure is greatest at the bottom, where the water is deepest.'],
        ['What is the SI unit of pressure?', 'Pascal (N/m²)', ['Newton (N)', 'Joule (J)', 'Kilogram (kg)'], '1 pascal = 1 newton per square metre.'],
        ['What happens to atmospheric pressure as you climb Mount Kenya?', 'It decreases', ['It increases', 'It stays the same', 'It doubles'], 'There is less air above you at high altitude.'],
        ['Which of these works because of atmospheric pressure?', 'Drinking soda with a straw', ['A sharp knife cutting bread', 'A tractor\'s wide tyres', 'A floating boat'], 'Sucking lowers the pressure in the straw and air pressure pushes the drink up.'],
        ['Why are water storage tanks placed high above the ground?', 'To increase the water pressure at the taps', ['To keep the water cold', 'To reduce the water pressure', 'To stop the water from evaporating'], 'The greater the depth of water above the tap, the greater the pressure.'],
        ['Why do drawing pins have sharp points?', 'A small area gives a large pressure, so they go in easily', ['To make them lighter', 'To make them look nice', 'To reduce pressure'], 'Your thumb\'s force on a tiny point gives a huge pressure.'],
      ]),
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
