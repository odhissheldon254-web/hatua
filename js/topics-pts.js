/* Pre-Technical Studies, Grades 7 and 8 — KICD Junior School designs (revised 2024).
   Practical sub-strands (sketching, making) are taught in class; here learners check the knowledge behind them.
   Measuring, scale drawing, budgets and bookkeeping questions are generated. */
(function (G) {
  'use strict';
  const H = G.H;
  const { f } = H.G;
  const fmt = H.fmtNum, commas = H.commas;
  const T = (grade, id, strand, sub, title, lesson, rows, extra) => H.addBankTopic({ id, grade, subject: 'pts', strand, sub, title, lesson }, rows, extra);
  const ksh = (n) => 'KSh ' + commas(n);

  /* ---------- generated ---------- */
  function convertLen(r) {
    const k = r.int(0, 2);
    if (k === 0) { const mm = r.int(12, 990); return { q: `A piece of timber is marked ${mm} mm long. What is this length in centimetres?`, ans: { type: 'num', value: f(mm, 10) }, answerText: fmt(mm / 10) + ' cm', unit: 'cm', steps: ['10 mm = 1 cm', `${mm} ÷ 10 = ${fmt(mm / 10)} cm`] }; }
    if (k === 1) { const m = r.int(1, 6), cm = r.int(5, 95); const tot = m * 1000 + cm * 10; return { q: `A metal rod is ${m} m ${cm} cm long. What is its length in millimetres?`, ans: { type: 'num', value: f(tot) }, answerText: commas(tot) + ' mm', unit: 'mm', steps: [`${m} m = ${m * 1000} mm`, `${cm} cm = ${cm * 10} mm`, `${m * 1000} + ${cm * 10} = ${tot} mm`] }; }
    const L = r.int(120, 480) * 5, n = r.int(3, 6), piece = r.int(15, Math.floor(L / n / 5)) * 5, left = L - n * piece;
    return { q: `From a strip of metal ${commas(L)} mm long, a learner marks out and cuts ${n} pieces, each ${piece} mm long. How many millimetres are left? (Ignore the width of the cuts.)`, ans: { type: 'num', value: f(left) }, answerText: commas(left) + ' mm', unit: 'mm', steps: [`Used = ${n} × ${piece} = ${n * piece} mm`, `Left = ${L} − ${n * piece} = ${left} mm`] };
  }
  function scaleDraw(r) {
    const sc = r.pick([2, 5, 10, 20, 50]), real = r.int(4, 30) * sc * (sc >= 20 ? 10 : 1), drawn = real / sc;
    if (r.next() < 0.5) return { q: `A table top ${commas(real)} mm long is drawn to a scale of 1 : ${sc}. How long is the line on the drawing, in mm?`, ans: { type: 'num', value: f(drawn) }, answerText: fmt(drawn) + ' mm', unit: 'mm', steps: [`Scale 1 : ${sc} means drawing = real ÷ ${sc}`, `${real} ÷ ${sc} = ${fmt(drawn)} mm`] };
    return { q: `On a drawing made to a scale of 1 : ${sc}, a line is ${fmt(drawn)} mm long. What is the real length in mm?`, ans: { type: 'num', value: f(real) }, answerText: commas(real) + ' mm', unit: 'mm', steps: [`Real = drawing × ${sc}`, `${fmt(drawn)} × ${sc} = ${commas(real)} mm`] };
  }
  function savingGoal(r) {
    const goal = r.int(6, 40) * 100, per = r.pick([50, 100, 150, 200, 250, 300, 400, 500]), weeks = Math.ceil(goal / per);
    return { q: `Achieng wants to buy a bicycle part costing ${ksh(goal)}. She saves ${ksh(per)} every week. What is the least number of weeks she needs to save to reach her goal?`, ans: { type: 'num', value: f(weeks) }, answerText: weeks + ' weeks', unit: 'weeks',
      steps: [Number.isInteger(goal / per) ? `${goal} ÷ ${per} = ${goal / per}` : `${goal} ÷ ${per} ≈ ${(Math.round(goal / per * 10) / 10)}`, Number.isInteger(goal / per) ? `She needs exactly ${weeks} weeks` : `She cannot save part of a week, so round up: ${weeks} weeks`] };
  }
  function profit(r) {
    const n = r.int(12, 60), cost = r.int(8, 40) * 5, price = cost + r.int(2, 12) * 5, other = r.int(2, 20) * 10;
    const rev = n * price, tc = n * cost + other, p = rev - tc;
    return { q: `A school production unit makes ${n} wooden spoons. Materials cost ${ksh(cost)} per spoon and other costs (sandpaper, varnish) are ${ksh(other)} in total. Each spoon is sold for ${ksh(price)}. What is the profit?`, ans: { type: 'num', value: f(p) }, answerText: ksh(p), unit: 'KSh',
      steps: [`Sales = ${n} × ${price} = ${rev}`, `Costs = ${n} × ${cost} + ${other} = ${tc}`, `Profit = ${rev} − ${tc} = ${p}`] };
  }
  function cashBook(r) {
    const open = r.int(5, 30) * 100, ins = [r.int(2, 15) * 100, r.int(2, 15) * 100], outs = [r.int(1, 10) * 100, r.int(1, 8) * 50];
    const bal = open + ins[0] + ins[1] - outs[0] - outs[1];
    return { q: `A business opened the week with ${ksh(open)} cash. It received ${ksh(ins[0])} from sales on Monday and ${ksh(ins[1])} on Wednesday. It paid ${ksh(outs[0])} for stock and ${ksh(outs[1])} for transport. What is the closing cash balance?`, ans: { type: 'num', value: f(bal) }, answerText: ksh(bal), unit: 'KSh',
      steps: [`Money in = ${open} + ${ins[0]} + ${ins[1]} = ${open + ins[0] + ins[1]}`, `Money out = ${outs[0]} + ${outs[1]} = ${outs[0] + outs[1]}`, `Balance = ${open + ins[0] + ins[1]} − ${outs[0] + outs[1]} = ${bal}`] };
  }
  function budget(r) {
    const inc = r.int(20, 60) * 100, items = [['food', r.int(5, 15) * 100], ['transport', r.int(2, 6) * 100], ['school items', r.int(2, 8) * 100], ['airtime', r.int(1, 3) * 50]];
    const spend = items.reduce((a, b) => a + b[1], 0), save = inc - spend;
    if (save < 0) return budget(r);
    return { q: `A family member has a monthly income of ${ksh(inc)}. The budget is: ${items.map(([n, v]) => n + ' ' + ksh(v)).join(', ')}. How much is left for savings?`, ans: { type: 'num', value: f(save) }, answerText: ksh(save), unit: 'KSh',
      steps: [`Total spending = ${items.map((x) => x[1]).join(' + ')} = ${spend}`, `Savings = ${inc} − ${spend} = ${save}`] };
  }

  /* ================= GRADE 7 ================= */
  T(7, 'g7pts-intro', 'Foundations of Pre-Technical Studies', '1.1–1.2', 'Introduction to PTS and Safety', `
<p><b>Pre-Technical Studies</b> prepares learners for technical work and careers: engineering, building, carpentry, electrical work, computing, entrepreneurship and design. It builds skills such as measuring, drawing, using tools safely, and solving problems.</p>
<h4>Safety in the immediate environment</h4>
<p>Common <b>hazards</b> at school and home: slippery floors, sharp tools, naked electric wires, open pits, chemicals, fire and falling objects. Accidents include cuts, burns, falls, electric shock and poisoning.</p>
<p>Ways to stay safe: follow workshop rules, wear <b>personal protective equipment (PPE)</b> — overalls, goggles, gloves, helmets, dust masks, safety boots; keep the floor clean and dry; carry sharp tools pointing down; report broken tools; never play in the workshop.</p>
<p><b>Safety signs</b>: red circle = prohibition (do not), blue circle = mandatory (must do), yellow triangle = warning, green square = safe condition (e.g. first aid, exit).</p>`, [
    ['What does a safety sign with a red circle and a line across it mean?', 'Something is not allowed (prohibition)', ['You must do something', 'There is a first aid box', 'There is a fire exit'], 'Red circles show prohibition.'],
    ['A blue circular safety sign means…', 'something must be done (mandatory)', ['danger ahead', 'safe exit', 'not allowed'], 'e.g. "Wear goggles" in a blue circle.'],
    ['A green square safety sign shows…', 'a safe condition, such as a first aid point or exit', ['danger', 'a prohibition', 'a mandatory action'], 'Green means safety.'],
    ['Which PPE protects the eyes from flying chips?', 'Goggles', ['Gloves', 'Safety boots', 'Overall'], 'Goggles shield the eyes.'],
    ['How should you carry a chisel or saw in a workshop?', 'With the sharp edge pointing down', ['Swinging it', 'In your pocket edge up', 'Throwing it to a friend'], 'This prevents cuts to you and others.'],
    ['Which is a hazard in the immediate environment?', 'A naked electric wire', ['A closed cupboard', 'A clean dry floor', 'A labelled first aid box'], 'Naked wires can cause electric shock.'],
    ['Why should spilled oil on a workshop floor be cleaned at once?', 'It can cause people to slip and fall', ['It makes the floor shine', 'It helps tools work', 'It keeps insects away'], 'Slippery floors cause falls.'],
    ['Which career is linked to Pre-Technical Studies?', 'Electrical engineer', ['Lawyer', 'Musician', 'Historian'], 'PTS prepares learners for technical careers.'],
  ]);

  T(7, 'g7pts-computer', 'Foundations of Pre-Technical Studies', '1.3, 4.2', 'Computer Concepts and Hardware', `
<p>A <b>computer</b> is an electronic device that accepts data (<b>input</b>), processes it, stores it and gives out information (<b>output</b>).</p>
<h4>Hardware: the parts you can touch</h4>
<ul><li><b>Input devices</b>: keyboard, mouse, scanner, microphone, webcam, touch screen.</li>
<li><b>Output devices</b>: monitor, printer, speakers, projector.</li>
<li><b>Processing</b>: the <b>CPU</b> (Central Processing Unit), the "brain" of the computer.</li>
<li><b>Storage</b>: main memory — <b>RAM</b> (temporary, lost when power goes off) and <b>ROM</b> (permanent); secondary storage — hard disk, flash disk, memory card, CD/DVD.</li></ul>
<p>Software is the set of programs that tell the hardware what to do.</p>
<p>Units of storage: 8 bits = 1 byte; 1 KB ≈ 1,000 bytes; 1 MB ≈ 1,000 KB; 1 GB ≈ 1,000 MB; 1 TB ≈ 1,000 GB.</p>`, [
    ['Which is an input device?', 'Keyboard', ['Monitor', 'Printer', 'Speaker'], 'A keyboard puts data into the computer.'],
    ['Which is an output device?', 'Printer', ['Mouse', 'Scanner', 'Microphone'], 'A printer gives out information on paper.'],
    ['Which part is called the "brain" of the computer?', 'CPU', ['Monitor', 'Keyboard', 'Flash disk'], 'The Central Processing Unit processes data.'],
    ['Which memory loses its contents when the computer is switched off?', 'RAM', ['ROM', 'Hard disk', 'Flash disk'], 'RAM is volatile (temporary).'],
    ['Which is a secondary storage device?', 'Flash disk', ['CPU', 'Mouse', 'Monitor'], 'Flash disks store data permanently.'],
    ['The physical parts of a computer that you can touch are called…', 'hardware', ['software', 'data', 'the internet'], 'Programs are software; parts are hardware.'],
    ['How many bits make one byte?', '8', ['2', '10', '1,000'], '8 bits = 1 byte.'],
    ['Which is larger?', '1 gigabyte (GB)', ['1 megabyte (MB)', '1 kilobyte (KB)', '1 byte'], 'GB > MB > KB > byte.'],
  ]);

  T(7, 'g7pts-drawing', 'Communication in Pre-Technical Studies', '2.1–2.2', 'Introduction to Drawing and Free-hand Sketching', `
<p><b>Technical drawing</b> is a precise way of communicating the shape and size of objects so they can be made.</p>
<h4>Drawing equipment</h4>
<ul><li><b>Drawing board</b> and <b>T-square</b> — the T-square slides along the edge of the board to draw horizontal lines.</li><li><b>Set squares</b> (45° and 30°/60°) — for vertical and angled lines.</li><li><b>Compass</b> — for circles and arcs. <b>Protractor</b> — for measuring angles. <b>Pencils</b>: H pencils are hard (light, thin lines), B pencils are soft (dark lines); HB is in between.</li><li>Eraser, ruler and masking tape to hold paper.</li></ul>
<h4>Free-hand sketching</h4><p>Sketching is drawing without instruments, to record ideas quickly. Start with light construction lines, then darken the outline. Common pictorial sketches are <b>isometric</b> (edges at 30° to the horizontal) and <b>oblique</b> (front face true shape, depth at 45°).</p>
<h4>Types of lines</h4><p>Thick continuous — visible outline; thin continuous — dimension and construction lines; dashed — hidden detail; chain (long-short dash) — centre lines.</p>`, [
    ['Which instrument is used with the drawing board to draw horizontal lines?', 'T-square', ['Compass', 'Protractor', 'Eraser'], 'The T-square slides along the board edge.'],
    ['Which instrument is used to draw circles and arcs?', 'Compass', ['T-square', 'Set square', 'Ruler'], 'A compass draws circles.'],
    ['Which pencil gives the hardest, lightest line?', '2H', ['2B', 'HB', '6B'], 'H pencils are hard; the higher the number, the harder.'],
    ['In an isometric sketch, the receding edges are drawn at…', '30° to the horizontal', ['45° to the horizontal', '90° to the horizontal', '60° to the vertical'], 'Isometric uses 30° lines.'],
    ['Which line type shows hidden edges?', 'Dashed line', ['Thick continuous line', 'Chain line', 'Thin continuous line'], 'Hidden detail is shown dashed.'],
    ['Which line type is used for centre lines?', 'Chain line (long dash, short dash)', ['Thick continuous line', 'Dashed line', 'Zig-zag line'], 'Centre lines are thin chain lines.'],
    ['Free-hand sketching means drawing…', 'without drawing instruments', ['only with a computer', 'only with a compass', 'with ink only'], 'Sketches are quick freehand drawings.'],
    ['In an oblique drawing, the front face is drawn…', 'in its true shape', ['at 30°', 'hidden', 'in dashed lines'], 'Depth lines go back at 45°.'],
  ]);

  T(7, 'g7pts-ict', 'Communication in Pre-Technical Studies', '2.3', 'ICT Tools in Communication', `
<p><b>ICT</b> (Information and Communication Technology) tools help us create, store and share information: mobile phones, computers, radio, television, the internet, email, social media, video conferencing and projectors.</p>
<ul><li><b>Email</b> — sending messages and files over the internet. An email address has a username, the <b>@</b> sign and a domain, e.g. name@school.ac.ke.</li>
<li><b>Video conferencing</b> — meeting people far away with sound and video.</li>
<li><b>Social media</b> — sharing posts, photos and messages (use responsibly; protect your privacy).</li></ul>
<p>Advantages: fast, cheap, reaches many people, stores records. Disadvantages: cyberbullying, fraud, fake news, addiction and loss of privacy. <b>Netiquette</b> is good manners online.</p>`, [
    ['Which sign must every email address contain?', '@', ['#', '%', '&'], 'e.g. name@school.ac.ke.'],
    ['Which ICT tool lets people far apart meet with sound and video?', 'Video conferencing', ['A radio', 'A printer', 'A scanner'], 'Video calls show and hear each other.'],
    ['Good manners when communicating online are called…', 'netiquette', ['hacking', 'spamming', 'phishing'], 'Net + etiquette.'],
    ['Which is a disadvantage of ICT in communication?', 'Cyberbullying', ['Fast communication', 'Reaching many people', 'Storing records'], 'Bullying online is harmful.'],
    ['Before sharing news online you should…', 'check that it is true from a trusted source', ['share it at once', 'add more details', 'send it to everyone'], 'This stops fake news.'],
    ['Which is an ICT tool?', 'A mobile phone', ['A jembe', 'A hammer', 'A panga'], 'Phones send and receive information.'],
    ['Why should you not share your password?', 'Others could misuse your account', ['Passwords expire', 'It makes the phone slow', 'It is too long'], 'Passwords protect your privacy.'],
    ['Which is an advantage of email over a posted letter?', 'It arrives almost instantly', ['It needs stamps', 'It is slower', 'It cannot carry files'], 'Email is fast and can carry attachments.'],
  ]);

  T(7, 'g7pts-materials', 'Materials for Production', '3.1–3.3', 'Metallic and Non-metallic Materials', `
<p><b>Materials</b> are what things are made from.</p>
<h4>Metallic materials</h4>
<ul><li><b>Ferrous metals</b> contain iron: cast iron, mild steel, stainless steel. Most rust (except stainless steel) and are attracted to magnets.</li>
<li><b>Non-ferrous metals</b> have no iron: copper (electric wires), aluminium (light — sufuria, window frames), zinc (coating iron sheets — galvanising), lead, tin, gold.</li>
<li><b>Alloys</b> are mixtures of metals: brass (copper + zinc), bronze (copper + tin), steel (iron + carbon).</li></ul>
<h4>Non-metallic materials</h4><p>Wood (hardwood from broad-leaved trees, e.g. mvule, mahogany; softwood from conifers, e.g. cypress, pine), plastics, glass, rubber, leather, ceramics, fabric and paper.</p>
<p>Properties to consider: strength, hardness, <b>ductility</b> (can be drawn into wire), <b>malleability</b> (can be hammered into sheets), conductivity, resistance to corrosion, cost and appearance.</p>`, [
    ['Which metal is ferrous?', 'Mild steel', ['Copper', 'Aluminium', 'Brass'], 'Ferrous metals contain iron.'],
    ['Why is copper used for electric wires?', 'It is a good conductor and ductile', ['It rusts easily', 'It is magnetic', 'It is very cheap and brittle'], 'Copper conducts and can be drawn into wire.'],
    ['Brass is an alloy of copper and…', 'zinc', ['tin', 'iron', 'lead'], 'Bronze is copper and tin.'],
    ['Coating iron sheets with zinc to stop rust is called…', 'galvanising', ['painting', 'welding', 'forging'], 'Galvanised iron sheets are used for roofs.'],
    ['A metal that can be hammered into thin sheets is…', 'malleable', ['brittle', 'ductile', 'magnetic'], 'Malleable means it can be beaten into shape.'],
    ['Which is a softwood?', 'Cypress', ['Mvule', 'Mahogany', 'Teak'], 'Softwoods come from conifers.'],
    ['Why are cooking pans (sufuria) often made of aluminium?', 'It is light, conducts heat and does not rust', ['It is magnetic', 'It is the heaviest metal', 'It melts easily'], 'Aluminium resists corrosion.'],
    ['Which is a non-metallic material?', 'Rubber', ['Steel', 'Copper', 'Zinc'], 'Rubber, plastic, wood and glass are non-metals.'],
  ]);

  T(7, 'g7pts-measure', 'Tools and Production', '4.1', 'Measuring and Marking-out Tools', `
<h4>Measuring tools</h4>
<ul><li><b>Steel rule</b> — short, accurate measurements in mm.</li><li><b>Tape measure</b> — long lengths, e.g. a room.</li><li><b>Vernier calliper</b> — accurate inside, outside and depth measurements to 0.1 mm or better.</li><li><b>Try square</b> — checks and marks right angles (90°).</li><li><b>Sliding bevel</b> — marks and transfers angles. <b>Spirit level</b> — checks if a surface is level.</li></ul>
<h4>Marking-out tools</h4>
<ul><li>Wood: <b>pencil</b>, <b>marking knife</b>, <b>marking gauge</b> (lines parallel to an edge).</li><li>Metal: <b>scriber</b> (scratches lines), <b>centre punch</b> (marks the centre for drilling), <b>dividers</b> (circles and arcs on metal), <b>odd-leg callipers</b>.</li></ul>
<div class="ex"><b>Units:</b><pre>10 mm = 1 cm    100 cm = 1 m    1 m = 1,000 mm</pre></div>`, [
    ['Which tool checks that a corner is exactly 90°?', 'Try square', ['Tape measure', 'Scriber', 'Spirit level'], 'Try squares test right angles.'],
    ['Which tool scratches lines on metal?', 'Scriber', ['Pencil', 'Marking gauge', 'Chalk'], 'A scriber has a hard sharp point.'],
    ['Which tool marks the centre of a hole before drilling metal?', 'Centre punch', ['Dividers', 'Try square', 'Tape measure'], 'The dent stops the drill from wandering.'],
    ['Which tool draws lines parallel to the edge of a piece of wood?', 'Marking gauge', ['Sliding bevel', 'Scriber', 'Compass'], 'Its spur scratches a line at a set distance.'],
    ['Which tool checks that a shelf is horizontal?', 'Spirit level', ['Try square', 'Steel rule', 'Centre punch'], 'The bubble sits in the middle when level.'],
    ['Which tool gives the most accurate measurement of a pipe\'s diameter?', 'Vernier calliper', ['Tape measure', 'Metre rule', 'Marking gauge'], 'It reads to 0.1 mm or better.'],
  ], [convertLen, convertLen]);

  T(7, 'g7pts-entre', 'Entrepreneurship', '5.1–5.3', 'Entrepreneurship, Production Units and Financial Goals', `
<p>An <b>entrepreneur</b> spots an opportunity, takes a <b>risk</b> and starts a business. Qualities: creativity, hard work, risk-taking, self-confidence, honesty and good time management.</p>
<h4>Production unit</h4><p>A <b>production unit</b> makes goods or offers services, e.g. a school club making soap or wooden spoons. <b>Factors of production</b>: <b>land</b> (natural resources), <b>labour</b> (human effort), <b>capital</b> (money, tools, machines) and <b>entrepreneurship</b> (organising the others).</p>
<p>Profit = sales (revenue) − total costs. If costs are more than sales, there is a <b>loss</b>.</p>
<h4>Financial goals</h4><p>A financial goal is something you plan to achieve with money, e.g. saving for a bicycle. <b>Short-term</b> goals take less than a year; <b>long-term</b> goals take years. Make them SMART and save regularly — in a bank, SACCO, M-Shwari or a piggy bank. <b>Needs</b> (food, shelter, school fees) come before <b>wants</b> (sweets, games).</p>`, [
    ['A person who starts and runs a business, taking a risk, is an…', 'entrepreneur', ['employee', 'customer', 'auditor'], 'Entrepreneurs organise resources and take risks.'],
    ['Which is a factor of production?', 'Capital', ['Profit', 'Advertising', 'Customers'], 'Land, labour, capital and entrepreneurship.'],
    ['Human effort used in production is called…', 'labour', ['land', 'capital', 'profit'], 'Labour is work done by people.'],
    ['Which is a NEED rather than a want?', 'Food', ['Sweets', 'A video game', 'Fashion shoes'], 'Needs are necessary for survival.'],
    ['Saving for school shoes needed next month is a…', 'short-term financial goal', ['long-term financial goal', 'loss', 'want only'], 'Less than a year.'],
    ['Which is a safe place to keep savings?', 'A bank or SACCO', ['Under a stone', 'With a stranger', 'In a school bag'], 'Banks and SACCOs keep money safe.'],
  ], [savingGoal, profit]);

  /* ================= GRADE 8 ================= */
  T(8, 'g8pts-fire', 'Foundations of Pre-Technical Studies', '1.1', 'Fire Safety', `
<p>Fire needs three things — <b>fuel</b>, <b>heat</b> and <b>oxygen</b> (the <b>fire triangle</b>). Remove any one and the fire goes out.</p>
<h4>Classes of fire and extinguishers</h4>
<table class="pv"><tr><th>Class</th><th>Burning material</th><th>Use</th></tr>
<tr><td>A</td><td>Solids: wood, paper, cloth</td><td>Water, foam, dry powder</td></tr>
<tr><td>B</td><td>Flammable liquids: petrol, paraffin, oil</td><td>Foam, CO₂, dry powder — <b>never water</b></td></tr>
<tr><td>C</td><td>Gases: LPG, methane</td><td>Dry powder (turn off the gas first)</td></tr>
<tr><td>D</td><td>Metals: magnesium, sodium</td><td>Special dry powder, sand</td></tr>
<tr><td>Electrical</td><td>Live electrical equipment</td><td>CO₂ or dry powder — <b>never water</b>; switch off power</td></tr>
<tr><td>F (K)</td><td>Cooking oil and fat</td><td>Wet chemical, fire blanket</td></tr></table>
<p>Using an extinguisher: <b>PASS</b> — Pull the pin, Aim at the base, Squeeze the handle, Sweep side to side. If clothes catch fire: <b>stop, drop and roll</b>. Kenya's emergency numbers include <b>999</b> and <b>112</b>.</p>`, [
    ['Which three things make up the fire triangle?', 'Fuel, heat and oxygen', ['Water, sand and air', 'Fuel, water and smoke', 'Heat, light and sound'], 'Remove one and the fire goes out.'],
    ['Why must water NOT be used on a burning cooking pan of oil?', 'It makes the burning oil splash and spread', ['Water is too expensive', 'Water feeds the fire with oxygen only', 'Water is a fuel'], 'Use a fire blanket or wet chemical.'],
    ['Which extinguisher is safe on an electrical fire?', 'Carbon dioxide (CO₂)', ['Water', 'Wet sponge', 'A bucket of soil and water'], 'CO₂ does not conduct electricity.'],
    ['Burning paper and wood is a class…', 'A fire', ['B fire', 'D fire', 'F fire'], 'Class A is ordinary solids.'],
    ['In PASS, the "A" means…', 'Aim at the base of the fire', ['Ask for help', 'Add water', 'Avoid the fire'], 'Pull, Aim, Squeeze, Sweep.'],
    ['If your clothes catch fire you should…', 'stop, drop and roll', ['run fast', 'jump into a bush', 'fan the flames'], 'Rolling smothers the flames.'],
    ['A fire blanket puts out a fire mainly by…', 'cutting off oxygen', ['adding fuel', 'raising the heat', 'conducting electricity'], 'It smothers the fire.'],
    ['Which is an emergency number in Kenya?', '999', ['116', '100', '0'], '999 and 112 reach emergency services.'],
  ]);

  T(8, 'g8pts-data', 'Foundations of Pre-Technical Studies', '1.2, 4.2', 'Data Safety and Computer Software', `
<h4>Data safety</h4>
<p>Threats to data: <b>viruses and malware</b>, <b>hacking</b> (unauthorised access), <b>phishing</b> (fake messages tricking you into giving passwords or PINs), theft of devices, power failure, fire and accidental deletion.</p>
<p>Protect data by: using strong passwords (long, mixing letters, numbers and symbols) and never sharing them; installing and updating <b>antivirus</b> software; making <b>backups</b>; not opening attachments from strangers; using a <b>UPS</b> against power cuts; logging out of shared computers. Kenya's <b>Data Protection Act (2019)</b> protects personal data.</p>
<h4>Computer software</h4>
<ul><li><b>System software</b> runs the computer: the <b>operating system</b> (Windows, Linux, Android, macOS) and utilities such as antivirus.</li>
<li><b>Application software</b> does user tasks: word processors (MS Word), spreadsheets (Excel), presentation (PowerPoint), databases, web browsers (Chrome), graphics.</li></ul>`, [
    ['A fake SMS asking for your M-Pesa PIN to "unlock your account" is an example of…', 'phishing', ['backup', 'formatting', 'updating'], 'Phishing tricks people into giving secrets.'],
    ['Which is the strongest password?', 'K!pchumba#2026river', ['123456', 'password', 'mydog'], 'Long, with letters, numbers and symbols.'],
    ['Making an extra copy of data in case the original is lost is called a…', 'backup', ['virus', 'hack', 'shortcut'], 'Backups protect against loss.'],
    ['Which device protects a computer from sudden power cuts?', 'UPS', ['Scanner', 'Webcam', 'Router'], 'An Uninterruptible Power Supply gives backup power.'],
    ['Which is an operating system?', 'Android', ['Microsoft Excel', 'Google Chrome', 'PowerPoint'], 'Operating systems are system software.'],
    ['Microsoft Excel is an example of…', 'spreadsheet application software', ['an operating system', 'hardware', 'a virus'], 'Spreadsheets handle numbers and tables.'],
    ['Getting into a computer system without permission is called…', 'hacking', ['backing up', 'logging out', 'updating'], 'Hacking is unauthorised access.'],
    ['Which Kenyan law protects people\'s personal data?', 'The Data Protection Act, 2019', ['The Traffic Act', 'The Forest Act', 'The Basic Education Act'], 'It sets rules for handling personal data.'],
  ]);

  T(8, 'g8pts-geometry', 'Communication in Pre-Technical Studies', '2.1–2.3', 'Plane Geometry, Dimensioning and Scale Drawing', `
<h4>Plane geometry</h4><p>Constructions with compass and ruler: bisecting a line (cutting it into two equal halves at 90°), bisecting an angle, constructing 60°, 90°, 45° and 30° angles, and drawing polygons.</p>
<h4>Dimensioning</h4><p>Dimensions show sizes on a drawing. Rules: dimensions are in <b>millimetres</b> (no unit written); <b>dimension lines</b> are thin with arrowheads; <b>extension (projection) lines</b> start a small gap from the object and go slightly past the dimension line; numbers sit above the line and read from the bottom or right; do not repeat dimensions. Circles use Ø (diameter); arcs use R (radius).</p>
<h4>Plain scale drawing</h4><p>Large objects are drawn smaller (<b>reduction</b>, e.g. 1 : 10) and tiny ones larger (<b>enlargement</b>, e.g. 2 : 1). Full size is 1 : 1.</p>
<div class="ex">Scale 1 : 20 → a 600 mm table top is drawn 600 ÷ 20 = 30 mm long.</div>`, [
    ['In technical drawing, dimensions are usually given in…', 'millimetres', ['metres', 'centimetres', 'kilometres'], 'mm is the standard unit.'],
    ['What does the symbol Ø before a number mean?', 'Diameter', ['Radius', 'Angle', 'Area'], 'R is used for radius.'],
    ['A scale of 1 : 10 is a…', 'reduction', ['enlargement', 'full-size scale', 'angle'], 'The drawing is ten times smaller.'],
    ['A scale of 2 : 1 is used to draw…', 'small objects larger than real size', ['buildings', 'maps', 'roads'], 'Enlargement for tiny parts.'],
    ['Bisecting a line means…', 'dividing it into two equal parts', ['making it longer', 'drawing a circle', 'measuring an angle'], 'The bisector is at 90° to the line.'],
    ['Lines that extend from the object to show where a dimension starts and ends are…', 'extension (projection) lines', ['hidden lines', 'centre lines', 'outlines'], 'They stop just past the dimension line.'],
  ], [scaleDraw, scaleDraw]);

  T(8, 'g8pts-program', 'Communication in Pre-Technical Studies', '2.4', 'Visual Programming', `
<p>A <b>program</b> is a set of instructions a computer follows. <b>Visual programming</b> uses blocks you drag and snap together instead of typing code, e.g. <b>Scratch</b>.</p>
<ul><li>An <b>algorithm</b> is a step-by-step plan to solve a problem. A <b>flowchart</b> shows an algorithm with symbols: oval = start/stop, parallelogram = input/output, rectangle = process, diamond = decision.</li>
<li><b>Sequence</b> — steps run in order. <b>Selection</b> — "if … then … else" chooses a path. <b>Iteration (loop)</b> — "repeat" runs steps many times.</li>
<li>A <b>variable</b> stores a value that can change, such as a score. An <b>event</b> starts a script, e.g. "when green flag clicked". In Scratch, the characters are <b>sprites</b> and the background is the <b>stage</b>.</li>
<li>A mistake in a program is a <b>bug</b>; finding and fixing it is <b>debugging</b>.</li></ul>`, [
    ['In a flowchart, which shape shows a decision?', 'Diamond', ['Oval', 'Rectangle', 'Parallelogram'], 'Decisions have yes/no branches.'],
    ['Which flowchart symbol shows Start or Stop?', 'Oval', ['Diamond', 'Rectangle', 'Arrow only'], 'Terminals are ovals.'],
    ['A block that says "repeat 10" is an example of…', 'iteration (a loop)', ['selection', 'a variable', 'a sprite'], 'Loops repeat steps.'],
    ['An "if … then … else" block is an example of…', 'selection', ['sequence', 'iteration', 'debugging'], 'It chooses one path.'],
    ['In Scratch, a character that moves on the stage is called a…', 'sprite', ['variable', 'bug', 'loop'], 'Sprites are the actors.'],
    ['Something that stores a value that can change, such as a score, is a…', 'variable', ['loop', 'flowchart', 'stage'], 'Variables hold changing values.'],
    ['Finding and correcting mistakes in a program is called…', 'debugging', ['hacking', 'looping', 'printing'], 'Errors are called bugs.'],
    ['A step-by-step plan for solving a problem is an…', 'algorithm', ['operating system', 'antivirus', 'email'], 'Programs follow algorithms.'],
  ]);

  T(8, 'g8pts-materials', 'Materials for Production', '3.1–3.2', 'Composite Materials and Ceramics', `
<p>A <b>composite material</b> is made by combining two or more different materials to get better properties than either alone.</p>
<ul><li><b>Reinforced concrete</b> — concrete (strong in compression) with steel bars (strong in tension).</li><li><b>Plywood</b> — thin wood layers (veneers) glued with grains crossing; strong and does not split easily.</li><li><b>Fibreglass</b> — glass fibres in plastic resin; light and strong (water tanks, boats).</li><li>Chipboard, hardboard, mud-and-wattle walls, and car tyres (rubber with steel/fabric).</li></ul>
<h4>Ceramics</h4><p>Ceramics are made by shaping <b>clay</b> and hardening it by heating (<b>firing</b>) in a <b>kiln</b>. Examples: pots, bricks, tiles, sinks, cups and plates. Properties: hard, brittle, resist heat and corrosion, poor conductors of heat and electricity. <b>Glazing</b> coats them with a glassy layer to make them waterproof and attractive.</p>`, [
    ['A material made by combining two or more different materials is a…', 'composite', ['pure metal', 'ceramic only', 'element'], 'Composites combine properties.'],
    ['Why is steel placed inside concrete in buildings?', 'Steel resists tension (pulling) forces', ['Steel makes concrete lighter', 'Steel makes it waterproof', 'Steel reduces cost'], 'Concrete is strong in compression, weak in tension.'],
    ['Plywood is made by…', 'gluing thin wood layers with their grains crossing', ['melting wood', 'mixing sand and cement', 'weaving grass'], 'Crossed grain gives strength.'],
    ['Clay objects are hardened by heating them in a…', 'kiln', ['refrigerator', 'drier only', 'well'], 'Firing in a kiln.'],
    ['Which is a ceramic product?', 'Floor tiles', ['Steel nails', 'Plastic bags', 'Cotton cloth'], 'Tiles are fired clay.'],
    ['Which is a property of ceramics?', 'Brittle — break easily when dropped', ['Very flexible', 'Good conductors of electricity', 'Rust easily'], 'Ceramics are hard but brittle.'],
    ['Coating pottery with a glassy layer is called…', 'glazing', ['welding', 'galvanising', 'forging'], 'Glaze makes pots waterproof.'],
    ['Fibreglass is used to make water tanks because it is…', 'light, strong and does not rust', ['heavy and magnetic', 'soluble in water', 'brittle like glass'], 'Glass fibres in resin.'],
  ]);

  T(8, 'g8pts-cutting', 'Tools and Production', '4.1', 'Cutting Tools', `
<h4>Woodwork cutting tools</h4>
<ul><li><b>Saws</b>: <b>rip saw</b> (cuts along the grain), <b>cross-cut saw</b> (across the grain), <b>tenon saw</b> (fine straight cuts for joints), <b>coping saw</b> (curves).</li>
<li><b>Chisels</b> (firmer, bevel-edged, mortise) — cut and shape wood, used with a <b>mallet</b>, not a hammer.</li>
<li><b>Planes</b> (jack plane, smoothing plane) — smooth and reduce wood.</li></ul>
<h4>Metalwork cutting tools</h4>
<ul><li><b>Hacksaw</b> — cuts metal; teeth point <b>forward</b>, away from the handle, and it cuts on the forward stroke.</li><li><b>Tin snips</b> — cut thin sheet metal. <b>Files</b> — remove small amounts and smooth metal. <b>Cold chisel</b> — cuts metal with a hammer. <b>Twist drill</b> — makes holes.</li></ul>
<p>Care: keep blades sharp, oil them to prevent rust, store safely in racks, use the right tool for the job, and keep fingers behind the cutting edge.</p>`, [
    ['Which saw cuts wood along the grain?', 'Rip saw', ['Cross-cut saw', 'Hacksaw', 'Coping saw'], 'Ripping is along the grain.'],
    ['Which saw is used for cutting curves in wood?', 'Coping saw', ['Rip saw', 'Tenon saw', 'Cross-cut saw'], 'Its thin blade turns easily.'],
    ['Which tool cuts metal rods and pipes?', 'Hacksaw', ['Rip saw', 'Jack plane', 'Mortise chisel'], 'Hacksaws have fine hardened teeth.'],
    ['When fitting a hacksaw blade, the teeth should point…', 'forward, away from the handle', ['back towards the handle', 'upwards', 'in both directions'], 'It cuts on the forward stroke.'],
    ['A wood chisel should be struck with a…', 'mallet', ['claw hammer', 'spanner', 'file'], 'A mallet does not damage the handle.'],
    ['Which tool cuts thin sheet metal like scissors?', 'Tin snips', ['Plane', 'Rip saw', 'Marking gauge'], 'Snips cut sheet metal.'],
    ['Which tool is used to smooth and reduce the thickness of wood?', 'Jack plane', ['Hacksaw', 'Centre punch', 'Tin snips'], 'Planes shave thin layers.'],
    ['Why should cutting tools be oiled before storage?', 'To prevent rusting', ['To make them blunt', 'To make them heavy', 'To change their colour'], 'Oil keeps out moisture.'],
  ]);

  T(8, 'g8pts-books', 'Entrepreneurship', '5.1–5.2', 'Bookkeeping, Income and Budgeting', `
<p><b>Bookkeeping</b> is recording business transactions accurately every day. Books of a small business include the <b>cash book</b> (money received and paid), sales and purchases records, invoices and receipts.</p>
<p>A <b>receipt</b> proves payment was made; an <b>invoice</b> asks the buyer to pay. Good records show whether the business makes a profit, help in paying tax, and help to get loans.</p>
<div class="ex"><b>Cash balance</b> = opening cash + money received − money paid out.</div>
<h4>Income and budgeting</h4><p><b>Income</b> is money received: salary, wages, profit, rent, interest, pocket money. A <b>budget</b> is a plan of expected income and spending for a period. A <b>surplus</b> budget has income greater than spending; a <b>deficit</b> budget has spending greater than income; a <b>balanced</b> budget has them equal. Spend on needs first, then save, then wants.</p>`, [
    ['A document that proves payment has been made is a…', 'receipt', ['invoice', 'budget', 'price list'], 'You get a receipt after paying.'],
    ['A document asking a buyer to pay for goods supplied is an…', 'invoice', ['receipt', 'advert', 'ID card'], 'Invoices request payment.'],
    ['A budget where spending is more than income is a…', 'deficit budget', ['surplus budget', 'balanced budget', 'profit'], 'Deficit means shortfall.'],
    ['Why should a small business keep records?', 'To know whether it is making a profit', ['To waste paper', 'To hide money', 'To avoid customers'], 'Records show performance.'],
    ['Which book records all cash received and paid?', 'Cash book', ['Story book', 'Exercise book', 'Hymn book'], 'The cash book tracks cash.'],
    ['Money paid to a worker every month is called a…', 'salary', ['loss', 'tax refund', 'debt'], 'Salaries are monthly; wages may be daily or weekly.'],
  ], [cashBook, budget]);

  T(8, 'g8pts-market', 'Entrepreneurship', '5.3–5.4', 'Marketing and Distribution of Goods and Services', `
<p><b>Marketing</b> is all the activities that get goods and services from producers to consumers and persuade people to buy. The <b>4 Ps</b> of marketing: <b>Product</b>, <b>Price</b>, <b>Place</b> and <b>Promotion</b>.</p>
<p><b>Promotion</b> methods: advertising (radio, TV, posters, social media), personal selling, free samples, discounts, trade fairs, and branding and packaging.</p>
<h4>Distribution</h4><p>Distribution moves goods from producers to consumers through a <b>channel</b>:</p>
<ul><li>Producer → consumer (direct, e.g. a farmer selling at the gate)</li><li>Producer → retailer → consumer</li><li>Producer → <b>wholesaler</b> → retailer → consumer</li></ul>
<p>A <b>wholesaler</b> buys in large quantities from producers and sells in smaller amounts to retailers. A <b>retailer</b> sells to the final consumer in small quantities (shops, kiosks, supermarkets). Transport, storage (warehousing) and insurance support distribution. E-commerce sells online.</p>`, [
    ['Which is one of the 4 Ps of marketing?', 'Promotion', ['Profit', 'Payment', 'Pollution'], 'Product, Price, Place, Promotion.'],
    ['A trader who buys in bulk from producers and sells to retailers is a…', 'wholesaler', ['consumer', 'hawker', 'producer'], 'Wholesalers break bulk.'],
    ['A shop that sells small quantities to final consumers is a…', 'retailer', ['wholesaler', 'manufacturer', 'warehouse'], 'Retailers serve consumers.'],
    ['A farmer who sells milk directly to neighbours uses…', 'a direct channel: producer → consumer', ['producer → wholesaler → retailer → consumer', 'producer → retailer → consumer', 'an importer'], 'There is no middleman.'],
    ['Which is a method of promotion?', 'Giving free samples', ['Hiding the product', 'Raising prices without notice', 'Closing the shop'], 'Samples let customers try the product.'],
    ['Storing goods until they are needed is called…', 'warehousing', ['advertising', 'branding', 'retailing'], 'Warehouses keep goods safe.'],
    ['Selling goods over the internet is called…', 'e-commerce', ['barter', 'hawking', 'wholesaling'], 'Online shops are e-commerce.'],
    ['Why do businesses package goods attractively?', 'To protect the goods and attract buyers', ['To make goods heavier', 'To hide the price', 'To reduce sales'], 'Packaging protects and promotes.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
