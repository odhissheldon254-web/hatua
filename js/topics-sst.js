/* Social Studies, Grades 7 and 8 — sub-strands from the KICD Junior School designs (revised 2024).
   Closely related sub-strands share one topic. Community Service Learning projects are practical
   and are not quizzed here. Calculations (map scale, longitude and time, weather, population) are generated. */
(function (G) {
  'use strict';
  const H = G.H;
  const { f, commas } = Object.assign({}, H.G, { commas: H.commas });
  const T = (grade, id, strand, sub, title, lesson, rows, extra) => H.addBankTopic({ id, grade, subject: 'sst', strand, sub, title, lesson }, rows, extra);
  const fmt = H.fmtNum;

  /* ---------- generated questions ---------- */
  function mapScale(r) {
    const S = r.pick([10000, 20000, 25000, 50000, 100000, 250000]), d = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]) / (r.next() < 0.3 ? 2 : 1);
    const cm = d * S, km = cm / 100000;
    if (r.next() < 0.5) return { q: `On a map of scale 1 : ${commas(S)}, two towns are ${fmt(d)} cm apart. What is the actual distance between them in kilometres?`,
      ans: { type: 'num', value: f(km) }, answerText: fmt(km) + ' km', unit: 'km',
      steps: [`Actual distance = ${fmt(d)} × ${S} = ${fmt(cm)} cm`, `${fmt(cm)} ÷ 100000 = ${fmt(km)} km`] };
    return { q: `Two places are ${fmt(km)} km apart on the ground. How far apart are they on a map of scale 1 : ${commas(S)}? (Answer in cm.)`,
      ans: { type: 'num', value: f(d) }, answerText: fmt(d) + ' cm', unit: 'cm',
      steps: [`${fmt(km)} km = ${fmt(km)} × 100000 = ${fmt(cm)} cm`, `Map distance = ${fmt(cm)} ÷ ${S} = ${fmt(d)} cm`] };
  }
  const PLACES = [['Nairobi (37°E)', 37], ['Kampala (32°E)', 32], ['Cairo (31°E)', 31], ['Accra (0°)', 0], ['Lagos (3°E)', 3], ['Dakar (17°W)', -17], ['Kinshasa (15°E)', 15], ['Mumbai (73°E)', 73], ['a ship at 45°E', 45], ['a ship at 60°W', -60], ['a town at 30°W', -30], ['a town at 90°E', 90]];
  function longTime(r) {
    let a, b; do { a = r.pick(PLACES); b = r.pick(PLACES); } while (a === b || (a[1] - b[1]) % 15 !== 0);
    const h0 = r.int(6, 14), diff = (b[1] - a[1]) / 15, h1 = ((h0 + diff) % 24 + 24) % 24;
    const lon = (x) => (x === 0 ? '0°' : Math.abs(x) + '°' + (x > 0 ? 'E' : 'W'));
    const hh = (h) => String(h).padStart(2, '0') + ':00';
    return { q: `When it is ${hh(h0)} at ${a[0]}, what is the local time at ${b[0]}? (The Earth turns 15° every hour. Give the time like 14:00.)`,
      ans: { type: 'time', minutes: h1 * 60, ampm: false }, answerText: hh(h1),
      steps: [`Difference in longitude: ${lon(a[1])} to ${lon(b[1])} is ${Math.abs(b[1] - a[1])}°`, `Time difference = ${Math.abs(b[1] - a[1])} ÷ 15 = ${Math.abs(diff)} h`, `${b[0]} is to the ${diff > 0 ? 'east, so it is ahead: add' : 'west, so it is behind: subtract'} ${Math.abs(diff)} h`, `Local time: ${hh(h1)}`],
      ctx: { kind: 'words' } };
  }
  function weatherCalc(r) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const t = days.map(() => r.int(14, 31));
    const sum = t.reduce((a, b) => a + b, 0);
    if (r.next() < 0.5) {
      const mx = Math.max(...t), mn = Math.min(...t);
      return { q: `Maximum temperatures at a school weather station were: ${days.map((d, i) => d + ' ' + t[i] + ' °C').join(', ')}. What was the temperature range?`,
        ans: { type: 'num', value: f(mx - mn) }, answerText: (mx - mn) + ' °C', unit: '°C',
        steps: ['Range = highest − lowest', `= ${mx} − ${mn}`, `= ${mx - mn} °C`] };
    }
    const m = f(sum, 5);
    return { q: `Maximum temperatures at a school weather station were: ${days.map((d, i) => d + ' ' + t[i] + ' °C').join(', ')}. Find the mean temperature.`,
      ans: { type: 'num', value: m }, answerText: m.decimal() + ' °C', unit: '°C',
      steps: [`Total = ${t.join(' + ')} = ${sum}`, `Mean = ${sum} ÷ 5 = ${m.decimal()} °C`] };
  }
  function lapse(r) {
    const h0 = r.pick([0, 500, 1000, 1500]), t0 = r.int(24, 32), up = r.pick([1000, 1500, 2000, 2500, 3000, 3500]);
    const drop = (up / 100) * 0.6, t1 = Math.round((t0 - drop) * 10) / 10;
    return { q: `Temperature falls by about 0.6 °C for every 100 m rise in height. A town at ${commas(h0)} m has a temperature of ${t0} °C. What is the temperature at a place ${commas(h0 + up)} m high?`,
      ans: { type: 'num', value: f(t1) }, answerText: fmt(t1) + ' °C', unit: '°C',
      steps: [`Rise = ${h0 + up} − ${h0} = ${up} m`, `Fall = ${up} ÷ 100 × 0.6 = ${fmt(drop)} °C`, `Temperature = ${t0} − ${fmt(drop)} = ${fmt(t1)} °C`] };
  }
  function popGrowth(r) {
    const br = r.int(25, 42), dr = r.int(5, 12), rate = f(br - dr, 10);
    return { q: `A country has a birth rate of ${br} per 1,000 people and a death rate of ${dr} per 1,000 people in a year. What is its rate of natural population increase, as a percentage?`,
      ans: { type: 'num', value: rate }, answerText: rate.decimal() + '%', unit: '%',
      steps: [`Natural increase = ${br} − ${dr} = ${br - dr} per 1000`, `Percentage = ${br - dr} ÷ 1000 × 100 = ${rate.decimal()}%`] };
  }

  /* ================= GRADE 7 ================= */
  T(7, 'g7sst-self', 'Social Studies and Personal Development', '1.1', 'Self-exploration and Social Entrepreneurship', `
<p><b>Self-exploration</b> means discovering who you are: your <b>talents</b> (natural gifts such as singing or running), <b>abilities</b>, <b>interests</b>, <b>values</b>, strengths and weaknesses. Knowing yourself helps you choose a career pathway at Senior School (STEM, Social Sciences, or Arts and Sports Science).</p>
<p>Ways to explore yourself: reflecting, keeping a journal, talking to parents, teachers and mentors, trying new activities, and taking part in clubs.</p>
<h4>Social entrepreneurship</h4>
<p>A <b>social entrepreneur</b> starts an activity that solves a problem in the community and may also earn money — for example collecting waste for recycling, making reusable sanitary pads, or running a community library. Opportunities come from community needs; a social entrepreneur needs creativity, courage, honesty and teamwork.</p>`, [
    ['A natural gift that a person is born with, such as singing well, is called a…', 'talent', ['value', 'weakness', 'hobby'], 'A talent is a natural gift; it grows with practice.'],
    ['Which is the BEST way for a learner to discover their talents?', 'Trying different activities and reflecting on what they do well', ['Copying what friends do', 'Avoiding new activities', 'Waiting for exams'], 'Trying new things and reflecting shows what you are good at.'],
    ['Beliefs about what is right and important, such as honesty, are called…', 'values', ['talents', 'abilities', 'interests'], 'Values guide how we behave.'],
    ['Why is self-exploration useful when choosing a Senior School pathway?', 'It matches the pathway to your talents and interests', ['It guarantees a high mark', 'It removes the need to study', 'It chooses friends for you'], 'Pathways build on what you are good at and enjoy.'],
    ['A social entrepreneur mainly aims to…', 'solve a problem in the community', ['become famous quickly', 'avoid paying taxes', 'buy and sell land only'], 'Social enterprises meet community needs.'],
    ['Which is an example of social entrepreneurship?', 'Collecting plastic waste and turning it into fencing posts for sale', ['Copying a friend\'s homework for money', 'Selling stolen phones', 'Gambling online'], 'It cleans the environment and earns income.'],
    ['Which quality does a social entrepreneur most need?', 'Creativity to find new solutions', ['Laziness', 'Selfishness', 'Dishonesty'], 'New ideas solve old problems.'],
    ['Where do social entrepreneurship opportunities come from?', 'Needs and problems in the community', ['Only from government', 'Only from foreign countries', 'Only from banks'], 'Each community problem is a possible opportunity.'],
  ]);

  T(7, 'g7sst-origin', 'People and Relationships', '2.1', 'Human Origin', `
<p>There are different explanations of how human beings came to be:</p>
<ul><li><b>Creation theory</b> — God created human beings (the Bible and the Qur'an teach this).</li><li><b>Mythical theories</b> — stories in different communities, e.g. the Agikuyu story of Gikuyu and Mumbi.</li><li><b>Evolution theory</b> — human beings developed slowly over millions of years from earlier forms. It was put forward by <b>Charles Darwin</b> in 1859.</li></ul>
<h4>Kenya and East Africa in the story of human origin</h4>
<p>Many early human fossils were found in East Africa, which is why it is called the <b>cradle of mankind</b>: Olduvai Gorge (Tanzania), Koobi Fora and Nariokotome near Lake Turkana, Rusinga Island, Kariandusi and Olorgesailie in Kenya. The <b>Leakey family</b> (Louis, Mary, Richard and Meave) made many discoveries. The <b>Turkana Boy</b> (Homo erectus) was found at Nariokotome in 1984 by Kamoya Kimeu.</p>`, [
    ['Who put forward the theory of evolution?', 'Charles Darwin', ['Louis Leakey', 'Isaac Newton', 'Kamoya Kimeu'], 'Darwin published his theory in 1859.'],
    ['Why is East Africa called the "cradle of mankind"?', 'Many of the oldest human fossils have been found there', ['It has the largest population', 'It has the most cities', 'It was the first place to use money'], 'Sites such as Olduvai and Koobi Fora hold very old fossils.'],
    ['The Turkana Boy fossil was found at…', 'Nariokotome, near Lake Turkana', ['Olduvai Gorge', 'Rusinga Island', 'Fort Jesus'], 'It was found in 1984 by Kamoya Kimeu.'],
    ['Olduvai Gorge, a famous fossil site, is in…', 'Tanzania', ['Kenya', 'Ethiopia', 'Uganda'], 'Olduvai Gorge is in northern Tanzania.'],
    ['Which family is famous for discovering early human fossils in East Africa?', 'The Leakey family', ['The Darwin family', 'The Kenyatta family', 'The Krapf family'], 'Louis, Mary, Richard and Meave Leakey.'],
    ['The story of Gikuyu and Mumbi is an example of…', 'a mythical theory of human origin', ['the evolution theory', 'a scientific law', 'a court case'], 'Communities have their own stories of origin.'],
    ['The creation theory states that…', 'God created human beings', ['humans came from the sea', 'humans built themselves', 'humans came from another planet'], 'This is taught by religions such as Christianity and Islam.'],
    ['Which of these is a fossil site in Kenya?', 'Koobi Fora', ['Olduvai Gorge', 'Hadar', 'Sterkfontein'], 'Koobi Fora is on the eastern shore of Lake Turkana.'],
  ]);

  T(7, 'g7sst-civil', 'People and Relationships', '2.2', 'Early Civilisation: Ancient Egypt', `
<p>A <b>civilisation</b> is an advanced way of life with organised government, cities, writing, trade and religion. One of the earliest grew along the <b>River Nile</b> in Egypt.</p>
<ul><li>The Nile flooded every year and left <b>fertile silt</b>; farmers watered crops with the <b>shadoof</b>.</li>
<li>Kings were called <b>pharaohs</b>. They were buried in <b>pyramids</b>, e.g. the Great Pyramid of Giza.</li>
<li>Egyptians wrote in picture-writing called <b>hieroglyphics</b> on <b>papyrus</b>.</li>
<li>They preserved bodies by <b>mummification</b>, made a 365-day calendar and studied medicine and mathematics.</li></ul>
<p>Lessons for today: good leadership, use of rivers for irrigation, record keeping and skilled work.</p>`, [
    ['Ancient Egyptian civilisation grew along which river?', 'River Nile', ['River Congo', 'River Niger', 'River Tana'], 'The Nile gave water and fertile soil.'],
    ['What was the picture-writing of ancient Egypt called?', 'Hieroglyphics', ['Swahili script', 'Braille', 'Morse code'], 'Hieroglyphics used pictures and symbols.'],
    ['The kings of ancient Egypt were called…', 'pharaohs', ['emperors', 'kabakas', 'sultans'], 'Pharaohs ruled Egypt.'],
    ['Why were the pyramids built?', 'As tombs for the pharaohs', ['As schools', 'As markets', 'As water tanks'], 'Pharaohs were buried in pyramids.'],
    ['What did the Egyptians write on?', 'Papyrus', ['Plastic', 'Iron sheets', 'Glass'], 'Papyrus was made from reeds growing along the Nile.'],
    ['Which tool did Egyptian farmers use to lift water for irrigation?', 'The shadoof', ['The jembe', 'The plough', 'The windmill'], 'A shadoof is a pole with a bucket and counterweight.'],
    ['Why was the annual flooding of the Nile useful?', 'It left fertile silt for farming', ['It destroyed the pyramids', 'It brought gold', 'It stopped trade'], 'Silt made the soil rich.'],
    ['Preserving a dead body by drying and wrapping it is called…', 'mummification', ['irrigation', 'domestication', 'migration'], 'Egyptians mummified their dead.'],
  ]);

  T(7, 'g7sst-slavery', 'People and Relationships', '2.3', 'Slavery and Servitude', `
<p><b>Slavery</b> is when a person is owned by another and forced to work without pay or freedom. <b>Servitude</b> is being forced to serve another person against your will.</p>
<h4>Forms of slavery and servitude</h4>
<ul><li><b>Chattel slavery</b> — people bought and sold as property (as in the trans-Atlantic slave trade).</li><li><b>Debt bondage</b> — working to pay a debt that never ends.</li><li><b>Child labour</b> — children made to work in ways that harm their health or schooling.</li><li><b>Human trafficking</b> — moving people by force or deceit to exploit them (modern slavery).</li><li><b>Forced marriage</b>.</li></ul>
<p>Britain abolished the slave trade in <b>1807</b> and slavery in its empire in <b>1833</b>. The Zanzibar slave market was closed in <b>1873</b>. Today slavery is illegal: the Constitution of Kenya (Article 30) says no person shall be held in slavery or servitude.</p>`, [
    ['What is chattel slavery?', 'People owned, bought and sold as property', ['Working for a fair wage', 'Choosing your own job', 'Volunteering at church'], 'Chattel means property.'],
    ['Working for years to pay a debt that never ends is called…', 'debt bondage', ['savings', 'barter trade', 'apprenticeship'], 'The debt traps the worker.'],
    ['Which is a modern form of slavery?', 'Human trafficking', ['Paid employment', 'Self-employment', 'Retirement'], 'Trafficking moves people by force or deceit to exploit them.'],
    ['In which year did Britain abolish the slave trade?', '1807', ['1963', '1888', '1945'], 'The slave trade was abolished in 1807 and slavery in 1833.'],
    ['Which article of the Constitution of Kenya forbids slavery and servitude?', 'Article 30', ['Article 1', 'Article 10', 'Article 260'], 'Article 30: no person shall be held in slavery or servitude.'],
    ['Which is an example of child labour?', 'A 12-year-old kept out of school to work on a farm for pay', ['A child helping to wash dishes after supper', 'A child doing homework', 'A child playing football'], 'Work that harms schooling or health is child labour.'],
    ['What should you do if you suspect someone is being trafficked?', 'Report to the police, a chief or the child helpline 116', ['Keep quiet', 'Join the traffickers', 'Post their photo for fun'], 'Childline Kenya 116 is free.'],
    ['Which was an effect of the slave trade on Africa?', 'Loss of young and strong people', ['More people in villages', 'Faster growth of African industries', 'Peace between communities'], 'Millions of strong young people were taken away.'],
  ]);

  T(7, 'g7sst-trade', 'People and Relationships', '2.4', 'Developments in the Medium of Trade', `
<p>A <b>medium of exchange</b> is anything accepted in payment for goods and services.</p>
<ol><li><b>Barter trade</b> — exchanging goods for goods (e.g. millet for a goat). Problems: needs a <b>double coincidence of wants</b>, hard to divide goods, no common measure of value, some goods go bad.</li>
<li><b>Commodity money</b> — cowrie shells, salt, beads, iron bars, cattle and gold.</li>
<li><b>Coins</b> and <b>paper money</b> (notes) issued by government. In Kenya the <b>Central Bank of Kenya</b> issues money.</li>
<li><b>Plastic money</b> — debit and credit cards.</li>
<li><b>Mobile money</b> — e.g. M-Pesa, launched in Kenya in <b>2007</b>.</li></ol>
<p>Good money is acceptable, durable, portable, divisible, scarce and hard to forge.</p>`, [
    ['Exchanging goods for goods without money is called…', 'barter trade', ['mobile money', 'credit', 'banking'], 'Barter is direct exchange of goods.'],
    ['What is meant by "double coincidence of wants"?', 'Each trader must have what the other wants', ['Both traders must be rich', 'Goods must be exchanged twice', 'Two currencies are used'], 'This is the main problem of barter.'],
    ['Which was used as commodity money in Africa long ago?', 'Cowrie shells', ['M-Pesa', 'Credit cards', 'Cheques'], 'Cowrie shells, beads, salt and iron bars were used.'],
    ['Which body issues money in Kenya?', 'The Central Bank of Kenya', ['Kenya Revenue Authority', 'Safaricom', 'Parliament'], 'The Central Bank issues Kenyan currency.'],
    ['In which year was M-Pesa launched in Kenya?', '2007', ['1963', '1990', '2020'], 'M-Pesa started in 2007.'],
    ['Which is a quality of good money?', 'Portable — easy to carry', ['Very heavy', 'Easy to forge', 'Goes bad quickly'], 'Money should be easy to carry, durable and divisible.'],
    ['Debit and credit cards are known as…', 'plastic money', ['commodity money', 'barter goods', 'coins'], 'They are made of plastic.'],
    ['Why was it hard to use a cow as money?', 'It cannot be divided to buy small things', ['It is too light', 'It never dies', 'Everyone already had one'], 'Money must be divisible.'],
  ]);

  T(7, 'g7sst-diversity', 'People and Relationships', '2.5', 'Diversity, Relationships and Peaceful Coexistence', `
<p><b>Diversity</b> means differences among people: ethnic community, language, religion, gender, age, abilities, culture and race. Kenya has more than 40 ethnic communities.</p>
<p>Good <b>interpersonal relationships</b> need respect, empathy (feeling what others feel), tolerance, good communication and honesty.</p>
<h4>Peaceful coexistence</h4>
<p>Living together in harmony despite differences. It is promoted by respect for diversity, fair sharing of resources, dialogue, sports and cultural festivals, inter-marriage and good leadership. It is threatened by tribalism, discrimination, hate speech, unfair sharing of resources and rumours. The <b>National Cohesion and Integration Commission (NCIC)</b> promotes national unity in Kenya.</p>`, [
    ['What does diversity mean?', 'Differences among people, such as culture, language and religion', ['Everyone being the same', 'Fighting between groups', 'Living alone'], 'Diversity is variety among people.'],
    ['Understanding and sharing the feelings of another person is called…', 'empathy', ['envy', 'pride', 'rivalry'], 'Empathy builds good relationships.'],
    ['Which promotes peaceful coexistence?', 'Inter-community sports and cultural festivals', ['Hate speech', 'Tribalism', 'Spreading rumours'], 'Shared activities bring people together.'],
    ['Which threatens peaceful coexistence?', 'Unfair sharing of resources', ['Respect for others', 'Dialogue', 'Tolerance'], 'Unfairness causes conflict.'],
    ['Which Kenyan commission promotes national unity and fights hate speech?', 'National Cohesion and Integration Commission', ['Kenya Revenue Authority', 'Teachers Service Commission', 'Kenya Wildlife Service'], 'NCIC was set up after the 2007–2008 violence.'],
    ['A classmate uses a wheelchair. Treating them fairly and including them in games shows…', 'respect for diversity', ['discrimination', 'tribalism', 'selfishness'], 'Including everyone respects diversity.'],
    ['Accepting other people\'s beliefs even when they differ from yours is…', 'tolerance', ['hatred', 'rivalry', 'gossip'], 'Tolerance is accepting differences.'],
    ['Which is a skill for good interpersonal relationships?', 'Listening carefully when others speak', ['Interrupting others', 'Shouting', 'Ignoring others'], 'Good listening shows respect.'],
  ]);

  T(7, 'g7sst-history', 'Natural and Historic Built Environments', '4.1', 'Historical Information and the Development of Agriculture', `
<h4>Sources of historical information</h4>
<ul><li><b>Oral traditions</b> — stories, songs, proverbs and legends passed by word of mouth.</li><li><b>Written records</b> — books, letters, diaries, newspapers.</li><li><b>Archaeology</b> — studying remains such as fossils, tools and pottery dug from the ground. Remains are dated using methods such as <b>carbon-14 dating</b>.</li><li><b>Linguistics</b> (languages), <b>anthropology</b> (cultures), <b>genetics</b> and <b>electronic sources</b> (films, recordings, the internet).</li></ul>
<h4>Early agriculture</h4>
<p>Agriculture began about 10,000 years ago in the <b>Fertile Crescent</b> of Mesopotamia (between the Tigris and Euphrates) and along the Nile. People <b>domesticated</b> plants and animals and settled in villages.</p>
<p>The <b>Agrarian Revolution</b> in Britain (18th century) improved farming: the <b>enclosure system</b>, the <b>Norfolk four-course crop rotation</b> (Charles "Turnip" Townshend), the <b>seed drill</b> (Jethro Tull) and selective breeding of animals (Robert Bakewell).</p>`, [
    ['Stories, songs and proverbs passed from one generation to the next by word of mouth are…', 'oral traditions', ['written records', 'archaeology', 'genetics'], 'Oral traditions are spoken history.'],
    ['The study of remains such as old tools, pottery and fossils dug from the ground is…', 'archaeology', ['linguistics', 'geography', 'astronomy'], 'Archaeologists excavate remains.'],
    ['Which method is used to find the age of very old remains?', 'Carbon-14 dating', ['Counting pages', 'Weighing them', 'Measuring their colour'], 'Carbon-14 decays at a known rate.'],
    ['Where did early agriculture begin?', 'In the Fertile Crescent of Mesopotamia', ['In Antarctica', 'In the Sahara Desert', 'In Greenland'], 'Between the Tigris and Euphrates rivers.'],
    ['Taming plants and animals for human use is called…', 'domestication', ['migration', 'colonisation', 'irrigation'], 'Domestication made settled farming possible.'],
    ['Who invented the seed drill?', 'Jethro Tull', ['Charles Darwin', 'Robert Bakewell', 'James Watt'], 'The seed drill planted seeds in rows.'],
    ['Robert Bakewell is remembered for…', 'selective breeding of animals', ['inventing the steam engine', 'discovering fossils', 'building pyramids'], 'He bred better sheep and cattle.'],
    ['What was a disadvantage of oral traditions as a source of history?', 'Details may be forgotten or changed', ['They need electricity', 'They are too expensive', 'They are always written'], 'Memory can change stories over time.'],
  ]);

  T(7, 'g7sst-maps', 'Natural and Historic Built Environments', '4.3', 'Maps and Map Work', `
<p>A <b>map</b> is a drawing of the Earth's surface, or part of it, on a flat surface, reduced to scale.</p>
<h4>Elements of a map</h4>
<p><b>Title</b> (what the map shows), <b>frame</b> (border), <b>key</b> (explains symbols), <b>scale</b> (map distance compared with real distance) and <b>north arrow / compass</b> (direction).</p>
<h4>Types of scale</h4>
<ul><li><b>Statement scale</b>: "1 cm represents 1 km"</li><li><b>Ratio (representative fraction)</b>: 1 : 100,000</li><li><b>Linear scale</b>: a divided line</li></ul>
<div class="ex"><b>Example:</b> On a 1 : 50,000 map, 4 cm represents 4 × 50,000 = 200,000 cm = 2 km.<pre>1 km = 100,000 cm</pre></div>
<p>The four main <b>cardinal points</b> are North, East, South and West; between them are NE, SE, SW and NW.</p>`, [
    ['Which part of a map explains what the symbols mean?', 'The key', ['The frame', 'The title', 'The scale'], 'The key (legend) explains symbols.'],
    ['"1 cm represents 5 km" is an example of a…', 'statement scale', ['ratio scale', 'linear scale', 'compass'], 'It states the scale in words.'],
    ['What does the scale of a map show?', 'How map distance compares with real distance', ['The colour of the map', 'Who drew the map', 'The date of the map'], 'Scale relates map and ground distances.'],
    ['How many centimetres are in one kilometre?', '100,000', ['1,000', '10,000', '100'], '1 km = 1,000 m = 100,000 cm.'],
    ['Which direction is exactly between North and East?', 'North-East', ['South-East', 'North-West', 'South-West'], 'NE lies between N and E.'],
    ['The border drawn around a map is the…', 'frame', ['key', 'title', 'scale'], 'The frame encloses the map.'],
  ], [mapScale, mapScale]);

  T(7, 'g7sst-earth', 'Natural and Historic Built Environments', '4.4', 'The Earth and the Solar System', `
<p>The <b>solar system</b> is the Sun and everything that moves around it. There are <b>8 planets</b>: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Mercury is nearest the Sun; Jupiter is the largest.</p>
<h4>Movements of the Earth</h4>
<ul><li><b>Rotation</b> — the Earth spins on its axis once every 24 hours, from west to east. This causes <b>day and night</b>.</li><li><b>Revolution</b> — the Earth goes round the Sun once in about 365¼ days. With the tilt of the axis this causes the <b>seasons</b>; the extra ¼ day gives a <b>leap year</b> (366 days) every 4 years.</li></ul>
<h4>Latitude and longitude</h4>
<p>The <b>Equator</b> is 0° latitude. The <b>Prime Meridian</b> (through Greenwich, London) is 0° longitude. The Earth turns 360° in 24 hours, so <b>15° of longitude = 1 hour</b>. Places to the <b>east are ahead</b> in time; places to the <b>west are behind</b>.</p>`, [
    ['Which planet is nearest to the Sun?', 'Mercury', ['Venus', 'Earth', 'Neptune'], 'Mercury is the closest planet to the Sun.'],
    ['Which is the largest planet in the solar system?', 'Jupiter', ['Saturn', 'Earth', 'Mars'], 'Jupiter is the biggest planet.'],
    ['What causes day and night?', 'The rotation of the Earth on its axis', ['The revolution of the Earth round the Sun', 'The Moon covering the Sun', 'Clouds'], 'One rotation takes 24 hours.'],
    ['How long does the Earth take to go round the Sun?', 'About 365¼ days', ['24 hours', '30 days', '12 hours'], 'The extra quarter day gives a leap year every 4 years.'],
    ['What is the latitude of the Equator?', '0°', ['90°', '23½°', '180°'], 'The Equator is 0° latitude.'],
    ['How many degrees of longitude does the Earth turn through in one hour?', '15°', ['1°', '24°', '360°'], '360° ÷ 24 h = 15° per hour.'],
  ], [longTime, longTime]);

  T(7, 'g7sst-weather', 'Natural and Historic Built Environments', '4.5', 'Weather and Fieldwork', `
<p><b>Weather</b> is the condition of the atmosphere at a place at a given time. Its elements and the instruments that measure them:</p>
<table class="pv"><tr><th>Element</th><th>Instrument</th></tr>
<tr><td>Temperature</td><td>Thermometer (maximum and minimum thermometer)</td></tr><tr><td>Rainfall</td><td>Rain gauge</td></tr>
<tr><td>Humidity</td><td>Hygrometer (wet and dry bulb thermometer)</td></tr><tr><td>Wind direction</td><td>Wind vane</td></tr>
<tr><td>Wind speed</td><td>Anemometer</td></tr><tr><td>Air pressure</td><td>Barometer</td></tr><tr><td>Sunshine</td><td>Campbell–Stokes sunshine recorder</td></tr></table>
<p>Thermometers are kept in a <b>Stevenson screen</b>: a white wooden box with louvres (slatted sides), raised on legs. White reflects sunlight and louvres let air flow.</p>
<p><b>Temperature range</b> = highest − lowest. <b>Mean</b> = total ÷ number of readings.</p>
<h4>Fieldwork</h4>
<p>Fieldwork is learning by studying things outside the classroom. Steps: choose a topic and objectives, get permission, make a pre-visit, prepare questions and tools, collect data (observing, interviewing, measuring, photographing), then write a report and follow up.</p>`, [
    ['Which instrument measures rainfall?', 'Rain gauge', ['Barometer', 'Wind vane', 'Anemometer'], 'A rain gauge collects and measures rainfall.'],
    ['Which instrument measures wind speed?', 'Anemometer', ['Wind vane', 'Hygrometer', 'Rain gauge'], 'Its cups spin faster in stronger wind.'],
    ['Air pressure is measured with a…', 'barometer', ['thermometer', 'rain gauge', 'sunshine recorder'], 'Barometers measure atmospheric pressure.'],
    ['Why is a Stevenson screen painted white?', 'To reflect the Sun\'s heat so readings are accurate', ['To look beautiful', 'To attract rain', 'To keep insects away'], 'White reflects radiation.'],
    ['Which instrument shows the direction the wind is blowing from?', 'Wind vane', ['Anemometer', 'Barometer', 'Hygrometer'], 'A wind vane points into the wind.'],
    ['Which is the FIRST step in planning fieldwork?', 'Choosing the topic and objectives', ['Writing the report', 'Presenting findings', 'Following up'], 'You must know what you want to find out.'],
  ], [weatherCalc, weatherCalc]);

  T(7, 'g7sst-politics', 'Political Developments and Governance', '5.1', 'Political Development in Africa', `
<h4>Traditional political systems</h4>
<ul><li><b>Centralised</b> systems had a single ruler, e.g. the <b>Buganda</b> kingdom ruled by the <b>Kabaka</b>, helped by the Lukiiko (council); the Asante ruled by the Asantehene.</li>
<li><b>Decentralised</b> systems had no single ruler; power was shared among <b>councils of elders</b> and age-sets, e.g. the Agikuyu (kiama) and the Maasai (laibon was a spiritual leader).</li></ul>
<h4>Independence</h4>
<p>Most African countries were colonised and fought for independence. <b>Ghana</b> (1957, Kwame Nkrumah) was the first south of the Sahara. Kenya became independent on <b>12 December 1963</b>. The <b>Organisation of African Unity (OAU)</b> was formed in <b>1963</b> in Addis Ababa and replaced by the <b>African Union (AU)</b> in <b>2002</b>.</p>`, [
    ['The ruler of the Buganda kingdom was called the…', 'Kabaka', ['Asantehene', 'Laibon', 'Pharaoh'], 'The Kabaka ruled with the Lukiiko.'],
    ['Communities ruled by councils of elders with no single king had a…', 'decentralised system', ['centralised system', 'dictatorship', 'monarchy'], 'Power was shared among elders.'],
    ['Which was the first country south of the Sahara to gain independence?', 'Ghana', ['Kenya', 'Nigeria', 'South Africa'], 'Ghana became independent in 1957.'],
    ['On what date did Kenya become independent?', '12 December 1963', ['1 June 1963', '20 October 1963', '12 December 1964'], 'Kenya became independent on 12 December 1963; it became a republic on 12 December 1964.'],
    ['The OAU was replaced in 2002 by the…', 'African Union', ['East African Community', 'United Nations', 'Commonwealth'], 'The AU replaced the OAU.'],
    ['Where was the OAU formed in 1963?', 'Addis Ababa', ['Nairobi', 'Accra', 'Cairo'], 'Addis Ababa, Ethiopia, is still the AU headquarters.'],
    ['Who led Ghana to independence?', 'Kwame Nkrumah', ['Jomo Kenyatta', 'Julius Nyerere', 'Nelson Mandela'], 'Nkrumah was Ghana\'s first leader.'],
    ['In Buganda the Kabaka was helped to rule by a council called the…', 'Lukiiko', ['kiama', 'Senate', 'Baraza'], 'The Lukiiko advised the Kabaka.'],
  ]);

  T(7, 'g7sst-constitution', 'Political Developments and Governance', '5.2', 'The Constitution of Kenya', `
<p>A <b>constitution</b> is the supreme law of a country: it sets out how the country is governed and protects people's rights. All other laws must agree with it.</p>
<ul><li>The current <b>Constitution of Kenya</b> was approved in a <b>referendum on 4 August 2010</b> and <b>promulgated on 27 August 2010</b>.</li>
<li>It has <b>18 chapters</b> and <b>264 articles</b>. Chapter Four is the <b>Bill of Rights</b>.</li>
<li>It created <b>47 counties</b> (devolution) and three arms of government: the <b>Legislature</b> (Parliament: National Assembly and Senate) makes laws; the <b>Executive</b> (President, Deputy President, Cabinet) carries them out; the <b>Judiciary</b> (courts) interprets them.</li>
<li>Article 10 lists the <b>national values</b>, such as patriotism, national unity, the rule of law, democracy, human dignity, equity, integrity and transparency.</li></ul>`, [
    ['When was the current Constitution of Kenya promulgated?', '27 August 2010', ['12 December 1963', '4 August 2010', '1 June 1963'], 'It was approved on 4 August and promulgated on 27 August 2010.'],
    ['Which chapter of the Constitution is the Bill of Rights?', 'Chapter Four', ['Chapter One', 'Chapter Ten', 'Chapter Eighteen'], 'Chapter Four protects human rights.'],
    ['How many counties does Kenya have?', '47', ['8', '42', '290'], 'The 2010 Constitution created 47 counties.'],
    ['Which arm of government makes laws?', 'The Legislature (Parliament)', ['The Judiciary', 'The Executive', 'The Police'], 'Parliament makes laws.'],
    ['Which arm of government interprets the law and settles disputes?', 'The Judiciary', ['The Legislature', 'The Executive', 'The County Assembly'], 'Courts interpret laws.'],
    ['Why is the Constitution called the supreme law?', 'Any law that goes against it is invalid', ['It is the oldest law', 'It is the longest law', 'Only the President can read it'], 'All laws must agree with it (Article 2).'],
    ['Kenya\'s Parliament is made up of the National Assembly and the…', 'Senate', ['Cabinet', 'Supreme Court', 'County Assembly'], 'Parliament has two houses.'],
    ['Which is a national value in Article 10?', 'Integrity', ['Tribalism', 'Corruption', 'Greed'], 'Integrity, patriotism and unity are national values.'],
  ]);

  T(7, 'g7sst-rights', 'Political Developments and Governance', '5.3', 'Human Rights, African Diasporas and Citizenship', `
<p><b>Human rights</b> are freedoms every person has because they are human. They are <b>universal</b> (for everyone), <b>inherent</b> (born with them), <b>inalienable</b> (cannot be taken away except by law) and <b>indivisible</b>. The <b>Universal Declaration of Human Rights</b> was adopted on <b>10 December 1948</b> (Human Rights Day). In Kenya the <b>Kenya National Commission on Human Rights (KNCHR)</b> protects them. Rights go with <b>responsibilities</b>.</p>
<h4>African diasporas</h4>
<p>The <b>African diaspora</b> is people of African origin living outside Africa — through the slave trade (the Americas and Caribbean) and through migration for work and study. Famous members: <b>Marcus Garvey</b> (Jamaica, "Back to Africa"), <b>W.E.B. Du Bois</b> (Pan-Africanism). The AU calls the diaspora Africa's "sixth region". Diaspora members send money home (remittances) and share skills.</p>
<h4>Citizenship</h4>
<p>A <b>citizen</b> is a legal member of a country. In Kenya you become a citizen <b>by birth</b> or <b>by registration</b>; the 2010 Constitution allows <b>dual citizenship</b>. At 18 a citizen gets a national identity card and may vote.</p>`, [
    ['When was the Universal Declaration of Human Rights adopted?', '10 December 1948', ['12 December 1963', '27 August 2010', '1 January 2000'], '10 December is Human Rights Day.'],
    ['Human rights cannot be taken away except by law. This means they are…', 'inalienable', ['divisible', 'optional', 'temporary'], 'Inalienable means they cannot be given up or removed at will.'],
    ['Which Kenyan body protects and promotes human rights?', 'Kenya National Commission on Human Rights', ['Kenya Power', 'Kenya Ports Authority', 'Kenya Bureau of Standards'], 'KNCHR is a constitutional commission.'],
    ['Who is part of the African diaspora?', 'A person of African origin living outside Africa', ['A tourist visiting Kenya', 'A person living in their home village', 'An animal that migrates'], 'Diaspora means people living away from their homeland.'],
    ['Marcus Garvey is remembered for the…', '"Back to Africa" movement', ['invention of the radio', 'building of the pyramids', 'discovery of fossils'], 'He encouraged pride and return to Africa.'],
    ['In which two ways can a person become a citizen of Kenya?', 'By birth and by registration', ['By buying land and by voting', 'By travelling and by working', 'By marriage only'], 'Articles 14 and 15 of the Constitution.'],
    ['At what age does a Kenyan citizen get a national identity card?', '18 years', ['12 years', '16 years', '21 years'], 'Adults of 18 and over get an ID and may vote.'],
    ['Which shows a responsibility that goes with the right to education?', 'Attending school and respecting teachers', ['Skipping lessons', 'Destroying books', 'Bullying others'], 'Rights go with responsibilities.'],
  ]);

  /* ================= GRADE 8 ================= */
  T(8, 'g8sst-self', 'Social Studies and Personal Development', '1.1', 'Self-improvement and Self-esteem', `
<p><b>Self-esteem</b> is how much you value and respect yourself. High self-esteem helps you make good decisions, resist negative peer pressure and keep trying after failure. Low self-esteem may show as fear of trying, putting yourself down or seeking approval through risky behaviour.</p>
<p><b>Self-improvement</b> means working to become better: setting <b>SMART goals</b> (Specific, Measurable, Achievable, Realistic, Time-bound), learning new skills, choosing positive friends, managing time, caring for your health and reflecting on progress.</p>
<p>You can build self-esteem by using positive self-talk, celebrating small achievements, accepting your weaknesses and working on them, and helping others.</p>`, [
    ['What is self-esteem?', 'How much a person values and respects themselves', ['How tall a person is', 'How rich a person is', 'How many friends a person has'], 'Self-esteem is self-worth.'],
    ['In a SMART goal, the "T" stands for…', 'Time-bound', ['Talented', 'Tough', 'Total'], 'Specific, Measurable, Achievable, Realistic, Time-bound.'],
    ['Which is a sign of HIGH self-esteem?', 'Saying no to negative peer pressure', ['Always putting yourself down', 'Fearing to try anything new', 'Doing risky things to be liked'], 'Confident people make their own good choices.'],
    ['Which goal is SMART?', 'I will raise my Maths mark from 55% to 65% by the end of term by doing 20 questions a day', ['I want to be good', 'I will be the best someday', 'I hope to pass'], 'It is specific, measurable and has a deadline.'],
    ['Which helps to build self-esteem?', 'Celebrating small achievements', ['Comparing yourself with everyone', 'Ignoring your strengths', 'Avoiding all challenges'], 'Recognising progress builds confidence.'],
    ['What should a learner do after failing a test?', 'Find out the mistakes and make a plan to improve', ['Give up the subject', 'Blame the teacher', 'Hide the results'], 'Failure is a chance to learn.'],
    ['Talking kindly to yourself, e.g. "I can learn this", is called…', 'positive self-talk', ['gossip', 'pride', 'negative thinking'], 'Positive self-talk builds confidence.'],
    ['Choosing friends who encourage you to study is an example of…', 'self-improvement', ['self-harm', 'peer bullying', 'laziness'], 'Good company helps you grow.'],
  ]);

  T(8, 'g8sst-origin', 'People and Population', '2.1', 'Scientific Theory about Human Origin', `
<p>The <b>evolution theory</b> explains that modern human beings developed over millions of years from earlier forms (hominids). The stages, from earliest to latest:</p>
<table class="pv"><tr><th>Stage</th><th>Features</th></tr>
<tr><td><b>Proconsul</b> (and other early apes)</td><td>Ape-like, lived in trees; fossils found at Rusinga Island, Kenya (Mary Leakey, 1948)</td></tr>
<tr><td><b>Australopithecus</b> ("southern ape")</td><td>Walked upright, small brain; "Lucy" found in Ethiopia (1974); Zinjanthropus at Olduvai (Mary Leakey, 1959)</td></tr>
<tr><td><b>Homo habilis</b> ("handy man")</td><td>First to make stone tools (Oldowan tools)</td></tr>
<tr><td><b>Homo erectus</b> ("upright man")</td><td>Walked fully upright, discovered the use of <b>fire</b>, made hand axes (Acheulian); the Turkana Boy</td></tr>
<tr><td><b>Homo sapiens</b> ("wise man")</td><td>Larger brain, buried the dead, made art</td></tr>
<tr><td><b>Homo sapiens sapiens</b></td><td>Modern human beings</td></tr></table>`, [
    ['Which early human was the first to make stone tools?', 'Homo habilis', ['Homo erectus', 'Proconsul', 'Homo sapiens sapiens'], '"Handy man" made Oldowan stone tools.'],
    ['Which early human discovered the use of fire?', 'Homo erectus', ['Homo habilis', 'Australopithecus', 'Proconsul'], 'Homo erectus used fire for warmth, cooking and protection.'],
    ['What does "Homo sapiens" mean?', 'Wise man', ['Handy man', 'Upright man', 'Southern ape'], 'Sapiens means wise.'],
    ['Proconsul fossils were found by Mary Leakey on…', 'Rusinga Island', ['Lamu Island', 'Mount Kenya', 'Olkaria'], 'Rusinga Island is in Lake Victoria.'],
    ['Which is the correct order from earliest to latest?', 'Homo habilis → Homo erectus → Homo sapiens', ['Homo sapiens → Homo habilis → Homo erectus', 'Homo erectus → Homo sapiens → Homo habilis', 'Homo sapiens → Homo erectus → Homo habilis'], 'Habilis came before erectus, then sapiens.'],
    ['The fossil named "Lucy" (Australopithecus) was found in…', 'Ethiopia', ['Kenya', 'Egypt', 'South Sudan'], 'Lucy was found at Hadar, Ethiopia, in 1974.'],
    ['"Homo erectus" means…', 'upright man', ['wise man', 'handy man', 'southern ape'], 'Erectus means upright.'],
    ['Which practice first appeared with Homo sapiens?', 'Burying the dead and making art', ['Living only in trees', 'Walking on four legs', 'Having no tools at all'], 'Homo sapiens had more complex culture.'],
  ]);

  T(8, 'g8sst-civil', 'People and Population', '2.2', 'Early Civilisations in Africa and Mesopotamia', `
<ul><li><b>Mesopotamia</b> ("land between rivers") grew between the <b>Tigris and Euphrates</b> rivers (modern Iraq). The Sumerians invented <b>cuneiform</b> writing on clay tablets, the wheel and irrigation canals. King Hammurabi of Babylon wrote one of the first sets of laws, the <b>Code of Hammurabi</b>.</li>
<li><b>Kush (Meroe)</b> in Sudan, on the Nile, was famous for <b>iron-working</b> and trade; Meroe is called the "Birmingham of Africa".</li>
<li><b>Axum</b> in Ethiopia traded through the Red Sea port of <b>Adulis</b>, minted coins and built tall stone <b>obelisks (stelae)</b>. King Ezana made Christianity the state religion in the 4th century.</li>
<li><b>Great Zimbabwe</b> in southern Africa built huge stone walls without mortar and traded gold to the coast.</li></ul>
<p>Common factors in their growth: rivers and fertile land, trade, strong leadership, religion, and skills such as metal-working.</p>`, [
    ['Mesopotamia grew between which two rivers?', 'Tigris and Euphrates', ['Nile and Congo', 'Niger and Benue', 'Tana and Athi'], 'Mesopotamia means "land between rivers".'],
    ['The wedge-shaped writing of Mesopotamia on clay tablets is called…', 'cuneiform', ['hieroglyphics', 'Braille', 'Arabic'], 'Cuneiform means wedge-shaped.'],
    ['Which ancient city was famous for iron-working and called the "Birmingham of Africa"?', 'Meroe', ['Axum', 'Babylon', 'Gedi'], 'Meroe in Kush smelted much iron.'],
    ['The Code of Hammurabi was…', 'one of the earliest written sets of laws', ['a type of pyramid', 'an early coin', 'a trade route'], 'Hammurabi ruled Babylon.'],
    ['Which Axumite king made Christianity the state religion?', 'Ezana', ['Hammurabi', 'Mansa Musa', 'Menelik II'], 'King Ezana, 4th century.'],
    ['What was special about the walls of Great Zimbabwe?', 'They were built of stone without mortar', ['They were made of glass', 'They were built of iron sheets', 'They were made of mud only'], 'Stones were fitted together carefully.'],
    ['Axum traded through which Red Sea port?', 'Adulis', ['Mombasa', 'Lamu', 'Tripoli'], 'Adulis linked Axum to Red Sea trade.'],
    ['Which factor helped all early civilisations to grow?', 'Fertile land and trade', ['Constant wars only', 'Lack of water', 'Having no leaders'], 'Food surplus and trade supported cities.'],
  ]);

  T(8, 'g8sst-saharan', 'People and Population', '2.3', 'The Trans-Saharan Slave Trade', `
<p>The <b>trans-Saharan trade</b> was carried across the Sahara Desert between West Africa (the Western Sudan) and North Africa and the Arab world, from about the 8th to the 19th century.</p>
<ul><li>Traders were mainly <b>Berbers</b> and <b>Tuaregs</b>; goods were carried by <b>camels</b> (the "ship of the desert") in caravans.</li>
<li>From the south: <b>gold, slaves, ivory</b>, kola nuts. From the north: <b>salt</b> (from Taghaza), horses, cloth, weapons and beads.</li>
<li>Main centres: <b>Timbuktu, Gao, Kano</b> in the south; Tripoli, Tunis, Fez and Cairo in the north.</li>
<li>Slaves were used as servants, soldiers, farm workers and concubines in North Africa and Arabia.</li></ul>
<p><b>Decline</b>: the trans-Atlantic trade and European sea routes, insecurity on the routes, the abolition of the slave trade, and colonisation.</p>`, [
    ['Which animal carried goods across the Sahara?', 'The camel', ['The horse', 'The donkey', 'The elephant'], 'Camels can go long without water.'],
    ['Which goods came from North Africa to West Africa?', 'Salt, horses and cloth', ['Gold and ivory', 'Kola nuts and slaves', 'Cocoa and coffee'], 'Salt from Taghaza was highly valued in the south.'],
    ['Which goods went from West Africa northwards?', 'Gold, slaves and ivory', ['Salt and horses', 'Guns only', 'Wheat'], 'West Africa supplied gold and slaves.'],
    ['Which group of people were the main traders on the Sahara routes?', 'Berbers and Tuaregs', ['Maasai and Samburu', 'Portuguese and Dutch', 'Zulu and Xhosa'], 'They knew the desert routes.'],
    ['Which city was a famous trade and learning centre in the southern Sahara?', 'Timbuktu', ['Nairobi', 'Kampala', 'Mombasa'], 'Timbuktu in Mali was a major centre.'],
    ['Which helped cause the decline of the trans-Saharan trade?', 'European sea routes along the West African coast', ['More camels', 'Discovery of more salt', 'Peace on all routes'], 'Sea trade was cheaper and faster.'],
    ['Why was salt so valued in West Africa?', 'It was needed to preserve food and for health in a hot climate', ['It was used to build houses', 'It was used as fuel', 'It was used to make iron'], 'People lose salt through sweating.'],
    ['A group of traders travelling together across the desert is a…', 'caravan', ['convoy of ships', 'safari rally', 'parliament'], 'Caravans gave safety in numbers.'],
  ]);

  T(8, 'g8sst-population', 'People and Population', '2.4', 'Population Growth in Africa', `
<p><b>Population growth</b> is the increase in the number of people in an area. Africa has the fastest-growing population in the world. Kenya counts its people in a <b>census every 10 years</b>; the <b>2019 census</b> counted about <b>47.6 million</b> people.</p>
<p><b>Natural increase</b> = birth rate − death rate (usually per 1,000 people). For example, 35 births and 8 deaths per 1,000 gives 27 per 1,000 = 2.7% a year.</p>
<h4>Causes of rapid growth</h4><p>High birth rates, early marriages, better health care lowering death rates, cultural value of large families, and immigration.</p>
<h4>Effects</h4><p>Pressure on land, schools, hospitals and jobs; growth of slums; unemployment; but also a large labour force and a bigger market.</p>
<p>Solutions include family planning education, educating girls, creating jobs and planning cities.</p>`, [
    ['How often does Kenya carry out a national census?', 'Every 10 years', ['Every year', 'Every 5 years', 'Every 50 years'], 'Kenya held censuses in 2009 and 2019.'],
    ['About how many people did Kenya\'s 2019 census count?', 'About 47.6 million', ['About 4.7 million', 'About 476 million', 'About 1 billion'], 'The 2019 census counted 47,564,296 people.'],
    ['Which causes a high rate of population growth?', 'Better health care that lowers death rates', ['Late marriages', 'High death rates', 'Wars and famine'], 'When fewer people die, the population grows faster.'],
    ['Which is a NEGATIVE effect of rapid population growth?', 'Unemployment and pressure on schools and hospitals', ['A larger market for goods', 'A bigger labour force', 'More cultural variety'], 'Services cannot keep up.'],
    ['Which helps to control rapid population growth?', 'Educating girls and family planning', ['Encouraging early marriage', 'Closing hospitals', 'Banning schools'], 'Educated women tend to have fewer, healthier children.'],
    ['What is a census?', 'An official count of all the people in a country', ['An election', 'A tax', 'A type of map'], 'A census records the population and its details.'],
  ], [popGrowth, popGrowth]);

  T(8, 'g8sst-conflict', 'People and Population', '2.5', 'Diversity and Peaceful Conflict Resolution', `
<p>Conflict is a disagreement between people or groups. Causes include competition for resources (land, water, pasture), cultural or religious differences, poor communication, unfair treatment and politics.</p>
<h4>Peaceful ways of resolving conflict</h4>
<ul><li><b>Negotiation</b> — the people in conflict talk directly and agree.</li><li><b>Mediation</b> — a neutral third person helps them reach their own agreement.</li><li><b>Arbitration</b> — a neutral person hears both sides and makes a decision they agree to follow.</li><li><b>Reconciliation</b> — restoring friendship after conflict, often with forgiveness.</li><li><b>Litigation</b> — taking the matter to court.</li></ul>
<p>Negotiation, mediation and arbitration are forms of <b>Alternative Dispute Resolution (ADR)</b>, which is quicker and cheaper than courts. Good conflict resolution needs listening, empathy, honesty, respect and compromise.</p>`, [
    ['Two classmates talk directly to settle a quarrel without help. This is…', 'negotiation', ['mediation', 'arbitration', 'litigation'], 'Negotiation involves only the two sides.'],
    ['A neutral person helps two people reach their own agreement. This is…', 'mediation', ['negotiation', 'litigation', 'war'], 'A mediator guides but does not decide.'],
    ['A neutral person hears both sides and makes a decision they must follow. This is…', 'arbitration', ['mediation', 'negotiation', 'reconciliation'], 'An arbitrator decides.'],
    ['Settling a dispute in a court of law is called…', 'litigation', ['reconciliation', 'negotiation', 'mediation'], 'Litigation uses the courts.'],
    ['Restoring friendship and trust after a conflict is…', 'reconciliation', ['arbitration', 'litigation', 'competition'], 'Reconciliation heals relationships.'],
    ['Which is a common cause of conflict between pastoral communities?', 'Competition for water and pasture', ['Sharing resources fairly', 'Inter-marriage', 'Joint sports'], 'Scarce resources cause conflict.'],
    ['Why is ADR often preferred to going to court?', 'It is faster and cheaper', ['It always punishes someone', 'It needs many lawyers', 'It takes many years'], 'ADR keeps relationships and saves costs.'],
    ['Each side giving up something to reach agreement is called…', 'compromise', ['revenge', 'pride', 'rivalry'], 'Compromise allows a fair settlement.'],
  ]);

  T(8, 'g8sst-mapread', 'Natural and Historic Built Environments', '3.1', 'Map Reading and Interpretation', `
<p><b>Topographical maps</b> show natural and human-made features using symbols, colours and contours.</p>
<ul><li><b>Contours</b> are lines joining places of the same height above sea level. Contours close together show a <b>steep slope</b>; far apart show a <b>gentle slope</b>.</li>
<li><b>Grid references</b> locate places: read the <b>eastings</b> (numbers along the bottom, going east) first, then the <b>northings</b> (going north) — "along the corridor, then up the stairs". A 4-figure reference gives a square; a 6-figure reference gives a point.</li>
<li><b>Bearing</b> is direction measured in degrees <b>clockwise from north</b>, written with three figures: east is 090°, south is 180°, west is 270°.</li>
<li>Colours: blue for water, green for vegetation, brown for contours, black or red for roads and buildings.</li></ul>`, [
    ['Lines on a map joining places of the same height are called…', 'contours', ['grid lines', 'rivers', 'roads'], 'Contours show height and relief.'],
    ['Contours drawn very close together show…', 'a steep slope', ['a gentle slope', 'flat land', 'a lake'], 'Height changes quickly over a short distance.'],
    ['When giving a grid reference, which do you read first?', 'Eastings', ['Northings', 'Contours', 'The title'], '"Along the corridor, then up the stairs."'],
    ['What is the bearing of a place exactly due west?', '270°', ['090°', '180°', '360°'], 'Bearings are measured clockwise from north.'],
    ['What is the bearing of due east?', '090°', ['270°', '045°', '180°'], 'East is a quarter turn clockwise from north.'],
    ['On a topographical map, water features are usually shown in…', 'blue', ['brown', 'green', 'black'], 'Blue for rivers, lakes and seas.'],
  ], [mapScale, mapScale]);

  T(8, 'g8sst-climate', 'Natural and Historic Built Environments', '3.2', 'Weather and Climate in Africa', `
<p><b>Climate</b> is the average weather of a place over a long period, usually 30–35 years.</p>
<h4>Factors that influence climate</h4><p>Latitude (distance from the Equator), <b>altitude</b> (temperature falls by about <b>0.6 °C for every 100 m</b> rise), distance from the sea, ocean currents (the cold Benguela current makes the Namib Desert dry), prevailing winds and relief.</p>
<h4>Climatic regions of Africa</h4>
<table class="pv"><tr><th>Region</th><th>Features</th><th>Example</th></tr>
<tr><td>Equatorial</td><td>Hot and wet all year, rain almost every afternoon</td><td>Congo Basin</td></tr>
<tr><td>Tropical (savanna)</td><td>Hot, with a wet and a dry season</td><td>Much of Kenya, Tanzania</td></tr>
<tr><td>Desert</td><td>Very hot days, cold nights, very little rain</td><td>Sahara, Kalahari, Namib</td></tr>
<tr><td>Mediterranean</td><td>Hot dry summers, warm wet winters</td><td>North African coast, Cape Town</td></tr>
<tr><td>Mountain</td><td>Cooler, wetter on windward slopes</td><td>Mt Kenya, Mt Kilimanjaro</td></tr></table>`, [
    ['What is climate?', 'The average weather of a place over a long period', ['The weather today', 'The amount of rain in one hour', 'The direction of wind now'], 'Climate is long-term average weather.'],
    ['Which region is hot and wet throughout the year?', 'Equatorial', ['Desert', 'Mediterranean', 'Mountain'], 'Places near the Equator such as the Congo Basin.'],
    ['Which region has hot dry summers and warm wet winters?', 'Mediterranean', ['Equatorial', 'Tropical savanna', 'Desert'], 'Found on the north coast of Africa and near Cape Town.'],
    ['Why is it cooler on Mount Kenya than in Garissa?', 'Temperature falls as altitude increases', ['Mount Kenya is nearer the sea', 'Garissa has more trees', 'Mount Kenya is south of the Equator'], 'About 0.6 °C cooler for every 100 m.'],
    ['Which cold ocean current makes the Namib Desert very dry?', 'The Benguela current', ['The Gulf Stream', 'The Mozambique current', 'The Agulhas current'], 'Cold currents cool the air so it gives little rain.'],
    ['Which desert is the largest in Africa?', 'The Sahara', ['The Kalahari', 'The Namib', 'The Chalbi'], 'The Sahara covers much of North Africa.'],
  ], [lapse, lapse]);

  T(8, 'g8sst-vegetation', 'Natural and Historic Built Environments', '3.3', 'Vegetation in Africa', `
<p><b>Natural vegetation</b> is plant cover that grows on its own without human help. It depends on climate (rainfall and temperature), soil, altitude and human activity.</p>
<table class="pv"><tr><th>Type</th><th>Features</th><th>Example plants</th></tr>
<tr><td>Tropical rainforest</td><td>Tall evergreen trees in layers, dense, many species</td><td>Mahogany, ebony, iroko; Congo Basin, Kakamega Forest</td></tr>
<tr><td>Savanna (tropical grassland)</td><td>Tall grass with scattered trees; trees shed leaves in the dry season</td><td>Acacia, baobab, elephant grass</td></tr>
<tr><td>Desert and semi-desert</td><td>Few short thorny plants with long roots and small or waxy leaves</td><td>Cactus, thorn bushes</td></tr>
<tr><td>Mediterranean</td><td>Evergreen trees and shrubs with thick bark and waxy leaves</td><td>Cork oak, olive</td></tr>
<tr><td>Mountain vegetation</td><td>Changes with height: forest, bamboo, heath, moorland</td><td>Mt Kenya, Mt Kilimanjaro</td></tr>
<tr><td>Mangrove</td><td>Grows in salty swampy coastal water, has stilt roots</td><td>Lamu and Kenyan coast</td></tr></table>`, [
    ['Which is Kenya\'s main remaining tropical rainforest?', 'Kakamega Forest', ['Karura Forest', 'Chalbi', 'Arabuko-Sokoke'], 'Kakamega Forest is a remnant of the Congo-Guinean rainforest.'],
    ['Tall grass with scattered trees such as acacia and baobab describes…', 'savanna', ['rainforest', 'desert', 'mangrove'], 'Savanna is tropical grassland.'],
    ['Why do desert plants have long roots?', 'To reach water deep underground', ['To hold up tall trunks', 'To catch insects', 'To make the soil cold'], 'Water is scarce near the surface.'],
    ['Which vegetation grows in salty coastal swamps with stilt roots?', 'Mangrove', ['Savanna', 'Bamboo', 'Heath'], 'Mangroves grow along the Kenyan coast.'],
    ['Mahogany and ebony are trees of the…', 'tropical rainforest', ['desert', 'Mediterranean region', 'moorland'], 'These are valuable hardwoods.'],
    ['Why does mountain vegetation change with height?', 'Temperature and rainfall change as altitude increases', ['Animals plant different trees', 'The soil is the same everywhere', 'People cut all trees at the top'], 'It gets colder higher up.'],
    ['Cork oak and olive trees grow naturally in the…', 'Mediterranean region', ['Congo Basin', 'Sahara', 'Kalahari'], 'They resist summer drought.'],
    ['Which human activity destroys natural vegetation?', 'Charcoal burning and clearing land for farms', ['Planting trees', 'Agro-forestry', 'Protecting forests'], 'Cutting trees removes natural vegetation.'],
  ]);

  T(8, 'g8sst-sites', 'Natural and Historic Built Environments', '3.4', 'Historical Sites and Monuments in Africa', `
<p>A <b>historical site</b> is a place where important past events happened or remains are found. A <b>monument</b> is a structure built to remember a person or event, or an old building of historical value.</p>
<ul><li><b>Kenya</b>: Fort Jesus (built by the Portuguese in <b>1593</b>, Mombasa), Gedi ruins (Kilifi), Lamu Old Town, Thimlich Ohinga stone enclosures (Migori), Olorgesailie and Kariandusi (stone-age sites), Koobi Fora, the Kapenguria Six Museum, Dedan Kimathi statue (Nairobi).</li>
<li><b>Africa</b>: the Pyramids of Giza (Egypt), Great Zimbabwe, the obelisks of Axum (Ethiopia), Robben Island (South Africa), Timbuktu (Mali).</li></ul>
<p>In Kenya, the <b>National Museums of Kenya</b> manage historical sites. Many are <b>UNESCO World Heritage Sites</b> (e.g. Fort Jesus, Lamu Old Town, Thimlich Ohinga).</p>
<p>Importance: they preserve history and culture, attract tourists, create jobs, and are places for research and education.</p>`, [
    ['Who built Fort Jesus in Mombasa?', 'The Portuguese', ['The British', 'The Arabs', 'The Germans'], 'Fort Jesus was built in 1593.'],
    ['Which body manages historical sites in Kenya?', 'National Museums of Kenya', ['Kenya Wildlife Service', 'Kenya Forest Service', 'Kenya Ports Authority'], 'NMK looks after museums, sites and monuments.'],
    ['Thimlich Ohinga is a historical site in…', 'Migori County', ['Kilifi County', 'Lamu County', 'Turkana County'], 'Dry-stone enclosures in Migori.'],
    ['The Pyramids of Giza are in…', 'Egypt', ['Zimbabwe', 'Ethiopia', 'Sudan'], 'They were tombs for pharaohs.'],
    ['Which is a benefit of historical sites?', 'They attract tourists and earn income', ['They cause floods', 'They stop research', 'They destroy culture'], 'Tourism brings money and jobs.'],
    ['The Gedi ruins are found in…', 'Kilifi County', ['Nairobi', 'Kisumu', 'Nyeri'], 'Gedi is an old Swahili town near Malindi.'],
    ['Robben Island in South Africa is remembered because…', 'Nelson Mandela was imprisoned there', ['it was the first pyramid', 'it was a gold mine', 'it was the capital of Axum'], 'It is now a museum and World Heritage Site.'],
    ['How can learners help to protect historical sites?', 'By not writing on or damaging them and reporting vandalism', ['By taking stones home', 'By building houses on them', 'By painting graffiti'], 'Sites must be preserved for the future.'],
  ]);

  T(8, 'g8sst-govern', 'Political Developments and Governance', '4.1', 'The Constitution of Kenya and Citizenship', `
<h4>Changing the Constitution</h4>
<p>The Constitution can be amended through a <b>parliamentary initiative</b> (passed by two-thirds of each House) or a <b>popular initiative</b> (signed by at least <b>one million</b> registered voters). Changes to key areas — such as the Bill of Rights, the term of the President or the independence of the Judiciary — must also be approved in a <b>referendum</b>.</p>
<h4>Devolution</h4><p>The 47 county governments are each led by a <b>Governor</b> and a <b>County Assembly</b> (Members of County Assembly, MCAs). They provide services such as county health, early childhood education (ECDE), agriculture and local roads.</p>
<h4>National symbols and days</h4>
<p>Symbols: the <b>national flag</b>, <b>national anthem</b>, <b>coat of arms</b> and <b>public seal</b>. National holidays: Madaraka Day (<b>1 June</b>), Mashujaa Day (<b>20 October</b>), Jamhuri Day (<b>12 December</b>).</p>
<h4>A good citizen</h4><p>Obeys the law, pays taxes, votes, protects the environment, respects others and takes part in community service.</p>`, [
    ['How many registered voters must sign a popular initiative to change the Constitution?', 'At least one million', ['At least 100', 'At least 47', 'At least ten million'], 'Article 257 of the Constitution.'],
    ['Who heads a county government?', 'The Governor', ['The President', 'The Chief Justice', 'The Speaker of the Senate'], 'Each county has an elected Governor.'],
    ['Which is a service given by county governments?', 'Early childhood education (ECDE)', ['Foreign affairs', 'Defence', 'Issuing passports'], 'Pre-primary education is devolved.'],
    ['Mashujaa Day is celebrated on…', '20 October', ['1 June', '12 December', '1 May'], 'It honours Kenya\'s heroes.'],
    ['Madaraka Day, on 1 June, marks Kenya\'s…', 'attainment of self-government in 1963', ['becoming a republic', 'new Constitution', 'first census'], 'Kenya got internal self-rule on 1 June 1963.'],
    ['Which is a national symbol of Kenya?', 'The coat of arms', ['A county logo', 'A political party flag', 'A football club badge'], 'The flag, anthem, coat of arms and public seal.'],
    ['Which is a responsibility of a good citizen?', 'Paying taxes', ['Destroying public property', 'Breaking laws', 'Taking bribes'], 'Taxes pay for public services.'],
    ['Changes to the Bill of Rights must be approved through a…', 'referendum', ['county meeting', 'school election', 'court case only'], 'The people vote directly.'],
  ]);

  T(8, 'g8sst-rights', 'Political Developments and Governance', '4.2', 'Human Rights', `
<h4>Categories of human rights</h4>
<ul><li><b>Civil and political rights</b> — life, liberty, fair trial, freedom of expression, worship, association and movement, the right to vote.</li>
<li><b>Economic, social and cultural rights</b> — education, health care, food, clean water, housing, social security, culture.</li>
<li><b>Solidarity (group) rights</b> — a clean and healthy environment, peace, development.</li></ul>
<p>Some rights can be <b>limited</b> by law to protect others (Article 24), but some can <b>never</b> be limited (Article 25): freedom from torture and cruel treatment, freedom from slavery or servitude, the right to a fair trial and the right to an order of <b>habeas corpus</b>.</p>
<p>Children's rights (Article 53) include free and compulsory basic education, nutrition, health care, protection from abuse and child labour, and parental care. Violations can be reported to the police, chiefs, the Children's Department, KNCHR or Childline Kenya (<b>116</b>).</p>`, [
    ['The right to vote is an example of a…', 'civil and political right', ['solidarity right', 'cultural right', 'economic right'], 'Voting is a political right.'],
    ['The right to education is an example of a…', 'social right', ['political right', 'solidarity right', 'civil right'], 'Education is a social and economic right.'],
    ['The right to a clean and healthy environment is a…', 'solidarity (group) right', ['political right', 'property right', 'civil right'], 'It belongs to communities as a whole.'],
    ['Which right can NEVER be limited under Article 25?', 'Freedom from torture', ['Freedom of movement', 'The right to own property', 'Freedom of assembly'], 'Torture is never allowed.'],
    ['Which number is Childline Kenya\'s free helpline?', '116', ['999', '112', '911'], 'Children can call 116 free.'],
    ['Which article of the Constitution sets out the rights of children?', 'Article 53', ['Article 1', 'Article 30', 'Article 257'], 'Article 53 covers children.'],
    ['A person under arrest has the right to be brought before a court within…', '24 hours', ['one week', 'one month', 'one year'], 'Article 49 of the Constitution.'],
    ['Why can some rights be limited?', 'To protect the rights of others and public safety', ['Because rights are not important', 'To punish the poor', 'To please leaders'], 'Your freedom ends where another\'s rights begin.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
