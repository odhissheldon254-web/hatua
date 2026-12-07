/* Hard (challenge) questions for English and Kiswahili (v10).
   Rows: [question, right answer, [3 wrong answers], why]. */
(function (G) {
  'use strict';
  const A = G.H.addHardRows;

  /* ---------- English ---------- */
  A('g7eng-nouns', [
    ['Which sentence uses plurals correctly?', 'The children brushed their teeth with new toothbrushes.', ['The childs brushed their tooths with new toothbrush.', 'The childrens brushed their teeths.', 'The child brushed their tooth with new toothbrushes.'], 'child → children; tooth → teeth.'],
    ['Which sentence is correct?', 'The information you gave me was useful.', ['The informations you gave me were useful.', 'An information you gave me was useful.', 'The informations was useful.'], '"Information" is uncountable.'],
    ['Identify the abstract noun: "Her kindness surprised the visitors from Kisumu."', 'kindness', ['visitors', 'Kisumu', 'surprised'], 'Kindness is a quality you cannot touch.'],
    ['How many nouns are in: "Wanjiku put the books and a bunch of flowers on the table"?', '5', ['3', '4', '6'], 'Wanjiku, books, bunch, flowers, table.'],
    ['Which plural is WRONG?', 'mouses', ['knives', 'babies', 'churches'], 'The plural of mouse is mice.'],
    ['Choose the correct sentence.', 'We bought two pieces of furniture.', ['We bought two furnitures.', 'We bought a furnitures.', 'We bought two furniture.'], 'Uncountable nouns use "pieces of".'],
  ]);

  A('g7eng-verbs', [
    ['Choose the correct form: When I was young, I ___ to school every day, but now I take a matatu.', 'walked', ['walk', 'walks', 'walking'], 'A finished past habit takes the simple past.'],
    ['Which sentence has an error in the verb?', 'Yesterday she buyed a new dress.', ['Yesterday she bought a new dress.', 'She buys bread every morning.', 'They swam in the lake last week.'], 'The past of "buy" is "bought".'],
    ['Choose the correct form: The earth ___ round the sun.', 'goes', ['go', 'went', 'gone'], 'A general truth uses the simple present with -es.'],
    ['Which pair shows present → past correctly?', 'teach → taught', ['catch → catched', 'bring → brang', 'swim → swum'], 'Teach, taught, taught.'],
    ['Choose the correct form: Every Saturday, my brothers ___ the car.', 'wash', ['washes', 'washed yesterday', 'washing'], 'A plural subject with a present habit.'],
    ['Change to the simple past: "She writes a letter and sings a song."', 'She wrote a letter and sang a song.', ['She writed a letter and singed a song.', 'She written a letter and sung a song.', 'She wrote a letter and sung a song.'], 'write → wrote; sing → sang.'],
  ]);

  A('g7eng-adj', [
    ['Choose the correct form: Of all the girls in the class, Akinyi is the ___.', 'most careful', ['carefulest', 'more careful', 'carefuller'], 'Long adjectives use "most" for the superlative.'],
    ['Which sentence is correct?', 'My mark is worse than yours.', ['My mark is badder than yours.', 'My mark is more bad than yours.', 'My mark is worst than yours.'], 'bad → worse → worst.'],
    ['Identify the adverb: "The very tired runner finished the race slowly."', 'very and slowly', ['tired and runner', 'race only', 'finished and race'], '"Very" modifies "tired"; "slowly" modifies "finished".'],
    ['Choose the correct word: She sings ___.', 'beautifully', ['beautiful', 'beauty', 'beautify'], 'An adverb describes how she sings.'],
    ['Form an adjective from "wash" meaning "can be washed".', 'washable', ['washful', 'washless', 'washed'], '-able means can be done.'],
    ['Choose the correct sentence.', 'This is the best mango I have ever eaten.', ['This is the goodest mango I have ever eaten.', 'This is the better mango I have ever eaten.', 'This is the most good mango I have ever eaten.'], 'good → better → best.'],
  ]);

  A('g7eng-pron', [
    ['Choose the correct sentence.', 'Between you and me, the test was easy.', ['Between you and I, the test was easy.', 'Between yours and mine, the test was easy.', 'Among you and me, the test was easy.'], 'Prepositions take object pronouns.'],
    ['Choose the correct word: The cat licked ___ paw.', 'its', ['it\'s', 'it is', 'their'], '"Its" (no apostrophe) shows possession.'],
    ['Choose the correct sentence.', 'An honest man returned a useful bag.', ['A honest man returned an useful bag.', 'An honest man returned an useful bag.', 'A honest man returned a useful bag.'], '"Honest" has a vowel sound; "useful" begins with a "y" sound.'],
    ['Join correctly: "It was raining. We went to school."', 'Although it was raining, we went to school.', ['Because it was raining, we went to school.', 'Unless it was raining, we went to school.', 'So it was raining, we went to school.'], '"Although" shows contrast.'],
    ['Choose the correct preposition: The thief jumped ___ the river.', 'into', ['in', 'among', 'between'], '"Into" shows movement inside.'],
    ['Choose the correct determiner: I have ___ friends, so I am never lonely.', 'many', ['much', 'little', 'a little'], '"Friends" is countable.'],
  ]);

  A('g7eng-sent', [
    ['Choose the correct verb: The teacher, together with the learners, ___ planting trees.', 'is', ['are', 'were', 'have'], 'The subject is "the teacher" (singular).'],
    ['Choose the correct verb: Neither the boys nor the girl ___ ready.', 'is', ['are', 'were', 'have been'], 'With "neither…nor", the verb agrees with the nearer subject.'],
    ['Replace the word in capitals with a phrasal verb: "The match was CANCELLED because of rain."', 'called off', ['called up', 'put on', 'looked after'], 'Call off = cancel.'],
    ['Which sentence is NOT a simple sentence?', 'I was tired, so I slept early.', ['The bus arrived late.', 'My sister sings well.', 'The learners planted trees.'], 'It has two clauses joined by "so".'],
    ['Change to the negative: "She has finished her work."', 'She has not finished her work.', ['She has not finish her work.', 'She does not has finished her work.', 'She not has finished her work.'], 'Has + not + past participle.'],
    ['What does "turn down" mean in: "Turn down the radio, please"?', 'reduce the volume', ['refuse', 'switch on', 'repair'], 'Phrasal verbs can have more than one meaning.'],
  ]);

  A('g7eng-write', [
    ['Which sentence is punctuated correctly?', '"Where are you going?" asked the teacher.', ['"Where are you going," asked the teacher?', 'Where are you going? asked the teacher.', '"Where are you going" asked the teacher?'], 'The question mark goes inside the quotation marks.'],
    ['Which shows the correct use of the apostrophe?', 'The boys\' dormitory is clean.', ['The boy\'s dormitory are clean.', 'The boys dormitory\'s is clean.', 'The boy\'s\' dormitory is clean.'], 'Plural possessive: boys\'.'],
    ['Which sentence uses commas correctly?', 'We bought mangoes, oranges, bananas and pawpaws.', ['We bought, mangoes oranges bananas and pawpaws.', 'We bought mangoes oranges, bananas, and, pawpaws.', 'We, bought mangoes oranges bananas and pawpaws.'], 'Commas separate items in a list.'],
    ['In a friendly letter, what comes immediately after the writer\'s address and date?', 'The salutation, e.g. "Dear Akinyi,"', ['The signature', 'The closing "Yours lovingly,"', 'The receiver\'s address'], 'Address and date, then salutation.'],
    ['Which word follows the rule "i before e except after c"?', 'ceiling', ['recieve', 'beleive', 'decieve'], 'After c, it is "ei".'],
    ['Which notice is MOST complete?', 'A notice with a title, date, venue, time and who issued it', ['A notice with only a title', 'A notice with only a signature', 'A notice with a picture only'], 'Notices must give all key details.'],
  ]);

  A('g8eng-nouns', [
    ['Choose the correct plural: "My two ___ came to visit."', 'sisters-in-law', ['sister-in-laws', 'sisters-in-laws', 'sister-ins-law'], 'Pluralise the main word.'],
    ['Choose the correct sentence.', 'The panel of judges has chosen the winner.', ['The panel of judges have chose the winner.', 'The panels of judge has chosen the winner.', 'The panel of judge chosen the winner.'], 'The panel acts as one group.'],
    ['Which collective noun is WRONG?', 'a pride of fish', ['a fleet of ships', 'a troop of monkeys', 'a crew of sailors'], 'A school/shoal of fish; a pride of lions.'],
    ['Which compound noun is written as two separate words?', 'swimming pool', ['toothbrush', 'classroom', 'mother-in-law'], 'Some compounds stay open.'],
    ['Choose the correct sentence.', 'Two passers-by helped the old man.', ['Two passer-bys helped the old man.', 'Two passers-bys helped the old man.', 'Two passerby helped the old man.'], 'Passer → passers.'],
    ['Choose the correct verb: The crew ___ arguing among themselves about the route.', 'are', ['is', 'was', 'has'], 'When members act separately, a plural verb is used.'],
  ]);

  A('g8eng-tense', [
    ['Choose the correct form: By the time the police arrived, the thieves ___.', 'had escaped', ['have escaped', 'escape', 'are escaping'], 'Past perfect for the earlier action.'],
    ['Which sentence is correct?', 'I have lived in Eldoret for five years.', ['I have lived in Eldoret since five years.', 'I am living in Eldoret since five years.', 'I live in Eldoret for five years ago.'], '"For" + period of time.'],
    ['Choose the correct form: She ___ her homework when the lights went off.', 'was doing', ['is doing', 'has done', 'does'], 'Past continuous interrupted by a past action.'],
    ['Which sentence is in the present perfect tense?', 'They have just arrived.', ['They arrived yesterday.', 'They will arrive soon.', 'They were arriving.'], 'Have + past participle.'],
    ['Choose the correct form: ___ you ever been to Mombasa?', 'Have', ['Did', 'Do', 'Are'], 'Present perfect question.'],
    ['Which sentence is WRONG?', 'I have seen him yesterday.', ['I saw him yesterday.', 'I have already seen him.', 'I had seen him before you came.'], '"Yesterday" (a finished time) needs the simple past.'],
  ]);

  A('g8eng-adj', [
    ['Choose the correct order: a ___ table.', 'beautiful big old wooden', ['wooden old big beautiful', 'big beautiful wooden old', 'old wooden beautiful big'], 'opinion – size – age – material.'],
    ['Choose the correct quantifier: I have ___ money left, so I cannot buy lunch.', 'little', ['few', 'many', 'a few'], '"Little" (uncountable) means almost none.'],
    ['What is the difference between "a few friends" and "few friends"?', '"A few" means some (positive); "few" means hardly any (negative)', ['They mean the same', '"Few" means many', '"A few" means none'], 'The article changes the meaning.'],
    ['Choose the correct sentence.', 'She is too tired to walk.', ['She is very tired to walk.', 'She is tired too to walk.', 'She is to tired to walk.'], '"Too … to" shows excess.'],
    ['Choose the correct position: "We go to church (on Sundays / always)."', 'We always go to church on Sundays.', ['We go always to church on Sundays.', 'Always we go to church on Sundays always.', 'We go to church always on Sundays always.'], 'Frequency adverbs come before the main verb.'],
    ['Which sentence uses "much" correctly?', 'How much sugar do we need?', ['How much eggs do we need?', 'How much pupils came?', 'How much books are there?'], '"Much" is for uncountable nouns.'],
  ]);

  A('g8eng-voice', [
    ['Change to the passive: "The prefects have cleaned the hall."', 'The hall has been cleaned by the prefects.', ['The hall have been cleaned by the prefects.', 'The hall was clean by the prefects.', 'The hall has cleaned by the prefects.'], 'has been + past participle.'],
    ['Change to the active: "The letter was written by Wanjiru."', 'Wanjiru wrote the letter.', ['Wanjiru writes the letter.', 'The letter wrote Wanjiru.', 'Wanjiru was writing the letter.'], 'The doer becomes the subject.'],
    ['Choose the correct question tag: Let\'s go home, ___?', 'shall we', ['will we', 'don\'t we', 'won\'t you'], '"Let\'s" takes "shall we".'],
    ['Choose the correct question tag: Nobody came, ___?', 'did they', ['didn\'t they', 'did he', 'do they'], '"Nobody" is negative and takes "they".'],
    ['Which is a compound sentence?', 'She studied hard, yet she failed the test.', ['She studied hard for the test.', 'Because she studied, she passed.', 'Studying hard every evening.'], 'Two main clauses joined by "yet".'],
    ['Change to the passive: "Someone stole my bicycle."', 'My bicycle was stolen.', ['My bicycle stole.', 'My bicycle is stealing.', 'Someone was stolen my bicycle.'], 'The doer can be left out when unknown.'],
  ]);

  A('g8eng-study', [
    ['Which word comes LAST in a dictionary?', 'clinic', ['cabbage', 'circle', 'citizen'], 'c-a, c-i-r, c-i-t, c-l: clinic is last.'],
    ['A dictionary page has the guide words "garden" and "gate". Which word is on that page?', 'gas', ['goat', 'game', 'gave'], '"gas" comes between garden and gate.'],
    ['"Time is a thief" is an example of a…', 'metaphor', ['simile', 'personification only', 'alliteration'], 'It says time IS a thief, without "like" or "as".'],
    ['When writing a summary of 50 words, what should you leave out?', 'Examples, repetition and details', ['The main points', 'The topic', 'Key ideas'], 'A summary keeps only main points.'],
    ['In a story, a boy\'s bravery is tested and he learns that honesty matters most. "Honesty matters most" is the story\'s…', 'theme', ['setting', 'plot', 'antagonist'], 'The theme is the main lesson or idea.'],
    ['Which is the BEST note made from: "Kenya became independent on 12th December 1963 after a long struggle"?', 'Kenya indep. — 12/12/1963 after long struggle', ['Kenya became independent on 12th December 1963 after a long struggle', 'Struggle', 'Kenya'], 'Notes use key words and abbreviations.'],
  ]);

  /* ---------- Kiswahili ---------- */
  A('g7kis-nomino', [
    ['Ipi ni orodha ya nomino za dhahania pekee?', 'upendo, furaha, uhuru', ['meza, kiti, kalamu', 'Juma, Nairobi, Jumanne', 'maji, mafuta, maziwa'], 'Nomino za dhahania hazishikiki.'],
    ['Andika kwa ukubwa: "Mtu huyu ana mkono mkubwa."', 'Jitu hili lina kono kubwa.', ['Kijitu hiki kina kikono kidogo.', 'Watu hawa wana mikono.', 'Mtu huyu ana jikono.'], 'mtu → jitu; mkono → kono.'],
    ['Katika sentensi "Kusoma kwake kunafurahisha walimu", nomino ni ipi?', 'Kusoma', ['kwake', 'kunafurahisha', 'walimu pekee'], 'Kitenzi-jina hutumika kama nomino.'],
    ['Ipi ni nomino ya makundi?', 'umati', ['mtoto', 'Mombasa', 'furaha'], 'Umati wa watu.'],
    ['Ukubwa wa "kikapu" ni…', 'kapu', ['kikapu kikubwa', 'jikapu', 'makikapu'], 'kikapu → kapu.'],
    ['Ipi ni nomino ya pekee?', 'Kisumu', ['mji', 'ziwa', 'barabara'], 'Majina mahususi huanza kwa herufi kubwa.'],
  ]);

  A('g7kis-nyakati', [
    ['Kanusha: "Tulikuwa tukicheza mpira."', 'Hatukuwa tukicheza mpira.', ['Hatucheza mpira.', 'Hatutacheza mpira.', 'Tulikuwa hatuchezi mpira.'], 'Wakati uliopita hali ya kuendelea: hatukuwa tuki-.'],
    ['Kanusha: "Mtakwenda sokoni kesho."', 'Hamtakwenda sokoni kesho.', ['Hamwendi sokoni kesho.', 'Hamkwenda sokoni kesho.', 'Hatutakwenda sokoni kesho.'], 'Nyinyi: ham- + -ta-.'],
    ['Andika katika wakati uliopita: "Wanafunzi wanaandika insha."', 'Wanafunzi waliandika insha.', ['Wanafunzi wataandika insha.', 'Wanafunzi huandika insha.', 'Wanafunzi hawaandiki insha.'], '-na- → -li-.'],
    ['Kanusha: "Ulifika mapema."', 'Hukufika mapema.', ['Hufiki mapema.', 'Hutafika mapema.', 'Sikufika mapema.'], 'Wewe: hu- + -ku-.'],
    ['Sentensi ipi iko katika wakati ujao hali ya kuendelea?', 'Nitakuwa nikisoma kesho jioni.', ['Nilikuwa nikisoma jana.', 'Ninasoma sasa.', 'Nimesoma tayari.'], '-ta- … -ki-.'],
    ['Kanusha: "Anaandika barua."', 'Haandiki barua.', ['Hakuandika barua.', 'Hataandika barua.', 'Haandika barua.'], 'Wakati uliopo: -a → -i.'],
  ]);

  A('g7kis-vitenzi', [
    ['Andika katika kauli ya kutendea: "Baba alinunua zawadi." (kwa ajili ya mama)', 'Baba alimnunulia mama zawadi.', ['Baba alinunuliwa zawadi na mama.', 'Mama alinunua zawadi.', 'Baba alinunua mama zawadi.'], 'nunua → nunulia.'],
    ['Andika katika kauli ya kutendwa: "Mwalimu alisahihisha madaftari."', 'Madaftari yalisahihishwa na mwalimu.', ['Madaftari yalisahihishia mwalimu.', 'Mwalimu alisahihishwa madaftari.', 'Madaftari yanasahihisha mwalimu.'], 'Kutendwa: -wa.'],
    ['Katika "Wanafunzi walikuwa wakiimba", kitenzi kikuu ni…', 'wakiimba', ['walikuwa', 'Wanafunzi', 'hakuna'], 'Walikuwa ni kitenzi kisaidizi.'],
    ['Ipi ina kitenzi kishirikishi kipungufu?', 'Huyu ndiye kiongozi wetu.', ['Mama anapika.', 'Watoto wanacheza.', 'Juma alisoma.'], '"Ndiye" ni kitenzi kishirikishi.'],
    ['Kauli ya kutendwa ya "kunywa" ni…', 'nywewa', ['nywea', 'nywesha', 'nyweka'], 'kunywa → nywewa.'],
    ['Katika "Ninapaswa kusoma kwa bidii", vitenzi ni…', 'ninapaswa (kisaidizi) na kusoma (kikuu)', ['bidii pekee', 'kwa na bidii', 'ninapaswa pekee'], 'Kisaidizi husaidia kikuu.'],
  ]);

  A('g7kis-ngeli', [
    ['Andika kwa wingi: "Gari langu limeharibika."', 'Magari yangu yameharibika.', ['Magari langu limeharibika.', 'Gari yangu yameharibika.', 'Magari vyangu vimeharibika.'], 'LI-YA: li → ya; langu → yangu.'],
    ['Andika kwa umoja: "Viti vyetu vimevunjika."', 'Kiti chetu kimevunjika.', ['Kiti vyetu kimevunjika.', 'Kiti chetu vimevunjika.', 'Viti chetu kimevunjika.'], 'KI-VI: vi → ki; vyetu → chetu.'],
    ['Kamilisha: Ng\'ombe ___ mezaa ndama. (umoja)', 'a', ['i', 'u', 'li'], 'Viumbe hai huwa A-WA.'],
    ['Kamilisha: Majani ___ mti ___ mwembe yamekauka.', 'ya, wa', ['la, ya', 'wa, ya', 'cha, la'], 'Majani (LI-YA wingi): ya; mti (U-I): wa.'],
    ['Ipi ni kihusishi cha sababu?', 'kwa sababu ya', ['juu ya', 'ndani ya', 'kando ya'], 'Huonyesha sababu.'],
    ['Andika kwa wingi: "Mtoto wa jirani amelala."', 'Watoto wa jirani wamelala.', ['Mitoto ya jirani imelala.', 'Watoto ya jirani wamelala.', 'Watoto wa jirani amelala.'], 'A-WA: a → wa.'],
  ]);

  A('g7kis-sentensi', [
    ['Badilisha kuwa usemi wa taarifa: "Ninasoma kitabu hiki leo," Amina alisema.', 'Amina alisema kwamba alikuwa akisoma kitabu kile siku hiyo.', ['Amina alisema anasoma kitabu hiki leo.', 'Amina alisema, "Ninasoma kitabu."', 'Amina anasema atasoma kesho.'], 'hiki → kile; leo → siku hiyo.'],
    ['Andika kinyume cha sentensi: "Mtoto mrefu alipanda mlima."', 'Mtoto mfupi alishuka mlima.', ['Mtoto mrefu alishuka mlima.', 'Mtoto mfupi alipanda mlima.', 'Mtoto mkubwa alipanda mti.'], 'refu – fupi; panda – shuka.'],
    ['Ipi SI sentensi sahili?', 'Mvua ilinyesha na tukakaa nyumbani.', ['Mtoto analia.', 'Wanafunzi wanasoma darasani.', 'Baba amefika.'], 'Ina vitenzi viwili (mawazo mawili).'],
    ['Badilisha kuwa usemi halisi: Juma alisema kwamba angekuja siku iliyofuata.', '"Nitakuja kesho," Juma alisema.', ['"Alikuja jana," Juma alisema.', 'Juma alisema atakuja.', '"Nilikuja leo," Juma alisema.'], 'angekuja → nitakuja; siku iliyofuata → kesho.'],
    ['Kinyume cha "Tajiri alinunua shamba" ni…', 'Maskini aliuza shamba.', ['Tajiri aliuza shamba.', 'Maskini alinunua shamba.', 'Tajiri alinunua nyumba.'], 'tajiri – maskini; nunua – uza.'],
    ['Katika usemi wa taarifa, "mimi" hubadilika kuwa…', 'yeye', ['sisi', 'wewe', 'nyinyi'], 'Nafsi ya kwanza → ya tatu.'],
  ]);

  A('g7kis-kuandika', [
    ['Ipi ni mpangilio sahihi wa barua ya kirafiki?', 'Anwani na tarehe → mtajo → salamu → kiini → hitimisho → jina', ['Jina → kiini → anwani', 'Hitimisho → mtajo → anwani', 'Kiini → anwani → salamu'], 'Huanza kwa anwani na tarehe.'],
    ['Ipi imeakifishwa vizuri?', 'Rais wa kwanza wa Kenya (Jomo Kenyatta) alizaliwa Gatundu.', ['rais wa kwanza wa kenya jomo kenyatta alizaliwa gatundu', 'Rais wa kwanza wa Kenya, (Jomo Kenyatta alizaliwa) Gatundu', 'Rais wa kwanza wa Kenya Jomo Kenyatta) alizaliwa Gatundu.'], 'Mabano hufunga maelezo ya ziada.'],
    ['Fasihi andishi hutofautianaje na fasihi simulizi?', 'Andishi imeandikwa; simulizi hupitishwa kwa mdomo', ['Zote mbili zimeandikwa', 'Simulizi huandikwa vitabuni pekee', 'Hakuna tofauti'], 'Njia ya kupitisha ni tofauti.'],
    ['Riwaya na novela zinatofautiana vipi?', 'Riwaya ni ndefu zaidi kuliko novela', ['Novela ni ndefu kuliko riwaya', 'Riwaya ni shairi', 'Hakuna tofauti'], 'Novela ni fupi kuliko riwaya.'],
    ['Msuko wa hadithi ni…', 'mpangilio wa matukio', ['mahali hadithi inapotendeka', 'wahusika', 'funzo la hadithi'], 'Msuko = plot.'],
    ['Kistari kifupi hutumika katika neno lipi?', 'mama-mkwe', ['mama mkwe.', '(mama mkwe)', '"mama mkwe"'], 'Huunganisha maneno.'],
  ]);

  A('g8kis-viwakilishi', [
    ['Katika "Wengine walikula, wengine walicheza", "wengine" ni kiwakilishi cha…', 'pekee (-ingine)', ['nafsi', 'kuonyesha', 'kumiliki'], '-ingine ni kiwakilishi cha pekee.'],
    ['Badilisha nomino kwa kiwakilishi: "Mwalimu amefika."', 'Yeye amefika.', ['Sisi amefika.', 'Wao amefika.', 'Huyu wamefika.'], 'Nafsi ya tatu umoja: yeye.'],
    ['Katika "Vingapi vimepotea?", "vingapi" ni kiwakilishi…', 'kiulizi', ['kimilikishi', 'kionyeshi', 'cha sifa'], 'Huuliza idadi.'],
    ['Katika "Hiki ni changu na kile ni chako", kuna vimilikishi vingapi?', 'Viwili', ['Kimoja', 'Vitatu', 'Vinne'], 'changu na chako.'],
    ['Kiwakilishi kionyeshi cha mbali cha "magari" ni…', 'yale', ['haya', 'lile', 'vile'], 'LI-YA wingi: haya / yale.'],
    ['Katika "Mrefu yule ndiye mshindi", "mrefu" ni kiwakilishi cha…', 'sifa', ['idadi', 'nafsi', 'kumiliki'], 'Kivumishi kinachosimama badala ya nomino.'],
  ]);

  A('g8kis-hali', [
    ['Andika katika hali timilifu: "Wanafunzi wanamaliza mtihani."', 'Wanafunzi wamemaliza mtihani.', ['Wanafunzi humaliza mtihani.', 'Wanafunzi walimaliza mtihani.', 'Wanafunzi watamaliza mtihani.'], '-na- → -me-.'],
    ['Kanusha: "Tulikuwa tumefika."', 'Hatukuwa tumefika.', ['Hatujafika.', 'Hatukufika.', 'Hatutakuwa tumefika.'], 'Wakati uliopita hali timilifu.'],
    ['Andika katika hali ya mazoea: "Ng\'ombe wanakula nyasi."', 'Ng\'ombe hula nyasi.', ['Ng\'ombe wamekula nyasi.', 'Ng\'ombe walikula nyasi.', 'Ng\'ombe watakula nyasi.'], '-hu- huonyesha mazoea.'],
    ['Sentensi "Kufikia mwezi ujao, nitakuwa nimehitimu" iko katika…', 'wakati ujao hali timilifu', ['wakati uliopita hali timilifu', 'hali ya mazoea', 'wakati uliopo'], 'Nitakuwa + -me-.'],
    ['Kanusha: "Umeelewa somo."', 'Hujaelewa somo.', ['Hukuelewa somo.', 'Huelewi somo.', 'Hutaelewa somo.'], 'Wewe: hu- + -ja-.'],
    ['Ipi inaonyesha kitendo kilichokamilika kabla ya kingine zamani?', 'Mvua ilipoanza, tulikuwa tumefika nyumbani.', ['Mvua hunyesha kila jioni.', 'Mvua itanyesha kesho.', 'Mvua inanyesha sasa.'], 'Wakati uliopita hali timilifu.'],
  ]);

  A('g8kis-vivumishi', [
    ['Kamilisha kwa usahihi: Miti ___ ___ imekatwa. (-refu, -le)', 'mirefu ile', ['mirefu yule', 'mrefu ule', 'virefu vile'], 'U-I wingi: mi- na ile.'],
    ['Kamilisha: Viatu ___ vimepotea. (-angu)', 'vyangu', ['changu', 'zangu', 'yangu'], 'KI-VI wingi: vyangu.'],
    ['Katika "Watoto wale wawili wazuri wamefika", kuna vivumishi vingapi?', 'Vitatu', ['Viwili', 'Vinne', 'Kimoja'], 'wale (kionyeshi), wawili (idadi), wazuri (sifa).'],
    ['Andika kwa wingi: "Kiti kirefu kile kimevunjika."', 'Viti virefu vile vimevunjika.', ['Viti kirefu kile vimevunjika.', 'Miti mirefu ile imevunjika.', 'Viti virefu kile kimevunjika.'], 'KI-VI: vi-.'],
    ['Kivumishi kipi kinafaa: "Gari ___ limefika"? (-pya)', 'jipya', ['mpya', 'kipya', 'mapya'], 'LI-YA umoja: ji-.'],
    ['Ni sentensi ipi yenye kivumishi cha idadi?', 'Nilinunua kalamu tano.', ['Nilinunua kalamu nzuri.', 'Nilinunua kalamu hii.', 'Nilinunua kalamu yangu.'], '"Tano" ni idadi.'],
  ]);

  A('g8kis-ngeli', [
    ['Andika kwa wingi: "Kalamu yangu imepotea."', 'Kalamu zangu zimepotea.', ['Kalamu yangu zimepotea.', 'Makalamu yangu yamepotea.', 'Vikalamu vyangu vimepotea.'], 'I-ZI: i → zi; yangu → zangu.'],
    ['Andika kwa wingi: "Ukuta huu umeanguka."', 'Kuta hizi zimeanguka.', ['Kuta huu umeanguka.', 'Makuta haya yameanguka.', 'Ukuta hizi zimeanguka.'], 'U-ZI: ukuta → kuta.'],
    ['Andika kwa wingi: "Ugonjwa huu umeenea."', 'Magonjwa haya yameenea.', ['Ugonjwa hizi zimeenea.', 'Magonjwa hizi zimeenea.', 'Wagonjwa hawa wameenea.'], 'U-YA: u → ya.'],
    ['Ipi kati ya hizi iko katika ngeli ya U-U?', 'uji', ['ukuta', 'ugonjwa', 'kalamu'], 'Uji hauna wingi tofauti.'],
    ['Kamilisha: Damu ___ memwagika sakafuni.', 'i', ['zi', 'u', 'ya'], 'I-I: damu imemwagika.'],
    ['Andika kwa umoja: "Nyumba zile zimejengwa vizuri."', 'Nyumba ile imejengwa vizuri.', ['Nyumba zile imejengwa vizuri.', 'Nyumba ule umejengwa vizuri.', 'Nyumba lile limejengwa vizuri.'], 'I-ZI umoja: ile, i-.'],
  ]);

  A('g8kis-kuandika', [
    ['Ipi imeakifishwa vizuri?', 'Lo! Timu yetu imeshinda!', ['Lo. Timu yetu imeshinda?', 'lo timu yetu imeshinda', 'Lo? Timu yetu imeshinda.'], 'Alama ya hisi huonyesha hisia kali.'],
    ['Hadithi ya Lwanda Magere, shujaa wa Waluo, ni…', 'mighani', ['hurafa', 'hekaya', 'visasili'], 'Mighani ni hadithi za mashujaa.'],
    ['Mhusika mjanja kama Abunuwasi anapowashinda wenye nguvu, hadithi hiyo ni…', 'hekaya', ['mighani', 'visasili', 'tamthilia'], 'Hekaya huwa na mhusika mjanja.'],
    ['Katika tamthilia, sehemu kubwa zaidi hugawanywa katika sehemu ndogo zinazoitwa…', 'maonyesho', ['beti', 'mistari', 'vina'], 'Tamthilia ina maonyesho.'],
    ['Kwa nini maelekezo ya jukwaa huandikwa kwenye mabano au kwa italiki?', 'Ili yatofautiane na maneno yanayosemwa na wahusika', ['Ili yasomwe kwa sauti', 'Ili yawe mazungumzo', 'Ili yawe kichwa cha tamthilia'], 'Hayasemwi na wahusika.'],
    ['Neno lipi linahitaji ritifaa?', 'ng\'ombe', ['nguo', 'ngoma', 'nguvu'], 'Sauti ya ng\' huandikwa kwa ritifaa.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
