/* More questions for English and Kiswahili (v9). Rows: [question, right answer, [3 wrong answers], why]. */
(function (G) {
  'use strict';
  const A = G.H.addBankRows;

  /* ---------- English ---------- */
  A('g7eng-nouns', [
    ['What is the plural of "leaf"?', 'leaves', ['leafs', 'leafes', 'leaf'], '-f changes to -ves.'],
    ['What is the plural of "box"?', 'boxes', ['boxs', 'boxies', 'box'], 'Nouns ending in x add -es.'],
    ['What is the plural of "church"?', 'churches', ['churchs', 'churchies', 'church'], 'Nouns ending in ch add -es.'],
    ['Choose the correct collective noun: a ___ of keys.', 'bunch', ['herd', 'swarm', 'flock'], 'A bunch of keys.'],
    ['Which word is an abstract noun?', 'freedom', ['table', 'Nairobi', 'teacher'], 'You cannot touch freedom.'],
    ['Which sentence is correct?', 'She gave me some good advice.', ['She gave me some good advices.', 'She gave me an advices.', 'She gave me many advice.'], '"Advice" is uncountable.'],
    ['Which word is a proper noun?', 'Monday', ['day', 'week', 'month'], 'Days of the week begin with a capital letter.'],
    ['Which noun is uncountable?', 'furniture', ['chair', 'table', 'bed'], 'We say "a piece of furniture".'],
  ]);

  A('g7eng-verbs', [
    ['What is the past tense of "go"?', 'went', ['goed', 'gone', 'going'], '"Go" is irregular.'],
    ['What is the past tense of "buy"?', 'bought', ['buyed', 'brought', 'buied'], 'Buy → bought → bought.'],
    ['What is the past participle of "eat"?', 'eaten', ['ate', 'eated', 'eat'], 'Eat → ate → eaten.'],
    ['What is the past tense of "swim"?', 'swam', ['swum', 'swimmed', 'swims'], 'Swim → swam → swum.'],
    ['What is the past tense of "play"?', 'played', ['plaied', 'plaid', 'playd'], 'A vowel + y just adds -ed.'],
    ['Choose the correct form: The sun ___ in the east.', 'rises', ['rise', 'rose', 'rising'], 'Facts use the simple present; "sun" is singular.'],
    ['Choose the correct form: We ___ Lamu last year.', 'visited', ['visit', 'visits', 'will visit'], '"Last year" needs the simple past.'],
    ['Which verb is irregular?', 'sing', ['walk', 'jump', 'clean'], 'Sing → sang → sung.'],
  ]);

  A('g7eng-adj', [
    ['What is the superlative of "big"?', 'biggest', ['bigest', 'most big', 'bigger'], 'Double the g, then add -est.'],
    ['What is the comparative of "little"?', 'less', ['littler', 'least', 'lesser'], 'Little → less → least.'],
    ['Form an adjective from "beauty".', 'beautiful', ['beautify', 'beautifully', 'beauties'], 'Add -ful (y → i).'],
    ['Form an adjective from "care" meaning "not taking care".', 'careless', ['careful', 'caring', 'cared'], '-less means without.'],
    ['Choose the correct form: Nairobi is ___ than Nyeri.', 'bigger', ['biggest', 'more big', 'big'], 'Use the comparative for two things.'],
    ['Which word is an adverb of place?', 'here', ['quickly', 'yesterday', 'very'], 'It tells where.'],
    ['Which word is an adverb in: "It is very hot today"?', 'very', ['hot', 'it', 'is'], '"Very" describes the adjective "hot".'],
    ['What is the superlative of "many"?', 'most', ['manyest', 'more', 'mostest'], 'Many → more → most.'],
  ]);

  A('g7eng-pron', [
    ['Choose the correct preposition: We have a holiday ___ Monday.', 'on', ['in', 'at', 'by'], 'Use "on" with days.'],
    ['Choose the correct preposition: I wake up early ___ the morning.', 'in', ['on', 'at', 'by'], '"In the morning".'],
    ['Choose the correct preposition: The ball is ___ the two chairs.', 'between', ['among', 'into', 'at'], 'Use "between" for two.'],
    ['Choose the correct article: She ate ___ egg.', 'an', ['a', 'the a', 'any'], '"Egg" begins with a vowel sound.'],
    ['Choose the correct pronoun: ___ and my brother went to the market.', 'I', ['Me', 'Myself', 'Mine'], 'Subject pronoun.'],
    ['Choose the correct word: The red bag is ___.', 'hers', ['her\'s', 'her', 'she'], 'Possessive pronouns have no apostrophe.'],
    ['Choose the correct conjunction: You will fail ___ you work hard.', 'unless', ['because', 'and', 'so'], '"Unless" means "if not".'],
    ['Choose the correct pronoun: Our teacher praised ___ for the good work.', 'us', ['we', 'our', 'ours'], 'Object pronoun after a verb.'],
  ]);

  A('g7eng-sent', [
    ['What does "turn down" mean in: "She turned down the offer"?', 'refused', ['accepted', 'lowered her head', 'repeated'], 'Turn down = refuse.'],
    ['What does "look up" mean in: "Look up the word in a dictionary"?', 'search for', ['look at the sky', 'admire', 'forget'], 'Look up = search for information.'],
    ['What does "bring up" mean in: "She was brought up by her grandmother"?', 'raised', ['carried upstairs', 'scolded', 'forgot'], 'Bring up = raise a child.'],
    ['Choose the correct verb: Everyone ___ to be happy.', 'wants', ['want', 'wanting', 'are wanting'], '"Everyone" is singular.'],
    ['Choose the correct verb: Neither of them ___ late today.', 'is', ['are', 'were', 'have'], '"Neither of them" takes a singular verb.'],
    ['Change to the negative: "He plays the guitar."', 'He does not play the guitar.', ['He not plays the guitar.', 'He does not plays the guitar.', 'He no play the guitar.'], 'Does not + base verb.'],
    ['Choose the correct verb: The girls ___ in the choir.', 'sing', ['sings', 'singing', 'is singing'], 'A plural subject takes a plural verb.'],
    ['A simple sentence has…', 'one subject and one verb', ['two main clauses', 'no verb', 'three conjunctions'], 'One independent clause.'],
  ]);

  A('g7eng-write', [
    ['Which is the correct spelling of the word meaning "needed"?', 'necessary', ['neccessary', 'necesary', 'neccesary'], 'One c, double s.'],
    ['Which is the correct spelling of the second month of the year?', 'February', ['Febuary', 'Febraury', 'Februry'], 'Remember the first r.'],
    ['Choose the correct spelling: I hope to ___ your letter soon.', 'receive', ['recieve', 'receeve', 'riceive'], 'i before e except after c.'],
    ['Which punctuation mark ends a question?', 'Question mark (?)', ['Full stop (.)', 'Comma (,)', 'Apostrophe (\')'], 'Questions end with "?".'],
    ['Which sentence shows strong feeling correctly?', 'What a wonderful goal!', ['What a wonderful goal?', 'what a wonderful goal.', 'What, a wonderful goal'], 'The exclamation mark shows strong feeling.'],
    ['Choose the correct form: This is ___ bag. (one girl named Amina)', 'Amina\'s', ['Aminas', 'Aminas\'', 'Amina'], '\'s shows possession.'],
    ['In "don\'t", the apostrophe shows…', 'a missing letter', ['possession', 'a plural', 'a question'], 'Don\'t = do not.'],
    ['Which word must always begin with a capital letter?', 'Wednesday', ['school', 'teacher', 'morning'], 'Days of the week are proper nouns.'],
  ]);

  A('g8eng-nouns', [
    ['Choose the correct collective noun: a ___ of wolves.', 'pack', ['pride', 'fleet', 'crew'], 'A pack of wolves.'],
    ['Choose the correct collective noun: a ___ of fish.', 'school (shoal)', ['troop', 'pack', 'bundle'], 'A school or shoal of fish.'],
    ['Choose the correct collective noun: a ___ of sticks.', 'bundle', ['bunch', 'pride', 'choir'], 'A bundle of sticks.'],
    ['Choose the correct collective noun: a ___ of bananas.', 'bunch', ['herd', 'crew', 'pack'], 'A bunch of bananas.'],
    ['Choose the correct collective noun: a ___ of singers.', 'choir', ['crew', 'pack', 'fleet'], 'A choir of singers.'],
    ['What is the plural of "bus stop"?', 'bus stops', ['buses stop', 'buses stops', 'bus stopes'], 'Pluralise the main word.'],
    ['Which is a compound noun written with a hyphen?', 'mother-in-law', ['classroom', 'swimming pool', 'teacher'], 'Some compounds use hyphens.'],
    ['Choose the correct verb: The team ___ winning the match.', 'is', ['are', 'were', 'have'], 'The group acts as one.'],
  ]);

  A('g8eng-tense', [
    ['Choose the correct form: She ___ reading a book now.', 'is', ['was', 'were', 'has'], 'Present continuous.'],
    ['Choose the correct form: We ___ sleeping when it started to rain.', 'were', ['are', 'was', 'have'], 'Past continuous with "we".'],
    ['Choose the correct form: They ___ travel to Kisumu tomorrow.', 'will', ['have', 'had', 'were'], 'Future tense.'],
    ['Choose the correct word: Have you finished your homework ___?', 'yet', ['since', 'ago', 'for'], '"Yet" is used in questions and negatives.'],
    ['Choose the correct form: I have ___ eaten my lunch.', 'just', ['since', 'yet', 'ago'], '"Just" means a short time ago.'],
    ['Which is a form of the auxiliary "have"?', 'had', ['did', 'was', 'does'], 'Have, has and had.'],
    ['Choose the correct form: ___ she speak French?', 'Does', ['Do', 'Is', 'Have'], '"Does" with he/she/it.'],
    ['Choose the correct form: By the time the teacher came, we ___ the work.', 'had finished', ['have finished', 'finish', 'are finishing'], 'Past perfect for the earlier past action.'],
  ]);

  A('g8eng-adj', [
    ['Which word is an adverb of manner?', 'carefully', ['always', 'here', 'soon'], 'It tells how.'],
    ['Choose the correct quantifier: There are ___ people in the hall; it is full.', 'many', ['much', 'little', 'a little'], '"People" is countable.'],
    ['Choose the correct quantifier: Add ___ sugar to the tea.', 'a little', ['a few', 'many', 'several'], '"Sugar" is uncountable.'],
    ['Choose the correct order of adjectives for the dog:', 'a small black Kenyan dog', ['a black small Kenyan dog', 'a Kenyan black small dog', 'a small Kenyan black dog'], 'size – colour – origin.'],
    ['Choose the correct order of adjectives for the chair:', 'a lovely old wooden chair', ['a wooden old lovely chair', 'an old lovely wooden chair', 'a lovely wooden old chair'], 'opinion – age – material.'],
    ['Where does the adverb go? Choose the correct sentence with "always".', 'He is always on time.', ['He always is on time.', 'Always he is on time.', 'He is on always time.'], 'Adverbs of frequency come after "be".'],
    ['Where does the adverb go? Choose the correct sentence with "usually".', 'She usually walks to school.', ['She walks usually to school.', 'Usually she walk to school.', 'She usually walk to school.'], 'Before the main verb.'],
    ['"Few friends" means…', 'not enough friends', ['a good number of friends', 'too many friends', 'no friends'], '"Few" has a negative meaning.'],
  ]);

  A('g8eng-voice', [
    ['Change to the passive: "Wanjiru wrote the letter."', 'The letter was written by Wanjiru.', ['The letter is written by Wanjiru.', 'The letter wrote by Wanjiru.', 'Wanjiru was written the letter.'], 'Past: was + past participle.'],
    ['Change to the passive: "The farmer has sold the cows."', 'The cows have been sold by the farmer.', ['The cows has sold by the farmer.', 'The cows were sell by the farmer.', 'The cows have sold by the farmer.'], 'Present perfect: have been + past participle.'],
    ['Which word is a coordinating conjunction?', 'but', ['because', 'although', 'unless'], 'FANBOYS: for, and, nor, but, or, yet, so.'],
    ['Choose the correct question tag: He is a doctor, ___?', 'isn\'t he', ['is he', 'doesn\'t he', 'wasn\'t he'], 'A positive statement takes a negative tag.'],
    ['Choose the correct question tag: They didn\'t come, ___?', 'did they', ['didn\'t they', 'do they', 'were they'], 'A negative statement takes a positive tag.'],
    ['Choose the correct question word: ___ did you arrive? — Yesterday.', 'When', ['Where', 'Who', 'Whose'], '"When" asks about time.'],
    ['Choose the correct question word: ___ do you live? — In Kisumu.', 'Where', ['When', 'Why', 'Which'], '"Where" asks about place.'],
    ['In the passive voice, the verb is formed with…', 'be + past participle', ['have + base verb', 'do + -ing', 'will + -ing'], 'For example: is cleaned, was written.'],
  ]);

  A('g8eng-study', [
    ['Which reference book has maps?', 'An atlas', ['A thesaurus', 'A dictionary', 'A diary'], 'Atlases contain maps.'],
    ['Which reference book gives detailed information on many subjects?', 'An encyclopaedia', ['A thesaurus', 'An atlas', 'A novel'], 'Encyclopaedias explain topics in detail.'],
    ['Which word comes FIRST in a dictionary?', 'banana', ['basket', 'bread', 'butter'], 'b-a-n comes before b-a-s.'],
    ['When making notes you should…', 'write only the main points in your own words', ['copy every sentence', 'include all the examples', 'write in full paragraphs only'], 'Notes are short.'],
    ['The character who opposes the main character is the…', 'antagonist', ['protagonist', 'narrator', 'author'], 'The antagonist creates conflict.'],
    ['Giving human qualities to non-human things, e.g. "The wind whispered", is…', 'personification', ['simile', 'alliteration', 'metaphor'], 'Wind cannot really whisper.'],
    ['A comparison using "like" or "as" is a…', 'simile', ['metaphor', 'stanza', 'plot'], '"As brave as a lion".'],
    ['Words at the end of lines in a poem that sound the same are called…', 'rhyme', ['plot', 'setting', 'theme'], 'For example: cat and hat.'],
  ]);

  /* ---------- Kiswahili ---------- */
  A('g7kis-nomino', [
    ['Kamilisha: ___ la watu.', 'Umati', ['Kicha', 'Shada', 'Bunda'], 'Umati wa watu — nomino ya makundi.'],
    ['Kamilisha: ___ cha funguo.', 'Kicha', ['Umati', 'Kikosi', 'Shada'], 'Kicha cha funguo.'],
    ['Kamilisha: ___ wa magari.', 'Msafara', ['Kundi', 'Bunda', 'Shada'], 'Msafara wa magari.'],
    ['Ipi ni nomino ya kawaida?', 'kalamu', ['Wanjiku', 'Mombasa', 'Jumatatu'], 'Nomino za kawaida si majina mahususi.'],
    ['Ipi ni nomino ya dhahania?', 'furaha', ['meza', 'mtoto', 'mti'], 'Furaha haishikiki.'],
    ['Ukubwa wa "mti" ni…', 'jiti', ['kijiti', 'mijiti', 'mtiti'], 'mti → jiti.'],
    ['Udogo wa "mti" ni…', 'kijiti', ['jiti', 'majiti', 'mtiti'], 'mti → kijiti.'],
    ['Ipi ni nomino ya wingi isiyo na umoja?', 'maziwa', ['kiti', 'jicho', 'mtu'], 'Maziwa hayana umoja.'],
  ]);

  A('g7kis-nyakati', [
    ['Kanusha: "Nilisoma kitabu."', 'Sikusoma kitabu.', ['Sisomi kitabu.', 'Sitasoma kitabu.', 'Nilisoma si kitabu.'], 'Wakati uliopita hutumia -ku-.'],
    ['Kanusha: "Nitaenda sokoni."', 'Sitaenda sokoni.', ['Siendi sokoni.', 'Sikuenda sokoni.', 'Nitaenda si sokoni.'], 'Wakati ujao: si- + -ta-.'],
    ['Kanusha: "Wanakula."', 'Hawali.', ['Hawakula.', 'Hawatakula.', 'Wanakula si.'], 'Wakati uliopo: kitenzi huishia kwa -i.'],
    ['Kiambishi cha wakati uliopo ni…', '-na-', ['-li-', '-ta-', '-me-'], 'Ninasoma.'],
    ['Kiambishi cha ukanushaji cha nafsi ya kwanza umoja (mimi) ni…', 'si-', ['hu-', 'ha-', 'hatu-'], 'Mimi sisomi.'],
    ['Kiambishi cha ukanushaji cha nafsi ya tatu wingi (wao) ni…', 'hawa-', ['hatu-', 'ham-', 'ha-'], 'Wao hawasomi.'],
    ['Ipi iko katika wakati ujao?', 'Tutacheza kesho.', ['Tulicheza jana.', 'Tunacheza sasa.', 'Tulikuwa tukicheza.'], '-ta- ni wakati ujao.'],
    ['Ipi iko katika wakati uliopita?', 'Alilala mapema.', ['Analala sasa.', 'Atalala mapema.', 'Hulala mapema.'], '-li- ni wakati uliopita.'],
  ]);

  A('g7kis-vitenzi', [
    ['Kauli ya kutendea ya "soma" ni…', 'somea', ['somwa', 'someka', 'somesha'], 'soma → somea.'],
    ['Kauli ya kutendwa ya "soma" ni…', 'somwa', ['somea', 'somesha', 'someka'], 'soma → somwa.'],
    ['Kauli ya kutendwa ya "leta" ni…', 'letwa', ['letea', 'letesha', 'leteka'], 'leta → letwa.'],
    ['Kauli ya kutendea ya "andika" ni…', 'andikia', ['andikwa', 'andikisha', 'andikika'], 'andika → andikia.'],
    ['Katika "Baba ni mkulima", kitenzi kishirikishi ni…', 'ni', ['Baba', 'mkulima', 'hakuna'], '"Ni" huonyesha uhusiano.'],
    ['Katika "Juma anacheza mpira", kitenzi kikuu ni…', 'anacheza', ['Juma', 'mpira', 'ni'], 'Hubeba maana kuu.'],
    ['Andika katika kauli ya kutendwa: "Mama alipika chakula."', 'Chakula kilipikwa na mama.', ['Chakula kilipikia mama.', 'Mama alipikwa chakula.', 'Chakula kinapika mama.'], 'Kutendwa: -wa.'],
    ['Katika "Mama yuko sokoni", kitenzi kishirikishi ni…', 'yuko', ['Mama', 'sokoni', 'ni'], 'yu + -ko huonyesha mahali.'],
  ]);

  A('g7kis-ngeli', [
    ['"Mtoto" yuko katika ngeli gani?', 'A-WA', ['U-I', 'KI-VI', 'LI-YA'], 'Viumbe hai huwa A-WA.'],
    ['"Tunda" liko katika ngeli gani?', 'LI-YA', ['A-WA', 'KI-VI', 'U-I'], 'tunda – matunda.'],
    ['"Kitabu" kiko katika ngeli gani?', 'KI-VI', ['LI-YA', 'U-I', 'A-WA'], 'kitabu – vitabu.'],
    ['Kamilisha: Watoto ___ nacheza.', 'wa', ['a', 'ki', 'li'], 'A-WA wingi: wa-.'],
    ['Kamilisha: Viti ___ mevunjika.', 'vi', ['ki', 'i', 'ya'], 'KI-VI wingi: vi-.'],
    ['Kamilisha: Viti ___ shule.', 'vya', ['cha', 'ya', 'wa'], 'KI-VI wingi: vya.'],
    ['Andika kwa wingi: "Mti umeanguka."', 'Miti imeanguka.', ['Miti umeanguka.', 'Mimiti imeanguka.', 'Miti zimeanguka.'], 'U-I: u → i.'],
    ['Andika kwa wingi: "Tunda limeiva."', 'Matunda yameiva.', ['Matunda limeiva.', 'Tunda yameiva.', 'Matunda vimeiva.'], 'LI-YA: li → ya.'],
  ]);

  A('g7kis-sentensi', [
    ['Kinyume cha "ingia" ni…', 'toka', ['panda', 'funga', 'anza'], 'ingia – toka.'],
    ['Kinyume cha "refu" ni…', 'fupi', ['kubwa', 'pana', 'nene'], 'refu – fupi.'],
    ['Kinyume cha "anza" ni…', 'maliza', ['jibu', 'shuka', 'uza'], 'anza – maliza.'],
    ['Kinyume cha "mchana" ni…', 'usiku', ['asubuhi', 'jioni', 'leo'], 'mchana – usiku.'],
    ['Kinyume cha "jibu" ni…', 'uliza', ['sahau', 'toka', 'funga'], 'jibu – uliza.'],
    ['Katika usemi wa taarifa, "kesho" hubadilika kuwa…', 'siku iliyofuata', ['jana', 'leo', 'siku hiyo'], 'kesho → siku iliyofuata.'],
    ['Katika usemi wa taarifa, "huyu" hubadilika kuwa…', 'yule', ['hawa', 'huyo huyo', 'hapa'], 'huyu → yule.'],
    ['Usemi halisi huandikwa ndani ya…', 'alama za kunukuu', ['mabano', 'kistari', 'nukta tu'], 'Maneno halisi ya msemaji hunukuliwa.'],
  ]);

  A('g7kis-kuandika', [
    ['Katika barua ya kirafiki, "Mpendwa rafiki yangu," ni…', 'mtajo', ['hitimisho', 'anwani', 'kiini'], 'Mtajo huja baada ya anwani.'],
    ['Barua ya kirafiki haina…', 'anwani ya mpokeaji', ['anwani ya mwandishi', 'tarehe', 'salamu'], 'Ni barua ya kirafiki, si rasmi.'],
    ['Kikomo (.) hutumika…', 'mwisho wa sentensi', ['mwanzo wa sentensi', 'katikati ya neno', 'kuonyesha swali'], 'Huonyesha sentensi imeisha.'],
    ['Majina ya pekee huanza kwa…', 'herufi kubwa', ['herufi ndogo', 'nambari', 'kikomo'], 'Mfano: Wanjiku, Mombasa.'],
    ['Ipi ni fasihi simulizi?', 'Vitendawili', ['Riwaya', 'Tamthilia iliyoandikwa', 'Novela'], 'Hupitishwa kwa mdomo.'],
    ['Methali na nyimbo za jadi ni sehemu ya…', 'fasihi simulizi', ['fasihi andishi', 'barua rasmi', 'viakifishi'], 'Hupitishwa kwa mdomo.'],
    ['Novela ni…', 'hadithi ndefu kuliko hadithi fupi lakini fupi kuliko riwaya', ['shairi fupi', 'kitendawili', 'barua'], 'Ni kazi ya fasihi andishi.'],
    ['Watu au wanyama wanaotenda katika hadithi huitwa…', 'wahusika', ['mandhari', 'msuko', 'dhamira'], 'Wahusika hutenda matukio.'],
  ]);

  A('g8kis-viwakilishi', [
    ['Kiwakilishi cha nafsi ya kwanza wingi ni…', 'sisi', ['wao', 'nyinyi', 'mimi'], 'Mimi – sisi.'],
    ['Kiwakilishi cha nafsi ya pili umoja ni…', 'wewe', ['yeye', 'mimi', 'nyinyi'], 'Wewe – nyinyi.'],
    ['Katika "Wengi wameondoka", "wengi" ni kiwakilishi cha…', 'idadi', ['sifa', 'nafsi', 'kumiliki'], 'Huonyesha idadi.'],
    ['Katika "Yupi ni dada yako?", "yupi" ni kiwakilishi…', 'kiulizi', ['kionyeshi', 'cha nafsi', 'kimilikishi'], 'Huuliza swali.'],
    ['Kiwakilishi kionyeshi cha mbali cha "kitabu" ni…', 'kile', ['hiki', 'huyu', 'lile'], 'kitabu (KI-VI): hiki / kile.'],
    ['Kiwakilishi kionyeshi cha karibu cha wingi kwa watu ni…', 'hawa', ['wale', 'huyu', 'hivi'], 'huyu – hawa.'],
    ['Katika "Vyetu vimeibwa", "vyetu" ni…', 'kimilikishi', ['kionyeshi', 'kiulizi', 'cha idadi'], 'Huonyesha umiliki.'],
    ['"Papa hapa" ni mfano wa…', 'kisisitizi', ['kiulizi', 'kimilikishi', 'cha idadi'], 'Hurudia kwa msisitizo.'],
  ]);

  A('g8kis-hali', [
    ['Kanusha: "Mimi husoma kila asubuhi."', 'Mimi sisomi kila asubuhi.', ['Mimi sikusoma kila asubuhi.', 'Mimi sitasoma kila asubuhi.', 'Mimi husomi kila asubuhi.'], 'Mazoea hukanushwa kama wakati uliopo.'],
    ['Kanusha: "Wamefika."', 'Hawajafika.', ['Hawakufika.', 'Hawafiki.', 'Hawatafika.'], 'Timilifu hukanushwa kwa -ja-.'],
    ['Kiambishi cha ukanushaji wa hali timilifu ni…', '-ja-', ['-ku-', '-ta-', '-hu-'], 'Ameondoka → Hajaondoka.'],
    ['"Tumemaliza kazi" iko katika…', 'hali timilifu', ['hali ya mazoea', 'wakati ujao', 'wakati uliopita'], '-me- ni timilifu.'],
    ['"Kesho saa hizi nitakuwa nimefika Mombasa" iko katika…', 'wakati ujao hali timilifu', ['wakati uliopita hali timilifu', 'hali ya mazoea', 'wakati uliopo'], 'Nitakuwa + -me-.'],
    ['Ipi iko katika hali ya mazoea?', 'Ndege huimba asubuhi.', ['Ndege wameimba.', 'Ndege wataimba.', 'Ndege waliimba.'], '-hu- huonyesha mazoea.'],
    ['Andika katika wakati uliopita hali timilifu: "Nimesoma."', 'Nilikuwa nimesoma.', ['Nitakuwa nimesoma.', 'Ninasoma.', 'Husoma.'], 'Nilikuwa + -me-.'],
    ['Kanusha: "Mtoto amelala."', 'Mtoto hajalala.', ['Mtoto hakulala.', 'Mtoto halali.', 'Mtoto hatalala.'], '-ja- kwa timilifu.'],
  ]);

  A('g8kis-vivumishi', [
    ['Kamilisha: Mtoto ___ anacheza. (-zuri)', 'mzuri', ['kizuri', 'zuri', 'wazuri'], 'A-WA umoja: m-.'],
    ['Kamilisha: Gari ___ limefika. (-pya)', 'jipya', ['kipya', 'mpya', 'mapya'], 'LI-YA umoja: ji-.'],
    ['Kamilisha: Magari ___ yamefika. (-pya)', 'mapya', ['jipya', 'vipya', 'wapya'], 'LI-YA wingi: ma-.'],
    ['Kamilisha: Mti ___ umeanguka. (kionyeshi cha karibu)', 'huu', ['hiki', 'hili', 'huyu'], 'U-I umoja: huu.'],
    ['Kamilisha: Kitabu ___ kimepotea. (-angu)', 'changu', ['vyangu', 'langu', 'wangu'], 'KI-VI umoja: changu.'],
    ['Kamilisha: Miti ___ imekatwa. (-nne)', 'minne', ['wanne', 'vinne', 'manne'], 'U-I wingi: mi-.'],
    ['Katika "Watoto wachache wamefika", "wachache" ni kivumishi cha…', 'idadi', ['sifa', 'kumiliki', 'kuonyesha'], 'Huonyesha idadi.'],
    ['Katika "Gari lile ni la polisi", "lile" ni…', 'kivumishi kionyeshi', ['kivumishi cha sifa', 'kivumishi cha idadi', 'kimilikishi'], 'Huonyesha mahali.'],
  ]);

  A('g8kis-ngeli', [
    ['"Meza" iko katika ngeli gani?', 'I-ZI', ['U-U', 'I-I', 'U-YA'], 'meza – meza (imeharibika / zimeharibika).'],
    ['"Damu" iko katika ngeli gani?', 'I-I', ['I-ZI', 'U-U', 'U-YA'], 'Haina wingi tofauti.'],
    ['"Ugali" uko katika ngeli gani?', 'U-U', ['U-YA', 'I-I', 'I-ZI'], 'ugali umeiva.'],
    ['"Unyoya" uko katika ngeli gani?', 'U-YA', ['U-U', 'I-ZI', 'KI-VI'], 'unyoya – manyoya.'],
    ['Wingi wa "unyoya" ni…', 'manyoya', ['nyoya', 'vinyoya', 'unyoya'], 'U-YA: u → ma.'],
    ['Kamilisha: Kalamu ___ (wingi) zimepotea. (-angu)', 'zangu', ['yangu', 'vyangu', 'changu'], 'I-ZI wingi: zangu.'],
    ['Kamilisha: Chumvi ___ meisha.', 'i', ['zi', 'u', 'ya'], 'I-I: chumvi imeisha.'],
    ['Kamilisha: Kuta ___ meanguka.', 'zi', ['i', 'u', 'ya'], 'U-ZI wingi: zi-.'],
  ]);

  A('g8kis-kuandika', [
    ['Ritifaa hutumika kuonyesha…', 'sauti ya ng\' au herufi iliyoachwa', ['swali', 'mwisho wa sentensi', 'maneno halisi ya msemaji'], 'Mfano: ng\'ombe.'],
    ['Alama za kunukuu (" ") hutumika ku…', 'onyesha maneno halisi ya msemaji', ['onyesha hisia', 'onyesha "au"', 'maliza sentensi'], 'Usemi halisi.'],
    ['Katika tarehe 12/12/2026, alama "/" inaitwa…', 'mshazari', ['ritifaa', 'kikomo', 'kistari'], 'Mshazari hutenganisha tarehe.'],
    ['Hadithi ya Fumo Liyongo ni mfano wa…', 'mighani', ['hurafa', 'visasili', 'hekaya'], 'Ni hadithi ya shujaa.'],
    ['Hadithi ya Sungura mjanja ni mfano wa…', 'hurafa', ['mighani', 'visasili', 'tamthilia'], 'Wahusika ni wanyama.'],
    ['Hadithi inayoeleza kwa nini kuku huchakura ni mfano wa…', 'visasili', ['mighani', 'hekaya', 'hurafa'], 'Inaeleza chanzo cha jambo.'],
    ['Tamthilia hugawanywa katika…', 'maonyesho', ['mistari ya shairi', 'beti', 'aya tu'], 'Ina maonyesho na matendo.'],
    ['Ipi ni alama ya hisi?', '!', ['?', '/', '\''], 'Lo! Ameshinda!'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
