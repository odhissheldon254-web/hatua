/* Agriculture and Nutrition, Grades 7 and 8 — KICD Junior School designs (revised 2024).
   Practical projects (knitting, sewing, building gardens) are done in class; these topics check the knowledge.
   Plant population, water harvesting, tank volume and feed calculations are generated. */
(function (G) {
  'use strict';
  const H = G.H;
  const { f } = H.G;
  const fmt = H.fmtNum, commas = H.commas;
  const T = (grade, id, strand, sub, title, lesson, rows, extra) => H.addBankTopic({ id, grade, subject: 'agr', strand, sub, title, lesson }, rows, extra);

  function plantPop(r) {
    const [crop, a, b] = r.pick([['maize', 75, 25], ['maize', 75, 30], ['beans', 50, 10], ['beans', 45, 15], ['kale (sukuma wiki)', 60, 60], ['cabbage', 60, 60], ['tomatoes', 90, 60], ['onions', 30, 10]]);
    const L = r.int(2, 12) * (a / 100 * 2), W = r.int(2, 10) * (b / 100 * 2);
    const n = Math.round((L * 100 / a) * (W * 100 / b));
    return { q: `A plot measures ${fmt(L)} m by ${fmt(W)} m. ${crop[0].toUpperCase() + crop.slice(1)} is planted at a spacing of ${a} cm × ${b} cm, one plant per hole. How many plants will the plot hold?`,
      ans: { type: 'num', value: f(n) }, answerText: commas(n),
      steps: [`Plot area = ${fmt(L)} × ${fmt(W)} = ${fmt(L * W)} m²`, `Area per plant = ${a / 100} × ${b / 100} = ${fmt(a * b / 10000)} m²`, `Plants = ${fmt(L * W)} ÷ ${fmt(a * b / 10000)} = ${commas(n)}`] };
  }
  function roofHarvest(r) {
    const L = r.int(6, 15), W = r.int(4, 10), mm = r.pick([10, 15, 20, 25, 30, 40, 50]);
    const litres = L * W * mm;
    return { q: `A roof measures ${L} m by ${W} m. During a storm, ${mm} mm of rain falls. If all the water is collected, how many litres are harvested? (1 mm of rain on 1 m² gives 1 litre.)`,
      ans: { type: 'num', value: f(litres) }, answerText: commas(litres) + ' litres', unit: 'litres',
      steps: [`Roof area = ${L} × ${W} = ${L * W} m²`, `Water = ${L * W} × ${mm} = ${commas(litres)} litres`] };
  }
  function tank(r) {
    const l = r.int(2, 5), w = r.int(1, 4), h = r.int(1, 3);
    const v = l * w * h;
    return { q: `An underground water tank is ${l} m long, ${w} m wide and ${h} m deep. How many litres of water can it hold? (1 m³ = 1,000 litres.)`,
      ans: { type: 'num', value: f(v * 1000) }, answerText: commas(v * 1000) + ' litres', unit: 'litres',
      steps: [`Volume = ${l} × ${w} × ${h} = ${v} m³`, `${v} × 1000 = ${commas(v * 1000)} litres`] };
  }
  function feed(r) {
    const birds = r.int(10, 60), g = r.pick([100, 110, 120, 125, 130]), days = r.pick([7, 14, 30]);
    const kg = birds * g * days / 1000;
    return { q: `Each laying hen eats about ${g} g of layers mash a day. How many kilograms of feed do ${birds} hens need for ${days} days?`,
      ans: { type: 'num', value: f(kg) }, answerText: fmt(kg) + ' kg', unit: 'kg',
      steps: [`Per day = ${birds} × ${g} = ${commas(birds * g)} g`, `For ${days} days = ${commas(birds * g)} × ${days} = ${commas(birds * g * days)} g`, `${commas(birds * g * days)} ÷ 1000 = ${fmt(kg)} kg`] };
  }
  function recipe(r) {
    const base = r.pick([4, 5, 6]), want = r.pick([8, 10, 12, 15, 20, 24, 30].filter((x) => (x * 2) % base === 0));
    const [item, amt, unit] = r.pick([['maize flour', 500, 'g'], ['rice', 400, 'g'], ['beans', 300, 'g'], ['cooking oil', 60, 'ml'], ['tomatoes', 300, 'g'], ['milk', 600, 'ml']]);
    const need = amt * want / base;
    return { q: `A recipe that serves ${base} people needs ${amt} ${unit} of ${item}. How much ${item} is needed to serve ${want} people?`,
      ans: { type: 'num', value: f(need) }, answerText: fmt(need) + ' ' + unit, unit,
      steps: [`${want} people is ${want} ÷ ${base} = ${fmt(want / base)} times the recipe`, `${amt} × ${fmt(want / base)} = ${fmt(need)} ${unit}`] };
  }

  /* ================= GRADE 7 ================= */
  T(7, 'g7agr-soil', 'Conservation of Resources', '1.1–1.2', 'Controlling Soil Pollution and Water Retention', `
<p><b>Soil pollution</b> is adding harmful substances to soil. Causes: plastics and polythene bags, broken glass, used batteries, too much fertiliser and pesticides, oil spills, and human and industrial waste.</p>
<p>Control: <b>reduce, reuse, recycle</b>; sort waste; dispose of chemicals safely; use <b>organic manure</b> (compost, farmyard manure); avoid burning plastics; dig proper rubbish pits.</p>
<h4>Water retention structures</h4><p>These hold rainwater in the soil so crops can use it: <b>zai pits</b> (small planting pits filled with manure), <b>half-moon (semi-circular) bunds</b>, <b>tied ridges</b>, <b>basins</b>, <b>mulching</b> (covering soil with dry grass) and <b>trenches</b>. They reduce runoff and soil erosion and are useful in dry areas.</p>`, [
    ['Which is a cause of soil pollution?', 'Throwing away used batteries carelessly', ['Adding compost', 'Planting trees', 'Mulching'], 'Batteries leak harmful chemicals.'],
    ['Which practice reduces soil pollution by plastics?', 'Reusing and recycling plastic', ['Burying plastics in the farm', 'Burning plastics in the garden', 'Throwing them in rivers'], 'Plastics do not rot.'],
    ['Small planting pits filled with manure to hold water in dry areas are…', 'zai pits', ['fish ponds', 'terraces only', 'boreholes'], 'Zai pits trap water near the roots.'],
    ['Covering the soil surface with dry grass or leaves is called…', 'mulching', ['weeding', 'ploughing', 'thinning'], 'Mulch reduces evaporation.'],
    ['Which is a benefit of water retention structures?', 'They reduce runoff and keep moisture in the soil', ['They drain all the water away', 'They make soil hard', 'They kill earthworms'], 'Water sinks in instead of running off.'],
    ['Which is the safest way to deal with empty pesticide containers?', 'Return them to the supplier or dispose of them as the label directs', ['Use them to store drinking water', 'Throw them in a river', 'Give them to children'], 'They remain poisonous.'],
    ['Ridges joined by small cross-ridges to trap water are…', 'tied ridges', ['terraces', 'gabions', 'drainage ditches'], 'The ties stop water flowing away.'],
    ['Which is an organic fertiliser?', 'Compost manure', ['CAN', 'DAP', 'Urea'], 'Organic manure comes from plant and animal waste.'],
  ]);

  T(7, 'g7agr-nutrients', 'Conservation of Resources', '1.3', 'Conserving Food Nutrients', `
<p><b>Nutrients</b> are substances in food the body needs. Many are lost through poor handling, storage and cooking.</p>
<ul><li><b>Carbohydrates</b> give energy (ugali, rice, potatoes). <b>Proteins</b> build the body (beans, meat, eggs, fish). <b>Fats and oils</b> give energy and warmth. <b>Vitamins and minerals</b> protect the body (fruits, vegetables). Water and fibre (roughage) are also needed.</li>
<li><b>Vitamin C</b> and some B vitamins dissolve in water and are destroyed by heat and air.</li></ul>
<h4>Conserving nutrients</h4>
<p>Wash vegetables <b>before</b> cutting, not after; cut them into large pieces just before cooking; cook in little water for a short time with the lid on; do not add soda (bicarbonate) to vegetables; use the cooking water in soups; eat fruits fresh; store food in cool, dry, clean places.</p>`, [
    ['Why should vegetables be washed BEFORE they are cut?', 'To prevent loss of water-soluble vitamins', ['To make them softer', 'To change their colour', 'To add minerals'], 'Cut surfaces lose vitamins into water.'],
    ['Which vitamin is easily destroyed by heat and air?', 'Vitamin C', ['Vitamin D', 'Vitamin K', 'Vitamin A only'], 'It is water-soluble and fragile.'],
    ['Which food is mainly a source of protein?', 'Beans', ['Sugar', 'Rice', 'Cooking fat'], 'Legumes are rich in protein.'],
    ['Why should a lid cover vegetables while cooking?', 'They cook faster and lose fewer nutrients', ['To make them bitter', 'To burn them', 'To add oil'], 'Short cooking saves vitamins.'],
    ['Adding soda (bicarbonate) when cooking vegetables…', 'destroys vitamins', ['adds protein', 'adds vitamin C', 'removes all germs'], 'It keeps colour but destroys vitamins.'],
    ['Nutrients that give the body energy are mainly…', 'carbohydrates', ['vitamins', 'minerals', 'water'], 'Ugali, rice and potatoes give energy.'],
    ['How can you use the water in which vegetables were boiled?', 'In soups or stews', ['Pour it away', 'Feed it to plants only', 'Use it for washing'], 'It contains dissolved nutrients.'],
    ['Which helps food digestion and prevents constipation?', 'Fibre (roughage)', ['Salt', 'Sugar', 'Fat'], 'Fibre is found in whole grains, fruits and vegetables.'],
  ], [recipe]);

  T(7, 'g7agr-trees', 'Conservation of Resources', '1.4', 'Growing Trees', `
<p>Trees give timber, fuel, fruit, fodder, medicine and shade; they <b>conserve soil</b>, act as <b>windbreaks</b>, improve rainfall and clean the air.</p>
<p><b>Agroforestry</b> is growing trees together with crops or livestock, e.g. grevillea along farm boundaries, calliandra and leucaena as fodder.</p>
<h4>Raising tree seedlings</h4>
<p>Seedlings are raised in a <b>tree nursery</b>: choose a site near water, sheltered and well drained; fill <b>polythene tubes (pots)</b> with a mixture of topsoil, sand and manure; sow seeds; provide <b>shade</b>; water regularly; weed; and <b>harden off</b> seedlings by reducing shade and water before transplanting. Transplant at the start of the rains into well-prepared holes, and protect them from animals.</p>
<p>Kenya's target is to plant <b>15 billion trees</b> by 2032.</p>`, [
    ['Growing trees together with crops or livestock is called…', 'agroforestry', ['monocropping', 'irrigation', 'zero grazing'], 'Agro (farming) + forestry.'],
    ['A place where tree seedlings are raised before transplanting is a…', 'tree nursery', ['granary', 'kraal', 'apiary'], 'Seedlings are cared for in a nursery.'],
    ['Why are seedlings "hardened off" before transplanting?', 'To prepare them for harsh field conditions', ['To make them grow roots in the air', 'To kill weak seeds', 'To change their species'], 'Less shade and water toughens them.'],
    ['Which is a benefit of trees on a farm?', 'They act as windbreaks', ['They increase soil erosion', 'They reduce rainfall', 'They pollute the air'], 'Trees slow strong winds.'],
    ['When is the best time to transplant tree seedlings?', 'At the start of the rainy season', ['In the middle of the dry season', 'At night only', 'Any time without water'], 'Rain helps them establish.'],
    ['Which tree is commonly grown as fodder for livestock?', 'Calliandra', ['Eucalyptus', 'Cypress', 'Pine'], 'Calliandra and leucaena are fodder trees.'],
    ['Why is shade provided in a tree nursery?', 'To protect young seedlings from strong sun', ['To keep the soil cold forever', 'To stop germination', 'To attract birds'], 'Young seedlings dry out easily.'],
    ['Kenya plans to plant how many trees by 2032?', '15 billion', ['15 million', '1 billion', '150,000'], 'The national tree-growing campaign.'],
  ]);

  T(7, 'g7agr-crops', 'Food Production Processes', '2.1–2.2', 'Crop Establishment and Management', `
<p><b>Crop establishment</b> is getting a crop growing well in the field.</p>
<ul><li><b>Seedbed preparation</b>: clearing, primary cultivation (digging), secondary cultivation (breaking clods to a fine tilth).</li>
<li><b>Planting materials</b>: seeds (maize, beans), vegetative parts — <b>cuttings</b> (sweet potato vines, cassava stems), <b>suckers</b> (bananas), <b>tubers</b> (Irish potatoes), <b>splits</b> (Napier grass), <b>bulbs</b> (onions).</li>
<li><b>Methods of planting</b>: broadcasting (scattering seeds), <b>row planting</b> (easier weeding and correct spacing), and transplanting seedlings from a nursery (cabbages, tomatoes, kales).</li></ul>
<h4>Management practices</h4>
<p><b>Thinning</b> (removing extra seedlings), <b>gapping</b> (filling empty holes), <b>weeding</b>, <b>earthing up</b> (heaping soil around potatoes), <b>pruning</b> (removing unwanted branches), <b>staking</b> (supporting tomatoes), <b>mulching</b>, watering and top dressing with fertiliser.</p>
<p>Plant population = plot area ÷ area per plant (spacing × spacing).</p>`, [
    ['Removing extra seedlings so that the rest grow well is called…', 'thinning', ['gapping', 'earthing up', 'pruning'], 'Thinning reduces competition.'],
    ['Filling empty holes where seeds failed to germinate is…', 'gapping', ['thinning', 'staking', 'mulching'], 'Gapping keeps the plant population.'],
    ['Which crop is usually planted from vine cuttings?', 'Sweet potatoes', ['Maize', 'Beans', 'Onions'], 'Vines root quickly.'],
    ['Bananas are usually propagated using…', 'suckers', ['seeds', 'bulbs', 'tubers'], 'Suckers grow from the base of the mother plant.'],
    ['Heaping soil around the base of Irish potato plants is…', 'earthing up', ['thinning', 'pruning', 'broadcasting'], 'It covers tubers and supports plants.'],
    ['Why are tomato plants staked?', 'To support them and keep fruits off the ground', ['To kill weeds', 'To add nitrogen', 'To attract pests'], 'Staking prevents rotting fruits.'],
    ['Which is an advantage of row planting over broadcasting?', 'Easier weeding and correct spacing', ['Uses more seed', 'Takes no time', 'Needs no tools'], 'Rows make management easy.'],
    ['Which crop is commonly raised in a nursery and then transplanted?', 'Cabbage', ['Maize', 'Beans', 'Sweet potatoes'], 'Small-seeded vegetables start in nurseries.'],
  ], [plantPop, plantPop]);

  T(7, 'g7agr-animals', 'Food Production Processes', '2.3, 3.1', 'Animal Products and Hygiene in Rearing Animals', `
<p>Animal products include <b>milk, eggs, meat, honey, hides and skins</b>, and manure.</p>
<h4>Clean milk production</h4><p>Milk the cow in a clean place; wash hands and udder with warm water and dry; use clean, seamless aluminium or steel containers (not plastic); discard the first strip of milk; strain and cool the milk; keep it covered. Test for <b>mastitis</b> using a strip cup.</p>
<h4>Eggs</h4><p>Collect eggs at least twice a day; clean dirty eggs with a dry cloth; store with the broad end up in a cool place.</p>
<h4>Hygiene in rearing animals</h4><p>Clean housing and remove dung regularly; give clean water and feed in clean troughs; disinfect equipment; isolate sick animals; control parasites by <b>deworming</b> (internal) and <b>spraying or dipping</b> (ticks); dispose of dead animals properly; wash hands after handling animals. This prevents diseases such as mastitis, foot rot and diseases passed to people (<b>zoonoses</b>).</p>`, [
    ['Which container is best for milking?', 'A seamless aluminium or steel bucket', ['A plastic jerrycan', 'A wooden box', 'A cracked pot'], 'Seamless metal is easy to clean.'],
    ['Why is the first strip of milk discarded?', 'It may contain germs and is used to test for mastitis', ['It is too sweet', 'It is too thick', 'It is the best milk'], 'A strip cup shows clots of mastitis.'],
    ['How should eggs be stored?', 'Broad end up in a cool place', ['Pointed end up in the sun', 'In water', 'Near paraffin'], 'This keeps the air sac in place.'],
    ['Giving animals drugs to kill worms inside the body is…', 'deworming', ['dipping', 'castration', 'dehorning'], 'Dewormers control internal parasites.'],
    ['Spraying or dipping cattle controls…', 'ticks and other external parasites', ['worms in the intestines', 'milk production', 'growth of horns'], 'Acaricides kill ticks.'],
    ['Why should a sick animal be isolated?', 'To stop disease spreading to healthy animals', ['To punish it', 'To make it eat more', 'To fatten it'], 'Isolation controls spread.'],
    ['Diseases that pass from animals to people are called…', 'zoonoses', ['deficiencies', 'allergies', 'mutations'], 'e.g. rabies, brucellosis.'],
    ['Mastitis is a disease of the…', 'udder', ['hooves', 'eyes', 'horns'], 'It makes milk clotted or bloody.'],
  ]);

  T(7, 'g7agr-home', 'Hygiene Practices and Home Skills', '2.4, 3.2, 4.4', 'Cooking, Laundry and Soap Making', `
<h4>Cooking methods</h4><ul><li><b>Moist heat</b>: boiling, steaming, stewing.</li><li><b>Dry heat</b>: roasting, baking, grilling.</li><li><b>Frying</b> in hot fat: shallow or deep frying.</li></ul>
<p>Why we cook food: to kill germs, make it easier to digest, improve taste and smell, and keep it longer.</p>
<h4>Laundry of loose-coloured items</h4><p>Loose-coloured items lose dye in water. <b>Test for colour fastness</b> by wetting a hidden part and pressing it on a white cloth. Wash them <b>separately</b> and quickly in cool or lukewarm water with mild soap; do not soak; rinse well; dry <b>in the shade</b>, inside out.</p>
<h4>Homemade soap</h4><p>Soap is made by reacting oil or fat with an alkali (<b>caustic soda</b>, sodium hydroxide). This reaction is called <b>saponification</b>. Wear gloves and goggles because caustic soda burns the skin; always add caustic soda to water, not water to caustic soda. Liquid soap uses ingredients such as sulphonic acid, soda ash, texapon and colour.</p>`, [
    ['Which is a moist-heat method of cooking?', 'Steaming', ['Roasting', 'Baking', 'Grilling'], 'Moist heat uses water or steam.'],
    ['How do you test a garment for colour fastness?', 'Wet a hidden part and press it on a white cloth', ['Iron it first', 'Soak it overnight', 'Dry it in the sun'], 'If colour comes off, it is loose-coloured.'],
    ['Loose-coloured clothes should be dried…', 'in the shade, inside out', ['in direct sun', 'on the cooker', 'in a heap'], 'Sun fades colours.'],
    ['Why should loose-coloured items be washed separately?', 'Their dye can stain other clothes', ['They are heavier', 'They are dirtier', 'They need hot water'], 'Dye runs in water.'],
    ['The chemical reaction that makes soap from oil and alkali is called…', 'saponification', ['fermentation', 'photosynthesis', 'germination'], 'Fat + alkali → soap.'],
    ['Why should gloves be worn when handling caustic soda?', 'It burns the skin', ['It is sticky', 'It smells bad', 'It is cold'], 'Caustic soda is a strong alkali.'],
    ['Which is a reason for cooking food?', 'To kill germs', ['To remove all nutrients', 'To make it harder to digest', 'To make it go bad faster'], 'Heat destroys harmful microorganisms.'],
    ['Cooking food in hot fat is called…', 'frying', ['boiling', 'steaming', 'stewing'], 'Shallow or deep frying.'],
  ]);

  T(7, 'g7agr-value', 'Production Techniques', '4.1–4.3', 'Knitting, Framed Gardens and Adding Value to Crops', `
<h4>Knitting</h4><p>Knitting makes fabric by looping yarn with two <b>knitting needles</b>. Basic steps: <b>casting on</b> (making the first loops), the <b>plain (knit) stitch</b>, the <b>purl stitch</b>, and <b>casting off</b> (finishing so loops do not unravel). Plain and purl rows alternated make <b>stocking stitch</b>.</p>
<h4>Framed suspended garden</h4><p>A raised wooden frame (or old tyres, sacks or gutters on a stand) filled with good soil and manure, used to grow vegetables in small spaces. It saves space, is easy to water and weed, and keeps crops away from chickens and flooding.</p>
<h4>Adding value to crop produce</h4><p>Turning crops into products that sell for more and keep longer: drying and grinding maize into flour, making <b>peanut butter</b>, crisps from potatoes, juice or jam from fruit, drying vegetables (kunde, mrenda), and packaging and labelling. Value addition gives more income, reduces waste and creates jobs.</p>`, [
    ['Making the first row of loops on a knitting needle is called…', 'casting on', ['casting off', 'purling', 'hemming'], 'Casting on starts the work.'],
    ['Finishing knitting so the loops do not unravel is…', 'casting off', ['casting on', 'darning', 'tacking'], 'Casting off secures the stitches.'],
    ['Alternating rows of plain and purl stitch makes…', 'stocking stitch', ['garter stitch only', 'chain stitch', 'running stitch'], 'Stocking stitch is smooth on one side.'],
    ['Which is an advantage of a framed suspended garden?', 'It saves space in small compounds', ['It needs very large land', 'It cannot be watered', 'It attracts chickens to eat crops'], 'Good for urban homes.'],
    ['Making groundnuts into peanut butter is an example of…', 'value addition', ['soil erosion', 'thinning', 'broadcasting'], 'Processing raises the price.'],
    ['Which is a benefit of adding value to crop produce?', 'It reduces waste and raises income', ['It makes produce go bad faster', 'It lowers the price', 'It needs no labour'], 'Processed products keep longer and sell higher.'],
    ['Which product is made by adding value to fruits?', 'Jam', ['Flour', 'Butter', 'Cheese'], 'Fruits can be made into jam or juice.'],
    ['How many needles are used in basic knitting?', 'Two', ['One', 'Five', 'None'], 'Two needles loop the yarn.'],
  ]);

  /* ================= GRADE 8 ================= */
  T(8, 'g8agr-conserve', 'Conservation of Resources', '1.1–1.2', 'Soil Conservation and Water Harvesting', `
<p><b>Soil erosion</b> is the removal of topsoil by water or wind. Agents: water (splash, sheet, rill and gully erosion), wind and animals.</p>
<h4>Soil conservation measures</h4><ul><li><b>Physical / structural</b>: terraces, <b>gabions</b> (wire baskets of stones in gullies), cut-off drains, <b>contour ploughing</b>, grass strips, stone lines, check dams.</li><li><b>Biological</b>: cover crops, mulching, agroforestry, crop rotation, planting grass, controlled grazing.</li></ul>
<h4>Water harvesting and storage</h4><p>Collecting and storing rainwater: from roofs into tanks (<b>roof catchment</b>), from the ground into <b>water pans</b>, dams, and ponds (lined with dam liners), <b>underground tanks</b>, and rock catchments.</p>
<div class="ex">1 mm of rain on 1 m² of roof gives 1 litre. Volume of a tank (m³) = length × width × depth; 1 m³ = 1,000 litres.</div>`, [
    ['Wire baskets filled with stones placed in gullies to stop erosion are…', 'gabions', ['terraces', 'tied ridges', 'zai pits'], 'Gabions slow water flow.'],
    ['Ploughing across the slope rather than up and down it is…', 'contour ploughing', ['broadcasting', 'zero tillage', 'harrowing'], 'Furrows across the slope trap water.'],
    ['Which is a biological method of soil conservation?', 'Planting cover crops', ['Building gabions', 'Digging cut-off drains', 'Building check dams'], 'Plants protect the soil surface.'],
    ['Removal of soil in large deep channels is…', 'gully erosion', ['splash erosion', 'sheet erosion', 'wind erosion'], 'Gullies are deep channels.'],
    ['Which is a method of water harvesting?', 'Collecting rainwater from roofs into tanks', ['Burning grass', 'Overgrazing', 'Clearing forests'], 'Roof catchment.'],
    ['Why are water pans lined with dam liners?', 'To stop water seeping into the ground', ['To make the water warm', 'To attract fish', 'To change the colour of water'], 'Liners reduce seepage loss.'],
  ], [roofHarvest, tank]);

  T(8, 'g8agr-garden', 'Food Production Processes', '2.1, 2.3', 'Kitchen Gardening and Pest and Disease Control', `
<p>A <b>kitchen garden</b> is a small plot near the house for vegetables and herbs for the family: kales, spinach, onions, tomatoes, amaranth (terere), dhania. Types: <b>multi-storey (sack) gardens</b>, keyhole gardens, raised beds, and container gardens. It gives fresh, cheap, nutritious food all year and uses waste water.</p>
<h4>Crop pests</h4><p>Pests include <b>aphids</b> (suck sap), <b>cutworms</b> (cut young stems at ground level), <b>fall armyworm</b> (eats maize leaves), <b>stalk borers</b>, weevils (in stores), moles, birds and rats.</p>
<h4>Crop diseases</h4><p>Caused by fungi, bacteria and viruses: <b>late blight</b> of potatoes and tomatoes (fungus), <b>maize lethal necrosis</b> (virus), bacterial wilt, rust.</p>
<h4>Control methods</h4><ul><li><b>Cultural</b>: crop rotation, early planting, field hygiene, resistant varieties, uprooting and burning diseased plants.</li><li><b>Biological</b>: natural enemies, e.g. ladybirds eat aphids.</li><li><b>Chemical</b>: pesticides (insecticides, fungicides) used as the label directs, with protective clothing.</li><li><b>Mechanical</b>: hand picking, traps, scaring birds.</li></ul>
<p><b>Integrated Pest Management (IPM)</b> combines methods and uses chemicals only when needed.</p>`, [
    ['Which pest cuts young plants at ground level?', 'Cutworm', ['Aphid', 'Weevil', 'Ladybird'], 'Cutworms feed at night at the soil line.'],
    ['Aphids damage crops by…', 'sucking sap from leaves and stems', ['eating roots only', 'boring into stored grain', 'cutting stems'], 'They also spread viruses.'],
    ['Ladybirds eating aphids is an example of…', 'biological control', ['chemical control', 'cultural control', 'mechanical control'], 'Natural enemies control pests.'],
    ['Growing different crops on the same plot in turn each season helps control pests. This is…', 'crop rotation', ['monocropping', 'thinning', 'mulching'], 'It breaks pest life cycles.'],
    ['Late blight of potatoes and tomatoes is caused by a…', 'fungus', ['virus', 'worm', 'bird'], 'Fungicides control it.'],
    ['Which is a benefit of a kitchen garden?', 'Fresh vegetables near the house all year', ['More soil erosion', 'Fewer vitamins', 'Needs a large farm'], 'Cheap, fresh and nutritious.'],
    ['Combining different pest control methods and using chemicals only when needed is…', 'Integrated Pest Management (IPM)', ['monocropping', 'overgrazing', 'irrigation'], 'IPM protects people and the environment.'],
    ['Which pest attacks stored maize and beans?', 'Weevils', ['Cutworms', 'Moles', 'Aphids'], 'Store pests damage grain.'],
  ]);

  T(8, 'g8agr-poultry', 'Food Production Processes', '2.2', 'Poultry Rearing in a Fold', `
<p>A <b>fold</b> is a small movable poultry house with a run, moved to fresh ground every few days. It suits small compounds: birds get fresh grass, manure is spread evenly, and the birds are safe from predators.</p>
<ul><li><b>Breeds</b>: layers (for eggs, e.g. Isa Brown), broilers (for meat, ready in about 6 weeks), dual-purpose and improved <b>Kienyeji</b> (indigenous) chickens.</li>
<li><b>Feeding</b>: chick mash (0–8 weeks), growers mash (8–18 weeks), <b>layers mash</b> for laying hens (about 110–130 g per bird per day); broilers get starter and finisher. Give clean water at all times and grit (small stones) to help grind food in the gizzard.</li>
<li><b>Diseases</b>: <b>Newcastle disease</b> (vaccinate), coccidiosis (bloody droppings), fowl typhoid. Parasites: mites, lice, worms.</li></ul>`, [
    ['A small movable poultry house with a run is called a…', 'fold', ['kraal', 'sty', 'hutch only'], 'It is moved to fresh ground.'],
    ['Which feed is given to laying hens?', 'Layers mash', ['Chick mash', 'Calf pellets', 'Dairy meal'], 'Layers mash has extra calcium for shells.'],
    ['Chickens kept mainly for meat are called…', 'broilers', ['layers', 'cockerels only', 'pullets'], 'Broilers grow fast.'],
    ['Which poultry disease is prevented by vaccination and causes twisted necks and sudden deaths?', 'Newcastle disease', ['Mastitis', 'Foot rot', 'Blight'], 'Vaccinate regularly.'],
    ['Why are poultry given grit?', 'To help grind food in the gizzard', ['To make eggs brown', 'To kill worms', 'To keep them warm'], 'Birds have no teeth.'],
    ['Bloody droppings in chickens are a sign of…', 'coccidiosis', ['Newcastle disease', 'mites', 'egg eating'], 'It is caused by protozoa.'],
    ['Which is an advantage of rearing poultry in a fold?', 'Droppings are spread evenly as manure', ['Birds are exposed to predators', 'Birds cannot get grass', 'It needs a lot of land'], 'Moving the fold spreads manure.'],
    ['Indigenous chickens are commonly called…', 'Kienyeji', ['Isa Brown', 'Broilers', 'Friesian'], 'They are hardy and good for free range.'],
  ], [feed]);

  T(8, 'g8agr-products', 'Food Production Processes', '2.4–2.5', 'Preparing and Preserving Animal Products', `
<p>Animal products go bad quickly because germs (bacteria, moulds) grow in them. <b>Preservation</b> slows or stops germ growth so food lasts longer.</p>
<table class="pv"><tr><th>Method</th><th>How it works</th><th>Example</th></tr>
<tr><td>Drying / sun-drying</td><td>Removes water germs need</td><td>Dried fish (omena), dried meat (nyama kavu)</td></tr>
<tr><td>Smoking</td><td>Dries and adds chemicals that kill germs</td><td>Smoked fish, smoked meat</td></tr>
<tr><td>Salting</td><td>Draws water out of the food</td><td>Salted fish, hides</td></tr>
<tr><td>Cooling / freezing</td><td>Low temperature slows germs</td><td>Milk, meat, fish</td></tr>
<tr><td>Boiling / pasteurisation</td><td>Heat kills germs</td><td>Milk heated to 72 °C for 15 s</td></tr>
<tr><td>Fermentation</td><td>Good bacteria make the food sour</td><td>Mursik, yoghurt, mala</td></tr>
<tr><td>Deep frying in fat</td><td>Removes water and seals the food</td><td>Fried meat (kaimati style), fried fish</td></tr></table>
<p>Hides and skins are preserved by <b>sun-drying (suspension drying)</b> on frames or by salting, then <b>tanned</b> into leather.</p>`, [
    ['Heating milk to about 72 °C for 15 seconds then cooling it fast is…', 'pasteurisation', ['fermentation', 'smoking', 'salting'], 'It kills most germs without boiling.'],
    ['Mursik is milk preserved by…', 'fermentation', ['freezing', 'drying', 'canning'], 'Good bacteria sour the milk.'],
    ['How does salting preserve fish?', 'It draws water out so germs cannot grow', ['It adds water', 'It makes fish warm', 'It adds vitamins'], 'Germs need water.'],
    ['Why does fresh meat go bad quickly?', 'Germs grow fast in its water and nutrients', ['It has no water', 'It is too salty', 'It is too cold'], 'Moist, nutritious food is ideal for germs.'],
    ['Omena is commonly preserved by…', 'sun-drying', ['freezing only', 'fermentation', 'canning'], 'Small fish dry quickly in the sun.'],
    ['Turning dried hides into leather is called…', 'tanning', ['salting', 'smoking', 'pasteurising'], 'Tanning makes leather durable.'],
    ['Cooling milk in a refrigerator preserves it because…', 'low temperature slows the growth of germs', ['it kills all germs', 'it adds sugar', 'it removes all water'], 'Germs multiply slowly in the cold.'],
    ['Which preservation method both dries meat and adds germ-killing chemicals?', 'Smoking', ['Freezing', 'Boiling', 'Salting'], 'Smoke dries and protects.'],
  ]);

  T(8, 'g8agr-meal', 'Food Production Processes', '2.6, 3.1', 'A Balanced Meal and Cleaning the Kitchen', `
<p>A <b>balanced meal</b> contains all the nutrients in the right amounts: <b>energy-giving</b> foods (carbohydrates and fats), <b>body-building</b> foods (proteins) and <b>protective</b> foods (vitamins and minerals), plus water and fibre.</p>
<div class="ex">Example: ugali (energy) + beef stew (body-building) + sukuma wiki (protective) + a fruit + water.</div>
<p>When planning meals, consider age, health, activity, cost, season and culture. <b>Deficiency diseases</b>: kwashiorkor (lack of protein), marasmus (lack of energy foods), rickets (lack of vitamin D / calcium), scurvy (lack of vitamin C), anaemia (lack of iron), goitre (lack of iodine).</p>
<h4>Cleaning the kitchen</h4><p>Clean from top to bottom and from the cleanest to the dirtiest area. Wash utensils in hot soapy water: glassware first, then cutlery, crockery, and greasy pots last. Clean surfaces and floors daily; empty bins; store food covered. A clean kitchen prevents food poisoning and pests (cockroaches, rats, flies).</p>`, [
    ['Which meal is balanced?', 'Ugali, beef stew and sukuma wiki', ['Rice and chapati', 'Tea and bread only', 'Potatoes and ugali'], 'It has energy, body-building and protective foods.'],
    ['Kwashiorkor is caused by lack of…', 'protein', ['vitamin C', 'iodine', 'water'], 'Signs include swollen belly and hair colour change.'],
    ['Scurvy (bleeding gums) is caused by lack of…', 'vitamin C', ['vitamin D', 'protein', 'iron'], 'Citrus fruits prevent scurvy.'],
    ['Goitre (swelling in the neck) is caused by lack of…', 'iodine', ['iron', 'calcium', 'carbohydrates'], 'Iodised salt prevents goitre.'],
    ['Anaemia is caused mainly by lack of…', 'iron', ['iodine', 'vitamin C', 'fat'], 'Iron makes red blood cells.'],
    ['When washing utensils, which should be washed FIRST?', 'Glasses', ['Greasy sufurias', 'Frying pans', 'Cooking pots'], 'From cleanest to dirtiest.'],
    ['Which foods are protective?', 'Fruits and vegetables', ['Ugali and rice', 'Meat and beans', 'Fat and oil'], 'They give vitamins and minerals.'],
    ['Why should food in the kitchen be kept covered?', 'To keep away flies and dust that cause food poisoning', ['To make it cook faster', 'To change its taste', 'To add nutrients'], 'Flies carry germs.'],
  ], [recipe]);

  T(8, 'g8agr-skills', 'Production Techniques', '4.1–4.3', 'Sewing, Animal Waterers and ICT in Agriculture', `
<h4>Sewing household items</h4><p>Tools: needles, pins, tape measure, scissors (shears), thimble (protects the finger), tracing wheel, pin cushion. Stitches: <b>tacking</b> (temporary long stitches), <b>running stitch</b>, <b>back stitch</b> (strong, like machine stitching), <b>hemming</b> (finishes edges), and <b>blanket stitch</b> (edges). Household items: pillow cases, table mats, aprons, oven gloves.</p>
<h4>Innovative animal waterer</h4><p>A waterer gives animals clean water without spilling or contamination, e.g. an inverted bottle or jerrycan over a shallow tray for chickens, or a <b>nipple drinker</b>. It saves water and labour and prevents diseases spread by dirty water.</p>
<h4>ICT support services in agriculture</h4><p>Farmers use mobile phones and the internet for <b>weather forecasts</b>, market prices, advice from extension officers (SMS and call centres), mobile money payments, e-extension apps, farm records and buying inputs online. Radio and TV farming programmes also share knowledge.</p>`, [
    ['Which sewing tool protects the finger when pushing a needle?', 'Thimble', ['Tracing wheel', 'Pin cushion', 'Tape measure'], 'It is worn on the middle finger.'],
    ['Temporary long stitches used to hold fabric before final sewing are…', 'tacking', ['back stitch', 'hemming', 'blanket stitch'], 'Tacking is removed later.'],
    ['Which hand stitch is strongest, like machine stitching?', 'Back stitch', ['Tacking', 'Running stitch', 'Basting'], 'Each stitch goes back over the last.'],
    ['Why is an inverted bottle waterer good for chickens?', 'It keeps water clean and reduces spillage', ['It makes water salty', 'It heats the water', 'It feeds the birds mash'], 'Birds cannot step into the water.'],
    ['How can a farmer use a mobile phone in farming?', 'To check market prices and weather forecasts', ['To plough land', 'To milk cows', 'To spray crops'], 'ICT gives quick information.'],
    ['Finishing the raw edge of fabric by folding and stitching it is…', 'hemming', ['tacking', 'cutting', 'tracing'], 'Hems stop fraying.'],
    ['Which ICT service helps farmers get advice from experts quickly?', 'SMS and call-centre extension services', ['Ox-ploughing', 'Burning bushes', 'Hand weeding'], 'Extension officers advise by phone.'],
    ['Which household item can learners sew by hand?', 'A table mat', ['A car tyre', 'A metal jiko', 'A water tank'], 'Simple fabric items.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
