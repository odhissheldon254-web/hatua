/* Hard (challenge) questions for Integrated Science topics and Maths constructions that had none (v10).
   Rows: [question, right answer, [3 wrong answers], why]. */
(function (G) {
  'use strict';
  const A = G.H.addHardRows;

  /* ---------- Mathematics ---------- */
  A('g7-constructions', [
    ['To construct an angle of 30°, which steps are correct?', 'Construct 60°, then bisect it', ['Construct 90°, then bisect it', 'Construct 45°, then double it', 'Measure 30° with a protractor only'], '60° ÷ 2 = 30°.'],
    ['To construct an angle of 45°, which steps are correct?', 'Construct 90°, then bisect it', ['Construct 60°, then bisect it', 'Construct 30° and add 10°', 'Bisect 120°'], '90° ÷ 2 = 45°.'],
    ['How can 120° be constructed with only a ruler and compasses?', 'Step off two 60° arcs from the same point (60° + 60°)', ['Bisect 60°', 'Bisect 90°', 'It cannot be constructed'], 'Two equilateral-triangle angles make 120°.'],
    ['Why does the 60° construction work?', 'Equal radii make an equilateral triangle, whose angles are all 60°', ['A compass always draws 60°', 'All triangles have 60° angles', 'The ruler is 60 cm long'], 'All three sides are the same radius.'],
    ['How can an angle of 75° be constructed?', 'Construct 60° and 90°, then bisect the angle between them', ['Bisect 90° twice', 'Construct 45° and add 25°', 'Bisect 120° twice'], '60° + (30° ÷ 2) = 75°.'],
    ['Why must the compass width stay the same when constructing a 60° angle?', 'The two radii must be equal to form an equilateral triangle', ['To draw a circle', 'To measure 60 mm', 'It does not matter'], 'Changing it breaks the triangle.'],
  ]);

  A('g8-constructions', [
    ['What is the interior angle of a regular hexagon?', '120°', ['108°', '135°', '60°'], '(6 − 2) × 180 ÷ 6 = 120°.'],
    ['What is the interior angle of a regular pentagon?', '108°', ['120°', '72°', '90°'], '(5 − 2) × 180 ÷ 5 = 108°.'],
    ['What is the interior angle of a regular octagon?', '135°', ['120°', '144°', '45°'], '(8 − 2) × 180 ÷ 8 = 135°.'],
    ['A line AB is to be divided in the ratio 3 : 4. How many equal steps are marked on the slanting line?', '7', ['3', '4', '12'], '3 + 4 = 7 steps.'],
    ['Every point on the perpendicular bisector of AB is…', 'the same distance from A and from B', ['closer to A', 'on the line AB', 'twice as far from B'], 'This is why the construction works.'],
    ['Why must the compass radius be MORE than half of AB when bisecting AB?', 'So that the arcs from A and B cross each other', ['So that the line is longer', 'To draw a circle around AB', 'It must be less than half'], 'Smaller arcs would not meet.'],
  ]);

  /* ---------- Integrated Science ---------- */
  A('g7s-intro', [
    ['A scientist notices that plants near a factory have yellow leaves. What should she do NEXT in a scientific investigation?', 'Make a hypothesis and test it with an experiment', ['Publish the answer at once', 'Ignore the observation', 'Cut down all the plants'], 'Science tests ideas with evidence.'],
    ['Which question would a CHEMIST most likely study?', 'Why does iron rust?', ['How do lungs work?', 'How fast does a ball roll?', 'How many legs does an insect have?'], 'Chemistry studies substances and reactions.'],
    ['Which question would a PHYSICIST most likely study?', 'How does electricity flow in a circuit?', ['What do cows eat?', 'Why does milk go sour?', 'How do plants make food?'], 'Physics studies matter, force and energy.'],
    ['Why must an experiment be repeated several times?', 'To make sure the results are reliable', ['To make it longer', 'To change the answer', 'To use more chemicals'], 'Repeating checks for errors.'],
    ['Which career mainly uses BIOLOGY?', 'Doctor', ['Electrician', 'Pilot', 'Petroleum engineer'], 'Doctors study the human body.'],
    ['A learner tests whether plants grow better with fertiliser. Which must be kept the SAME for both plants?', 'Water, light and type of plant', ['The amount of fertiliser', 'Nothing at all', 'The results'], 'Only the factor tested should change.'],
  ]);

  A('g7s-safety', [
    ['A bottle has a flame symbol. Where should it be kept during an experiment?', 'Away from Bunsen burners and open flames', ['Next to the burner', 'In direct sunlight', 'In a warm oven'], 'Flammable substances catch fire easily.'],
    ['Why should you never point a test tube that is being heated towards anyone?', 'The contents may boil over or spit out and burn them', ['It cools faster', 'It makes the reaction faster', 'The glass changes colour'], 'Hot liquids can shoot out.'],
    ['Why should you add acid to water and not water to concentrated acid?', 'Adding water to acid can produce heat that makes it spit dangerously', ['Water is more dangerous than acid', 'Acid floats on water', 'It does not matter'], 'Always add acid to water.'],
    ['A learner smells a gas by putting their nose over the test tube. What is the correct method?', 'Waft the gas gently towards the nose with the hand', ['Breathe in deeply over the tube', 'Taste it instead', 'Put the tube in the mouth'], 'Wafting reduces the amount inhaled.'],
    ['A hazard symbol shows a hand and a surface being eaten away. What does it mean?', 'Corrosive', ['Flammable', 'Toxic', 'Explosive'], 'Corrosives destroy skin and metals.'],
    ['Why should long hair be tied back in the laboratory?', 'It could catch fire from a Bunsen burner', ['It makes experiments faster', 'It keeps chemicals clean', 'It is only for neatness'], 'Hair is flammable.'],
  ]);

  A('g7s-mixtures', [
    ['How would you separate salt from salt water?', 'Evaporation', ['Filtration', 'Decanting', 'Using a magnet'], 'Water evaporates, leaving salt.'],
    ['How would you separate iron filings from sulphur powder?', 'Using a magnet', ['Filtration', 'Evaporation', 'Sieving water'], 'Iron is magnetic; sulphur is not.'],
    ['How would you separate sand from water?', 'Filtration (or decanting)', ['Evaporation only', 'Using a magnet', 'Distillation of sand'], 'Sand is insoluble and stays on the filter paper.'],
    ['Which method separates the different coloured dyes in ink?', 'Chromatography', ['Filtration', 'Using a magnet', 'Sieving'], 'Dyes travel at different speeds on paper.'],
    ['Why is air called a mixture and not a compound?', 'Its gases are mixed but not chemically joined', ['It is made of one element', 'It cannot be separated', 'It has fixed proportions by chemical bonds'], 'Air\'s gases keep their own properties.'],
    ['How would you get pure water from salty water?', 'Distillation', ['Filtration', 'Using a magnet', 'Decanting'], 'Steam is cooled and collected as pure water.'],
  ]);

  A('g7s-acids', [
    ['A solution turns blue litmus red and leaves red litmus red. What is it?', 'An acid', ['A base', 'Neutral', 'Pure water'], 'Acids turn blue litmus red.'],
    ['A solution turns red litmus blue. What is it?', 'A base', ['An acid', 'Neutral', 'Lemon juice'], 'Bases turn red litmus blue.'],
    ['A solution leaves blue litmus blue and red litmus red. What is it?', 'Neutral', ['An acid', 'A base', 'Vinegar'], 'Neutral substances do not change litmus.'],
    ['Why is applying baking soda (a base) helpful on a bee sting?', 'It neutralises the acid in the sting', ['It adds more acid', 'It kills the bee', 'It is an indicator'], 'A base cancels an acid.'],
    ['Which plant extract can be used as an indicator at home?', 'Red cabbage or flower petals', ['Sugar', 'Salt', 'Maize flour'], 'Coloured plant extracts change colour.'],
    ['Why should learners never taste substances to find out if they are acids?', 'Many substances in the laboratory are poisonous or corrosive', ['Acids are always sweet', 'Bases taste of nothing', 'Tasting is the best test'], 'Use indicators instead.'],
  ]);

  A('g7s-repro', [
    ['Where does fertilisation take place in the human female?', 'In the oviduct (fallopian tube)', ['In the ovary', 'In the uterus wall only', 'In the vagina'], 'The egg meets the sperm in the oviduct.'],
    ['Which organ produces BOTH egg cells and female hormones?', 'The ovary', ['The uterus', 'The oviduct', 'The cervix'], 'Ovaries make ova and hormones.'],
    ['Which organ produces sperm cells and the male hormone?', 'The testis', ['The urethra', 'The penis', 'The sperm duct'], 'Testes make sperm.'],
    ['Which change happens in BOTH boys and girls at puberty?', 'Growth of hair in the armpits and pubic area', ['Breasts develop', 'The voice deepens in girls', 'Menstruation in boys'], 'Some changes are common to both.'],
    ['Why is the uterus wall thick and rich in blood vessels?', 'To receive and nourish a developing embryo', ['To produce eggs', 'To carry urine', 'To make sperm'], 'Implantation happens there.'],
    ['Why is personal hygiene especially important during puberty?', 'Sweat glands become more active and body odour increases', ['The body stops sweating', 'Germs disappear', 'Bathing is harmful'], 'Good hygiene prevents odour and infection.'],
  ]);

  A('g7s-excretion', [
    ['On a hot day, a person sweats more and produces less urine. Why?', 'The body loses more water as sweat, so the kidneys save water', ['The kidneys stop working', 'Sweat glands stop', 'The body gains water'], 'The body balances water loss.'],
    ['Which waste is removed by BOTH the skin and the kidneys?', 'Excess salts and water', ['Carbon dioxide only', 'Undigested food', 'Oxygen'], 'Sweat and urine both contain salts and water.'],
    ['Why are the lungs called excretory organs?', 'They remove carbon dioxide made by the body\'s cells', ['They remove urine', 'They digest food', 'They make sweat'], 'CO₂ is a waste of respiration.'],
    ['Why is passing out faeces NOT called excretion?', 'Faeces is undigested food that was never made by body cells', ['It is excretion by the kidneys', 'It is made by the lungs', 'It contains urea'], 'Excretion removes wastes made by cells.'],
    ['Why should a person drink plenty of clean water every day?', 'To help the kidneys remove wastes and prevent kidney stones', ['To stop sweating', 'To make urine thick', 'To harm the kidneys'], 'Water helps flush out wastes.'],
    ['Why does sweating cool the body?', 'Sweat takes heat from the skin as it evaporates', ['Sweat is cold water from outside', 'It stops blood flow', 'It adds heat'], 'Evaporation needs heat.'],
  ]);

  A('g7s-electric', [
    ['A bulb does not light even though the battery is new. What is the MOST likely cause?', 'The circuit is not complete (a loose or broken wire)', ['The battery is too new', 'The switch is closed', 'The wires are too short'], 'Current flows only in a closed circuit.'],
    ['Which source of electricity used in Kenya is BOTH renewable and comes from underground heat?', 'Geothermal', ['Diesel', 'Coal', 'Nuclear'], 'Olkaria uses steam from hot rocks.'],
    ['Which material would you use to join a bulb to a cell so it lights?', 'Copper wire', ['Plastic straw', 'Rubber band', 'Dry wood'], 'Copper is a conductor.'],
    ['Why are electric wires covered with plastic?', 'Plastic is an insulator that prevents shocks', ['Plastic conducts electricity well', 'To make them heavier', 'To make the current faster'], 'Insulation keeps us safe.'],
    ['Why is solar power a good choice for remote areas in Kenya?', 'There is plenty of sunshine and no need for power lines', ['It works only at night', 'It needs diesel', 'It cannot be stored'], 'Solar is renewable and local.'],
    ['Which is a disadvantage of hydro-electric power?', 'Output falls during droughts when river levels drop', ['It pollutes the air with smoke', 'It runs out like oil', 'It needs uranium'], 'Dams need water.'],
  ]);

  A('g7s-magnets', [
    ['Two bar magnets repel each other. What can you say about the poles facing each other?', 'They are like poles (N–N or S–S)', ['They are unlike poles', 'One is not a magnet', 'They are both iron'], 'Like poles repel.'],
    ['An iron bar is attracted by BOTH ends of a magnet. What does this show?', 'The iron bar is magnetic but not a magnet', ['It is a magnet', 'It is copper', 'It is plastic'], 'Only repulsion proves magnetism.'],
    ['Why is repulsion the only sure test for a magnet?', 'Magnets and plain magnetic materials are both attracted, but only two magnets can repel', ['Attraction never happens', 'All metals repel', 'Magnets do not attract iron'], 'Repulsion needs two magnets.'],
    ['Which of these would a magnet pick up?', 'A steel paper clip', ['A copper coin', 'An aluminium can', 'A plastic ruler'], 'Steel contains iron.'],
    ['How does a compass help a traveller?', 'Its needle points north–south, showing direction', ['It measures distance', 'It shows temperature', 'It lights the way'], 'A compass needle is a magnet.'],
    ['Where are iron filings MOST concentrated around a bar magnet?', 'At the poles', ['At the middle', 'Evenly everywhere', 'Nowhere'], 'Magnetic strength is greatest at the poles.'],
  ]);

  A('g8s-elements', [
    ['Water is made of hydrogen and oxygen, but it puts out fire while hydrogen burns and oxygen helps burning. What does this show?', 'A compound has different properties from the elements that made it', ['Water is an element', 'Hydrogen and oxygen are compounds', 'Water is a mixture'], 'Chemical combination makes a new substance.'],
    ['How is a compound different from a mixture?', 'A compound is chemically joined in fixed proportions; a mixture is not', ['A mixture is always a gas', 'A compound can be separated with a magnet', 'There is no difference'], 'Compounds need chemical reactions to separate.'],
    ['Which is an element?', 'Copper', ['Water', 'Salt', 'Air'], 'Copper has only one kind of atom.'],
    ['Which is a compound?', 'Carbon dioxide', ['Oxygen', 'Iron', 'Air'], 'It is carbon and oxygen chemically joined.'],
    ['Table salt (sodium chloride) is made of which elements?', 'Sodium and chlorine', ['Sodium and oxygen', 'Carbon and chlorine', 'Hydrogen and oxygen'], 'NaCl.'],
    ['Why can an element NOT be split into simpler substances by chemical means?', 'It is made of only one kind of atom', ['It is a mixture', 'It is too hard', 'It is always a gas'], 'Elements are the simplest substances.'],
  ]);

  A('g8s-changes', [
    ['Which is a chemical change?', 'Burning charcoal', ['Melting wax', 'Dissolving sugar', 'Boiling water'], 'Burning makes new substances (ash, gases).'],
    ['Which is a physical change?', 'Ice melting into water', ['Milk turning sour', 'Iron rusting', 'Cooking an egg'], 'No new substance is formed.'],
    ['Why is cooking an egg a chemical change?', 'New substances form and it cannot be reversed', ['It can be uncooked easily', 'Only the shape changes', 'No heat is used'], 'The egg proteins change permanently.'],
    ['A candle burns. Which TWO changes take place?', 'The wax melts (physical) and burns (chemical)', ['Only a physical change', 'Only a chemical change', 'No change'], 'Both happen at the same time.'],
    ['Which sign shows that a chemical change has happened?', 'A new colour, gas or smell is produced', ['The substance changes shape only', 'It is cut into pieces', 'It is poured into a cup'], 'New substances have new properties.'],
    ['Why is rusting harmful?', 'It weakens iron objects such as roofs, bridges and tools', ['It makes iron stronger', 'It is easily reversed', 'It turns iron into gold'], 'Rust flakes away.'],
  ]);

  A('g8s-fire', [
    ['Clearing a strip of dry grass ahead of a bush fire puts it out by…', 'starving it of fuel', ['cooling it', 'smothering it', 'adding oxygen'], 'No fuel, no fire.'],
    ['Throwing a damp sack over a small fire works by…', 'smothering it (cutting off oxygen)', ['adding fuel', 'adding heat', 'starving it'], 'Oxygen is removed.'],
    ['Pouring water on burning wood works mainly by…', 'cooling it (removing heat)', ['adding fuel', 'adding oxygen', 'starving it of air only'], 'Water absorbs heat.'],
    ['Why must water never be used on a class B fire?', 'Burning liquids float on water and the fire spreads', ['Water makes the fire smaller always', 'Water is too expensive', 'Class B fires are wood'], 'Use foam, CO₂ or powder.'],
    ['Which class of fire is burning cooking gas (LPG)?', 'Class C', ['Class A', 'Class B', 'Class D'], 'Class C is gases.'],
    ['Why is CO₂ used for electrical fires?', 'It does not conduct electricity and smothers the fire', ['It adds oxygen', 'It is a liquid', 'It cools by conducting current'], 'It leaves no residue.'],
  ]);

  A('g8s-repro', [
    ['Why do the mother\'s and the foetus\'s blood not mix in the placenta?', 'The placenta keeps them apart; food, oxygen and wastes pass across thin walls', ['They mix completely', 'The foetus has no blood', 'The placenta has no blood'], 'Keeping the bloods apart protects the foetus from the mother\'s higher blood pressure and different blood group.'],
    ['Why is alcohol during pregnancy dangerous for the baby?', 'It passes through the placenta and can damage the developing baby', ['It cannot reach the baby', 'It helps the baby grow', 'It strengthens bones'], 'The placenta does not block alcohol.'],
    ['A woman\'s cycle is 28 days and her period started on day 1. Around which day is ovulation?', 'Day 14', ['Day 1', 'Day 28', 'Day 7'], 'About 14 days before the next period.'],
    ['How do fraternal twins differ from identical twins?', 'Fraternal twins come from two eggs and may be of different sexes', ['Fraternal twins come from one egg', 'Identical twins can be different sexes', 'There is no difference'], 'Two eggs, two sperms.'],
    ['Which shows the correct order of events?', 'Ovulation → fertilisation → implantation → development of foetus → birth', ['Implantation → ovulation → fertilisation', 'Birth → fertilisation → ovulation', 'Fertilisation → ovulation → birth'], 'The egg is released first.'],
    ['What is the role of the amniotic fluid?', 'It cushions the foetus from knocks and keeps its temperature steady', ['It carries oxygen to the foetus', 'It digests food', 'It removes urine'], 'It is a shock absorber.'],
  ]);

  A('g8s-energy', [
    ['What energy change happens in a torch with dry cells?', 'Chemical → electrical → light and heat', ['Light → chemical', 'Heat → sound', 'Sound → electrical'], 'The cell supplies electrical energy to the bulb.'],
    ['What energy change happens when a person rides a bicycle uphill?', 'Chemical (food) → kinetic → potential', ['Potential → chemical', 'Light → sound', 'Electrical → chemical'], 'Food energy powers movement and height gain.'],
    ['A stone held up high has which form of energy?', 'Potential energy', ['Kinetic energy', 'Sound energy', 'Light energy'], 'Stored because of height.'],
    ['What energy change happens in a microphone?', 'Sound → electrical', ['Electrical → sound', 'Light → heat', 'Chemical → light'], 'A speaker does the reverse.'],
    ['An electric bulb gets hot. What does this show?', 'Some electrical energy is changed into heat, not only light', ['Energy is destroyed', 'The bulb makes new energy', 'Heat changes into electricity'], 'Energy changes form; some is "wasted" as heat.'],
    ['Which statement is the law of conservation of energy?', 'Energy cannot be created or destroyed, only changed from one form to another', ['Energy is always lost', 'Energy can be made from nothing', 'Energy only exists as heat'], 'Total energy stays the same.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
