/* English, Grades 7 and 8 — KICD Junior School designs (revised 2024).
   Focus: Grammar in Use, plus the testable parts of Reading and Writing (comprehension skills,
   punctuation, spelling, functional writing). Speaking and composition are marked by the teacher. */
(function (G) {
  'use strict';
  const H = G.H;
  const T = (grade, id, strand, sub, title, lesson, rows) => H.addBankTopic({ id, grade, subject: 'eng', strand, sub, title, lesson }, rows);

  /* ================= GRADE 7 ================= */
  T(7, 'g7eng-nouns', 'Grammar in Use', '1.3.1–2.3.1', 'Nouns', `
<p>A <b>noun</b> names a person, place, thing or idea.</p>
<ul><li><b>Proper nouns</b> name particular people or places and begin with a capital letter: <i>Wanjiku, Kisumu, Monday</i>.</li><li><b>Common nouns</b>: <i>girl, town, book</i>.</li><li><b>Abstract nouns</b> name ideas or feelings you cannot touch: <i>honesty, joy, freedom</i>.</li><li><b>Collective nouns</b> name a group: a <i>herd</i> of cattle, a <i>flock</i> of sheep, a <i>swarm</i> of bees, a <i>bunch</i> of keys.</li><li><b>Countable</b> nouns have plurals (<i>chair → chairs</i>); <b>uncountable</b> nouns do not (<i>water, sugar, furniture, information, advice</i>).</li></ul>
<h4>Plurals</h4><p>Most add -s; nouns ending in s, x, ch, sh add -es (<i>boxes, churches</i>); consonant + y → -ies (<i>baby → babies</i>); some end -f → -ves (<i>knife → knives, leaf → leaves</i>); irregular: <i>child → children, tooth → teeth, mouse → mice, sheep → sheep</i>.</p>`, [
    ['Which word is an abstract noun?', 'honesty', ['table', 'Nairobi', 'teacher'], 'You cannot touch honesty.'],
    ['Which word is a proper noun?', 'Mombasa', ['city', 'river', 'happiness'], 'Proper nouns name particular places.'],
    ['Choose the correct collective noun: a ___ of bees.', 'swarm', ['herd', 'pride', 'bunch'], 'A swarm of bees.'],
    ['Choose the correct collective noun: a ___ of cattle.', 'herd', ['flock', 'swarm', 'school'], 'A herd of cattle.'],
    ['What is the plural of "knife"?', 'knives', ['knifes', 'knifs', 'knive'], '-f changes to -ves.'],
    ['What is the plural of "child"?', 'children', ['childs', 'childrens', 'childes'], 'An irregular plural.'],
    ['Which noun is uncountable?', 'furniture', ['chair', 'table', 'bed'], 'We say "a piece of furniture".'],
    ['What is the plural of "baby"?', 'babies', ['babys', 'babyes', 'babis'], 'Consonant + y → ies.'],
    ['Which sentence is correct?', 'She gave me some good advice.', ['She gave me some good advices.', 'She gave me an advice.', 'She gave me many advices.'], '"Advice" is uncountable.'],
    ['What is the plural of "tooth"?', 'teeth', ['tooths', 'teeths', 'toothes'], 'Irregular plural.'],
    ['Choose the correct collective noun: a ___ of sheep.', 'flock', ['herd', 'swarm', 'pack'], 'A flock of sheep (or birds).'],
    ['Which word is a common noun?', 'mountain', ['Kilimanjaro', 'Kenya', 'Wednesday'], 'It names any mountain.'],
  ]);

  T(7, 'g7eng-verbs', 'Grammar in Use', '3.3.1–4.3.1', 'Verbs and Tenses: Regular and Irregular', `
<p>A <b>verb</b> shows an action or a state: <i>run, eat, is, seem</i>.</p>
<p><b>Regular verbs</b> form the past by adding -ed: <i>walk → walked, play → played, stop → stopped, carry → carried</i>.</p>
<p><b>Irregular verbs</b> change in other ways:</p>
<table class="pv"><tr><th>Present</th><th>Past</th><th>Past participle</th></tr>
<tr><td>go</td><td>went</td><td>gone</td></tr><tr><td>eat</td><td>ate</td><td>eaten</td></tr><tr><td>write</td><td>wrote</td><td>written</td></tr><tr><td>bring</td><td>brought</td><td>brought</td></tr><tr><td>sing</td><td>sang</td><td>sung</td></tr><tr><td>teach</td><td>taught</td><td>taught</td></tr><tr><td>buy</td><td>bought</td><td>bought</td></tr><tr><td>swim</td><td>swam</td><td>swum</td></tr><tr><td>catch</td><td>caught</td><td>caught</td></tr></table>
<h4>Simple present and simple past</h4><p>The <b>simple present</b> is for habits and facts: <i>She <b>walks</b> to school every day. Water <b>boils</b> at 100 °C.</i> With he/she/it add -s or -es. The <b>simple past</b> is for finished actions: <i>We <b>visited</b> Lamu last year.</i></p>`, [
    ['What is the past tense of "bring"?', 'brought', ['bringed', 'brang', 'brung'], 'An irregular verb.'],
    ['What is the past tense of "teach"?', 'taught', ['teached', 'tought', 'teachd'], 'Irregular: teach – taught – taught.'],
    ['Which verb is regular?', 'play', ['go', 'eat', 'swim'], 'play → played.'],
    ['Choose the correct form: Yesterday, Juma ___ a letter to his uncle.', 'wrote', ['writes', 'written', 'writing'], 'Simple past for a finished action.'],
    ['Choose the correct form: My sister ___ to school every morning.', 'walks', ['walk', 'walked yesterday', 'walking'], 'Simple present with "she" takes -s.'],
    ['What is the past tense of "stop"?', 'stopped', ['stoped', 'stopt', 'stopping'], 'Double the consonant: stopped.'],
    ['Choose the correct form: Water ___ at 100 °C.', 'boils', ['boil', 'boiled', 'is boil'], 'A fact uses the simple present.'],
    ['What is the past participle of "write"?', 'written', ['wrote', 'writed', 'writ'], 'I have written.'],
    ['What is the past tense of "carry"?', 'carried', ['carryed', 'carred', 'carry'], 'Consonant + y → ied.'],
    ['Choose the correct form: The choir ___ beautifully at the festival last week.', 'sang', ['sung', 'sings', 'singed'], 'Past tense of sing is sang.'],
    ['What is the past tense of "catch"?', 'caught', ['catched', 'cought', 'catch'], 'Irregular.'],
    ['Which sentence is in the simple past tense?', 'They planted trees on Saturday.', ['They plant trees every year.', 'They are planting trees.', 'They will plant trees.'], 'Planted = past.'],
  ]);

  T(7, 'g7eng-adj', 'Grammar in Use', '5.3.1, 6.3.1, 11.3.1', 'Adjectives and Adverbs', `
<p>An <b>adjective</b> describes a noun: <i>a <b>tall</b> tree, a <b>red</b> dress</i>. An <b>adverb</b> describes a verb, adjective or another adverb, often telling how, when or where: <i>She ran <b>quickly</b>. We arrived <b>early</b>. It is <b>very</b> hot.</i></p>
<h4>Comparison of adjectives</h4>
<table class="pv"><tr><th>Positive</th><th>Comparative</th><th>Superlative</th></tr>
<tr><td>tall</td><td>taller</td><td>tallest</td></tr><tr><td>big</td><td>bigger</td><td>biggest</td></tr><tr><td>happy</td><td>happier</td><td>happiest</td></tr><tr><td>beautiful</td><td>more beautiful</td><td>most beautiful</td></tr><tr><td>good</td><td>better</td><td>best</td></tr><tr><td>bad</td><td>worse</td><td>worst</td></tr><tr><td>little</td><td>less</td><td>least</td></tr><tr><td>many / much</td><td>more</td><td>most</td></tr></table>
<p>Use the <b>comparative</b> for two things (<i>taller than</i>) and the <b>superlative</b> for three or more (<i>the tallest in the class</i>).</p>
<h4>Forming adjectives</h4><p>Add suffixes to nouns or verbs: <i>beauty → beautiful, danger → dangerous, care → careless / careful, wash → washable, nation → national, child → childish</i>.</p>`, [
    ['Choose the correct form: Mount Kenya is ___ than Mount Elgon.', 'higher', ['highest', 'more high', 'high'], 'Comparing two things uses the comparative.'],
    ['Choose the correct form: Amani is the ___ runner in our school.', 'fastest', ['faster', 'most fast', 'fast'], 'Superlative for more than two.'],
    ['What is the superlative of "good"?', 'best', ['goodest', 'better', 'most good'], 'Irregular: good, better, best.'],
    ['What is the comparative of "bad"?', 'worse', ['badder', 'worst', 'more bad'], 'Irregular: bad, worse, worst.'],
    ['Which word is an adverb in: "The old man walked slowly"?', 'slowly', ['old', 'man', 'walked'], 'It tells how he walked.'],
    ['Choose the correct form: This is the ___ beautiful dress in the shop.', 'most', ['more', 'much', 'very'], 'Long adjectives use "most".'],
    ['Form an adjective from "danger".', 'dangerous', ['dangerful', 'dangerly', 'dangerness'], 'danger + -ous.'],
    ['Form an adjective from "nation".', 'national', ['nationful', 'nationous', 'nationy'], 'nation + -al.'],
    ['What is the comparative of "happy"?', 'happier', ['more happy', 'happyer', 'happiest'], 'y → ier.'],
    ['Which word is an adjective in: "She wore a beautiful dress"?', 'beautiful', ['wore', 'dress', 'she'], 'It describes the dress.'],
    ['Choose the correct form: Of the two sisters, Mary is the ___.', 'taller', ['tallest', 'most tall', 'tall'], 'Only two people: comparative.'],
    ['Which word is an adverb of time?', 'yesterday', ['quickly', 'here', 'very'], 'It tells when.'],
  ]);

  T(7, 'g7eng-pron', 'Grammar in Use', '7.3.1–10.3.1', 'Pronouns, Prepositions, Conjunctions and Determiners', `
<h4>Pronouns</h4><p><b>Personal pronouns</b> replace nouns: subject <i>I, you, he, she, it, we, they</i>; object <i>me, you, him, her, it, us, them</i>. <b>Possessive pronouns</b>: <i>mine, yours, his, hers, ours, theirs</i> (no apostrophe!). Possessive adjectives come before nouns: <i>my, your, his, her, its, our, their</i>.</p>
<h4>Prepositions</h4><p>Show position or time: <i>in, on, at, under, between, among, beside, into</i>. Time: <b>at</b> 6 o'clock, <b>on</b> Monday / on 12th December, <b>in</b> March / in 2026 / in the morning. Use <b>between</b> for two and <b>among</b> for more than two.</p>
<h4>Conjunctions</h4><p>Join words or sentences: <i>and, but, or, so, because, although, unless, while</i>.</p>
<h4>Determiners</h4><p>Come before nouns: articles <b>a / an / the</b> (<i>an</i> before a vowel <b>sound</b>: an egg, an hour, a university), demonstratives <i>this, that, these, those</i>, and quantifiers <i>some, many, much, few, little</i>.</p>`, [
    ['Choose the correct pronoun: The teacher gave the books to Amina and ___.', 'me', ['I', 'mine', 'myself'], 'After "to" use the object form.'],
    ['Choose the correct word: This pen is ___.', 'mine', ['my', 'me', 'I'], 'A possessive pronoun stands alone.'],
    ['Choose the correct word: The dog wagged ___ tail.', 'its', ['it\'s', 'it', 'his own\'s'], '"It\'s" means "it is".'],
    ['Choose the correct preposition: The match starts ___ 3 o\'clock.', 'at', ['on', 'in', 'by'], 'At for clock times.'],
    ['Choose the correct preposition: Kenya became independent ___ 1963.', 'in', ['on', 'at', 'by'], 'In for years.'],
    ['Choose the correct preposition: The sweets were shared ___ the three girls.', 'among', ['between', 'on', 'into'], 'Among for more than two.'],
    ['Choose the correct conjunction: I stayed at home ___ I was sick.', 'because', ['but', 'or', 'although'], 'It gives a reason.'],
    ['Choose the correct conjunction: She is poor ___ she is very generous.', 'but', ['because', 'so', 'or'], 'It shows contrast.'],
    ['Choose the correct article: He waited for ___ hour.', 'an', ['a', 'the', 'some'], '"Hour" starts with a vowel sound.'],
    ['Choose the correct article: She studies at ___ university in Eldoret.', 'a', ['an', 'some', 'these'], '"University" starts with a "y" sound.'],
    ['Choose the correct determiner: ___ books on this shelf are new.', 'These', ['This', 'That', 'A'], 'Plural near: these.'],
    ['Choose the correct word: There is very ___ water in the tank.', 'little', ['few', 'many', 'a few'], 'Little for uncountable nouns.'],
  ]);

  T(7, 'g7eng-sent', 'Grammar in Use', '12.3.1–15.3.1', 'Phrasal Verbs, Simple Sentences and Agreement', `
<h4>Phrasal verbs</h4><p>A verb + a small word that together have a new meaning: <i>give up</i> (stop trying), <i>look after</i> (care for), <i>put off</i> (postpone), <i>turn down</i> (refuse), <i>look up</i> (search for in a dictionary), <i>run out of</i> (have none left), <i>call off</i> (cancel), <i>bring up</i> (raise a child).</p>
<h4>Simple sentences</h4><p>A <b>simple sentence</b> has one subject and one verb (one independent clause): <i>The bus arrived late.</i></p>
<h4>Subject–verb agreement</h4><p>A singular subject takes a singular verb; a plural subject takes a plural verb: <i>The boy <b>plays</b>. The boys <b>play</b>.</i> Watch out for: <i>Each / Every / Everyone / Neither of them</i> → singular. <i>The box of pencils <b>is</b> here</i> (the subject is "box").</p>
<h4>Affirmative and negative</h4><p><i>She likes mangoes. → She <b>does not like</b> mangoes. They went. → They <b>did not go</b>.</i> Avoid double negatives: "I don't have <b>any</b>", not "I don't have none".</p>`, [
    ['What does "put off" mean in: "The meeting was put off until Friday"?', 'postponed', ['cancelled forever', 'started', 'ended early'], 'Put off = postpone.'],
    ['What does "look after" mean?', 'take care of', ['look behind', 'search for', 'admire'], 'She looks after her brother.'],
    ['What does "give up" mean in: "Never give up on your dreams"?', 'stop trying', ['give away', 'increase', 'start'], 'Give up = quit.'],
    ['What does "run out of" mean in: "We have run out of sugar"?', 'have none left', ['have plenty', 'run away from', 'buy more'], 'The sugar is finished.'],
    ['Choose the correct verb: Each of the learners ___ a textbook.', 'has', ['have', 'are having', 'were having'], '"Each" is singular.'],
    ['Choose the correct verb: The box of mangoes ___ on the table.', 'is', ['are', 'were', 'have'], 'The subject is "box".'],
    ['Choose the correct verb: My brothers ___ football every evening.', 'play', ['plays', 'is playing', 'has play'], 'Plural subject, plural verb.'],
    ['Change to the negative: "She sings in the choir."', 'She does not sing in the choir.', ['She not sings in the choir.', 'She does not sings in the choir.', 'She no sing in the choir.'], 'Does not + base form.'],
    ['Change to the negative: "They went to the market."', 'They did not go to the market.', ['They did not went to the market.', 'They not went to the market.', 'They no go to the market.'], 'Did not + base form.'],
    ['Which sentence is correct?', 'I don\'t have any money.', ['I don\'t have no money.', 'I have not no money.', 'I don\'t have none money.'], 'Avoid double negatives.'],
    ['Which is a simple sentence?', 'The farmers harvested maize.', ['The farmers harvested maize and they sold it.', 'When it rained, the farmers planted.', 'I know that he came.'], 'One subject and one verb.'],
    ['What does "call off" mean in: "The match was called off because of rain"?', 'cancelled', ['started', 'won', 'shouted'], 'Call off = cancel.'],
  ]);

  T(7, 'g7eng-write', 'Reading and Writing', '2.5.1, 5.5.1, 6.5.1, 15.5.1', 'Punctuation, Spelling and Functional Writing', `
<h4>Punctuation</h4><ul><li><b>Capital letters</b>: start of a sentence, names, "I", days, months.</li><li><b>Full stop</b> (.) ends statements; <b>question mark</b> (?) ends questions; <b>exclamation mark</b> (!) shows strong feeling.</li><li><b>Comma</b> (,) separates items in a list and after introductory words.</li><li><b>Apostrophe</b> (') shows possession (<i>Amina's bag, the girls' room</i>) or a missing letter (<i>don't, it's</i>).</li><li><b>Quotation marks</b> (" ") enclose the exact words spoken.</li></ul>
<h4>Commonly misspelt words</h4><p>receive, believe, necessary, beginning, separate, environment, government, February, Wednesday, tomorrow, accommodation, definitely. Rule: "i before e except after c" (<i>believe, receive</i>).</p>
<h4>Friendly letter</h4><p>Has the <b>writer's address</b> and <b>date</b> at the top right, a salutation (<i>Dear Akinyi,</i>), the body in paragraphs, a closing (<i>Yours lovingly, Your friend</i>) and the writer's first name.</p>
<h4>Notices and posters</h4><p>A notice is short: a heading, who it is for, what, when, where, and who issued it, with a date. A poster uses large catchy headings and pictures.</p>`, [
    ['Which word is spelt correctly?', 'receive', ['recieve', 'receve', 'riceive'], 'i before e except after c.'],
    ['Which word is spelt correctly?', 'necessary', ['neccessary', 'necesary', 'neccesary'], 'One c, double s.'],
    ['Which word is spelt correctly?', 'environment', ['enviroment', 'envirnment', 'enviornment'], 'Don\'t forget the n before m.'],
    ['Which sentence is punctuated correctly?', 'Where are you going, Otieno?', ['where are you going Otieno.', 'Where are you going, Otieno.', 'where are you going, otieno?'], 'Capital letters and a question mark.'],
    ['Choose the correct form: The ___ dormitory was cleaned. (more than one girl)', 'girls\'', ['girl\'s', 'girls', 'girles'], 'Plural possessive: apostrophe after s.'],
    ['In "It\'s raining", the apostrophe shows…', 'a missing letter', ['possession', 'a plural', 'a question'], 'It\'s = it is.'],
    ['In a friendly letter, where is the writer\'s address written?', 'At the top right-hand corner', ['At the bottom left', 'In the middle', 'It is not written'], 'Address then date.'],
    ['Which is a suitable closing for a friendly letter?', 'Your loving friend,', ['Yours faithfully,', 'Dear Sir,', 'Ref:'], '"Yours faithfully" is formal.'],
    ['Which item must a notice have?', 'Who issued it and the date', ['A long story', 'A poem', 'A rhyme'], 'Notices are short and clear.'],
    ['Which word is spelt correctly?', 'Wednesday', ['Wensday', 'Wednsday', 'Wendesday'], 'The d is silent.'],
    ['Quotation marks are used to show…', 'the exact words someone said', ['a question', 'a list', 'a date'], '"I am ready," she said.'],
    ['Which sentence uses commas correctly?', 'We bought rice, beans, sugar and salt.', ['We bought, rice beans sugar, and salt.', 'We, bought rice beans sugar and salt.', 'We bought rice beans, sugar, and, salt.'], 'Commas separate list items.'],
  ]);

  /* ================= GRADE 8 ================= */
  T(8, 'g8eng-nouns', 'Grammar in Use', '1.3.1–2.3.1', 'Compound and Collective Nouns', `
<p>A <b>compound noun</b> is made of two or more words: written as one word (<i>classroom, toothbrush, sunflower</i>), with a hyphen (<i>mother-in-law, passer-by</i>) or as separate words (<i>bus stop, swimming pool</i>).</p>
<p>Plurals: usually pluralise the main word — <i>mothers-in-law, passers-by, bus stops, classrooms</i>.</p>
<h4>Collective nouns</h4><p><i>a <b>pride</b> of lions, a <b>pack</b> of wolves, a <b>school / shoal</b> of fish, a <b>troop</b> of monkeys, a <b>fleet</b> of ships, a <b>bunch</b> of bananas, a <b>choir</b> of singers, a <b>crew</b> of sailors, a <b>panel</b> of judges, a <b>bundle</b> of sticks, a <b>gang</b> of thieves</i>.</p>
<p>A collective noun usually takes a <b>singular</b> verb when the group acts as one: <i>The team <b>is</b> winning.</i></p>`, [
    ['Choose the correct collective noun: a ___ of lions.', 'pride', ['herd', 'flock', 'swarm'], 'A pride of lions.'],
    ['Choose the correct collective noun: a ___ of ships.', 'fleet', ['crew', 'bunch', 'pack'], 'A fleet of ships.'],
    ['Choose the correct collective noun: a ___ of monkeys.', 'troop', ['pride', 'gang', 'shoal'], 'A troop of monkeys.'],
    ['Choose the correct collective noun: a ___ of judges.', 'panel', ['crew', 'choir', 'fleet'], 'A panel of judges.'],
    ['What is the plural of "mother-in-law"?', 'mothers-in-law', ['mother-in-laws', 'mothers-in-laws', 'mother-ins-law'], 'Pluralise the main word.'],
    ['What is the plural of "passer-by"?', 'passers-by', ['passer-bys', 'passers-bys', 'passer-by\'s'], 'Pluralise the main word.'],
    ['Which word is a compound noun?', 'classroom', ['quickly', 'beautiful', 'running'], 'class + room.'],
    ['Choose the correct verb: The choir ___ practising for the music festival.', 'is', ['are being', 'were', 'have'], 'The group acts as one.'],
    ['Choose the correct collective noun: a ___ of sailors.', 'crew', ['fleet', 'troop', 'pride'], 'A crew of sailors.'],
    ['Choose the correct collective noun: a ___ of thieves.', 'gang', ['team', 'choir', 'panel'], 'A gang of thieves.'],
  ]);

  T(8, 'g8eng-tense', 'Grammar in Use', '3.3.1–4.3.1', 'Auxiliaries and Tenses', `
<p><b>Primary auxiliaries</b> are <b>be</b> (am, is, are, was, were), <b>have</b> (has, have, had) and <b>do</b> (do, does, did). They help main verbs to form tenses, questions and negatives.</p>
<table class="pv"><tr><th>Tense</th><th>Example</th></tr>
<tr><td>Present continuous</td><td>She <b>is reading</b> now.</td></tr>
<tr><td>Past continuous</td><td>We <b>were sleeping</b> when it rained.</td></tr>
<tr><td>Present perfect</td><td>I <b>have finished</b> my homework.</td></tr>
<tr><td>Past perfect</td><td>The bus <b>had left</b> before we arrived.</td></tr>
<tr><td>Future</td><td>They <b>will travel</b> tomorrow.</td></tr></table>
<p>The present perfect is used with <i>already, just, yet, since, for</i>: <i>I have lived here <b>since</b> 2020 / <b>for</b> three years.</i> Use the past perfect for the earlier of two past actions.</p>`, [
    ['Choose the correct form: Look! The children ___ in the rain.', 'are playing', ['play', 'played', 'have play'], 'Present continuous for now.'],
    ['Choose the correct form: When I arrived, the bus ___ already ___.', 'had … left', ['has … leave', 'was … leaving', 'have … left'], 'Past perfect: the earlier action.'],
    ['Choose the correct form: I ___ my homework. Can I go out now?', 'have finished', ['had finished', 'finishing', 'am finish'], 'Present perfect.'],
    ['Choose the correct word: We have lived in Nakuru ___ 2019.', 'since', ['for', 'from', 'by'], 'Since + a point in time.'],
    ['Choose the correct word: She has been a teacher ___ ten years.', 'for', ['since', 'from', 'at'], 'For + a period of time.'],
    ['Which word is a primary auxiliary?', 'have', ['can', 'must', 'should'], 'Primary auxiliaries: be, have, do.'],
    ['Choose the correct form: They ___ watching TV when the power went off.', 'were', ['was', 'are', 'have'], 'Past continuous, plural subject.'],
    ['Choose the correct form: ___ you finish the assignment yesterday?', 'Did', ['Do', 'Does', 'Have'], 'Past questions use "did".'],
    ['Which sentence is in the future tense?', 'We will visit the museum next week.', ['We visited the museum.', 'We are visiting the museum now.', 'We had visited the museum.'], 'Will + verb.'],
    ['Choose the correct form: He has ___ to Kisumu twice.', 'been', ['be', 'being', 'was'], 'Present perfect of "be".'],
  ]);

  T(8, 'g8eng-adj', 'Grammar in Use', '5.3.1–12.3.1', 'Adjective Order, Adverbs and Quantifiers', `
<h4>Order of adjectives</h4><p>When several adjectives come before a noun, the usual order is: <b>opinion – size – age – shape – colour – origin – material – purpose</b>. Example: <i>a <b>beautiful big old round red Kenyan wooden dining</b> table</i>.</p>
<h4>Adverbs</h4><p>Kinds: manner (<i>carefully</i>), time (<i>soon</i>), place (<i>here</i>), frequency (<i>always, usually, often, sometimes, never</i>) and degree (<i>very, too, quite</i>). Adverbs of frequency usually come before the main verb but after "be": <i>She <b>always</b> arrives early. He is <b>never</b> late.</i></p>
<h4>Quantifiers</h4><p>With countable nouns: <i>many, a few, few, several, a number of</i>. With uncountable nouns: <i>much, a little, little, a great deal of</i>. With both: <i>some, any, a lot of, plenty of, no</i>. <i>Few</i> / <i>little</i> mean "not enough"; <i>a few</i> / <i>a little</i> mean "some".</p>`, [
    ['Choose the correct order:', 'a lovely small blue cotton shirt', ['a cotton blue small lovely shirt', 'a blue lovely cotton small shirt', 'a small cotton lovely blue shirt'], 'Opinion, size, colour, material.'],
    ['Choose the correct order:', 'a big old wooden box', ['a wooden old big box', 'an old wooden big box', 'a wooden big old box'], 'Size, age, material.'],
    ['Choose the correct quantifier: How ___ money do you have?', 'much', ['many', 'few', 'a few'], 'Money is uncountable.'],
    ['Choose the correct quantifier: How ___ pupils are in your class?', 'many', ['much', 'little', 'a little'], 'Pupils are countable.'],
    ['Choose the correct quantifier: There is ___ milk left; please buy some more.', 'little', ['few', 'many', 'a few'], 'Little = not enough (uncountable).'],
    ['Which sentence is correct?', 'She always arrives early.', ['She arrives always early.', 'Always she arrives early always.', 'She early always arrives.'], 'Frequency adverb before the main verb.'],
    ['Which sentence is correct?', 'He is never late.', ['He never is late.', 'He is late never.', 'Never he is late.'], 'After the verb "be".'],
    ['Which is an adverb of frequency?', 'usually', ['carefully', 'here', 'tomorrow'], 'It tells how often.'],
    ['Choose the correct quantifier: I have ___ friends in Mombasa, so I am not lonely.', 'a few', ['few', 'a little', 'much'], 'A few = some (positive).'],
    ['Which word is an adverb of degree?', 'very', ['always', 'yesterday', 'there'], 'It tells how much.'],
  ]);

  T(8, 'g8eng-voice', 'Grammar in Use', '13.3.1–15.3.1', 'Compound Sentences, Passive Voice and Questions', `
<h4>Compound sentences</h4><p>Two simple sentences joined by a coordinating conjunction — <b>FANBOYS</b>: <i>for, and, nor, but, or, yet, so</i>. <i>It rained heavily, <b>so</b> the match was cancelled.</i></p>
<h4>Active and passive voice</h4><p>In the <b>active</b> voice the subject does the action: <i>Wanjiru <b>wrote</b> the letter.</i> In the <b>passive</b>, the object becomes the subject: <i>The letter <b>was written</b> by Wanjiru.</i> Form: <b>be + past participle</b>.</p>
<p>Present: <i>cleans → is cleaned</i>; past: <i>cleaned → was/were cleaned</i>; future: <i>will clean → will be cleaned</i>; present perfect: <i>has cleaned → has been cleaned</i>.</p>
<h4>Interrogative sentences</h4><p><b>Yes/no questions</b> start with an auxiliary: <i>Are you ready? Did she come?</i> <b>Wh- questions</b>: <i>who, what, where, when, why, which, whose, how</i>. <b>Question tags</b>: a positive sentence takes a negative tag — <i>You are coming, <b>aren't you</b>?</i> — and a negative sentence a positive tag — <i>She can't swim, <b>can she</b>?</i> Note: <i>I am late, <b>aren't I</b>?</i></p>`, [
    ['Change to the passive: "The cat caught the rat."', 'The rat was caught by the cat.', ['The rat caught the cat.', 'The rat is caught by the cat.', 'The cat was caught by the rat.'], 'Was + past participle.'],
    ['Change to the passive: "The prefects clean the classroom."', 'The classroom is cleaned by the prefects.', ['The classroom was cleaned by the prefects.', 'The classroom cleans the prefects.', 'The prefects are cleaned by the classroom.'], 'Present passive: is + past participle.'],
    ['Change to the passive: "They will announce the results tomorrow."', 'The results will be announced tomorrow.', ['The results will announce tomorrow.', 'The results are announced tomorrow.', 'The results would announced tomorrow.'], 'Will be + past participle.'],
    ['Which sentence is in the passive voice?', 'The bridge was built in 1990.', ['They built the bridge in 1990.', 'The workers are building a bridge.', 'We will build a bridge.'], 'The subject receives the action.'],
    ['Choose the correct question tag: You are coming to the party, ___?', 'aren\'t you', ['are you', 'don\'t you', 'isn\'t it'], 'Positive sentence → negative tag.'],
    ['Choose the correct question tag: She can\'t swim, ___?', 'can she', ['can\'t she', 'does she', 'is she'], 'Negative sentence → positive tag.'],
    ['Choose the correct question tag: I am your best friend, ___?', 'aren\'t I', ['amn\'t I', 'am I', 'isn\'t I'], 'The tag for "I am" is "aren\'t I".'],
    ['Choose the correct conjunction to make a compound sentence: I wanted to go, ___ I had no fare.', 'but', ['so', 'or', 'nor'], 'It shows contrast.'],
    ['Which is a compound sentence?', 'The bell rang, and the learners went to class.', ['The bell rang.', 'When the bell rang, they left.', 'The ringing of the bell.'], 'Two simple sentences joined by "and".'],
    ['Choose the correct question word: ___ book is this? It is Kamau\'s.', 'Whose', ['Who', 'Who\'s', 'Which'], 'Whose asks about the owner.'],
  ]);

  T(8, 'g8eng-study', 'Reading', '5.2.1, 10.2.1, 14.2.1, 1.4.1–6.4.1', 'Study Skills and the Class Reader', `
<h4>Study skills</h4><ul><li><b>Reference materials</b>: a <b>dictionary</b> gives meanings, spelling, pronunciation and word class, with words in <b>alphabetical order</b> and <b>guide words</b> at the top of each page; a <b>thesaurus</b> gives synonyms; an <b>encyclopaedia</b> gives detailed information; an <b>atlas</b> has maps.</li><li><b>Note making</b>: write only main points in your own words, use headings, numbering, abbreviations and key words.</li><li><b>Summary</b>: read the text, pick the main points, leave out examples and repetition, and write in your own words within the word limit.</li></ul>
<h4>Studying a novel or class reader</h4><p><b>Plot</b> is the sequence of events; <b>setting</b> is where and when the story happens; <b>characters</b> are the people (the main one is the <b>protagonist</b>; the one who opposes them is the <b>antagonist</b>); the <b>theme</b> is the main idea or lesson (e.g. friendship, honesty, courage). Style includes <b>dialogue</b> (characters talking) and <b>repetition</b>.</p>
<h4>Poetry</h4><p>A poem is written in <b>lines</b> grouped into <b>stanzas</b>. Sound devices: <b>rhyme</b> (words ending with the same sound), <b>alliteration</b> (repeated first consonant sound — <i>big brown bear</i>), <b>repetition</b>. Imagery: <b>simile</b> (<i>as brave as a lion</i>, using "as" or "like") and <b>metaphor</b> (<i>He is a lion</i>).</p>`, [
    ['Which reference book gives synonyms of words?', 'Thesaurus', ['Atlas', 'Encyclopaedia', 'Diary'], 'A thesaurus lists words with similar meanings.'],
    ['The two words at the top of a dictionary page are called…', 'guide words', ['headlines', 'captions', 'titles'], 'They show the first and last entries.'],
    ['Which word comes FIRST in a dictionary?', 'banana', ['bandage', 'band', 'bank'], 'ban-a comes before ban-d and ban-k.'],
    ['When making a summary you should…', 'leave out examples and repetition', ['copy every sentence', 'add your own opinions', 'make it longer than the passage'], 'Keep only main points.'],
    ['The main character in a story is called the…', 'protagonist', ['antagonist', 'narrator only', 'author'], 'The antagonist opposes them.'],
    ['Where and when a story takes place is its…', 'setting', ['plot', 'theme', 'character'], 'Time and place.'],
    ['"She is as brave as a lion" is an example of a…', 'simile', ['metaphor', 'rhyme', 'question'], 'It compares using "as".'],
    ['"The classroom was a zoo" is an example of a…', 'metaphor', ['simile', 'alliteration', 'onomatopoeia'], 'A direct comparison without like/as.'],
    ['"Peter Piper picked a peck of pickled peppers" shows…', 'alliteration', ['simile', 'metaphor', 'rhyme only'], 'The p sound is repeated.'],
    ['A group of lines in a poem is called a…', 'stanza', ['paragraph', 'chapter', 'verse number'], 'Stanzas are poem paragraphs.'],
    ['The main idea or lesson in a story is its…', 'theme', ['setting', 'plot', 'title only'], 'e.g. honesty, friendship.'],
    ['The sequence of events in a story is the…', 'plot', ['setting', 'theme', 'style'], 'What happens and in what order.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
