/* More questions for Social Studies topics (v9): each topic now has at least 16 different questions,
   so retries of an assessment get new questions. Rows: [question, right answer, [3 wrong answers], why]. */
(function (G) {
  'use strict';
  const A = G.H.addBankRows;

  A('g7sst-self', [
    ['Which is an example of an ability you can learn and improve with practice?', 'Using a computer', ['Your height', 'Your eye colour', 'Your date of birth'], 'Abilities grow with practice; physical features do not.'],
    ['Things you enjoy doing and like to learn more about are your…', 'interests', ['weaknesses', 'values', 'fears'], 'Interests are what attract you.'],
    ['Writing down your thoughts and feelings every day to understand yourself is called…', 'keeping a journal', ['gossiping', 'copying', 'daydreaming'], 'A journal helps you reflect.'],
    ['A learner who enjoys experiments and solving maths problems may best suit which Senior School pathway?', 'STEM', ['Arts and Sports Science', 'Social Sciences only', 'None of them'], 'STEM = Science, Technology, Engineering and Mathematics.'],
    ['Which is a weakness a learner can work on?', 'Arriving late for lessons', ['Being kind to others', 'Singing well', 'Running fast'], 'Weaknesses are areas that need improvement.'],
    ['Collecting plastic waste in the village and selling it for recycling is a social enterprise because it…', 'solves a community problem and earns money', ['only harms the environment', 'is done for fun only', 'is against the law'], 'Social enterprises help the community and may make money.'],
    ['Who can best guide a learner in discovering their career interests?', 'Parents, teachers and mentors', ['Strangers online', 'Nobody at all', 'Only classmates who copy them'], 'Trusted adults give good advice.'],
    ['Joining clubs and trying new activities in school helps a learner to…', 'discover hidden talents', ['avoid making friends', 'lose interest in school', 'waste time only'], 'Trying new things shows what you are good at.'],
  ]);

  A('g7sst-origin', [
    ['Which holy books teach that God created human beings?', 'The Bible and the Qur\'an', ['Newspapers', 'Atlases', 'Dictionaries'], 'Creation theory is a religious explanation.'],
    ['In which year did Charles Darwin put forward the theory of evolution?', '1859', ['1963', '1807', '2010'], 'Darwin published his ideas in 1859.'],
    ['The theory that human beings developed slowly over millions of years from earlier forms is…', 'the evolution theory', ['the creation theory', 'the mythical theory', 'the barter theory'], 'Evolution means slow change over time.'],
    ['Olorgesailie, a stone-age site, is found in which country?', 'Kenya', ['Tanzania', 'Ethiopia', 'Egypt'], 'Olorgesailie is in Kajiado County, Kenya.'],
    ['Koobi Fora, a famous fossil site, is near which lake?', 'Lake Turkana', ['Lake Victoria', 'Lake Naivasha', 'Lake Tanganyika'], 'Koobi Fora lies on the eastern shore of Lake Turkana.'],
    ['Stories handed down in a community to explain where its people came from are…', 'myths', ['fossils', 'newspapers', 'scientific experiments'], 'Mythical theories come from community stories.'],
    ['Preserved remains of living things from long ago, found in rocks, are called…', 'fossils', ['minerals', 'myths', 'monuments'], 'Fossils tell us about early life.'],
    ['Which of these is NOT a fossil site in Kenya?', 'Olduvai Gorge', ['Koobi Fora', 'Rusinga Island', 'Kariandusi'], 'Olduvai Gorge is in Tanzania.'],
  ]);

  A('g7sst-civil', [
    ['What is a civilisation?', 'An advanced way of life with government, cities, writing and trade', ['A small family farm', 'A kind of wild animal', 'A desert'], 'Civilisations are organised societies.'],
    ['The Great Pyramid is found at…', 'Giza', ['Timbuktu', 'Axum', 'Mombasa'], 'The Great Pyramid of Giza is in Egypt.'],
    ['The fertile soil left behind by the Nile floods is called…', 'silt', ['sand', 'rock', 'salt'], 'Silt made Egyptian farming possible.'],
    ['How many days did the ancient Egyptian calendar have?', '365', ['300', '360', '400'], 'They made a 365-day calendar.'],
    ['Papyrus, used for writing, was made from…', 'a reed plant growing along the Nile', ['clay', 'animal bones', 'iron'], 'Papyrus reeds grew on the river banks.'],
    ['Which is a lesson Kenya can learn from ancient Egypt?', 'Using rivers for irrigation', ['Burying kings in pyramids', 'Writing only in pictures', 'Ignoring record keeping'], 'Irrigation helps food production.'],
    ['Besides farming, ancient Egyptians made progress in…', 'medicine and mathematics', ['computers', 'aeroplanes', 'mobile phones'], 'They studied medicine and maths.'],
    ['In which continent is ancient Egypt?', 'Africa', ['Asia', 'Europe', 'South America'], 'Egypt is in North Africa.'],
  ]);

  A('g7sst-slavery', [
    ['In which year did Britain abolish slavery in its empire?', '1833', ['1807', '1873', '1963'], 'The slave trade ended in 1807; slavery itself in 1833.'],
    ['The Zanzibar slave market was closed in…', '1873', ['1807', '1833', '1920'], 'The Zanzibar market closed in 1873.'],
    ['Moving people by force or deceit in order to exploit them is…', 'human trafficking', ['migration for work', 'tourism', 'trade in goods'], 'Trafficking is a modern form of slavery.'],
    ['Slavery means a person is…', 'owned by another and forced to work without pay or freedom', ['paid a fair salary', 'free to choose their work', 'on holiday'], 'Slaves have no freedom.'],
    ['Forcing a girl to marry against her will is a form of…', 'servitude', ['education', 'freedom', 'citizenship'], 'Forced marriage is listed as servitude.'],
    ['The slave trade that took Africans across the ocean to the Americas was the…', 'trans-Atlantic slave trade', ['trans-Saharan trade', 'barter trade', 'Indian Ocean fishing'], 'It crossed the Atlantic Ocean.'],
    ['Which is the best way to end child labour?', 'Making sure all children go to school', ['Paying children less', 'Hiding working children', 'Making children work at night'], 'Education keeps children safe from exploitation.'],
    ['A job offer abroad that asks you to hand over your passport and pay large fees may be a sign of…', 'human trafficking', ['a good scholarship', 'a fair job', 'a school trip'], 'Traffickers take documents to control people.'],
  ]);

  A('g7sst-trade', [
    ['Anything accepted in payment for goods and services is a…', 'medium of exchange', ['barter', 'market', 'shop'], 'Money is the main medium of exchange today.'],
    ['Money that is easy to carry is said to be…', 'portable', ['divisible', 'scarce', 'durable'], 'Portable means easy to carry.'],
    ['Money that can be split into smaller units is…', 'divisible', ['portable', 'durable', 'forged'], 'A 100-shilling note can be changed into coins.'],
    ['Money that lasts a long time without getting spoilt is…', 'durable', ['divisible', 'portable', 'acceptable'], 'Durable means long-lasting.'],
    ['Which is an example of mobile money in Kenya?', 'M-Pesa', ['Cowrie shells', 'Barter', 'Salt'], 'M-Pesa sends money by phone.'],
    ['Why must money be hard to forge?', 'So that people cannot make fake money', ['So that it is heavy', 'So that it rots', 'So that it is cheap'], 'Fake money would lose its value.'],
    ['Which was a problem of barter trade?', 'Some goods went bad before they were exchanged', ['It used coins', 'It needed a bank', 'It used mobile phones'], 'Perishable goods such as milk spoil.'],
    ['Which is an advantage of mobile money?', 'Money can be sent quickly over long distances', ['It needs a double coincidence of wants', 'It can rot', 'It is too heavy to carry'], 'Mobile money is fast and safe.'],
  ]);

  A('g7sst-diversity', [
    ['About how many ethnic communities does Kenya have?', 'More than 40', ['Exactly 5', 'About 10', 'Only 2'], 'Kenya has over 40 ethnic communities.'],
    ['Words spoken to make people hate a group because of their tribe or religion are…', 'hate speech', ['dialogue', 'empathy', 'tolerance'], 'Hate speech threatens peace.'],
    ['Treating a person unfairly because of their tribe, gender or disability is…', 'discrimination', ['respect', 'cooperation', 'empathy'], 'Discrimination is unfair treatment.'],
    ['Which activity brings people of different communities together?', 'Cultural festivals and sports', ['Spreading rumours', 'Tribalism', 'Grabbing land'], 'Shared activities build friendship.'],
    ['Favouring people only from your own ethnic group is…', 'tribalism', ['patriotism', 'tolerance', 'unity'], 'Tribalism divides the nation.'],
    ['What does NCIC stand for?', 'National Cohesion and Integration Commission', ['National Council of Independent Clubs', 'New County Information Centre', 'National Cattle and Irrigation Company'], 'NCIC promotes unity in Kenya.'],
    ['Talking calmly to solve a disagreement is called…', 'dialogue', ['fighting', 'gossip', 'revenge'], 'Dialogue promotes peace.'],
    ['Which is a way to show respect for diversity in class?', 'Listening to classmates whose views differ from yours', ['Laughing at other languages', 'Excluding new learners', 'Calling others names'], 'Respect means valuing differences.'],
  ]);

  A('g7sst-history', [
    ['Books, letters and diaries are examples of…', 'written records', ['oral traditions', 'fossils', 'genetics'], 'They were written down.'],
    ['The study of languages to learn about the past is called…', 'linguistics', ['archaeology', 'anthropology', 'geology'], 'Linguistics studies languages.'],
    ['The study of people\'s cultures and ways of life is…', 'anthropology', ['linguistics', 'archaeology', 'astronomy'], 'Anthropology studies human cultures.'],
    ['About how long ago did agriculture begin?', 'About 10,000 years ago', ['About 100 years ago', 'About 1,000 years ago', 'About one million years ago'], 'Farming began about 10,000 years ago.'],
    ['The Fertile Crescent of Mesopotamia lies between which rivers?', 'The Tigris and Euphrates', ['The Nile and Congo', 'The Tana and Athi', 'The Niger and Benue'], 'Mesopotamia means land between rivers.'],
    ['Films, recordings and the internet are examples of…', 'electronic sources of history', ['oral traditions', 'fossils', 'archaeology'], 'They are stored electronically.'],
    ['After people began farming, they started to…', 'settle in villages', ['stop eating plants', 'live only in trees', 'move every day'], 'Farming let people stay in one place.'],
    ['In which century did the Agrarian Revolution take place in Britain?', 'The 18th century', ['The 21st century', 'The 10th century', 'The 5th century'], 'It happened in the 1700s.'],
  ]);

  A('g7sst-politics', [
    ['The ruler of the Asante was called the…', 'Asantehene', ['Kabaka', 'Laibon', 'Pharaoh'], 'The Asante kingdom is in Ghana.'],
    ['Among the Maasai, the laibon was a…', 'spiritual leader', ['king with an army', 'tax collector', 'European governor'], 'The laibon advised the community.'],
    ['Among the Agikuyu, the council of elders was called the…', 'kiama', ['Lukiiko', 'Senate', 'parliament'], 'The kiama settled disputes.'],
    ['A political system with one ruler at the top is…', 'centralised', ['decentralised', 'leaderless', 'colonial'], 'Buganda was centralised.'],
    ['In which year did Ghana become independent?', '1957', ['1963', '1945', '2002'], 'Ghana was the first south of the Sahara.'],
    ['Where were the headquarters of the OAU?', 'Addis Ababa', ['Nairobi', 'Accra', 'Cairo'], 'Addis Ababa is in Ethiopia.'],
    ['Why did African countries fight for independence?', 'To rule themselves and end colonial rule', ['To become colonies', 'To stop all trade', 'To close all schools'], 'Colonialism took away freedom.'],
    ['The Maasai and Agikuyu are examples of communities with…', 'decentralised systems', ['kingdoms ruled by a Kabaka', 'pharaohs', 'emperors'], 'They had no single ruler.'],
  ]);

  A('g7sst-constitution', [
    ['On what date was the 2010 Constitution approved in a referendum?', '4 August 2010', ['12 December 1963', '27 August 2010', '1 June 1963'], 'It was promulgated later, on 27 August 2010.'],
    ['How many chapters does the Constitution of Kenya have?', '18', ['47', '264', '10'], 'It has 18 chapters and 264 articles.'],
    ['How many articles does the Constitution of Kenya have?', '264', ['18', '47', '100'], 'It has 264 articles.'],
    ['Sharing power and resources between the national government and the counties is called…', 'devolution', ['colonialism', 'dictatorship', 'barter'], 'Devolution created 47 counties.'],
    ['Which arm of government carries out the laws?', 'The Executive', ['The Legislature', 'The Judiciary', 'The county assembly'], 'The President and Cabinet lead it.'],
    ['Which article of the Constitution lists the national values?', 'Article 10', ['Article 53', 'Article 25', 'Article 1'], 'Article 10 lists national values and principles.'],
    ['A vote by citizens to accept or reject a proposal, such as a new constitution, is a…', 'referendum', ['census', 'budget', 'court case'], 'The 2010 Constitution was approved in a referendum.'],
    ['Which is a reason why every country needs a constitution?', 'To set out how the country is governed and protect rights', ['To list football results', 'To set school timetables', 'To replace all other books'], 'It is the supreme law.'],
  ]);

  A('g7sst-rights', [
    ['Human rights belong to every person everywhere. This means they are…', 'universal', ['inalienable', 'temporary', 'optional'], 'Universal means for everyone.'],
    ['Human rights that a person is born with are…', 'inherent', ['bought', 'borrowed', 'temporary'], 'Inherent means part of you from birth.'],
    ['Human Rights Day is marked on…', '10 December', ['1 June', '20 October', '12 December'], 'The UDHR was adopted on 10 December 1948.'],
    ['W.E.B. Du Bois is remembered for promoting…', 'Pan-Africanism', ['the slave trade', 'colonialism', 'the trans-Saharan trade'], 'Pan-Africanism calls for unity of African peoples.'],
    ['People of African origin living in the Americas because of the slave trade are part of the…', 'African diaspora', ['OAU', 'Lukiiko', 'Fertile Crescent'], 'Diaspora means people living away from their homeland.'],
    ['A person whose parent is a Kenyan citizen becomes a citizen by…', 'birth', ['registration', 'buying land', 'visiting Kenya'], 'Citizenship by birth comes through a parent.'],
    ['Every right has a matching…', 'responsibility', ['punishment', 'tax', 'fine'], 'Rights go with responsibilities.'],
    ['Which shows the responsibility that goes with the right to a clean environment?', 'Not littering', ['Burning plastics', 'Cutting all trees', 'Dumping waste in rivers'], 'We must keep the environment clean.'],
  ]);

  A('g8sst-self', [
    ['In a SMART goal, the "S" stands for…', 'Specific', ['Simple', 'Slow', 'Strong'], 'A specific goal is clear.'],
    ['In a SMART goal, the "M" stands for…', 'Measurable', ['Modern', 'Many', 'Minimal'], 'You can check your progress.'],
    ['Which is a sign of LOW self-esteem?', 'Always putting yourself down', ['Trying new things', 'Accepting praise', 'Speaking up in class'], 'Low self-esteem makes people doubt themselves.'],
    ['Saying no to friends who want you to skip school shows…', 'resisting negative peer pressure', ['low self-esteem', 'laziness', 'disrespect'], 'Confidence helps you make good choices.'],
    ['Which is the best way to manage your time?', 'Making a daily timetable and following it', ['Doing everything at the last minute', 'Watching TV all evening', 'Sleeping in class'], 'Planning helps you use time well.'],
    ['Celebrating small achievements helps to…', 'build self-esteem', ['lower self-esteem', 'cause failure', 'waste time'], 'Recognising progress builds confidence.'],
    ['Seeking approval through risky behaviour is a sign of…', 'low self-esteem', ['high self-esteem', 'good leadership', 'maturity'], 'People with low self-esteem may take risks to be accepted.'],
    ['Looking back at what you did well and what to improve is called…', 'reflecting', ['copying', 'blaming', 'forgetting'], 'Reflection helps self-improvement.'],
  ]);

  A('g8sst-origin', [
    ['"Homo habilis" means…', 'handy man', ['upright man', 'wise man', 'southern ape'], 'Homo habilis made stone tools.'],
    ['"Australopithecus" means…', 'southern ape', ['handy man', 'wise man', 'upright man'], 'Australopithecus walked upright with a small brain.'],
    ['Zinjanthropus was found at Olduvai Gorge in 1959 by…', 'Mary Leakey', ['Charles Darwin', 'Robert Bakewell', 'Marcus Garvey'], 'Mary Leakey made many fossil finds.'],
    ['The Turkana Boy is a fossil of…', 'Homo erectus', ['Proconsul', 'Homo habilis', 'Homo sapiens'], 'He walked fully upright.'],
    ['Hand axes (Acheulian tools) were made by…', 'Homo erectus', ['Proconsul', 'Australopithecus', 'Homo habilis'], 'Homo erectus improved on earlier tools.'],
    ['Which early form lived in trees and was most ape-like?', 'Proconsul', ['Homo sapiens', 'Homo erectus', 'Homo habilis'], 'Proconsul is the earliest stage.'],
    ['Which stage had the largest brain and made art?', 'Homo sapiens', ['Australopithecus', 'Proconsul', 'Homo habilis'], 'Homo sapiens means wise man.'],
    ['Early humans who made the Oldowan stone tools were…', 'Homo habilis', ['Homo sapiens', 'Proconsul', 'Homo erectus'], 'Oldowan tools are named after Olduvai.'],
  ]);

  A('g8sst-civil', [
    ['Mesopotamia is in which modern country?', 'Iraq', ['Egypt', 'Kenya', 'Ethiopia'], 'The Tigris and Euphrates flow through Iraq.'],
    ['The people of Mesopotamia who invented cuneiform writing were the…', 'Sumerians', ['Egyptians', 'Berbers', 'Maasai'], 'Sumer was in southern Mesopotamia.'],
    ['Which invention of Mesopotamia made transport easier?', 'The wheel', ['The aeroplane', 'The mobile phone', 'The steam engine'], 'The Sumerians invented the wheel.'],
    ['Kush (Meroe) was located in present-day…', 'Sudan', ['Kenya', 'Zimbabwe', 'Iraq'], 'Meroe was on the Nile in Sudan.'],
    ['Tall carved stone pillars built in Axum are called…', 'obelisks (stelae)', ['pyramids', 'mosques', 'shadoofs'], 'The stelae of Axum still stand.'],
    ['Axum was in present-day…', 'Ethiopia', ['Egypt', 'Sudan', 'Zimbabwe'], 'Axum is in northern Ethiopia.'],
    ['Great Zimbabwe traded which mineral to the coast?', 'Gold', ['Salt', 'Oil', 'Copper wire'], 'Gold was exchanged for goods from the coast.'],
    ['Which was a common feature of early civilisations?', 'Organised government and trade', ['No leaders at all', 'No farming', 'No writing or records of any kind'], 'Civilisations were well organised.'],
  ]);

  A('g8sst-saharan', [
    ['The trans-Saharan trade linked West Africa with…', 'North Africa and the Arab world', ['South America', 'East Asia', 'Australia'], 'Traders crossed the Sahara northwards.'],
    ['Why is the camel called the "ship of the desert"?', 'It can travel long distances in the desert with little water', ['It floats on water', 'It is made of wood', 'It carries ships'], 'Camels are well suited to desert travel.'],
    ['Taghaza was famous as a source of…', 'salt', ['gold', 'kola nuts', 'ivory'], 'Salt was mined at Taghaza.'],
    ['Which was a northern centre of the trans-Saharan trade?', 'Tripoli', ['Timbuktu', 'Kano', 'Gao'], 'Tripoli, Tunis, Fez and Cairo were in the north.'],
    ['Slaves taken across the Sahara were used as…', 'servants, soldiers and farm workers', ['teachers in Europe', 'farmers in America only', 'traders of salt only'], 'They worked in North Africa and Arabia.'],
    ['The Tuaregs and Berbers were…', 'traders who guided caravans across the Sahara', ['European explorers', 'kings of Buganda', 'farmers in Kenya'], 'They knew the desert routes.'],
    ['Which effect did the trans-Saharan trade have on West Africa?', 'Islam and learning spread there', ['It created the Indian Ocean', 'It ended all farming', 'It made the Sahara green'], 'Timbuktu became a centre of Islamic learning.'],
    ['Kola nuts were carried from…', 'West Africa to North Africa', ['North Africa to West Africa', 'Europe to Asia', 'Kenya to India'], 'Kola nuts grew in the forests of West Africa.'],
  ]);

  A('g8sst-conflict', [
    ['A disagreement between people or groups is called…', 'conflict', ['cooperation', 'harmony', 'unity'], 'Conflicts need to be resolved peacefully.'],
    ['Negotiation, mediation and arbitration are forms of…', 'Alternative Dispute Resolution (ADR)', ['litigation', 'warfare', 'colonialism'], 'ADR solves disputes outside court.'],
    ['Which is a peaceful way of resolving conflict?', 'Mediation', ['Fighting', 'Revenge', 'Destroying property'], 'Mediation uses a neutral helper.'],
    ['Why must a mediator be neutral?', 'So that both sides trust them', ['So that one side wins', 'So that they can take a bribe', 'So that they can make the conflict worse'], 'A mediator must not take sides.'],
    ['Poor communication can cause conflict because…', 'people misunderstand each other', ['everyone agrees', 'it makes friendships stronger', 'it shares resources fairly'], 'Misunderstandings lead to quarrels.'],
    ['Which is a skill needed to resolve conflict peacefully?', 'Active listening', ['Shouting', 'Name-calling', 'Ignoring others'], 'Listening helps understand both sides.'],
    ['Which is a negative effect of conflict?', 'Loss of life and property', ['More friendship', 'Better trade', 'More unity'], 'Conflict causes suffering.'],
    ['Saying sorry and forgiving each other after a quarrel is part of…', 'reconciliation', ['litigation', 'arbitration', 'discrimination'], 'Reconciliation restores relationships.'],
  ]);

  A('g8sst-vegetation', [
    ['Natural vegetation is plant cover that…', 'grows on its own without human help', ['is planted by farmers', 'grows only in pots', 'is made of plastic'], 'Planted crops are not natural vegetation.'],
    ['Which factor affects the type of natural vegetation?', 'Rainfall', ['The colour of houses', 'Football matches', 'Road signs'], 'Climate, soil and altitude matter.'],
    ['Trees in the tropical rainforest are…', 'tall, evergreen and grow in layers', ['short and thorny', 'leafless all year', 'only grass'], 'Plenty of rain keeps them green.'],
    ['Why do savanna trees shed their leaves in the dry season?', 'To reduce water loss', ['To grow taller', 'To attract animals', 'To make fruits'], 'Fewer leaves lose less water.'],
    ['Small or waxy leaves help desert plants to…', 'reduce water loss', ['make more water', 'grow faster in rain', 'catch insects'], 'Waxy leaves lose less water.'],
    ['The Congo Basin is covered by…', 'tropical rainforest', ['desert', 'Mediterranean vegetation', 'mangroves'], 'It has heavy rainfall all year.'],
    ['Which is a way of conserving natural vegetation?', 'Planting trees and controlling forest fires', ['Overgrazing', 'Charcoal burning', 'Clearing forests for farms'], 'Conservation protects vegetation.'],
    ['Baobab and acacia trees are found in the…', 'savanna', ['tropical rainforest', 'Mediterranean region', 'mangrove swamps'], 'They grow in tropical grassland.'],
  ]);

  A('g8sst-sites', [
    ['In which year did the Portuguese build Fort Jesus?', '1593', ['1963', '1807', '1498'], 'Fort Jesus was built in 1593.'],
    ['Lamu Old Town is found in which part of Kenya?', 'The coast', ['The Rift Valley', 'Western Kenya', 'North Eastern Kenya'], 'Lamu is an island town on the coast.'],
    ['A structure built to remember a person or event is a…', 'monument', ['fossil', 'market', 'farm'], 'For example, the Dedan Kimathi statue.'],
    ['The Kapenguria Six Museum remembers…', 'freedom fighters jailed by the colonial government', ['the first pharaohs', 'the trans-Saharan traders', 'the building of pyramids'], 'Jomo Kenyatta and five others were tried at Kapenguria.'],
    ['Many important historical sites are listed by which UN body as World Heritage Sites?', 'UNESCO', ['NCIC', 'KNCHR', 'OAU'], 'UNESCO protects world heritage.'],
    ['Timbuktu, a historical site, is in…', 'Mali', ['Kenya', 'Egypt', 'Zimbabwe'], 'Timbuktu was a centre of trade and learning.'],
    ['Olorgesailie and Kariandusi are examples of…', 'stone-age sites', ['modern shopping centres', 'national parks for elephants', 'colonial forts'], 'Stone tools were found there.'],
    ['Which is an economic benefit of historical sites?', 'They earn money from tourism', ['They cause floods', 'They destroy farms', 'They stop trade'], 'Tourists pay to visit them.'],
  ]);

  A('g8sst-govern', [
    ['Members of a County Assembly are called…', 'MCAs', ['MPs', 'Senators', 'Governors'], 'MCA = Member of County Assembly.'],
    ['A parliamentary initiative to change the Constitution must be passed by…', 'two-thirds of each House of Parliament', ['one person', 'half of one county', 'the Governor alone'], 'Two-thirds of each House is required.'],
    ['Which service is given by county governments?', 'Early childhood education (ECDE)', ['Defence', 'Foreign affairs', 'Printing money'], 'ECDE is devolved to counties.'],
    ['Jamhuri Day, on 12 December, celebrates…', 'Kenya becoming independent and a republic', ['the new Constitution', 'heroes of the nation', 'self-rule in 1963 (1 June)'], 'Kenya became independent on 12 December 1963.'],
    ['Mashujaa Day honours…', 'Kenya\'s heroes and heroines', ['the first harvest', 'the President\'s birthday', 'only athletes'], 'Mashujaa means heroes.'],
    ['The national anthem, flag, coat of arms and public seal are Kenya\'s…', 'national symbols', ['national parks', 'counties', 'arms of government'], 'Symbols unite citizens.'],
    ['Changing a part of the Constitution is called…', 'amending it', ['promulgating it', 'abolishing it', 'devolving it'], 'An amendment is a change.'],
    ['Which shows good citizenship?', 'Paying taxes and voting', ['Damaging public property', 'Avoiding elections', 'Spreading hate speech'], 'Citizens have duties to the nation.'],
  ]);

  A('g8sst-rights', [
    ['Freedom of worship is a…', 'civil and political right', ['solidarity right', 'social right', 'group right'], 'It is a freedom of the individual.'],
    ['The right to health care is a…', 'social and economic right', ['civil and political right', 'solidarity right', 'military right'], 'It concerns well-being.'],
    ['The right to peace and development is a…', 'solidarity (group) right', ['civil right', 'political right', 'economic right only'], 'Group rights belong to communities.'],
    ['Under Article 25, freedom from torture…', 'can never be limited', ['can be limited by a teacher', 'applies only to adults', 'applies only to citizens'], 'Some rights are absolute.'],
    ['Under Article 53, children have a right to…', 'free and compulsory basic education', ['vote in elections', 'drive cars', 'work in mines'], 'Children\'s rights are protected.'],
    ['An order that a person held by police must be brought before a court is called…', 'habeas corpus', ['referendum', 'devolution', 'arbitration'], 'It protects against unlawful detention.'],
    ['Which article allows some rights to be limited by law?', 'Article 24', ['Article 25', 'Article 53', 'Article 10'], 'Limits must be reasonable and lawful.'],
    ['Where can a child report abuse in Kenya?', 'Childline Kenya on 116', ['A stranger online', 'Nobody', 'A shop'], 'Childline is free and works all day and night.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
