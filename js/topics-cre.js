/* Christian Religious Education, Grades 7 and 8 — KICD Junior School designs (revised 2024).
   Subject id 're' (the plan's religious slot). Only CRE is offered, as Sheldon asked. */
(function (G) {
  'use strict';
  const H = G.H;
  const T = (grade, id, strand, sub, title, lesson, rows) => H.addBankTopic({ id, grade, subject: 're', strand, sub, title, lesson }, rows);

  /* ================= GRADE 7 ================= */
  T(7, 'g7cre-creation', 'Creation', '1.1–2.4', 'Learning CRE and the Accounts of Creation', `
<p>We learn CRE to know God and His will, grow in faith and good morals, respect other people's beliefs, and make responsible decisions.</p>
<h4>The two accounts of creation</h4>
<p><b>Genesis 1:1–2:4a</b> — God created the world in <b>six days</b> by His word and rested on the <b>seventh day</b>, which He blessed and made holy:</p>
<ol><li>Light (day and night)</li><li>The sky (firmament) separating waters</li><li>Dry land, seas and plants</li><li>Sun, moon and stars</li><li>Fish and birds</li><li>Land animals and human beings, made in God's image</li></ol>
<p><b>Genesis 2:4b–25</b> — God formed man (<b>Adam</b>) from the dust and breathed into his nostrils the breath of life; He planted the <b>Garden of Eden</b>; Adam named the animals; God made woman from Adam's rib.</p>
<h4>Responsibility over creation</h4><p>God gave people the duty to <b>care for</b> animals, fish, birds and plants (Genesis 1:28; 2:15) — not to misuse them. Misuse includes poaching, overfishing, deforestation, pollution and cruelty to animals. Christians should plant trees, conserve water, keep the environment clean and treat animals kindly.</p>`, [
    ['On which day did God create human beings according to Genesis 1?', 'The sixth day', ['The first day', 'The fourth day', 'The seventh day'], 'Land animals and people were made on day six.'],
    ['What did God do on the seventh day?', 'He rested and blessed the day', ['He created light', 'He created the sun', 'He made Eve'], 'Genesis 2:2–3.'],
    ['On which day were the sun, moon and stars created?', 'The fourth day', ['The first day', 'The second day', 'The sixth day'], 'Day four: lights in the sky.'],
    ['According to Genesis 2, God made man from…', 'the dust of the ground', ['water', 'a rib', 'a tree'], 'He breathed life into him.'],
    ['In Genesis 2, from what did God make the woman?', 'One of Adam\'s ribs', ['Dust', 'Clay and water', 'A tree branch'], 'Genesis 2:21–22.'],
    ['Who named the animals?', 'Adam', ['Eve', 'Noah', 'Moses'], 'Genesis 2:19–20.'],
    ['What does it mean that human beings were made "in God\'s image"?', 'People share some qualities of God, such as love and reason', ['People look exactly like God', 'People are gods', 'People are animals'], 'This gives every person dignity.'],
    ['Which is a misuse of God\'s creation?', 'Cutting down trees without replanting', ['Planting trees', 'Feeding animals well', 'Conserving water'], 'Deforestation destroys creation.'],
    ['Why should Christians care for animals, fish and birds?', 'God gave people the duty to look after His creation', ['Animals are gods', 'Animals pay taxes', 'It is a school rule only'], 'Genesis 1:28; 2:15.'],
    ['Which is the best way for a learner to care for plants?', 'Planting and watering trees in school', ['Uprooting flowers', 'Burning grass', 'Writing on tree barks'], 'Care for plants is stewardship.'],
    ['What did God create on the first day?', 'Light', ['Animals', 'Plants', 'Human beings'], '"Let there be light."'],
    ['The garden God planted for Adam was called…', 'Eden', ['Gethsemane', 'Canaan', 'Sinai'], 'Genesis 2:8.'],
  ]);

  T(7, 'g7cre-bible', 'The Bible', '3.1–3.3', 'The Bible: Functions, Divisions and Translations', `
<p>The <b>Bible</b> is the holy book of Christians, the inspired Word of God. Functions: it teaches about God, guides morals, comforts, is used in worship and evangelism, and is a source of history and wisdom.</p>
<h4>Divisions</h4><p>The Bible has <b>66 books</b>: <b>39 in the Old Testament</b> and <b>27 in the New Testament</b>. (Catholic Bibles also contain the Apocrypha / Deuterocanonical books.)</p>
<ul><li><b>Old Testament</b>: the Law / Pentateuch (Genesis–Deuteronomy, 5 books), History (Joshua–Esther), Poetry and Wisdom (Job–Song of Songs), Prophets (major: Isaiah, Jeremiah, Lamentations, Ezekiel, Daniel; and 12 minor prophets).</li>
<li><b>New Testament</b>: the <b>Gospels</b> (Matthew, Mark, Luke, John), History (Acts), Letters / Epistles (Romans–Jude) and Prophecy (Revelation).</li></ul>
<h4>Translations</h4><p>The Old Testament was first written mainly in <b>Hebrew</b> (some Aramaic); the New Testament in <b>Greek</b>. Jerome translated the Bible into Latin (the <b>Vulgate</b>). In East Africa, <b>Johann Ludwig Krapf</b> translated parts of the Bible into Kiswahili. The <b>Bible Society of Kenya</b> translates the Bible into Kenyan languages.</p>`, [
    ['How many books are in the Protestant Bible?', '66', ['39', '27', '73'], '39 Old Testament + 27 New Testament.'],
    ['How many books are in the New Testament?', '27', ['39', '66', '4'], 'Matthew to Revelation.'],
    ['The first five books of the Bible are called…', 'the Pentateuch (the Law)', ['the Gospels', 'the Epistles', 'the Prophets'], 'Genesis to Deuteronomy.'],
    ['In which language was the New Testament first written?', 'Greek', ['Latin', 'English', 'Kiswahili'], 'The Old Testament was mainly in Hebrew.'],
    ['The four books about the life and teaching of Jesus are the…', 'Gospels', ['Epistles', 'Psalms', 'Pentateuch'], 'Matthew, Mark, Luke and John.'],
    ['Which missionary translated parts of the Bible into Kiswahili?', 'Johann Ludwig Krapf', ['David Livingstone', 'Martin Luther', 'Jerome'], 'Krapf arrived in Mombasa in 1844.'],
    ['The Latin translation of the Bible made by Jerome is the…', 'Vulgate', ['Septuagint', 'Torah', 'Apocrypha'], 'Vulgate means "common".'],
    ['Which is a function of the Bible?', 'Guiding Christians in moral decisions', ['Predicting lottery numbers', 'Replacing schoolbooks', 'Teaching how to farm only'], 'It is a guide for life.'],
    ['Which book of the Bible is history of the early church?', 'Acts of the Apostles', ['Psalms', 'Genesis', 'Revelation'], 'Acts follows the Gospels.'],
    ['Which is a major prophet?', 'Isaiah', ['Amos', 'Jonah', 'Paul'], 'Major: Isaiah, Jeremiah, Lamentations, Ezekiel, Daniel.'],
    ['Which body translates the Bible into Kenyan languages?', 'The Bible Society of Kenya', ['Kenya Literature Bureau only', 'Parliament', 'KICD'], 'It has translated into many languages.'],
    ['The letters written to churches and individuals in the New Testament are called…', 'Epistles', ['Gospels', 'Psalms', 'Proverbs'], 'e.g. Romans, Corinthians.'],
  ]);

  T(7, 'g7cre-moses', 'The Bible', '3.4', 'Leadership in the Bible: Moses', `
<p><b>Moses</b> was born in Egypt when Pharaoh ordered all Hebrew baby boys to be killed. His mother hid him in a <b>basket</b> among the reeds of the Nile; Pharaoh's daughter found and adopted him (Exodus 2).</p>
<p>He killed an Egyptian who was beating a Hebrew and fled to <b>Midian</b>, where he married <b>Zipporah</b>, daughter of Jethro. At Mount <b>Horeb (Sinai)</b> God called him from a <b>burning bush</b> that did not burn up and sent him to free the Israelites (Exodus 3). God revealed His name: <b>"I AM WHO I AM"</b> (Yahweh). Moses' brother <b>Aaron</b> spoke for him.</p>
<p>After <b>ten plagues</b>, the last being the death of the firstborn (the <b>Passover</b>), Pharaoh let the people go. God parted the <b>Red Sea</b>. At Mount Sinai, Moses received the <b>Ten Commandments</b>.</p>
<p>Qualities of Moses as a leader: obedient, humble, patient, courageous, prayerful (interceded for the people), and a good judge. Modern leaders should learn from him.</p>`, [
    ['Where did Moses\' mother hide him as a baby?', 'In a basket among the reeds of the River Nile', ['In a cave', 'In the temple', 'In a well'], 'Exodus 2:3.'],
    ['Who adopted the baby Moses?', 'Pharaoh\'s daughter', ['Jethro', 'Miriam', 'Zipporah'], 'She found him in the river.'],
    ['How did God call Moses at Mount Horeb?', 'From a burning bush that was not consumed', ['In a dream at night', 'Through a prophet', 'Through a storm at sea'], 'Exodus 3:2.'],
    ['Whom did Moses marry in Midian?', 'Zipporah', ['Miriam', 'Rebecca', 'Rachel'], 'Daughter of Jethro, the priest of Midian.'],
    ['Which name did God reveal to Moses?', '"I AM WHO I AM"', ['"The King of Egypt"', '"The Lord of Moab"', '"The God of Pharaoh"'], 'Exodus 3:14.'],
    ['Who was Moses\' spokesman before Pharaoh?', 'Aaron', ['Joshua', 'Caleb', 'Jethro'], 'Aaron was his brother.'],
    ['How many plagues did God send on Egypt?', 'Ten', ['Seven', 'Twelve', 'Three'], 'The last was the death of the firstborn.'],
    ['The feast that remembers the night the angel of death passed over the Israelites is the…', 'Passover', ['Pentecost', 'Christmas', 'Feast of Tabernacles'], 'Exodus 12.'],
    ['Where did Moses receive the Ten Commandments?', 'Mount Sinai', ['Mount Carmel', 'Mount of Olives', 'Mount Zion'], 'Exodus 19–20.'],
    ['Which quality of Moses is shown when he prayed for the Israelites after they sinned?', 'He was an intercessor who cared for his people', ['He was proud', 'He was lazy', 'He was greedy'], 'Exodus 32:11–14.'],
    ['Why did Moses flee from Egypt to Midian?', 'He had killed an Egyptian who was beating a Hebrew', ['He wanted to trade', 'He was sent by Pharaoh', 'He was looking for gold'], 'Exodus 2:11–15.'],
    ['Which sea did God part for the Israelites to cross?', 'The Red Sea', ['The Dead Sea', 'The Mediterranean Sea', 'Lake Victoria'], 'Exodus 14.'],
  ]);

  T(7, 'g7cre-jesus', 'Life of Jesus Christ', '4.1–4.3', 'The Birth and Childhood of Jesus Christ', `
<p><b>Background</b>: the prophets foretold a Messiah. <b>Isaiah 7:14</b>: a virgin will bear a son called <b>Immanuel</b> ("God with us"). <b>Micah 5:2</b>: the ruler would come from <b>Bethlehem</b>. He would be from the line of <b>David</b>.</p>
<h4>Annunciation of John the Baptist (Luke 1:5–25)</h4><p>The angel <b>Gabriel</b> appeared to the priest <b>Zechariah</b> in the Temple and said his old wife <b>Elizabeth</b> would bear a son, John. Zechariah doubted and became <b>dumb</b> until the child was named.</p>
<h4>Annunciation and birth of Jesus (Luke 1:26–2:20)</h4><p>Gabriel told <b>Mary</b>, a virgin engaged to <b>Joseph</b>, that she would conceive by the Holy Spirit. Mary visited Elizabeth and sang the <b>Magnificat</b>. Jesus was born in <b>Bethlehem</b> and laid in a <b>manger</b> because there was no room in the inn. Angels announced His birth to <b>shepherds</b>.</p>
<h4>Childhood</h4><p>On the eighth day He was circumcised and named <b>Jesus</b>. He was presented in the Temple, where <b>Simeon</b> and the prophetess <b>Anna</b> recognised Him. Wise men (Magi) from the East brought gold, frankincense and myrrh (Matthew 2). At <b>twelve years</b> He stayed in the Temple talking with teachers — "I must be in my Father's house."</p>`, [
    ['Which angel announced the birth of Jesus to Mary?', 'Gabriel', ['Michael', 'Raphael', 'Lucifer'], 'Luke 1:26.'],
    ['Who were the parents of John the Baptist?', 'Zechariah and Elizabeth', ['Joseph and Mary', 'Abraham and Sarah', 'Isaac and Rebecca'], 'Luke 1:5.'],
    ['What happened to Zechariah because he doubted the angel\'s message?', 'He became unable to speak', ['He became blind', 'He became rich', 'He died'], 'Luke 1:20.'],
    ['In which town was Jesus born?', 'Bethlehem', ['Nazareth', 'Jerusalem', 'Capernaum'], 'As foretold in Micah 5:2.'],
    ['What does "Immanuel" mean?', 'God with us', ['God is great', 'Son of David', 'Prince of peace'], 'Isaiah 7:14; Matthew 1:23.'],
    ['Why was Jesus laid in a manger?', 'There was no room for them in the inn', ['Mary wanted to hide Him', 'The shepherds asked for it', 'It was the custom for kings'], 'Luke 2:7.'],
    ['To whom did the angels first announce the birth of Jesus?', 'Shepherds in the fields', ['King Herod', 'The priests', 'Fishermen'], 'Luke 2:8–14.'],
    ['Which gifts did the wise men bring?', 'Gold, frankincense and myrrh', ['Silver, bread and wine', 'Sheep, goats and cattle', 'Clothes and shoes'], 'Matthew 2:11.'],
    ['Which old man took baby Jesus in his arms in the Temple and praised God?', 'Simeon', ['Zechariah', 'Herod', 'Nicodemus'], 'Luke 2:25–35.'],
    ['How old was Jesus when He stayed behind in the Temple?', 'Twelve years', ['Eight days', 'Thirty years', 'Five years'], 'Luke 2:42.'],
    ['Mary\'s song of praise when she visited Elizabeth is called the…', 'Magnificat', ['Benedictus', 'Lord\'s Prayer', 'Beatitudes'], 'Luke 1:46–55.'],
    ['The Messiah was prophesied to come from the family line of…', 'David', ['Pharaoh', 'Saul', 'Herod'], 'Jesus is called Son of David.'],
  ]);

  T(7, 'g7cre-church', 'The Church', '5.1–5.2', 'Forms of Worship and the Church in Education and Health', `
<p><b>Worship</b> is honouring and praising God. Forms of Christian worship: <b>prayer</b>, singing hymns and praise, reading and preaching the Word, <b>giving offerings and tithes</b> (a tenth), <b>sacraments</b> (Baptism and Holy Communion / the Lord's Supper), fasting, fellowship and serving others. Christians worship on <b>Sunday</b> because Jesus rose from the dead on the first day of the week.</p>
<h4>Role of the Church in education and health</h4>
<ul><li>Early missionaries introduced <b>formal (Western) education</b>: the first mission school in Kenya was started at <b>Rabai</b> near Mombasa by Krapf and Rebmann (1846). Churches still sponsor many schools and universities.</li>
<li>Churches build and run <b>hospitals and dispensaries</b> (e.g. Kijabe, Tenwek, Mission hospitals), give health education, care for orphans and people living with HIV, and run rehabilitation centres.</li></ul>`, [
    ['Why do most Christians worship on Sunday?', 'Jesus rose from the dead on the first day of the week', ['It is a public holiday only', 'The Bible forbids work on Monday', 'Missionaries arrived on Sunday'], 'Sunday is the Lord\'s Day.'],
    ['Giving a tenth of one\'s income to God is called…', 'tithing', ['fasting', 'baptism', 'confirmation'], 'Malachi 3:10.'],
    ['Which two sacraments are celebrated by most Protestant churches?', 'Baptism and Holy Communion', ['Marriage and burial', 'Fasting and prayer', 'Tithing and singing'], 'They were commanded by Jesus.'],
    ['Where was the first mission school in Kenya started?', 'Rabai', ['Kijabe', 'Nairobi', 'Kisumu'], 'Krapf and Rebmann, 1846.'],
    ['Which is a contribution of the Church to health?', 'Building mission hospitals', ['Selling drugs illegally', 'Stopping vaccinations', 'Closing clinics'], 'e.g. Tenwek and Kijabe hospitals.'],
    ['Going without food for a time to pray is called…', 'fasting', ['feasting', 'tithing', 'confirmation'], 'Jesus fasted 40 days.'],
    ['Which is a way the Church supports education today?', 'Sponsoring schools and giving bursaries', ['Banning girls from school', 'Burning books', 'Opposing literacy'], 'Many schools are church-sponsored.'],
    ['Which is a form of worship?', 'Singing hymns of praise', ['Gossiping in church', 'Sleeping in church', 'Quarrelling'], 'Praise honours God.'],
  ]);

  T(7, 'g7cre-living', 'Christian Living Today', '6.1–6.5', 'Christian Living: Sexuality, Family and Life Choices', `
<p><b>Human sexuality</b> is a gift from God: being male or female. Christians respect their bodies as the <b>temple of the Holy Spirit</b> (1 Corinthians 6:19–20) and practise <b>abstinence</b> before marriage.</p>
<p><b>Christian marriage</b> is a lifelong union of one man and one woman (Genesis 2:24) based on love, faithfulness and respect. The family is the basic unit of society; members have duties to love, respect and support one another. Children should obey their parents (Ephesians 6:1–3).</p>
<p><b>Alcohol, drugs and substance use</b> harm health, schooling and relationships and can lead to addiction and crime. <b>NACADA</b> fights drug abuse in Kenya.</p>
<p><b>Gambling</b> (betting, lotteries) causes addiction, debt and poverty; Christians are taught to work and to be content.</p>
<p><b>Social media</b>: use it to learn and share good things; avoid cyberbullying, pornography, fake news, addiction and sharing personal information with strangers.</p>`, [
    ['Why do Christians respect their bodies?', 'The body is the temple of the Holy Spirit', ['The body never gets sick', 'The body belongs to friends', 'The body is worthless'], '1 Corinthians 6:19.'],
    ['Which is the Christian teaching on sex before marriage?', 'Abstinence until marriage', ['It is encouraged', 'It is a school activity', 'It does not matter'], 'Christians keep sex for marriage.'],
    ['According to Christian teaching, marriage is between…', 'one man and one woman for life', ['many men and one woman', 'anyone for a short time', 'two families only'], 'Genesis 2:24.'],
    ['Which Kenyan body campaigns against alcohol and drug abuse?', 'NACADA', ['KEBS', 'KRA', 'KWS'], 'National Authority for the Campaign Against Alcohol and Drug Abuse.'],
    ['Which is an effect of gambling on young people?', 'Debt and addiction', ['Better health', 'More savings', 'Higher grades'], 'Betting causes losses and addiction.'],
    ['Which is responsible use of social media?', 'Sharing helpful learning materials', ['Posting rumours', 'Bullying classmates online', 'Sharing your home address with strangers'], 'Use it to build up others.'],
    ['Which commandment teaches children to obey their parents?', '"Honour your father and your mother"', ['"Do not steal"', '"Do not kill"', '"Remember the Sabbath"'], 'Exodus 20:12; Ephesians 6:1–3.'],
    ['What should a learner do if offered drugs by a friend?', 'Say no firmly and tell a trusted adult', ['Try them once', 'Keep them for later', 'Sell them'], 'Refusal skills protect you.'],
  ]);

  /* ================= GRADE 8 ================= */
  T(8, 'g8cre-sin', 'Creation', '1.1–1.2', 'Sin and God\'s Plan for Redemption', `
<p><b>Sin</b> is disobeying God. The first sin was when <b>Adam and Eve ate the fruit</b> of the tree of the knowledge of good and evil after the <b>serpent</b> deceived Eve (Genesis 3).</p>
<h4>Consequences of sin</h4><p>They felt shame and hid; their relationship with God was broken; they were <b>chased out of the Garden of Eden</b>; the woman would have pain in childbirth; the man would toil to get food; the ground was cursed; death came into the world. Sin spread: <b>Cain killed Abel</b> (Genesis 4); people became so wicked that God sent the <b>flood</b> but saved <b>Noah</b> and his family in the ark; the rainbow is the sign of God's covenant with Noah. Pride led to the <b>Tower of Babel</b>, where God confused languages.</p>
<h4>God's plan for redemption</h4><p><b>Redemption</b> means being saved and restored to God. God promised a saviour (Genesis 3:15), called Abraham, made covenants, sent prophets, and finally sent <b>Jesus Christ</b>, who died for our sins (John 3:16). People receive salvation through <b>repentance and faith</b>.</p>`, [
    ['Who deceived Eve in the Garden of Eden?', 'The serpent', ['Cain', 'An angel', 'Adam'], 'Genesis 3:1–5.'],
    ['Which was a consequence of the first sin?', 'Adam and Eve were sent out of the Garden of Eden', ['They became kings', 'They lived forever in Eden', 'They became angels'], 'Genesis 3:23.'],
    ['Who killed his brother Abel?', 'Cain', ['Seth', 'Noah', 'Lamech'], 'Genesis 4:8.'],
    ['What is the sign of God\'s covenant with Noah?', 'The rainbow', ['Circumcision', 'The Sabbath', 'A dove'], 'God promised never to destroy the earth by flood again.'],
    ['At the Tower of Babel, God punished the people by…', 'confusing their languages', ['sending a flood', 'sending fire', 'making them blind'], 'Genesis 11.'],
    ['What does "redemption" mean?', 'Being saved and restored to a right relationship with God', ['Being punished forever', 'Becoming rich', 'Building a tower'], 'Jesus is the Redeemer.'],
    ['Which verse says "For God so loved the world that He gave His only Son"?', 'John 3:16', ['Genesis 1:1', 'Psalm 23:1', 'Exodus 20:3'], 'The heart of God\'s plan.'],
    ['How does a person receive God\'s salvation?', 'Through repentance and faith in Jesus Christ', ['Through money', 'Through being famous', 'Through hard work only'], 'Acts 2:38; Ephesians 2:8.'],
    ['What did Adam and Eve do after they sinned?', 'They hid from God because they were ashamed', ['They praised God', 'They built an altar', 'They left the earth'], 'Genesis 3:8–10.'],
    ['Why did God send the flood?', 'People had become very wicked', ['People were too few', 'The land was too dry', 'Noah asked for it'], 'Genesis 6:5–7.'],
  ]);

  T(8, 'g8cre-abraham', 'The Bible', '2.1–2.3', 'Faith, the Abrahamic Covenant and King Saul', `
<p><b>Faith</b> is complete trust in God. <b>Abraham</b> (Abram) is the "father of faith". God called him from <b>Haran</b> to go to <b>Canaan</b> and promised: a great nation (many descendants), land, a great name, blessing, and that all nations would be blessed through him (Genesis 12:1–3).</p>
<h4>The covenant</h4><p>A <b>covenant</b> is a solemn agreement. God made a covenant with Abraham (Genesis 15 and 17): his name changed from Abram to <b>Abraham</b> ("father of many nations") and Sarai's to <b>Sarah</b>; the sign was <b>circumcision</b> of every male. Abraham's faith was tested when God asked him to sacrifice <b>Isaac</b>; God provided a <b>ram</b> instead (Genesis 22).</p>
<h4>Leadership in Israel: Saul</h4><p>The Israelites asked <b>Samuel</b> for a king to be like other nations. <b>Saul</b> of the tribe of Benjamin was anointed the first king of Israel (1 Samuel 10). He disobeyed God by offering a sacrifice himself instead of waiting for Samuel, and by sparing King Agag and the best animals of the Amalekites. Samuel said "to obey is better than sacrifice" (1 Samuel 15:22). God rejected Saul, and David was anointed.</p>`, [
    ['Who is called the "father of faith"?', 'Abraham', ['Moses', 'Saul', 'David'], 'He trusted God fully.'],
    ['What was the sign of God\'s covenant with Abraham?', 'Circumcision', ['The rainbow', 'The Sabbath', 'The ark'], 'Genesis 17:10–11.'],
    ['What does the name "Abraham" mean?', 'Father of many nations', ['Friend of kings', 'Man of war', 'God is great'], 'Genesis 17:5.'],
    ['Which son was Abraham asked to sacrifice?', 'Isaac', ['Ishmael', 'Jacob', 'Esau'], 'Genesis 22.'],
    ['What did God provide in place of Isaac?', 'A ram', ['A lamb from the flock', 'A dove', 'A bull'], 'Genesis 22:13.'],
    ['Who was the first king of Israel?', 'Saul', ['David', 'Solomon', 'Samuel'], '1 Samuel 10.'],
    ['Who anointed Saul as king?', 'Samuel', ['Moses', 'Elijah', 'Nathan'], 'Samuel was a prophet and judge.'],
    ['Samuel told Saul that to obey is better than…', 'sacrifice', ['gold', 'war', 'fasting'], '1 Samuel 15:22.'],
    ['From which place did God call Abram to go to Canaan?', 'Haran', ['Egypt', 'Jerusalem', 'Babylon'], 'Genesis 12:4.'],
    ['A solemn agreement between God and people is a…', 'covenant', ['prophecy', 'parable', 'psalm'], 'Covenants have promises and duties.'],
  ]);

  T(8, 'g8cre-ministry', 'Life and Ministry of Jesus Christ', '3.1–4.2', 'Miracles and Teachings of Jesus', `
<h4>Miracles</h4>
<ul><li><b>Healing of blind Bartimaeus</b> (Mark 10:46–52): at <b>Jericho</b>, Bartimaeus shouted "Jesus, Son of David, have mercy on me!" Jesus said, "Your <b>faith</b> has made you well."</li>
<li><b>Calming the storm</b> (Mark 4:35–41): Jesus was asleep in the boat; He rebuked the wind, "Quiet! Be still!" — showing His power over nature.</li>
<li><b>Healing of the paralytic</b> (Mark 2:1–12): four friends lowered him through the <b>roof</b> at Capernaum. Jesus first said, "Your sins are forgiven," showing His authority to forgive sins.</li></ul>
<h4>Teachings</h4>
<ul><li><b>Prayer</b>: Jesus taught the <b>Lord's Prayer</b> (Matthew 6:9–13; Luke 11:1–4); pray with faith, humility, persistence (the friend at midnight) and forgiveness.</li>
<li><b>The Lost Sheep</b> (Luke 15:3–7): a shepherd leaves 99 sheep to look for the one that is lost — God rejoices over one sinner who repents.</li></ul>`, [
    ['Where did Jesus heal blind Bartimaeus?', 'Jericho', ['Capernaum', 'Bethlehem', 'Nazareth'], 'Mark 10:46.'],
    ['What did Jesus tell Bartimaeus after healing him?', '"Your faith has made you well"', ['"Go and sin no more"', '"Take up your bed"', '"Be still"'], 'Mark 10:52.'],
    ['How did the paralysed man reach Jesus?', 'His friends lowered him through the roof', ['He walked in', 'He was carried by a donkey', 'He came by boat'], 'Mark 2:4.'],
    ['What did Jesus say first to the paralytic?', '"Your sins are forgiven"', ['"Your faith has healed you"', '"Be still"', '"Follow me"'], 'This showed His authority to forgive.'],
    ['The calming of the storm shows Jesus\' power over…', 'nature', ['illness', 'death', 'demons'], 'Mark 4:39.'],
    ['In the parable of the lost sheep, how many sheep were left behind?', '99', ['9', '100', '50'], 'Luke 15:4.'],
    ['What does the parable of the lost sheep teach?', 'God rejoices when one sinner repents', ['Sheep are better than goats', 'Shepherds are careless', 'We should lose things'], 'Luke 15:7.'],
    ['Which prayer did Jesus teach His disciples?', 'The Lord\'s Prayer', ['The Magnificat', 'The Psalm of Moses', 'The Nunc Dimittis'], '"Our Father who art in heaven…"'],
    ['What was Jesus doing when the storm began?', 'Sleeping in the boat', ['Preaching on the shore', 'Fishing', 'Praying on a mountain'], 'Mark 4:38.'],
    ['Which quality of prayer is taught by the parable of the friend at midnight?', 'Persistence', ['Pride', 'Laziness', 'Showing off'], 'Keep asking.'],
  ]);

  T(8, 'g8cre-spirit', 'The Church', '5.1–5.2', 'The Holy Spirit and Acts of Compassion', `
<p>Jesus promised the <b>Holy Spirit</b>, the Counsellor (John 14:16). The Holy Spirit came on the disciples on the day of <b>Pentecost</b> (Acts 2), fifty days after the Passover: there was a sound like a <b>rushing wind</b>, and <b>tongues of fire</b> rested on them, and they spoke in other languages. Peter preached and about <b>3,000</b> people were baptised.</p>
<p><b>Gifts of the Holy Spirit</b> (1 Corinthians 12): wisdom, knowledge, faith, healing, miracles, prophecy, speaking in tongues and interpreting tongues.</p>
<p><b>Fruit of the Spirit</b> (Galatians 5:22–23): <b>love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control</b>.</p>
<h4>Acts of compassion</h4><p>Compassion is feeling for others and acting to help them. Examples: the <b>Good Samaritan</b> (Luke 10:25–37) helped a wounded man whom a priest and a Levite passed by; Jesus fed the 5,000 and healed the sick; the early church shared everything (Acts 4:32–35); Dorcas (Tabitha) made clothes for widows. Christians today visit the sick, help the needy and support orphans.</p>`, [
    ['On which day did the Holy Spirit come upon the disciples?', 'Pentecost', ['Passover', 'Christmas', 'Good Friday'], 'Acts 2:1–4.'],
    ['Which signs came with the Holy Spirit at Pentecost?', 'A rushing wind and tongues of fire', ['A rainbow and a dove', 'An earthquake and hail', 'Darkness and thunder'], 'Acts 2:2–3.'],
    ['About how many people were baptised after Peter\'s sermon at Pentecost?', '3,000', ['12', '70', '5,000'], 'Acts 2:41.'],
    ['Which is a fruit of the Spirit?', 'Self-control', ['Pride', 'Jealousy', 'Anger'], 'Galatians 5:22–23.'],
    ['Which is a gift of the Holy Spirit?', 'Healing', ['Wealth', 'Beauty', 'Fame'], '1 Corinthians 12:9.'],
    ['In the parable of the Good Samaritan, who helped the wounded man?', 'The Samaritan', ['The priest', 'The Levite', 'The innkeeper alone'], 'Luke 10:33.'],
    ['What does the parable of the Good Samaritan teach?', 'Show love to everyone in need, even strangers', ['Help only your relatives', 'Avoid travellers', 'Priests are always right'], '"Go and do likewise."'],
    ['Which woman in Acts made clothes for widows?', 'Dorcas (Tabitha)', ['Lydia', 'Mary Magdalene', 'Sapphira'], 'Acts 9:36–39.'],
    ['Which is an act of compassion a learner can do?', 'Visiting a sick classmate and helping with notes', ['Laughing at a poor learner', 'Ignoring someone in need', 'Taking someone\'s lunch'], 'Compassion acts to help.'],
    ['Jesus called the Holy Spirit the…', 'Counsellor (Helper)', ['Judge', 'King', 'Prophet'], 'John 14:16.'],
  ]);

  T(8, 'g8cre-living', 'Christian Living Today', '6.1–6.6', 'Family, Life, Work and Leisure', `
<ul><li><b>Family relationships</b>: Christian families are built on love, respect, forgiveness, honesty and prayer. Parents provide, guide and discipline; children obey and help (Ephesians 6:1–4). Conflicts are solved through dialogue and forgiveness.</li>
<li><b>Responsible sexual behaviour</b>: abstinence, decent dressing, avoiding situations that lead to temptation (e.g. being alone with the opposite sex in secret places), and choosing good friends. Joseph ran away from Potiphar's wife (Genesis 39).</li>
<li><b>Sacredness of life</b>: life is a gift from God; "You shall not murder" (Exodus 20:13). Christians oppose murder, abortion, suicide and violence, and protect life.</li>
<li><b>Bullying</b> — repeatedly hurting someone physically, verbally, socially or online. It goes against loving one's neighbour. Report it to teachers or parents; support victims.</li>
<li><b>Work</b>: God gave people work (Genesis 2:15); use talents faithfully — the <b>parable of the talents</b> (Matthew 25:14–30). Laziness is condemned (2 Thessalonians 3:10).</li>
<li><b>Leisure</b>: rest is from God (the Sabbath). Good leisure: games, reading, music, visiting friends; avoid harmful leisure like drugs and gambling.</li></ul>`, [
    ['Which commandment protects the sacredness of life?', '"You shall not murder"', ['"You shall not steal"', '"Do not covet"', '"Remember the Sabbath"'], 'Exodus 20:13.'],
    ['Which Bible character ran away from sexual temptation by Potiphar\'s wife?', 'Joseph', ['Samson', 'David', 'Saul'], 'Genesis 39.'],
    ['The parable of the talents teaches that people should…', 'use their God-given abilities well', ['hide their abilities', 'avoid work', 'envy others'], 'Matthew 25:14–30.'],
    ['Which is an example of bullying?', 'Repeatedly mocking a classmate online', ['Helping a friend with homework', 'Sharing books', 'Greeting others'], 'Cyberbullying is bullying.'],
    ['What should a learner do if they are bullied?', 'Report to a teacher, parent or trusted adult', ['Fight back with a weapon', 'Keep quiet forever', 'Bully someone else'], 'Adults can stop it.'],
    ['Which is a good leisure activity for a Christian youth?', 'Playing games and reading good books', ['Betting on football', 'Taking alcohol', 'Watching pornography'], 'Leisure should refresh, not harm.'],
    ['"If anyone will not work, let him not eat" teaches against…', 'laziness', ['rest', 'prayer', 'leisure'], '2 Thessalonians 3:10.'],
    ['Which helps solve conflicts in a Christian family?', 'Dialogue and forgiveness', ['Silence and revenge', 'Fighting', 'Running away'], 'Colossians 3:13.'],
    ['Why do Christians oppose suicide and abortion?', 'Life is a sacred gift from God', ['It is expensive', 'It is a school rule', 'Doctors are busy'], 'God is the giver of life.'],
    ['God gave Adam work in the Garden of Eden, which shows that…', 'work is good and part of God\'s plan', ['work is a punishment only', 'only slaves should work', 'work is sinful'], 'Genesis 2:15.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
