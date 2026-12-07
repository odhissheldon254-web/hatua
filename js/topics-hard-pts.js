/* Hard (challenge) questions for Pre-Technical Studies and Agriculture (v10).
   Rows: [question, right answer, [3 wrong answers], why]. */
(function (G) {
  'use strict';
  const A = G.H.addHardRows;

  /* ---------- Pre-Technical Studies ---------- */
  A('g7pts-intro', [
    ['A learner is grinding metal on a bench grinder. Which TWO items of PPE are most needed?', 'Goggles and gloves', ['Helmet and safety boots', 'Apron and ear muffs only', 'Dust mask and slippers'], 'Sparks and hot chips can injure eyes and hands.'],
    ['Water has spilled near an electric socket in the workshop. What should be done FIRST?', 'Switch off the power at the mains, then dry the floor', ['Mop it with a wet cloth while the power is on', 'Ignore it', 'Touch the socket to check'], 'Water and electricity together can cause electric shock.'],
    ['Why is a red circle with a line across it used for "No smoking" in a workshop?', 'Red circle signs show things that are forbidden', ['Red signs show first aid', 'It means smoking is allowed', 'It is a warning of slippery floors'], 'Prohibition signs are red circles.'],
    ['Why should loose clothing and long hair be tied back before using a drilling machine?', 'They can be caught in moving parts and pull you in', ['They make the machine slower', 'They get dirty', 'They stop you from seeing the drill'], 'Entanglement causes serious injury.'],
    ['Which is the BEST way to prevent accidents caused by tools left on the floor?', 'Return every tool to its rack after use', ['Kick them aside', 'Leave them for the teacher', 'Cover them with paper'], 'Good housekeeping prevents falls and cuts.'],
    ['A classmate gets a chemical splash in the eye. What is the correct first aid?', 'Rinse the eye with plenty of clean water and tell the teacher', ['Rub the eye hard', 'Cover it and keep working', 'Put oil in the eye'], 'Flushing removes the chemical.'],
  ]);

  A('g7pts-computer', [
    ['A file is 3 MB. About how many such files fit on a 3 GB flash disk?', 'About 1,000', ['About 10', 'About 100', 'About 1,000,000'], '3 GB ≈ 3,000 MB; 3,000 ÷ 3 = 1,000.'],
    ['You type a letter and the power goes off before saving. Why is the letter lost?', 'It was only in RAM, which loses its contents without power', ['It was in ROM', 'It was on the hard disk', 'The printer deleted it'], 'Save often to secondary storage.'],
    ['Which device is BOTH an input and an output device?', 'A touch screen', ['A printer', 'A microphone', 'A speaker'], 'You touch it (input) and it shows information (output).'],
    ['How many bytes are in 2 KB (taking 1 KB as 1,000 bytes)?', '2,000', ['16', '200', '2,000,000'], '2 × 1,000 = 2,000.'],
    ['How many bits are in 4 bytes?', '32', ['4', '12', '400'], '4 × 8 = 32 bits.'],
    ['Which shows the correct order of processing?', 'Input → processing → output (with storage)', ['Output → input → processing', 'Processing → input → storage only', 'Storage → output → input'], 'A computer accepts data, processes it and gives information.'],
  ]);

  A('g7pts-drawing', [
    ['Why should construction lines be drawn lightly?', 'So that they can be erased or left faint without spoiling the final outline', ['So that they are the darkest lines', 'Because H pencils cannot draw dark lines at all', 'So that the paper tears'], 'The final outline is darkened later.'],
    ['Which pencil would you choose for light construction lines, and which for the final outline?', '2H for construction lines, HB for the outline', ['6B for construction, 4H for outline', 'HB for both always', '2B for construction, 4H for outline'], 'Hard pencils give light lines; HB gives darker ones.'],
    ['In an isometric drawing of a box, which lines are drawn vertical?', 'The vertical edges of the box', ['All edges', 'No edges', 'Only the hidden edges'], 'Vertical edges stay vertical; others are at 30°.'],
    ['How is an oblique drawing different from an isometric drawing?', 'Oblique shows the front face true shape; isometric draws both sides at 30°', ['They are exactly the same', 'Oblique uses only circles', 'Isometric has no vertical lines'], 'Oblique keeps the front face flat.'],
    ['Which line type would show a hole drilled through a block that you cannot see from the front?', 'Hidden (dashed) lines', ['Thick outline', 'Centre (chain) lines only', 'Construction lines'], 'Hidden edges are dashed.'],
    ['Why is a T-square used against the left edge of the drawing board?', 'So that all horizontal lines are parallel', ['To draw circles', 'To measure angles', 'To erase lines'], 'The board edge guides the T-square.'],
  ]);

  A('g7pts-ict', [
    ['A message says "Congratulations! You have won KSh 50,000. Send your PIN to claim." What is it most likely to be?', 'A fraud (scam) attempt', ['A real prize', 'A message from your school', 'Netiquette'], 'Nobody genuine asks for your PIN.'],
    ['Why is video conferencing useful for a school with a teacher in another town?', 'The teacher can see and talk to learners without travelling', ['It replaces all books', 'It needs no internet', 'It makes lessons longer'], 'It saves time and travel cost.'],
    ['Which email address is written correctly?', 'amina@school.ac.ke', ['amina.school.ac.ke', 'amina@@school', '@amina school.ac.ke'], 'username@domain.'],
    ['A friend posts a photo of you without asking. Which value of responsible ICT use was ignored?', 'Respect for privacy', ['Speed', 'Cheapness', 'Storage'], 'Always ask before sharing others\' pictures.'],
    ['Before forwarding a shocking news story, what should you do?', 'Check it on trusted news sources', ['Forward it to everyone at once', 'Add more exciting details', 'Post it as true'], 'This stops fake news.'],
    ['Which is the BEST way to deal with cyberbullying?', 'Do not reply, keep the evidence and report to a trusted adult', ['Reply with insults', 'Delete your account and tell nobody', 'Share the messages with everyone'], 'Reporting stops the bully.'],
  ]);

  A('g7pts-materials', [
    ['Why are iron sheets galvanised before use as roofing?', 'The zinc coating stops the iron from rusting', ['To make them heavier', 'To make them magnetic', 'To change their colour to red'], 'Zinc protects the iron.'],
    ['A magnet is held near a spoon and the spoon is attracted. The spoon is most likely made of…', 'mild steel', ['aluminium', 'copper', 'brass'], 'Ferrous metals are attracted to magnets.'],
    ['Why is aluminium chosen for window frames rather than mild steel?', 'It is light and does not rust', ['It is magnetic', 'It is the heaviest metal', 'It conducts electricity poorly'], 'Aluminium resists corrosion.'],
    ['Which property makes copper suitable for electric wires?', 'It is a good conductor and ductile', ['It is brittle', 'It rusts easily', 'It is magnetic'], 'It conducts well and can be drawn into wires.'],
    ['Why are alloys made?', 'To get better properties than the pure metals', ['To make metals rust faster', 'To make metals weaker', 'To remove all metals'], 'E.g. steel is stronger than iron.'],
    ['Which material would be BEST for a cooking-pan handle?', 'Wood or plastic, because they are poor conductors of heat', ['Copper, because it conducts heat well', 'Aluminium, because it is light', 'Glass, because it is brittle'], 'Handles must stay cool.'],
  ]);

  A('g7pts-measure', [
    ['Which tool would you use to check that a table top is level?', 'Spirit level', ['Try square', 'Scriber', 'Centre punch'], 'The bubble shows if a surface is level.'],
    ['Which tool checks that two edges of a wooden frame meet at 90°?', 'Try square', ['Sliding bevel', 'Tape measure', 'Dividers'], 'It checks right angles.'],
    ['Why is a centre punch used before drilling metal?', 'It makes a small dent so the drill bit does not slide', ['It cuts the metal', 'It measures the hole', 'It polishes the surface'], 'The dent guides the drill.'],
    ['Why is a scriber used on metal instead of a pencil?', 'It scratches a fine line that does not rub off', ['It is softer than a pencil', 'It draws in colour', 'It cuts the metal in half'], 'Pencil lines are hard to see on metal.'],
    ['Which tool would give the MOST accurate measurement of the thickness of a coin?', 'Vernier calliper', ['Tape measure', 'Steel rule', 'Spirit level'], 'It measures to 0.1 mm or better.'],
    ['Which tool draws a line parallel to the edge of a piece of wood?', 'Marking gauge', ['Try square', 'Centre punch', 'Spirit level'], 'Its fence slides along the edge.'],
  ]);

  A('g7pts-entre', [
    ['A club sells soap for KSh 9,000. Materials cost KSh 5,500 and other costs KSh 1,500. What is the profit?', 'KSh 2,000', ['KSh 3,500', 'KSh 7,000', 'KSh 16,000'], '9,000 − (5,500 + 1,500) = 2,000.'],
    ['A group\'s costs are KSh 4,000 and sales are KSh 3,200. What is the result?', 'A loss of KSh 800', ['A profit of KSh 800', 'A profit of KSh 7,200', 'No profit and no loss'], 'Sales are less than costs.'],
    ['A school club uses its money to buy a sewing machine. Which factor of production is the sewing machine?', 'Capital', ['Land', 'Labour', 'Entrepreneurship'], 'Tools and machines are capital.'],
    ['Which shows an entrepreneur spotting an opportunity?', 'Selling cold water and snacks near a busy sports ground', ['Opening a shop where nobody passes', 'Copying a neighbour\'s failing business', 'Waiting for customers to ask'], 'Opportunities come from people\'s needs.'],
    ['Why must an entrepreneur be willing to take risks?', 'A business may make a loss before it succeeds', ['Profit is always guaranteed', 'Risks never cost money', 'It is required by law'], 'Starting a business has uncertainty.'],
    ['A learner saves KSh 50 a week for 12 weeks to buy a calculator. This is an example of…', 'a short-term financial goal', ['a long-term business loan', 'a loss', 'barter trade'], 'Saving for a specific item in a short time.'],
  ]);

  A('g8pts-fire', [
    ['A pan of cooking oil catches fire. Which is the SAFEST action?', 'Turn off the heat and cover the pan with a fire blanket or lid', ['Pour water on it', 'Carry it outside quickly', 'Fan the flames'], 'Covering removes oxygen; water spreads burning oil.'],
    ['A computer is burning and still plugged in. What should you do FIRST?', 'Switch off the power, then use a CO₂ extinguisher', ['Throw water on it', 'Unplug it with wet hands', 'Cover it with paper'], 'Water conducts electricity.'],
    ['Why must you aim the extinguisher at the BASE of the fire?', 'That is where the fuel is burning', ['The flames at the top are hotter', 'It saves the extinguisher', 'Smoke comes from the base'], 'Putting out the fuel stops the fire.'],
    ['Which side of the fire triangle is removed when you turn off a gas cylinder?', 'Fuel', ['Heat', 'Oxygen', 'None of them'], 'The gas is the fuel.'],
    ['Why should you crawl low when escaping a smoky room?', 'Cleaner air is near the floor because smoke rises', ['It is faster than walking', 'The fire is on the ceiling only', 'Crawling puts out the fire'], 'Hot smoke rises.'],
    ['Which extinguisher would you use on burning paraffin?', 'Foam or dry powder', ['Water', 'A wet sack only', 'Nothing'], 'Paraffin is a class B fire; water spreads it.'],
  ]);

  A('g8pts-data', [
    ['Why is "Amina2010" a weak password?', 'It uses a name and a year that others can easily guess', ['It is too long', 'It has a capital letter', 'It has numbers'], 'Strong passwords are long and hard to guess.'],
    ['A school loses all its records when a laptop is stolen. What would have prevented the loss of data?', 'Regular backups stored somewhere else', ['A brighter screen', 'A faster printer', 'Turning off antivirus'], 'Backups keep a copy safe.'],
    ['An email asks you to click a link and "confirm" your bank PIN. What type of attack is it?', 'Phishing', ['Backup', 'Hacking a UPS', 'Antivirus'], 'It tries to trick you into giving secrets.'],
    ['Why should antivirus software be updated often?', 'New viruses appear all the time', ['Updates make the computer slower on purpose', 'Old antivirus deletes all files', 'It is required to print'], 'Updates recognise new threats.'],
    ['Which is application software, not system software?', 'A spreadsheet program', ['Windows', 'Linux', 'An antivirus utility'], 'Applications help users do tasks.'],
    ['Under the Data Protection Act, why must a school protect learners\' personal data?', 'Personal data must not be misused or shared without permission', ['Data must be sold to companies', 'Learners have no privacy', 'Only teachers have rights'], 'The law protects personal data.'],
  ]);

  A('g8pts-geometry', [
    ['On a scale drawing of 1 : 50, a wall is 80 mm long. What is the real length?', '4 m', ['40 m', '80 m', '400 mm'], '80 × 50 = 4,000 mm = 4 m.'],
    ['A table top 1,200 mm long is drawn at a scale of 1 : 10. How long is it on the drawing?', '120 mm', ['12 mm', '1,200 mm', '12,000 mm'], '1,200 ÷ 10 = 120 mm.'],
    ['In technical drawing, why are units not written on dimensions?', 'All dimensions are in millimetres by agreement', ['They are always in metres', 'Units are not important', 'Units are written in the key only'], 'Millimetres are the standard.'],
    ['Which tells you that a drawing is twice the real size?', 'Scale 2 : 1', ['Scale 1 : 2', 'Scale 1 : 1', 'Scale 1 : 20'], 'The drawing is larger than the object.'],
    ['Bisecting a line means…', 'dividing it into two equal parts at right angles', ['drawing it twice as long', 'drawing it at 60°', 'erasing half of it'], 'The bisector meets the line at 90°.'],
    ['Where should extension (projection) lines start?', 'A small gap away from the object', ['Touching the object exactly', 'In the middle of the object', 'Only on the title block'], 'The gap keeps the outline clear.'],
  ]);

  A('g8pts-program', [
    ['A program asks "Is the score more than 50?" and shows "Pass" or "Fail". Which control structure is used?', 'Selection', ['Sequence only', 'Iteration only', 'A variable only'], 'If…then…else chooses a path.'],
    ['A sprite must move 10 steps 20 times. What is the SHORTEST way to program it?', 'Put "move 10 steps" inside "repeat 20"', ['Write "move 10 steps" 20 times', 'Use "if…then"', 'Change the stage colour'], 'Loops avoid repeating code.'],
    ['In a game, the score goes up by 1 each time a coin is collected. What stores the score?', 'A variable', ['A sprite', 'The stage', 'A bug'], 'Variables store values that change.'],
    ['Which flowchart symbol would show "Read the learner\'s mark"?', 'Parallelogram (input)', ['Diamond (decision)', 'Oval (start/stop)', 'Rectangle (process)'], 'Reading a value is input.'],
    ['A sprite moves the wrong way when the right arrow is pressed. What should the programmer do?', 'Debug the script to find and fix the mistake', ['Delete the whole project', 'Add more sprites', 'Change the stage background'], 'Debugging fixes errors.'],
    ['Which shows the correct order for solving a problem with a computer?', 'Understand the problem → write an algorithm → program it → test and debug', ['Program it → understand the problem → test', 'Test → program → algorithm', 'Debug → write algorithm → stop'], 'Plan before you code.'],
  ]);

  A('g8pts-materials', [
    ['Why is reinforced concrete better for a building beam than plain concrete?', 'Steel bars resist pulling (tension) while concrete resists squeezing (compression)', ['Steel makes it lighter than wood', 'Concrete alone is strong in tension', 'Steel stops all cracks forever'], 'The two materials work together.'],
    ['Why is fibreglass used to make boats?', 'It is light, strong and does not rot or rust', ['It is heavy and sinks', 'It rusts in water', 'It dissolves in water'], 'Composites combine good properties.'],
    ['A clay pot is shaped but cracks when water is poured in. What step was most likely missed?', 'Firing it in a kiln', ['Decorating it', 'Weighing it', 'Painting it'], 'Firing hardens clay.'],
    ['Why are ceramics used to make electrical insulators on power poles?', 'They are poor conductors of electricity', ['They conduct electricity well', 'They are very flexible', 'They rust easily'], 'Insulators stop current leaking.'],
    ['Which is a composite material found in traditional Kenyan homes?', 'Mud-and-wattle walls', ['Pure copper', 'Glass windows', 'Aluminium sheets'], 'Mud and sticks are combined.'],
    ['Why does plywood not split easily?', 'Its layers are glued with grains crossing each other', ['It is made from one thick plank', 'It is made of metal', 'It is soaked in water'], 'Crossing grains add strength in all directions.'],
  ]);

  A('g8pts-cutting', [
    ['A carpenter needs to cut a curved shape in thin plywood. Which saw is best?', 'Coping saw', ['Rip saw', 'Cross-cut saw', 'Hacksaw'], 'Coping saws have thin blades for curves.'],
    ['Why does a hacksaw cut on the forward stroke?', 'Its teeth point forward, away from the handle', ['Its teeth point backward', 'It has no teeth', 'It is pulled only'], 'Fit the blade with teeth facing forward.'],
    ['Why should a wood chisel be struck with a mallet, not a hammer?', 'A hammer can damage the handle of the chisel', ['A mallet is made of steel', 'A hammer is softer', 'Chisels must never be struck'], 'The wooden mallet protects the handle.'],
    ['Which tool would you use to cut a thin aluminium sheet in a straight line?', 'Tin snips', ['Rip saw', 'Jack plane', 'Mortise chisel'], 'Snips cut thin sheet metal.'],
    ['Why is a blunt tool MORE dangerous than a sharp one?', 'You need more force, so it can slip and cause injury', ['It cuts too fast', 'It is lighter', 'It never slips'], 'Sharp tools are safer.'],
    ['Which tool would you use to make a mortise (rectangular hole) in wood?', 'Mortise chisel', ['Tin snips', 'Hacksaw', 'Twist drill only'], 'Mortise chisels are strong for deep cuts.'],
  ]);

  A('g8pts-books', [
    ['A shop starts the day with KSh 2,500, receives KSh 4,800 and pays out KSh 3,100. What is the cash balance?', 'KSh 4,200', ['KSh 10,400', 'KSh 5,600', 'KSh 1,700'], '2,500 + 4,800 − 3,100 = 4,200.'],
    ['A learner gets KSh 600 pocket money and plans to spend KSh 450. How much can they save?', 'KSh 150', ['KSh 1,050', 'KSh 450', 'KSh 600'], '600 − 450 = 150.'],
    ['Which document does a seller give AFTER being paid?', 'A receipt', ['An invoice', 'A budget', 'A price list'], 'A receipt proves payment.'],
    ['Why is it important to keep accurate business records?', 'To know if the business is making a profit and to pay tax correctly', ['To confuse customers', 'To hide money from the owner', 'They are not important'], 'Records guide decisions.'],
    ['A family budget shows expenses greater than income. What is this called?', 'A deficit budget', ['A surplus budget', 'A balanced budget', 'A profit'], 'Spending more than you earn.'],
    ['Which is the BEST order of spending for a family with little money?', 'Needs such as food and rent first, then wants', ['Wants first, then needs', 'Only wants', 'Spend everything on luxuries'], 'Needs come first.'],
  ]);

  A('g8pts-market', [
    ['A farmer sells cabbages to a supermarket, which sells them to shoppers. Which channel is this?', 'Producer → retailer → consumer', ['Producer → consumer', 'Producer → wholesaler → retailer → consumer', 'Consumer → producer'], 'The supermarket is the retailer.'],
    ['Why might a producer use a wholesaler instead of selling to many small shops?', 'The wholesaler buys in bulk and distributes to retailers, saving time', ['Wholesalers always pay more than consumers', 'Retailers do not exist', 'It is required by law'], 'Wholesalers break bulk.'],
    ['A juice company changes its bottle design and runs radio adverts. Which TWO Ps of marketing are they working on?', 'Product and promotion', ['Price and place', 'Place and price', 'Price and product only'], 'Packaging is product; adverts are promotion.'],
    ['Why do some businesses sell online (e-commerce)?', 'To reach customers far away at any time', ['To avoid all customers', 'Because it needs no delivery at all', 'To stop advertising'], 'Online shops are open all day.'],
    ['Which is a DISADVANTAGE of too many middlemen in a channel?', 'The final price to the consumer becomes higher', ['Goods become cheaper', 'Goods reach consumers faster', 'Producers get higher prices'], 'Each middleman adds profit.'],
    ['Why is warehousing important in distribution?', 'It stores goods until they are needed, keeping supply steady', ['It destroys goods', 'It advertises goods', 'It sets prices'], 'Storage evens out supply.'],
  ]);

  /* ---------- Agriculture and Nutrition ---------- */
  A('g7agr-soil', [
    ['A farmer in a dry area digs small pits, fills them with manure and plants in them. What is the main purpose?', 'To collect and hold water and nutrients near the crop roots', ['To drain away all rainwater', 'To keep animals out', 'To make the soil salty'], 'These are zai pits.'],
    ['Why does burning plastics on a farm harm the soil?', 'Harmful chemicals and ash pollute the soil and air', ['It adds organic manure', 'It improves soil structure', 'It kills only weeds'], 'Plastics release toxins.'],
    ['How does mulching reduce soil erosion?', 'The cover protects the soil from raindrop splash and runoff', ['It removes the topsoil', 'It makes soil bare', 'It increases runoff'], 'Covered soil is protected.'],
    ['Which practice BOTH reduces soil pollution and improves fertility?', 'Using compost instead of too much chemical fertiliser', ['Burying plastic bags', 'Burning crop remains every season', 'Pouring used oil on the soil'], 'Compost is organic and safe.'],
    ['Why are tied ridges useful on gently sloping land in dry areas?', 'They trap rainwater so it soaks into the soil', ['They help water run off quickly', 'They stop crops from growing', 'They make the soil salty'], 'Cross-ties hold water in basins.'],
    ['Why should empty pesticide containers never be used to store drinking water?', 'Remaining chemicals can poison people', ['They are too small', 'They make water sweet', 'They are made of glass'], 'Pesticide residue is toxic.'],
  ]);

  A('g7agr-nutrients', [
    ['Why should vegetables be washed BEFORE cutting rather than after?', 'Washing cut pieces washes away water-soluble vitamins', ['Cut vegetables cannot be washed', 'It makes them sweeter', 'It adds vitamins'], 'Vitamin C and B dissolve in water.'],
    ['Why is overcooking sukuma wiki bad?', 'Heat destroys vitamins such as vitamin C', ['It adds too much protein', 'It makes them raw', 'It adds fibre'], 'Cook vegetables quickly.'],
    ['Which food group mainly builds the body?', 'Proteins, such as beans, eggs and fish', ['Carbohydrates, such as ugali', 'Fats and oils', 'Water'], 'Proteins build and repair tissues.'],
    ['Why should cooked food be covered?', 'To keep out dust and flies and protect nutrients from air', ['To make it cold faster', 'To add vitamins', 'To make it lose water'], 'Covering keeps food safe.'],
    ['Why is it better to cut vegetables into large pieces?', 'Less surface is exposed, so fewer nutrients are lost', ['They cook faster', 'They have more vitamins added', 'They become sweeter'], 'Small pieces lose more vitamins.'],
    ['Using the cooking water from vegetables in soup helps to…', 'keep the vitamins that dissolved into the water', ['remove all vitamins', 'add poison', 'make the soup salty'], 'Dissolved nutrients are not wasted.'],
  ]);

  A('g7agr-trees', [
    ['Why should tree seedlings be transplanted at the start of the rains?', 'They get enough water to establish their roots', ['They grow better in drought', 'Rain kills pests on them', 'Seedlings do not need water'], 'Moist soil helps roots grow.'],
    ['Why are seedlings hardened off before transplanting?', 'To prepare them for the harsher conditions in the field', ['To make them grow taller in the nursery', 'To kill weak seedlings', 'To make them flower'], 'Less shade and water toughens them.'],
    ['How does agroforestry help a farmer with little land?', 'The farmer gets trees and crops (or fodder) from the same land', ['It removes all crops', 'It needs more land', 'It reduces soil fertility'], 'Mixed use gives many products.'],
    ['How do trees help increase rainfall in an area?', 'They release water vapour into the air through their leaves', ['They block the clouds', 'They absorb all rain', 'They make the soil dry'], 'Transpiration adds moisture to the air.'],
    ['Why should a tree nursery be near a water source?', 'Seedlings need regular watering', ['To drown the seedlings', 'To attract animals', 'To keep it in the sun'], 'Frequent watering is needed.'],
    ['Which tree is planted along farm boundaries and provides timber?', 'Grevillea', ['Calliandra', 'Napier grass', 'Sukuma wiki'], 'Grevillea is a common boundary tree.'],
  ]);

  A('g7agr-crops', [
    ['Why is row planting better than broadcasting?', 'It gives correct spacing and makes weeding easier', ['It uses more seed', 'It is faster on all farms', 'It needs no tools'], 'Rows make management easier.'],
    ['Which crops are planted using vegetative materials?', 'Sweet potatoes (vines) and bananas (suckers)', ['Maize and beans', 'Sorghum and millet', 'Wheat and rice'], 'They are not grown from seed.'],
    ['Why is a fine tilth needed for small seeds like onions?', 'Small seeds need good soil contact to germinate', ['Small seeds grow in big clods', 'It stops the rain', 'It makes seeds float'], 'Fine soil helps germination.'],
    ['Why should weeds be removed early?', 'They compete with crops for water, nutrients and light', ['They help crops grow faster', 'They feed the crops', 'They are protected by law'], 'Weeds reduce yield.'],
    ['What is thinning?', 'Removing extra seedlings so the rest have enough space', ['Adding more seeds', 'Watering seedlings', 'Spraying pesticides'], 'Thinning reduces competition.'],
    ['Which is the correct order of seedbed preparation?', 'Clearing → primary cultivation → secondary cultivation', ['Secondary → clearing → primary', 'Planting → clearing → digging', 'Primary → planting → clearing'], 'Clear, dig, then break clods.'],
  ]);

  A('g7agr-animals', [
    ['Milk from one quarter of the udder shows clots in a strip cup. What does this suggest?', 'The cow may have mastitis in that quarter', ['The milk is extra rich', 'The cow is pregnant', 'The milk has too much water'], 'Clots are a sign of mastitis.'],
    ['Why should milk be milked into a seamless metal container rather than a plastic jerrycan?', 'Seamless metal is easy to clean and does not hide germs', ['Plastic makes milk sweeter', 'Metal makes the milk warm', 'Plastic containers are illegal'], 'Seams and scratches hold germs.'],
    ['Why should eggs be stored with the broad end up?', 'The air sac stays at the top, keeping the egg fresh longer', ['It looks nicer', 'It makes eggs hatch', 'It stops eggs breaking'], 'The yolk stays centred.'],
    ['Why is isolating a sick animal important?', 'It stops the disease spreading to healthy animals', ['It makes the animal heal faster on its own', 'It increases milk production', 'It is a punishment'], 'Isolation controls disease.'],
    ['Which disease can pass from cattle to people through unboiled milk?', 'Brucellosis (or tuberculosis)', ['Malaria', 'Cholera from rain', 'Rickets'], 'These are zoonotic diseases.'],
    ['Why should dung be removed from animal houses regularly?', 'Dung attracts flies and spreads disease', ['Dung keeps animals warm', 'Dung is food for animals', 'It increases milk'], 'Hygiene prevents disease.'],
  ]);

  A('g7agr-home', [
    ['A shirt loses colour onto a white cloth when tested. How should it be washed?', 'Separately and quickly in cool water, without soaking', ['With white clothes in hot water', 'Soaked overnight', 'Boiled'], 'It is not colour fast.'],
    ['Why is steaming a better way to cook vegetables than boiling them for long?', 'Fewer vitamins dissolve into water and are lost', ['It adds fat', 'It makes them raw', 'It uses more water'], 'Steaming conserves nutrients.'],
    ['Why must gloves and goggles be worn when making soap?', 'Caustic soda is corrosive and can burn skin and eyes', ['Soap is hot', 'Oil is poisonous', 'To keep the soap clean'], 'Sodium hydroxide burns.'],
    ['What is formed when oil reacts with caustic soda?', 'Soap', ['Salt and water', 'Sugar', 'Vinegar'], 'This reaction is saponification.'],
    ['Why does cooking food make it safer to eat?', 'Heat kills germs', ['It adds germs', 'It removes all nutrients', 'It makes food raw'], 'Cooking destroys many harmful microbes.'],
    ['Deep frying is a…', 'method of cooking in hot fat', ['moist-heat method', 'dry-heat method with no fat', 'way to preserve milk'], 'Food is covered in hot oil.'],
  ]);

  A('g7agr-value', [
    ['Why do farmers who turn tomatoes into sauce often earn more?', 'Processed goods last longer and sell at higher prices', ['Fresh tomatoes are illegal', 'Sauce needs no packaging', 'Tomatoes lose all value when processed'], 'Value addition increases income.'],
    ['Why must knitting be cast off at the end?', 'So that the loops do not unravel', ['To start the first row', 'To change colour', 'To make the work longer'], 'Casting off locks the stitches.'],
    ['A family in a town has no land. Which way of growing vegetables suits them?', 'A framed suspended garden', ['A large maize plantation', 'Broadcasting on a big field', 'Terracing a hillside'], 'It uses small spaces.'],
    ['Which shows value addition to milk?', 'Making yoghurt', ['Selling raw milk', 'Pouring milk away', 'Drinking it fresh'], 'Processing adds value.'],
    ['What is stocking stitch made of?', 'Alternating rows of plain (knit) and purl stitches', ['Only purl rows', 'Only plain rows', 'Running stitches'], 'Knit one row, purl the next.'],
    ['Why is a framed garden easy to water and weed?', 'It is raised and small, so it is easy to reach', ['It has no soil', 'Weeds never grow', 'It is watered by machines only'], 'Raised beds save effort.'],
  ]);

  A('g8agr-conserve', [
    ['Which type of erosion forms deep channels that cannot be crossed by a plough?', 'Gully erosion', ['Splash erosion', 'Sheet erosion', 'Wind erosion only'], 'Gullies are the most advanced stage.'],
    ['Why are terraces built on steep slopes?', 'They slow down runoff and hold the soil', ['They increase runoff', 'They make the slope steeper', 'They remove topsoil'], 'Terraces break the slope.'],
    ['Why is contour ploughing better than ploughing up and down a slope?', 'Furrows across the slope stop water running downhill fast', ['It is faster on flat land', 'It removes topsoil', 'It drains water away quickly'], 'Ridges along contours trap water.'],
    ['Gabions are used to…', 'control gully erosion with wire baskets of stones', ['store rainwater on roofs', 'feed animals', 'plant trees'], 'They slow water in gullies.'],
    ['A roof is 10 m by 6 m. If 50 mm of rain falls, about how many litres can be collected?', '3,000 litres', ['300 litres', '30,000 litres', '60 litres'], '60 m² × 0.05 m = 3 m³ = 3,000 L.'],
    ['Why does overgrazing cause soil erosion?', 'It removes the plant cover that protects the soil', ['It adds manure', 'It plants grass', 'It builds terraces'], 'Bare soil erodes easily.'],
  ]);

  A('g8agr-garden', [
    ['A farmer sees ladybirds on her kales covered in aphids. What should she do?', 'Leave them, because ladybirds eat aphids', ['Spray to kill the ladybirds', 'Uproot the kales', 'Add more aphids'], 'This is biological control.'],
    ['Why does crop rotation help to control pests and diseases?', 'Pests that attack one crop lose their food when a different crop is grown', ['It feeds the pests', 'It makes soil sick', 'It removes all crops'], 'Breaking the life cycle controls pests.'],
    ['Which control method should be used LAST in integrated pest management?', 'Chemical pesticides', ['Crop rotation', 'Hand-picking', 'Natural enemies'], 'Chemicals only when needed.'],
    ['Why is a keyhole garden useful in dry areas?', 'Its central compost basket keeps the soil moist and fertile', ['It needs a lot of water', 'It has no soil', 'It attracts pests'], 'Waste water and compost feed it.'],
    ['Late blight spreads fast in wet, cool weather because it is caused by a…', 'fungus', ['virus spread by birds', 'mole', 'weevil'], 'Fungi like damp conditions.'],
    ['Why should a kitchen garden be near the house?', 'It is easy to care for, water and protect', ['To attract wild animals', 'To make it far from water', 'So that nobody sees it'], 'Closeness saves time.'],
  ]);

  A('g8agr-poultry', [
    ['Why is a fold moved to fresh ground every few days?', 'Birds get fresh grass and droppings do not build up in one place', ['To make the birds tired', 'To confuse predators', 'To stop egg laying'], 'Moving reduces disease and spreads manure.'],
    ['A farmer keeps 50 layers, each eating 120 g of feed a day. How much feed is needed per day?', '6 kg', ['600 g', '60 kg', '1.2 kg'], '50 × 120 g = 6,000 g = 6 kg.'],
    ['Which feed should be given to chicks aged 0–8 weeks?', 'Chick mash', ['Layers mash', 'Growers mash', 'Broiler finisher'], 'Chicks need chick mash.'],
    ['Why are broilers kept for only about 6 weeks?', 'They are bred to reach market weight quickly for meat', ['They stop laying eggs', 'They die after 6 weeks', 'They cannot eat after 6 weeks'], 'Broilers grow fast.'],
    ['Which breed is kept mainly for eggs?', 'Isa Brown (layer)', ['Broiler', 'Turkey', 'Duck'], 'Layers are bred for eggs.'],
    ['Why is clean water important for poultry?', 'Dirty water spreads diseases such as coccidiosis', ['Birds do not drink water', 'Water makes eggs smaller', 'Clean water attracts predators'], 'Hygiene prevents disease.'],
  ]);

  A('g8agr-products', [
    ['Why does salting fish preserve it?', 'Salt draws water out, and germs cannot grow without water', ['Salt adds water', 'Salt feeds germs', 'Salt makes it rot faster'], 'Dehydration stops germ growth.'],
    ['Why is pasteurised milk safer than raw milk?', 'Heating kills harmful germs', ['It has added germs', 'It is colder', 'It contains more water'], 'Pasteurisation kills pathogens.'],
    ['Which TWO methods both work by removing water from food?', 'Drying and salting', ['Freezing and boiling', 'Fermentation and cooling', 'Canning and freezing'], 'Germs need water.'],
    ['Why do fermented milk products like mursik keep longer than fresh milk?', 'Good bacteria make the milk sour so harmful germs cannot grow easily', ['They are frozen', 'They are salted', 'They are dried'], 'Acidity preserves the milk.'],
    ['Why should hides be salted or dried soon after slaughter?', 'To stop them rotting before they are tanned', ['To make them softer to eat', 'To change their colour', 'To make them heavier'], 'Preservation prevents decay.'],
    ['Why does a fridge NOT keep meat fresh forever?', 'Cold only slows germs; it does not kill them all', ['Cold kills all germs', 'Fridges add germs', 'Meat dries completely'], 'Germs still grow slowly.'],
  ]);

  A('g8agr-meal', [
    ['Which meal is BALANCED?', 'Rice, beans, cabbage and an orange', ['Ugali and potatoes', 'Bread and tea only', 'Chips and soda'], 'It has energy, body-building and protective foods.'],
    ['A child has swollen legs and a pot belly. Which nutrient is most likely lacking?', 'Protein (kwashiorkor)', ['Vitamin C', 'Carbohydrates only', 'Water'], 'Kwashiorkor is protein deficiency.'],
    ['Bleeding gums are a sign of lack of…', 'vitamin C (scurvy)', ['vitamin D', 'protein', 'iron'], 'Fruits prevent scurvy.'],
    ['Why does a manual worker need more energy-giving food than an office worker?', 'Physical work uses more energy', ['Office work uses more energy', 'Manual workers sleep more', 'Energy foods are cheaper'], 'Activity level affects needs.'],
    ['Soft, bent bones in children are caused by lack of…', 'vitamin D and calcium (rickets)', ['vitamin C', 'protein', 'fats'], 'Rickets affects bones.'],
    ['Why should a kitchen be cleaned from the cleanest to the dirtiest areas?', 'So that dirt is not spread to clean surfaces', ['It is faster to clean dirty areas first', 'Dirt helps cleaning', 'It does not matter'], 'Work from clean to dirty.'],
  ]);

  A('g8agr-skills', [
    ['Which stitch would you use to hold two pieces of fabric together for a short time before machine sewing?', 'Tacking', ['Back stitch', 'Blanket stitch', 'Hemming'], 'Tacking is temporary.'],
    ['Why is back stitch used for seams that must be strong?', 'Each stitch overlaps the last, like machine stitching', ['It is the fastest stitch', 'It is temporary', 'It is only decorative'], 'Overlapping makes it strong.'],
    ['Why does an inverted-bottle waterer keep water clean?', 'Birds can only drink from the small tray and cannot step in the water supply', ['It is open to dust', 'It mixes feed and water', 'It has no water'], 'The covered supply stays clean.'],
    ['A farmer wants to know tomorrow\'s rainfall before spraying. Which ICT service helps?', 'An SMS or app weather forecast', ['A knitting needle', 'A thimble', 'A tracing wheel'], 'Weather information guides farm work.'],
    ['Why is hemming done on the edge of a table mat?', 'To stop the raw edge from fraying', ['To join two mats', 'To decorate the centre', 'To tack temporarily'], 'Hems finish edges.'],
    ['How does mobile money help a farmer selling milk to a cooperative?', 'Payments arrive quickly and safely without carrying cash', ['It feeds the cows', 'It milks the cows', 'It stores milk'], 'Mobile money saves time and reduces theft.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
