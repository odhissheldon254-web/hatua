/* Kiswahili, Gredi 7 na 8 — mtaala wa KICD wa Shule ya Junia (2024).
   Mkazo: Sarufi, pamoja na sehemu za Kuandika na Kusoma zinazoweza kupimwa (viakifishi, barua, fasihi).
   Kusikiliza na Kuzungumza na insha hupimwa na mwalimu darasani. */
(function (G) {
  'use strict';
  const H = G.H;
  const T = (grade, id, strand, sub, title, lesson, rows) => H.addBankTopic({ id, grade, subject: 'kis', strand, sub, title, lesson }, rows);

  /* ================= GREDI 7 ================= */
  T(7, 'g7kis-nomino', 'Sarufi', '1.4.1, 3.4.1, 14.4.1', 'Aina za Nomino na Ukubwa wa Nomino', `
<p><b>Nomino</b> ni neno linalotaja mtu, kitu, mahali au hali.</p>
<ul><li><b>Nomino za pekee</b> — majina mahususi, huanza kwa herufi kubwa: <i>Wanjiku, Mombasa, Jumatatu</i>.</li>
<li><b>Nomino za kawaida</b>: <i>mtoto, mti, kalamu</i>.</li>
<li><b>Nomino za makundi</b> — hutaja kundi: <i>kundi la nyuki, bunda la noti, kikosi cha askari, umati wa watu, shada la maua, msafara wa magari, kicha cha funguo</i>.</li>
<li><b>Nomino za dhahania</b> — vitu visivyoshikika: <i>upendo, furaha, uhuru, wema, imani</i>.</li>
<li><b>Nomino za wingi</b> — hazina umoja: <i>maji, mafuta, maziwa, mate, chumvi</i>.</li>
<li><b>Nomino za vitenzi-jina</b> — kitenzi chenye <b>ku-</b> kinachotumika kama nomino: <i><b>Kusoma</b> kunafurahisha.</i></li></ul>
<h4>Ukubwa wa nomino</h4><p><i>mtu → <b>jitu</b> (wingi: majitu); mbwa → <b>jibwa</b>; mti → <b>jiti</b>; nyumba → <b>jumba</b>; kikapu → <b>kapu</b>; mkono → <b>kono</b></i>. Udogo: <i>mtoto → <b>kitoto</b>; mti → <b>kijiti</b>; nyumba → <b>kijumba</b></i>.</p>`, [
    ['Ipi ni nomino ya dhahania?', 'furaha', ['meza', 'Nairobi', 'mwalimu'], 'Haiwezi kushikika.'],
    ['Ipi ni nomino ya pekee?', 'Kisumu', ['mji', 'mto', 'shule'], 'Jina mahususi la mahali.'],
    ['Kamilisha: ___ la nyuki.', 'kundi', ['bunda', 'shada', 'kikosi'], 'Kundi la nyuki.'],
    ['Kamilisha: ___ la maua.', 'shada', ['bunda', 'kundi', 'umati'], 'Shada la maua.'],
    ['Kamilisha: ___ cha askari.', 'kikosi', ['shada', 'bunda', 'kicha'], 'Kikosi cha askari.'],
    ['Ipi ni nomino ya wingi isiyo na umoja?', 'maziwa', ['kalamu', 'mti', 'kitabu'], 'Maziwa hayana umoja.'],
    ['Katika sentensi "Kuimba kwake kunapendeza", neno "kuimba" ni…', 'nomino ya kitenzi-jina', ['nomino ya pekee', 'kivumishi', 'kielezi'], 'Kitenzi chenye ku- kinachotumika kama nomino.'],
    ['Ukubwa wa "mtu" ni…', 'jitu', ['kitu', 'mtuu', 'kijitu'], 'Mtu → jitu.'],
    ['Ukubwa wa "nyumba" ni…', 'jumba', ['kijumba', 'nyumbani', 'manyumba'], 'Nyumba → jumba.'],
    ['Udogo wa "mtoto" ni…', 'kitoto', ['jitoto', 'mtotoo', 'watoto'], 'Udogo huchukua ki-.'],
    ['Ukubwa wa "mbwa" ni…', 'jibwa', ['kibwa', 'mbwaa', 'mabwa'], 'Mbwa → jibwa.'],
    ['Ipi ni nomino ya dhahania?', 'uhuru', ['ua', 'uso', 'ukuta'], 'Uhuru hauwezi kushikika.'],
  ]);

  T(7, 'g7kis-nyakati', 'Sarufi', '4.4.1, 5.4.1, 13.4.1', 'Nyakati, Hali na Ukanushaji', `
<p>Viambishi vya nyakati huwekwa baada ya kiambishi cha nafsi:</p>
<table class="pv"><tr><th>Wakati / Hali</th><th>Kiambishi</th><th>Mfano</th><th>Ukanushaji</th></tr>
<tr><td>Uliopo</td><td>-na-</td><td>Ninasoma</td><td>Sisomi</td></tr>
<tr><td>Uliopita</td><td>-li-</td><td>Nilisoma</td><td>Sikusoma</td></tr>
<tr><td>Ujao</td><td>-ta-</td><td>Nitasoma</td><td>Sitasoma</td></tr>
<tr><td>Uliopita hali ya kuendelea</td><td>-li- … -ki-</td><td>Nilikuwa nikisoma</td><td>Sikuwa nikisoma</td></tr>
<tr><td>Ujao hali ya kuendelea</td><td>-ta- … -ki-</td><td>Nitakuwa nikisoma</td><td>Sitakuwa nikisoma</td></tr></table>
<p>Ukanushaji wa wakati uliopo: kitenzi huishia kwa <b>-i</b>: <i>Anacheza → <b>Hachezi</b>; Wanakula → <b>Hawali</b>.</i> Wakati uliopita hutumia <b>-ku-</b>: <i>Alicheza → <b>Hakucheza</b>.</i></p>
<p>Viambishi vya nafsi vya ukanushaji: <i>si- (mimi), hu- (wewe), ha- (yeye), hatu- (sisi), ham- (nyinyi), hawa- (wao)</i>.</p>`, [
    ['Kiambishi cha wakati uliopita ni…', '-li-', ['-na-', '-ta-', '-me-'], 'Nilisoma.'],
    ['Kiambishi cha wakati ujao ni…', '-ta-', ['-li-', '-na-', '-ki-'], 'Nitasoma.'],
    ['Kanusha: "Ninasoma kitabu."', 'Sisomi kitabu.', ['Sisoma kitabu.', 'Sikusoma kitabu.', 'Hasomi kitabu.'], 'Uliopo: si- … -i.'],
    ['Kanusha: "Alicheza mpira."', 'Hakucheza mpira.', ['Hachezi mpira.', 'Hatacheza mpira.', 'Hakuchezi mpira.'], 'Uliopita: ha- … -ku-.'],
    ['Kanusha: "Watakuja kesho."', 'Hawatakuja kesho.', ['Hawaji kesho.', 'Hawakuja kesho.', 'Hawatakuji kesho.'], 'Ujao: hawa- … -ta-.'],
    ['Kanusha: "Tunakula chakula."', 'Hatuli chakula.', ['Hatukula chakula.', 'Hatukuli chakula.', 'Hatuli kula chakula.'], 'Tunakula → hatuli.'],
    ['"Nilikuwa nikiandika barua mvua iliponyesha" iko katika…', 'wakati uliopita hali ya kuendelea', ['wakati ujao', 'wakati uliopo', 'hali timilifu'], 'Nilikuwa nikiandika.'],
    ['Andika katika wakati ujao hali ya kuendelea: "Ninacheza."', 'Nitakuwa nikicheza.', ['Nilikuwa nikicheza.', 'Nitacheza.', 'Nimecheza.'], '-ta- … -ki-.'],
    ['Kiambishi cha ukanushaji cha nafsi ya pili wingi (nyinyi) ni…', 'ham-', ['hu-', 'ha-', 'hatu-'], 'Hamsomi.'],
    ['Kanusha: "Unaimba vizuri."', 'Huimbi vizuri.', ['Haimbi vizuri.', 'Sikuimba vizuri.', 'Hukuimba vizuri.'], 'Wewe: hu- … -i.'],
    ['Ipi iko katika wakati uliopo?', 'Wanafunzi wanaandika.', ['Wanafunzi waliandika.', 'Wanafunzi wataandika.', 'Wanafunzi walikuwa wakiandika.'], '-na- ni wakati uliopo.'],
    ['Kanusha: "Mtoto analala."', 'Mtoto halali.', ['Mtoto hakulala.', 'Mtoto halala.', 'Mtoto hatalala.'], 'Analala → halali.'],
  ]);

  T(7, 'g7kis-vitenzi', 'Sarufi', '6.4.1, 7.4.1, 11.4.1', 'Vitenzi na Mnyambuliko', `
<ul><li><b>Kitenzi kikuu</b> hubeba maana kuu: <i>Juma <b>anacheza</b>.</i></li>
<li><b>Kitenzi kisaidizi</b> husaidia kitenzi kikuu: <i>Juma <b>alikuwa</b> anacheza; Ni<b>lipaswa</b> kufika; Ana<b>weza</b> kuogelea.</i></li>
<li><b>Vitenzi vishirikishi</b> huonyesha uhusiano au hali bila kitendo: <i>ni, si, ndi-, -wa, yu, -ko, -po, -mo</i>. Mfano: <i>Baba <b>ni</b> mkulima. Mama <b>yuko</b> sokoni. Huyu <b>ndiye</b> mwalimu.</i></li></ul>
<h4>Mnyambuliko wa vitenzi (kauli)</h4>
<table class="pv"><tr><th>Kauli</th><th>Kiishio</th><th>Mfano (-pika)</th></tr>
<tr><td>Kutenda</td><td>-a</td><td>pika</td></tr>
<tr><td>Kutendea</td><td>-ea / -ia</td><td>pik<b>ia</b> (Mama ananipikia)</td></tr>
<tr><td>Kutendwa</td><td>-wa</td><td>pik<b>wa</b> (Chakula kilipikwa)</td></tr></table>
<p>Mifano zaidi: <i>andika → andikia → andikwa; soma → somea → somwa; leta → letea → letwa; kula → kulia → liwa</i>.</p>`, [
    ['Katika "Mama alikuwa anapika", kitenzi kisaidizi ni…', 'alikuwa', ['anapika', 'mama', 'pika'], 'Kinasaidia kitenzi kikuu.'],
    ['Ipi ni kitenzi kishirikishi?', 'ni', ['cheza', 'andika', 'kimbia'], 'Baba ni mkulima.'],
    ['Katika "Mwalimu yuko darasani", kitenzi kishirikishi ni…', 'yuko', ['mwalimu', 'darasani', 'ni'], 'Yuko huonyesha mahali alipo.'],
    ['Kauli ya kutendea ya "pika" ni…', 'pikia', ['pikwa', 'pikisha', 'pikana'], 'Kutendea: -ia/-ea.'],
    ['Kauli ya kutendwa ya "andika" ni…', 'andikwa', ['andikia', 'andikisha', 'andikana'], 'Kutendwa: -wa.'],
    ['Kauli ya kutendea ya "leta" ni…', 'letea', ['letwa', 'letia', 'letana'], 'e ikiwa kabla: -ea.'],
    ['Andika katika kauli ya kutendwa: "Juma alisoma kitabu."', 'Kitabu kilisomwa na Juma.', ['Kitabu kilisomea Juma.', 'Juma alisomwa kitabu.', 'Kitabu kinasoma Juma.'], 'Kauli ya kutendwa.'],
    ['Katika "Anaweza kuogelea", kitenzi kikuu ni…', 'kuogelea', ['anaweza', 'weza', 'ana'], 'Anaweza ni kisaidizi.'],
    ['Kauli ya kutendwa ya "kula" ni…', 'liwa', ['kulwa', 'kulia', 'lewa'], 'Chakula kililiwa.'],
    ['Huyu ___ mwalimu wetu mpya. (kitenzi kishirikishi)', 'ndiye', ['ndicho', 'ndilo', 'ndipo'], 'Ndiye kwa ngeli ya A-WA.'],
  ]);

  T(7, 'g7kis-ngeli', 'Sarufi', '2.4.1, 8.4.1, 9.4.1', 'Ngeli (A-WA, U-I, KI-VI, LI-YA) na Vihusishi', `
<p><b>Ngeli</b> ni makundi ya nomino kulingana na upatanisho wa kisarufi.</p>
<table class="pv"><tr><th>Ngeli</th><th>Umoja</th><th>Wingi</th></tr>
<tr><td>A-WA</td><td>Mtoto <b>a</b>nacheza</td><td>Watoto <b>wa</b>nacheza</td></tr>
<tr><td>U-I</td><td>Mti <b>u</b>meanguka</td><td>Miti <b>i</b>meanguka</td></tr>
<tr><td>KI-VI</td><td>Kiti <b>ki</b>mevunjika</td><td>Viti <b>vi</b>mevunjika</td></tr>
<tr><td>LI-YA</td><td>Gari <b>li</b>mefika</td><td>Magari <b>ya</b>mefika</td></tr></table>
<p>A-WA ina viumbe hai (watu, wanyama, wadudu) hata kama hawaanzi kwa m-: <i>Simba <b>a</b>meua; Kuku <b>wa</b>metaga.</i> LI-YA ina nomino kama <i>jicho/macho, jani/majani, tunda/matunda, embe/maembe</i>.</p>
<h4>Vihusishi</h4><p><b>Vihusishi vya -a unganifu</b>: <i>kalamu <b>ya</b> mwalimu, kiti <b>cha</b> mwalimu, mti <b>wa</b> mwembe, gari <b>la</b> baba, viti <b>vya</b> shule, magari <b>ya</b> polisi</i>. <b>Vihusishi vya sababu</b>: <i>kwa sababu ya, kutokana na, kwa ajili ya, kwa kuwa</i>.</p>`, [
    ['"Kiti" kiko katika ngeli gani?', 'KI-VI', ['A-WA', 'U-I', 'LI-YA'], 'Kiti – viti.'],
    ['"Mti" uko katika ngeli gani?', 'U-I', ['A-WA', 'KI-VI', 'LI-YA'], 'Mti – miti.'],
    ['"Embe" liko katika ngeli gani?', 'LI-YA', ['KI-VI', 'U-I', 'A-WA'], 'Embe – maembe.'],
    ['Kamilisha: Simba ___ meua swara.', 'a', ['ki', 'li', 'u'], 'Wanyama ni A-WA.'],
    ['Kamilisha: Miti ___ meanguka.', 'i', ['u', 'vi', 'ya'], 'Wingi wa U-I ni i-.'],
    ['Kamilisha: Magari ___ mefika.', 'ya', ['li', 'vi', 'wa'], 'Wingi wa LI-YA ni ya-.'],
    ['Andika kwa wingi: "Kitabu changu kimepotea."', 'Vitabu vyangu vimepotea.', ['Vitabu changu vimepotea.', 'Kitabu vyangu vimepotea.', 'Vitabu vyangu kimepotea.'], 'KI-VI: vi-, vyangu.'],
    ['Kamilisha: Kiti ___ mwalimu.', 'cha', ['ya', 'la', 'wa'], 'KI-VI huchukua "cha".'],
    ['Kamilisha: Gari ___ baba ni jipya.', 'la', ['cha', 'ya', 'wa'], 'LI-YA huchukua "la".'],
    ['Ipi ni kihusishi cha sababu?', 'kwa sababu ya', ['juu ya', 'chini ya', 'kando ya'], 'Kinaonyesha sababu.'],
    ['Andika kwa wingi: "Jicho lake linauma."', 'Macho yake yanauma.', ['Majicho yake yanauma.', 'Macho lake linauma.', 'Macho yake linauma.'], 'Jicho – macho (LI-YA).'],
    ['Kamilisha: Kuku ___ metaga mayai.', 'wa', ['ya', 'vi', 'i'], 'Kuku (wingi) – A-WA.'],
  ]);

  T(7, 'g7kis-sentensi', 'Sarufi', '10.4.1, 12.4.1, 15.4.1', 'Vinyume, Sentensi Sahili na Usemi wa Taarifa', `
<h4>Vinyume vya maneno</h4><p><i>funga – fungua; panda – shuka; ingia – toka; kubwa – dogo; refu – fupi; nunua – uza; kumbuka – sahau; jibu – uliza; tajiri – maskini; mchana – usiku; furaha – huzuni; anza – maliza</i>.</p>
<h4>Sentensi sahili</h4><p>Sentensi yenye <b>kitenzi kimoja</b> (wazo moja): <i>Mtoto analia. Wanafunzi wanasoma darasani.</i></p>
<h4>Usemi halisi na usemi wa taarifa</h4><p><b>Usemi halisi</b> ni maneno halisi ya msemaji, yakiwa ndani ya alama za kunukuu: <i>"Nitakuja kesho," Juma alisema.</i></p>
<p><b>Usemi wa taarifa</b> hueleza aliyosema mtu bila kunukuu: <i>Juma alisema kwamba <b>angekuja</b> siku <b>iliyofuata</b>.</i> Mabadiliko: <i>mimi → yeye; -ta- → -nge-; kesho → siku iliyofuata; leo → siku hiyo; hapa → pale; huyu → yule</i>.</p>`, [
    ['Kinyume cha "funga" ni…', 'fungua', ['fungia', 'fungwa', 'fungana'], 'Funga – fungua.'],
    ['Kinyume cha "nunua" ni…', 'uza', ['lipa', 'pata', 'chukua'], 'Nunua – uza.'],
    ['Kinyume cha "kumbuka" ni…', 'sahau', ['fikiri', 'jua', 'elewa'], 'Kumbuka – sahau.'],
    ['Kinyume cha "panda" (mlima) ni…', 'shuka', ['kimbia', 'pita', 'ruka'], 'Panda – shuka.'],
    ['Kinyume cha "furaha" ni…', 'huzuni', ['shangwe', 'amani', 'upendo'], 'Furaha – huzuni.'],
    ['Ipi ni sentensi sahili?', 'Mtoto analia.', ['Mtoto analia kwa sababu ana njaa.', 'Mtoto analia na mama anapika.', 'Mtoto aliyelia amelala.'], 'Kitenzi kimoja.'],
    ['Badilisha kuwa usemi wa taarifa: "Nitakuja kesho," Juma alisema.', 'Juma alisema kwamba angekuja siku iliyofuata.', ['Juma alisema nitakuja kesho.', 'Juma alisema kwamba atakuja kesho.', '"Juma atakuja kesho," alisema.'], '-ta- → -nge-; kesho → siku iliyofuata.'],
    ['Katika usemi wa taarifa, "leo" hubadilika kuwa…', 'siku hiyo', ['kesho', 'jana', 'sasa hivi'], 'Leo → siku hiyo.'],
    ['Katika usemi wa taarifa, "hapa" hubadilika kuwa…', 'pale', ['hapa hapa', 'huku', 'humu'], 'Hapa → pale.'],
    ['Kinyume cha "tajiri" ni…', 'maskini', ['mkubwa', 'mzee', 'mfanyabiashara'], 'Tajiri – maskini.'],
  ]);

  T(7, 'g7kis-kuandika', 'Kuandika na Kusoma', '1.3.1, 8.3.1, 2.3.1, 3.1.1', 'Viakifishi, Barua ya Kirafiki na Fasihi', `
<h4>Viakifishi</h4><ul><li><b>Herufi kubwa</b>: mwanzo wa sentensi, majina ya pekee.</li><li><b>Kikomo / nukta</b> (.) — mwisho wa sentensi.</li><li><b>Mabano</b> ( ) — kufungia maelezo ya ziada: <i>Rais wa kwanza (Jomo Kenyatta) …</i></li><li><b>Kistari kifupi</b> (-) — kuunganisha maneno au kuonyesha neno limekatika mwisho wa mstari: <i>mama-mkwe</i>.</li></ul>
<h4>Barua ya kirafiki</h4><p>Ina <b>anwani ya mwandishi</b> na <b>tarehe</b> pembeni kulia juu, <b>mtajo</b> (<i>Mpendwa rafiki yangu,</i>), salamu, kiini cha barua (aya), na <b>hitimisho</b> (<i>Wako akupendaye,</i>) kisha jina la mwandishi. Barua ya kirafiki <b>haina</b> anwani ya mpokeaji.</p>
<h4>Fasihi</h4><p><b>Fasihi simulizi</b> hupitishwa kwa mdomo (hadithi, nyimbo, methali, vitendawili). <b>Fasihi andishi</b> imeandikwa (riwaya, novela, tamthilia, mashairi). <b>Novela</b> ni hadithi ndefu kuliko hadithi fupi lakini fupi kuliko riwaya. Vipengele: <b>maudhui</b> (mambo yanayozungumziwa), <b>dhamira</b> (lengo la mwandishi), <b>wahusika</b>, <b>mandhari</b> (mahali na wakati) na <b>ploti</b> (msuko wa matukio).</p>`, [
    ['Mabano hutumika ku…', 'fungia maelezo ya ziada', ['kumaliza sentensi', 'kuuliza swali', 'kuonyesha mshangao'], 'Mfano: (Jomo Kenyatta).'],
    ['Kistari kifupi hutumika katika…', 'mama-mkwe', ['Je, umekula?', 'Lo!', '"Karibu," alisema.'], 'Huunganisha maneno.'],
    ['Katika barua ya kirafiki, anwani ya mwandishi huandikwa wapi?', 'Pembeni kulia juu', ['Chini kushoto', 'Katikati ya ukurasa', 'Haiandikwi'], 'Pamoja na tarehe.'],
    ['Ipi ni hitimisho linalofaa la barua ya kirafiki?', 'Wako akupendaye,', ['Wako mwaminifu,', 'Kumbukumbu Na.', 'Kwa Mkurugenzi,'], 'Barua rasmi hutumia "Wako mwaminifu".'],
    ['Fasihi inayopitishwa kwa mdomo inaitwa…', 'fasihi simulizi', ['fasihi andishi', 'tamthilia', 'riwaya'], 'Hadithi, nyimbo, methali.'],
    ['Mahali na wakati ambapo hadithi inatendeka huitwa…', 'mandhari', ['ploti', 'dhamira', 'wahusika'], 'Mandhari.'],
    ['Msuko au mpangilio wa matukio katika hadithi ni…', 'ploti', ['mandhari', 'maudhui', 'mtindo'], 'Ploti ni mfuatano wa matukio.'],
    ['Lengo la mwandishi katika kazi ya fasihi ni…', 'dhamira', ['mandhari', 'ploti', 'anwani'], 'Dhamira ni lengo.'],
    ['Ipi ni fasihi andishi?', 'Novela', ['Kitendawili', 'Methali ya mdomo', 'Wimbo wa jando'], 'Imeandikwa kitabuni.'],
    ['Sentensi huanza kwa…', 'herufi kubwa', ['nukta', 'kistari', 'mabano'], 'Na huishia kwa kikomo.'],
  ]);

  /* ================= GREDI 8 ================= */
  T(8, 'g8kis-viwakilishi', 'Sarufi', '1.4.1–3.4.1', 'Viwakilishi', `
<p><b>Kiwakilishi</b> ni neno linalosimama mahali pa nomino.</p>
<ul><li><b>Viwakilishi vya nafsi</b>: <i>mimi, wewe, yeye, sisi, nyinyi, wao</i>.</li>
<li><b>Vionyeshi</b>: <i>huyu, yule, hawa, wale, hiki, kile, hili, lile</i>. <i><b>Yule</b> ni mwalimu.</i></li>
<li><b>Viwakilishi vya idadi</b>: <i><b>Wawili</b> wamefika. <b>Wengi</b> wameondoka.</i></li>
<li><b>Viwakilishi vya sifa</b>: <i><b>Mrefu</b> ameshinda mbio.</i></li>
<li><b>Viwakilishi vya pekee</b>: <b>-enye, -enyewe, -ote, -o -ote, -ingine</b>: <i><b>Wote</b> walifika. <b>Wenyewe</b> wamekuja.</i></li>
<li><b>Viwakilishi viulizi</b>: <i>nani? -pi? -ngapi? gani?</i>: <i><b>Yupi</b> ni dada yako?</i></li>
<li><b>Vimilikishi</b>: <i>-angu, -ako, -ake, -etu, -enu, -ao</i>: <i><b>Changu</b> kimepotea.</i></li>
<li><b>Visisitizi</b>: hurudia kwa msisitizo: <i>huyu huyu, kile kile, papa hapa</i>.</li></ul>`, [
    ['Katika "Wote walifika mapema", neno "wote" ni kiwakilishi cha…', 'pekee', ['nafsi', 'sifa', 'kiulizi'], '-ote ni kiwakilishi cha pekee.'],
    ['Katika "Yule ni mwalimu wetu", "yule" ni…', 'kiwakilishi kionyeshi', ['kiwakilishi cha nafsi', 'kimilikishi', 'kiulizi'], 'Kinaonyesha.'],
    ['Katika "Wawili wamefika", "wawili" ni kiwakilishi cha…', 'idadi', ['sifa', 'pekee', 'nafsi'], 'Huonyesha idadi.'],
    ['Katika "Mrefu ameshinda mbio", "mrefu" ni kiwakilishi cha…', 'sifa', ['idadi', 'nafsi', 'kionyeshi'], 'Sifa inasimama mahali pa nomino.'],
    ['Ipi ni kiwakilishi kiulizi?', 'yupi', ['yule', 'wote', 'changu'], 'Yupi ni dada yako?'],
    ['Katika "Changu kimepotea", "changu" ni…', 'kimilikishi', ['kionyeshi', 'kiulizi', 'kisisitizi'], 'Huonyesha umiliki.'],
    ['"Huyu huyu ndiye aliyeiba" — "huyu huyu" ni…', 'kisisitizi', ['kiulizi', 'kiwakilishi cha idadi', 'kimilikishi'], 'Kurudia kwa msisitizo.'],
    ['Kiwakilishi cha nafsi ya tatu wingi ni…', 'wao', ['sisi', 'nyinyi', 'yeye'], 'Wao.'],
    ['Katika "Wenyewe wamekuja", "wenyewe" ni kiwakilishi cha…', 'pekee', ['nafsi', 'idadi', 'kiulizi'], '-enyewe.'],
    ['Kiwakilishi kionyeshi cha karibu cha "kitabu" ni…', 'hiki', ['kile', 'hili', 'huyu'], 'KI-VI: hiki (karibu), kile (mbali).'],
  ]);

  T(8, 'g8kis-hali', 'Sarufi', '4.4.1–5.4.1', 'Nyakati na Hali: Mazoea na Timilifu', `
<ul><li><b>Hali ya mazoea</b> (-hu-): jambo hufanyika kila mara: <i>Mimi <b>hu</b>soma kila asubuhi. Ng'ombe <b>hu</b>la nyasi.</i> Ukanushaji: <i>Mimi <b>sisomi</b> kila asubuhi.</i></li>
<li><b>Hali timilifu</b> (-me-): kitendo kimekamilika hivi punde: <i>Ameondoka. Tumemaliza kazi.</i> Ukanushaji: <b>-ja-</b>: <i>Ameondoka → <b>Hajaondoka</b>. Tumemaliza → <b>Hatujamaliza</b>.</i></li>
<li><b>Wakati uliopita hali timilifu</b>: <i>Nilikuwa nimesoma</i> (kitendo kilikamilika kabla ya kingine zamani): <i>Mvua ilipoanza, <b>tulikuwa tumefika</b> nyumbani.</i></li>
<li><b>Wakati ujao hali timilifu</b>: <i>Nitakuwa nimesoma</i>: <i>Kesho saa hizi <b>nitakuwa nimefika</b> Mombasa.</i></li></ul>`, [
    ['Kiambishi cha hali ya mazoea ni…', '-hu-', ['-me-', '-li-', '-ta-'], 'Husoma.'],
    ['Kiambishi cha hali timilifu ni…', '-me-', ['-hu-', '-na-', '-ki-'], 'Amesoma.'],
    ['Kanusha: "Ameondoka."', 'Hajaondoka.', ['Haondoki.', 'Hakuondoka.', 'Hameondoka.'], 'Hali timilifu hukanushwa kwa -ja-.'],
    ['Kanusha: "Tumemaliza kazi."', 'Hatujamaliza kazi.', ['Hatumalizi kazi.', 'Hatukumaliza kazi.', 'Hatumemaliza kazi.'], '-me- → -ja-.'],
    ['"Ng\'ombe hula nyasi" iko katika…', 'hali ya mazoea', ['hali timilifu', 'wakati ujao', 'wakati uliopita'], '-hu- ni mazoea.'],
    ['"Tulikuwa tumefika mvua ilipoanza" iko katika…', 'wakati uliopita hali timilifu', ['wakati ujao hali timilifu', 'hali ya mazoea', 'wakati uliopo'], 'Tulikuwa tumefika.'],
    ['Andika katika wakati ujao hali timilifu: "Nimefika Mombasa."', 'Nitakuwa nimefika Mombasa.', ['Nilikuwa nimefika Mombasa.', 'Nitafika Mombasa.', 'Hufika Mombasa.'], 'Nitakuwa nimefika.'],
    ['Ipi iko katika hali timilifu?', 'Mgeni amewasili.', ['Mgeni huwasili.', 'Mgeni atawasili.', 'Mgeni aliwasili jana.'], 'Amewasili.'],
    ['Kanusha: "Amekula."', 'Hajala.', ['Hakula.', 'Hali.', 'Hamekula.'], 'Amekula → hajala.'],
    ['"Nyinyi husoma kila jioni" iko katika…', 'hali ya mazoea', ['hali timilifu', 'wakati ujao', 'wakati uliopita'], 'Husoma.'],
  ]);

  T(8, 'g8kis-vivumishi', 'Sarufi', '6.4.1–7.4.1', 'Vivumishi', `
<p><b>Kivumishi</b> hueleza zaidi kuhusu nomino.</p>
<ul><li><b>Vivumishi vya sifa</b>: <i>mtoto <b>mzuri</b>, kiti <b>kirefu</b>, miti <b>mirefu</b>, gari <b>jipya</b></i>. Hubadilika kulingana na ngeli.</li>
<li><b>Viashiria (vionyeshi)</b>: <i>mtoto <b>huyu</b> / <b>yule</b>; kiti <b>hiki</b> / <b>kile</b>; miti <b>hii</b> / <b>ile</b>; gari <b>hili</b> / <b>lile</b></i>.</li>
<li><b>Vimilikishi</b>: <i>kitabu <b>changu</b>, vitabu <b>vyangu</b>, mti <b>wangu</b>, miti <b>yangu</b>, gari <b>langu</b>, magari <b>yangu</b></i>.</li>
<li><b>Vivumishi vya idadi</b>: <i>watoto <b>wawili</b>, viti <b>vitatu</b>, miti <b>minne</b>, magari <b>matano</b>; <b>wengi</b>, <b>wachache</b></i>.</li></ul>
<p>Tofauti: kiwakilishi husimama <b>badala</b> ya nomino; kivumishi huja <b>pamoja</b> na nomino.</p>`, [
    ['Kamilisha kwa kivumishi cha sifa: Miti ___ imekatwa. (-refu)', 'mirefu', ['mrefu', 'virefu', 'warefu'], 'U-I wingi: mi-.'],
    ['Kamilisha: Kiti ___ kimevunjika. (-zuri)', 'kizuri', ['mzuri', 'zuri', 'vizuri'], 'KI-VI: ki-.'],
    ['Kamilisha: Gari ___ ni jipya. (kionyeshi cha karibu)', 'hili', ['hiki', 'huyu', 'hii'], 'LI-YA: hili.'],
    ['Kamilisha: Vitabu ___ vimepotea. (-angu)', 'vyangu', ['changu', 'zangu', 'yangu'], 'KI-VI wingi: vyangu.'],
    ['Kamilisha: Nimenunua viti ___. (-tatu)', 'vitatu', ['watatu', 'mitatu', 'matatu'], 'KI-VI: vi-.'],
    ['Kamilisha: Watoto ___ wanacheza. (-wili)', 'wawili', ['mawili', 'viwili', 'miwili'], 'A-WA: wa-.'],
    ['Katika "Mti wangu umezaa", neno "wangu" ni…', 'kivumishi kimilikishi', ['kivumishi cha idadi', 'kivumishi cha sifa', 'kitenzi'], 'Huonyesha umiliki.'],
    ['Katika "Viti vitatu vimeletwa", "vitatu" ni kivumishi cha…', 'idadi', ['sifa', 'kimilikishi', 'kiashiria'], 'Huonyesha idadi.'],
    ['Kamilisha: Magari ___ ni ya polisi. (kionyeshi cha mbali)', 'yale', ['lile', 'vile', 'wale'], 'LI-YA wingi: yale.'],
    ['Kivumishi hutofautianaje na kiwakilishi?', 'Kivumishi huja pamoja na nomino', ['Kivumishi husimama badala ya nomino', 'Hakuna tofauti', 'Kivumishi ni kitenzi'], 'Kiwakilishi husimama badala yake.'],
  ]);

  T(8, 'g8kis-ngeli', 'Sarufi', '8.4.1–9.4.1', 'Ngeli: I-ZI, I-I, U-U na U-YA', `
<table class="pv"><tr><th>Ngeli</th><th>Mfano wa umoja</th><th>Mfano wa wingi</th></tr>
<tr><td>I-ZI</td><td>Nyumba <b>i</b>mejengwa</td><td>Nyumba <b>zi</b>mejengwa</td></tr>
<tr><td>I-I</td><td>Sukari <b>i</b>memwagika (haina wingi tofauti)</td><td>—</td></tr>
<tr><td>U-U</td><td>Unga <b>u</b>memwagika (haina wingi tofauti)</td><td>—</td></tr>
<tr><td>U-ZI</td><td>Ukuta <b>u</b>meanguka</td><td>Kuta <b>zi</b>meanguka</td></tr>
<tr><td>U-YA</td><td>Ugonjwa <b>u</b>meenea</td><td>Magonjwa <b>ya</b>meenea</td></tr></table>
<p>Mifano zaidi: <b>I-ZI</b>: <i>kalamu, meza, barua, ndizi, picha</i>. <b>I-I</b>: <i>chai, damu, chumvi, sukari, pombe</i>. <b>U-U</b>: <i>unga, uji, ugali, uzuri, upendo, wali</i>. <b>U-YA</b>: <i>ugonjwa – magonjwa, uyoga – mayoga, unyoya – manyoya</i>.</p>
<p>Vimilikishi vya I-ZI: <i>kalamu <b>yangu</b> → kalamu <b>zangu</b></i>.</p>`, [
    ['"Kalamu" iko katika ngeli gani?', 'I-ZI', ['U-U', 'I-I', 'KI-VI'], 'Kalamu imepotea / kalamu zimepotea.'],
    ['"Chai" iko katika ngeli gani?', 'I-I', ['I-ZI', 'U-U', 'LI-YA'], 'Haina wingi tofauti.'],
    ['"Unga" uko katika ngeli gani?', 'U-U', ['U-I', 'U-YA', 'I-I'], 'Unga umemwagika.'],
    ['"Ugonjwa" uko katika ngeli gani?', 'U-YA', ['U-U', 'U-I', 'KI-VI'], 'Ugonjwa – magonjwa.'],
    ['Andika kwa wingi: "Barua yangu imefika."', 'Barua zangu zimefika.', ['Barua yangu zimefika.', 'Mabarua yangu yamefika.', 'Barua zangu imefika.'], 'I-ZI: zi-, zangu.'],
    ['Kamilisha: Nyumba ___ mejengwa (wingi).', 'zi', ['i', 'ya', 'vi'], 'I-ZI wingi: zi-.'],
    ['Kamilisha: Uji ___ memwagika.', 'u', ['i', 'ki', 'li'], 'U-U.'],
    ['Andika kwa wingi: "Ugonjwa huu umeenea."', 'Magonjwa haya yameenea.', ['Ugonjwa hizi zimeenea.', 'Magonjwa huu umeenea.', 'Wagonjwa hawa wameenea.'], 'U-YA: ya-, haya.'],
    ['Wingi wa "ukuta" ni…', 'kuta', ['mikuta', 'makuta', 'vikuta'], 'Ukuta – kuta (U-ZI).'],
    ['Kamilisha: Sukari ___ meisha.', 'i', ['zi', 'u', 'ya'], 'I-I.'],
  ]);

  T(8, 'g8kis-kuandika', 'Kuandika na Kusoma', '1.3.1, 8.3.1, 3.1.1–10.1.1, 3.2.1', 'Viakifishi, Hadithi na Tamthilia', `
<h4>Viakifishi</h4><ul><li><b>Alama ya hisi / mshangao</b> (!) — huonyesha hisia kali: <i>Lo! Ameshinda!</i></li><li><b>Ritifaa</b> (') — huonyesha herufi iliyoachwa au sauti ya ng': <i>ng'ombe, ng'ambo</i>.</li><li><b>Mtajo / alama za kunukuu</b> (" ") — maneno halisi ya msemaji.</li><li><b>Mshazari</b> (/) — huonyesha "au": <i>mwanafunzi/wanafunzi</i>, na tarehe <i>12/12/2026</i>.</li></ul>
<h4>Aina za hadithi</h4><ul><li><b>Mighani</b> — hadithi za mashujaa wa jamii (k.m. Fumo Liyongo, Lwanda Magere).</li><li><b>Visasili</b> — hadithi zinazoeleza chanzo cha jambo (k.m. kwa nini kuku huchakura).</li><li><b>Hurafa</b> — hadithi za wanyama wanaotenda kama binadamu (k.m. Sungura mjanja).</li><li><b>Hekaya</b> — hadithi za mhusika mjanja anayeshinda wenye nguvu (k.m. Abunuwasi).</li></ul>
<h4>Tamthilia</h4><p>Ni kazi ya fasihi iliyoandikwa ili <b>iigizwe</b> jukwaani. Ina <b>maonyesho</b> na <b>matendo</b>, <b>mazungumzo (dayalojia)</b> ya wahusika, na <b>maelekezo ya jukwaa</b> (kwa kawaida ndani ya mabano). Wahusika: <b>mhusika mkuu</b>, wahusika wasaidizi na wahusika bapa.</p>`, [
    ['Alama ya hisi (!) hutumika ku…', 'onyesha hisia kali kama mshangao', ['maliza swali', 'fungia maelezo ya ziada', 'onyesha "au"'], 'Lo! Ameshinda!'],
    ['Ritifaa hutumika katika neno lipi?', 'ng\'ombe', ['nyumba', 'mbwa', 'shule'], 'Ng\' yenye ritifaa.'],
    ['Mshazari (/) hutumika kuonyesha…', '"au" na katika tarehe', ['mwisho wa sentensi', 'mshangao', 'maneno halisi'], 'Mwanafunzi/wanafunzi; 12/12/2026.'],
    ['Hadithi zinazoeleza chanzo cha jambo huitwa…', 'visasili', ['mighani', 'hurafa', 'hekaya'], 'K.m. kwa nini kuku huchakura.'],
    ['Hadithi kuhusu mashujaa wa jamii kama Lwanda Magere huitwa…', 'mighani', ['visasili', 'hurafa', 'methali'], 'Mighani ni hadithi za mashujaa.'],
    ['Hadithi ambazo wahusika ni wanyama wanaotenda kama binadamu huitwa…', 'hurafa', ['mighani', 'visasili', 'tamthilia'], 'K.m. Sungura na Fisi.'],
    ['Hadithi za Abunuwasi, mhusika mjanja, ni mfano wa…', 'hekaya', ['visasili', 'mighani', 'vitendawili'], 'Mjanja hushinda wenye nguvu.'],
    ['Tamthilia ni kazi ya fasihi iliyoandikwa ili…', 'iigizwe jukwaani', ['iimbwe tu', 'isomwe kama barua', 'itumike kama kamusi'], 'Huigizwa.'],
    ['Katika tamthilia, maelekezo ya jukwaa huandikwa kwa kawaida…', 'ndani ya mabano', ['kwa herufi kubwa zote', 'mwishoni mwa kitabu', 'hayaandikwi'], '(Anaingia akilia.)'],
    ['Mazungumzo kati ya wahusika katika tamthilia huitwa…', 'dayalojia', ['monolojia ya mwandishi', 'mandhari', 'methali'], 'Dayalojia.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
