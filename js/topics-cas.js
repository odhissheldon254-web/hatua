/* Creative Arts and Sports, Grades 7 and 8 — KICD Junior School designs (revised 2024).
   CAS is mostly practical (painting, playing, singing). These topics check the knowledge behind the practice:
   rules, terms, elements and techniques. Rhythm (note values) questions are generated. */
(function (G) {
  'use strict';
  const H = G.H;
  const { f } = H.G;
  const T = (grade, id, strand, sub, title, lesson, rows, extra) => H.addBankTopic({ id, grade, subject: 'cas', strand, sub, title, lesson }, rows, extra);

  const NOTES = [['semibreve', 4], ['minim', 2], ['crotchet', 1], ['quaver', 0.5]];
  function beats(r) {
    const n = r.int(2, 4), pick = []; for (let i = 0; i < n; i++) pick.push(r.pick(NOTES));
    const tot = pick.reduce((a, b) => a + b[1], 0);
    return { q: `In simple time where a crotchet is one beat, how many beats do these notes last altogether: ${pick.map((x) => 'a ' + x[0]).join(', ')}?`,
      ans: { type: 'num', value: f(tot * 2, 2) }, answerText: String(tot),
      steps: [pick.map((x) => x[0] + ' = ' + x[1]).join(', '), `Total = ${pick.map((x) => x[1]).join(' + ')} = ${tot}`] };
  }
  function bars(r) {
    const top = r.pick([2, 3, 4]), nb = r.int(2, 6), tot = top * nb;
    return { q: `A song is in ${top}/4 time. How many crotchet beats are there in ${nb} bars?`, ans: { type: 'num', value: f(tot) }, answerText: String(tot),
      steps: [`${top}/4 means ${top} crotchet beats in each bar`, `${top} × ${nb} = ${tot}`] };
  }

  /* ================= GRADE 7 ================= */
  T(7, 'g7cas-intro', 'Foundations of Creative Arts and Sports', '1.1–1.2', 'Introduction to and Components of CAS', `
<p><b>Creative Arts and Sports (CAS)</b> brings together <b>visual arts</b> (drawing, painting, sculpture, crafts), <b>performing arts</b> (music, dance, drama, storytelling) and <b>sports and physical education</b> (games, athletics, swimming).</p>
<p>Benefits: self-expression and creativity, physical fitness and health, talent development and careers (artist, musician, athlete, coach, designer, animator), teamwork and discipline, preserving culture, and income.</p>
<p>Careers linked to CAS: graphic designer, fashion designer, sculptor, music producer, choreographer, actor, sports coach, physiotherapist, referee and sports journalist.</p>`, [
    ['Which is a component of visual arts?', 'Painting', ['Singing', 'Football', 'Storytelling'], 'Visual arts are seen.'],
    ['Which is a component of performing arts?', 'Dance', ['Sculpture', 'Bead work', 'Drawing'], 'Performances are watched live.'],
    ['Which career is linked to sports?', 'Coach', ['Accountant', 'Pharmacist', 'Surveyor'], 'Coaches train athletes.'],
    ['Which is a benefit of taking part in CAS?', 'Physical fitness and self-expression', ['Laziness', 'Isolation', 'Poor health'], 'CAS develops body and mind.'],
    ['A person who designs dance movements is a…', 'choreographer', ['sculptor', 'referee', 'curator'], 'Choreography is the art of dance design.'],
    ['How does CAS help to preserve culture?', 'Through folk songs, dances and crafts passed on to the young', ['By banning traditional dances', 'By replacing all songs with foreign ones', 'By ignoring crafts'], 'Arts carry heritage.'],
    ['Athletics and swimming belong to which component of CAS?', 'Sports and physical education', ['Visual arts', 'Performing arts', 'Crafts'], 'Games, athletics and swimming are sports and physical education.'],
    ['Drama and storytelling belong to which component of CAS?', 'Performing arts', ['Visual arts', 'Sports and physical education', 'Sculpture'], 'They are performed for an audience.'],
    ['Which career is linked to visual arts?', 'Graphic designer', ['Referee', 'Physiotherapist', 'Choreographer'], 'Graphic designers create pictures and layouts that are seen.'],
    ['A person who controls a football match and applies the rules is a…', 'referee', ['curator', 'choreographer', 'music producer'], 'Referees make sure the rules of the game are followed.'],
    ['Which is a benefit of team sports in CAS?', 'Teamwork and discipline', ['Selfishness', 'Poor time keeping', 'Fighting with team-mates'], 'Team games teach players to work together and follow rules.'],
    ['How can CAS help a person earn an income?', 'By selling crafts, performing or coaching for pay', ['By skipping training', 'By copying other people\'s work without permission', 'By avoiding practice'], 'Talents in the arts and sports can become careers and businesses.'],
  ]);

  T(7, 'g7cas-art', 'Creating and Performing', '2.1, 2.3, 2.10', 'Drawing, Painting, Sculpture and Bead Work', `
<h4>Elements of art</h4><p><b>Line, shape, form, colour, texture, value (tone)</b> and <b>space</b>.</p>
<h4>Colour</h4><ul><li><b>Primary colours</b>: red, yellow and blue — cannot be made by mixing.</li><li><b>Secondary colours</b>: mixing two primaries — red + yellow = <b>orange</b>, blue + yellow = <b>green</b>, red + blue = <b>purple (violet)</b>.</li><li><b>Tints</b> are made by adding white; <b>shades</b> by adding black.</li><li>Warm colours: red, orange, yellow. Cool colours: blue, green, purple.</li></ul>
<p>Shading techniques: <b>hatching</b> (parallel lines), <b>cross-hatching</b>, stippling (dots) and blending.</p>
<h4>Sculpture</h4><p>Making three-dimensional forms by <b>modelling</b> (adding clay, an additive method), <b>carving</b> (removing material from wood or soapstone — subtractive; Kisii soapstone is famous), or <b>casting</b>.</p>
<h4>Bead work</h4><p>Beads are threaded or stitched to make necklaces, bracelets, belts and decorations. Maasai and Samburu bead work uses colours with meanings: e.g. red for bravery and unity, blue for energy and the sky, green for land and growth.</p>`, [
    ['Which are the three primary colours?', 'Red, yellow and blue', ['Red, green and orange', 'Black, white and grey', 'Purple, orange and green'], 'They cannot be mixed from other colours.'],
    ['Mixing blue and yellow gives…', 'green', ['orange', 'purple', 'brown'], 'Green is a secondary colour.'],
    ['Mixing red and yellow gives…', 'orange', ['green', 'purple', 'pink'], 'Orange is a secondary colour.'],
    ['Adding white to a colour makes a…', 'tint', ['shade', 'tone of black', 'primary colour'], 'Shades add black.'],
    ['Shading with parallel lines is called…', 'hatching', ['stippling', 'modelling', 'casting'], 'Cross-hatching uses crossing lines.'],
    ['Carving soapstone is which method of sculpture?', 'Subtractive', ['Additive', 'Casting', 'Weaving'], 'Material is removed.'],
    ['Where in Kenya is soapstone carving famous?', 'Kisii', ['Turkana', 'Lamu', 'Nyeri'], 'Tabaka in Kisii County.'],
    ['Which is a warm colour?', 'Orange', ['Blue', 'Green', 'Purple'], 'Red, orange and yellow are warm.'],
  ]);

  T(7, 'g7cas-music', 'Creating and Performing', '2.2, 2.4, 2.6, 2.9', 'Rhythm, Melody, the Descant Recorder and Folk Songs', `
<h4>Rhythm</h4><p>Rhythm is the pattern of long and short sounds. Note values in simple time (crotchet = 1 beat):</p>
<table class="pv"><tr><th>Note</th><th>Beats</th></tr><tr><td>Semibreve</td><td>4</td></tr><tr><td>Minim</td><td>2</td></tr><tr><td>Crotchet</td><td>1</td></tr><tr><td>Quaver</td><td>½</td></tr><tr><td>Semiquaver</td><td>¼</td></tr></table>
<p>The <b>time signature</b> tells the number of beats in each <b>bar</b>, e.g. 2/4, 3/4, 4/4. Bars are separated by <b>bar lines</b>.</p>
<h4>Melody</h4><p>A melody is a tune — a series of notes of different pitch. The <b>sol-fa</b> names are <b>d r m f s l t d'</b> (doh, re, mi, fa, soh, lah, te, doh). The notes on the treble stave lines are <b>E G B D F</b> and in the spaces <b>F A C E</b>.</p>
<h4>Descant recorder</h4><p>A woodwind instrument. Hold the <b>left hand on top</b>, cover holes fully with the pads of your fingers, and blow gently while tonguing "tu". The thumb hole is at the back.</p>
<h4>Kenyan folk songs</h4><p>Folk songs belong to a community and are passed on orally. Types: lullabies, work songs, wedding songs, circumcision songs, dirges (funeral songs), praise songs. They teach, entertain and preserve culture.</p>`, [
    ['How many beats does a minim last?', '2', ['1', '4', '½'], 'Minim = 2 crotchets.'],
    ['How many beats does a semibreve last?', '4', ['2', '1', '3'], 'It fills a 4/4 bar.'],
    ['In 3/4 time, how many crotchet beats are in each bar?', '3', ['4', '2', '6'], 'The top number counts beats.'],
    ['What are the letter names of the notes in the spaces of the treble stave?', 'F A C E', ['E G B D', 'A B C D', 'G B D F'], 'From the bottom: FACE.'],
    ['Which hand is placed on top when playing the descant recorder?', 'The left hand', ['The right hand', 'Either hand', 'Both hands at the bottom'], 'Left hand covers the top holes.'],
    ['A song sung to make a baby sleep is a…', 'lullaby', ['dirge', 'work song', 'war song'], 'Lullabies soothe children.'],
    ['A song sung at a funeral is a…', 'dirge', ['lullaby', 'praise song', 'wedding song'], 'Dirges express grief.'],
    ['The tune of a song is called its…', 'melody', ['rhythm', 'tempo', 'volume'], 'Melody is a series of pitches.'],
  ], [beats, bars]);

  T(7, 'g7cas-games', 'Creating and Performing', '2.3, 2.5, 2.8', 'Javelin, Handball and Football', `
<h4>Javelin</h4><p>A field event: the javelin is thrown from behind an <b>arc</b> after a run-up. It must land <b>tip first</b> within the sector lines; the thrower must not cross the arc or turn their back to the landing area before the javelin lands. Grips: American, Finnish and fork grip. Safety: never throw towards people; carry the javelin upright or tip down.</p>
<h4>Handball</h4><p>Two teams of <b>7 players</b> (6 court players + a goalkeeper). Players may take at most <b>3 steps</b> holding the ball and hold it for at most <b>3 seconds</b>. Only the goalkeeper may be inside the <b>6-metre goal area</b>. A penalty is a <b>7-metre throw</b>.</p>
<h4>Football</h4><p>Two teams of <b>11 players</b>; a match lasts <b>90 minutes</b> (two halves of 45). Only the goalkeeper may handle the ball, inside their own penalty area. A <b>yellow card</b> is a caution; a <b>red card</b> sends a player off. Skills: passing, dribbling, trapping (receiving), heading and shooting. FIFA governs world football; FKF governs football in Kenya.</p>`, [
    ['How many players does a football team have on the pitch?', '11', ['7', '9', '15'], 'Including the goalkeeper.'],
    ['How many players does a handball team have on the court?', '7', ['11', '5', '6'], '6 court players and a goalkeeper.'],
    ['In handball, a player holding the ball may take at most…', '3 steps', ['1 step', '5 steps', '10 steps'], 'More is a steps violation.'],
    ['A penalty in handball is taken from…', '7 metres', ['11 metres', '6 metres', '9 metres'], 'The 7-metre throw.'],
    ['How long is a standard football match?', '90 minutes', ['60 minutes', '45 minutes', '120 minutes'], 'Two halves of 45 minutes.'],
    ['A red card in football means…', 'the player is sent off', ['a goal is scored', 'a warning only', 'half time'], 'The team plays with one fewer.'],
    ['For a javelin throw to count, the javelin must land…', 'tip first inside the sector lines', ['flat on the ground', 'outside the sector', 'behind the arc'], 'The metal head must strike first.'],
    ['Which body governs football in Kenya?', 'Football Kenya Federation (FKF)', ['Athletics Kenya', 'KICD', 'NACADA'], 'FKF is affiliated to FIFA.'],
  ]);

  T(7, 'g7cas-story', 'Creating and Performing', '2.7, 2.11, 3.1', 'Storytelling, Animation, Indigenous Games and Analysing CAS', `
<h4>Storytelling</h4><p>Oral narratives have an opening formula (e.g. "Paukwa!" — "Pakawa!"), characters, a plot, a setting, songs and a moral lesson, and a closing formula. A good storyteller uses voice variation, gestures, facial expressions and eye contact, and involves the audience.</p>
<h4>Animation</h4><p>Animation makes drawings or objects appear to move by showing a series of slightly different pictures quickly. Simple forms: the <b>flip book</b>, stop-motion (photographing objects moved a little each time) and digital animation. A <b>storyboard</b> is a sequence of sketches planning the scenes.</p>
<h4>Kenyan indigenous games</h4><p>Bao (a board game with seeds), kati (dodgeball-like), tug of war, wrestling, bull fighting (Kakamega), hide and seek, and skipping games. Swimming strokes include freestyle (front crawl), breaststroke, backstroke and butterfly — always swim where there is a lifeguard.</p>
<h4>Analysing CAS</h4><p>Analysing a performance or artwork means describing it, interpreting its meaning, judging its quality and giving helpful feedback using the elements and principles learnt.</p>`, [
    ['A series of sketches showing the planned scenes of an animation is a…', 'storyboard', ['flip book', 'script', 'scoreboard'], 'Storyboards plan the action.'],
    ['How does a flip book create movement?', 'Slightly different drawings are seen quickly one after another', ['Drawings are glued together', 'One drawing is shaken', 'Colours change by themselves'], 'This is how animation works.'],
    ['Which Kenyan indigenous game uses a board and seeds?', 'Bao', ['Kati', 'Tug of war', 'Hide and seek'], 'Bao is a mancala game.'],
    ['Which is a technique of a good storyteller?', 'Varying the voice and using gestures', ['Speaking in a dull flat voice', 'Facing away from the audience', 'Hurrying through the story'], 'Expression keeps the audience interested.'],
    ['Most oral narratives end with…', 'a moral lesson', ['a mathematics problem', 'a weather report', 'an advertisement'], 'Stories teach values.'],
    ['Which is a swimming stroke?', 'Breaststroke', ['Dribble', 'Hatching', 'Volley'], 'Others: freestyle, backstroke, butterfly.'],
    ['Photographing objects that are moved a little each time to make a film is…', 'stop-motion animation', ['hatching', 'carving', 'casting'], 'Each frame is a photo.'],
    ['Which is the FIRST step in analysing an artwork?', 'Describing what you see', ['Judging it as bad', 'Throwing it away', 'Copying it'], 'Describe, interpret, then judge.'],
  ]);

  /* ================= GRADE 8 ================= */
  T(8, 'g8cas-art', 'Creating and Performing', '2.1, 2.3, 2.6, 2.11', 'Painting, Montage, Fabric Decoration and Basketry', `
<h4>Principles of art</h4><p><b>Balance, contrast, emphasis, proportion, rhythm, unity</b> and <b>variety</b> — how the elements are arranged.</p>
<p><b>Complementary colours</b> are opposite on the colour wheel: red–green, blue–orange, yellow–purple. Placed together they give strong <b>contrast</b>. <b>Monochrome</b> painting uses tints and shades of one colour.</p>
<h4>Montage</h4><p>A <b>montage</b> is a picture made by cutting and arranging (overlapping) many pictures or parts of pictures, e.g. from magazines, to make one design on a theme. A <b>collage</b> sticks different materials (paper, fabric, seeds) onto a surface.</p>
<h4>Fabric decoration</h4><p><b>Tie and dye</b> — fabric is tied, folded or stitched so dye cannot reach some parts (resist dyeing). <b>Batik</b> uses <b>wax</b> as the resist. Other methods: block printing, stencilling and embroidery.</p>
<h4>Basketry</h4><p>Weaving baskets from sisal, palm leaves, reeds or banana fibre. Techniques: <b>coiling</b>, <b>twining</b> and <b>plaiting</b>. The Kiondo (sisal basket) from Ukambani is famous.</p>`, [
    ['Which pair are complementary colours?', 'Red and green', ['Red and orange', 'Blue and purple', 'Yellow and orange'], 'They are opposite on the colour wheel.'],
    ['A picture made by cutting and overlapping many pictures on one theme is a…', 'montage', ['batik', 'sculpture', 'mosaic tile'], 'Montage combines images.'],
    ['In batik, which material stops dye from reaching parts of the fabric?', 'Wax', ['Water', 'Salt', 'String only'], 'Wax resists dye.'],
    ['In tie and dye, the dye is prevented from reaching parts of the fabric by…', 'tying, folding or stitching the fabric', ['painting it with oil', 'cutting holes', 'ironing it'], 'Tied parts stay undyed.'],
    ['The Kiondo is a basket made mainly from…', 'sisal', ['plastic', 'wire', 'clay'], 'It is a Kamba craft.'],
    ['Which is a basket-weaving technique?', 'Coiling', ['Hatching', 'Casting', 'Glazing'], 'Coiling, twining and plaiting.'],
    ['A painting using tints and shades of only one colour is…', 'monochrome', ['polychrome', 'complementary', 'montage'], 'Mono means one.'],
    ['The principle of art that makes one part stand out is…', 'emphasis', ['unity', 'balance', 'proportion'], 'Emphasis draws the eye.'],
  ]);

  T(8, 'g8cas-music', 'Creating and Performing', '2.2, 2.4, 2.7, 2.8, 2.10', 'Rhythm, Melody, Recorder, Verse and Folk Dance', `
<p>Rests are silences: a <b>semibreve rest</b> (4 beats) hangs below a line; a <b>minim rest</b> (2 beats) sits on a line; a crotchet rest is 1 beat. A <b>dot</b> after a note adds half its value: a dotted minim = 3 beats; a dotted crotchet = 1½ beats.</p>
<p><b>Dynamics</b> show loudness: <i>p</i> (piano) = soft, <i>f</i> (forte) = loud, <i>mf</i> = moderately loud, crescendo = getting louder. <b>Tempo</b> is speed: <i>allegro</i> = fast, <i>andante</i> = walking pace, <i>largo</i> = very slow.</p>
<p><b>Verse</b> (poetry) uses rhyme, rhythm, repetition and imagery. Performing a poem (recitation / solo verse or choral verse) needs clear diction, voice projection, gestures and facial expression.</p>
<h4>Kenyan folk dance</h4><p>Folk dances belong to communities and are performed at ceremonies: Isukuti (Luhya, with drums), Mwomboko (Kikuyu), Chakacha (Coastal), Adumu (Maasai jumping dance), Otenga (Luo). They use costumes, props (shields, fly whisks, rattles) and instruments, and they express culture and history.</p>`, [
    ['How many beats does a dotted minim last?', '3', ['2', '4', '1½'], 'A dot adds half the value: 2 + 1.'],
    ['How many beats does a dotted crotchet last?', '1½', ['1', '2', '3'], '1 + ½.'],
    ['What does the dynamic sign "f" (forte) mean?', 'Loud', ['Soft', 'Fast', 'Slow'], 'p = soft, f = loud.'],
    ['What does "allegro" mean?', 'Fast and lively', ['Very slow', 'Soft', 'At walking pace'], 'Allegro is a tempo marking.'],
    ['Which dance is associated with the Maasai and involves high jumping?', 'Adumu', ['Isukuti', 'Chakacha', 'Mwomboko'], 'Adumu is the jumping dance.'],
    ['Isukuti dance belongs to which community?', 'Luhya', ['Maasai', 'Mijikenda', 'Kikuyu'], 'Played with isukuti drums.'],
    ['Gradually getting louder in music is called…', 'crescendo', ['diminuendo', 'staccato', 'largo'], 'Diminuendo is getting softer.'],
    ['Speaking each word clearly when reciting a poem is good…', 'diction', ['tempo', 'rhythm', 'melody'], 'Diction is clear pronunciation.'],
  ], [beats, bars]);

  T(8, 'g8cas-sport', 'Creating and Performing', '2.3, 2.5, 2.9, 2.12', 'Athletics, Netball, Volleyball and Swimming', `
<h4>Athletics</h4><p><b>Track events</b>: sprints (100 m, 200 m, 400 m), middle distance (800 m, 1500 m), long distance (5,000 m, 10,000 m, marathon 42.195 km), relays (4 × 100 m, 4 × 400 m), hurdles and steeplechase. <b>Field events</b>: high jump, long jump, triple jump, shot put, discus, javelin. Kenya is famous for middle and long distance running. Sprint starts use <b>starting blocks</b> and the commands "On your marks — Set — Go (gun)". A relay baton is passed within the <b>changeover zone</b>.</p>
<h4>Netball</h4><p>Two teams of <b>7 players</b>, each with a position bib (GS, GA, WA, C, WD, GD, GK). A player must pass or shoot within <b>3 seconds</b> and may not run with the ball (footwork rule). Only GS and GA can score, from inside the shooting circle.</p>
<h4>Volleyball</h4><p>Two teams of <b>6 players</b>. A team may touch the ball at most <b>3 times</b> before sending it over the net. Skills: serving, the dig (forearm pass), the volley (overhead pass), the spike and the block. Players <b>rotate clockwise</b> when their team wins the serve. Sets are played to <b>25 points</b> (a deciding fifth set to 15).</p>`, [
    ['Which is a field event?', 'Shot put', ['100 metres', '4 × 400 m relay', 'Steeplechase'], 'Throws and jumps are field events.'],
    ['How long is a marathon?', '42.195 km', ['10 km', '21 km', '100 km'], 'The marathon distance is fixed.'],
    ['How many players does a netball team have on court?', '7', ['6', '11', '5'], 'Each wears a position bib.'],
    ['In netball, which players may score goals?', 'Goal Shooter and Goal Attack', ['Centre and Wing Attack', 'Goal Keeper and Goal Defence', 'Any player'], 'Only GS and GA shoot.'],
    ['How many players does a volleyball team have on court?', '6', ['7', '11', '5'], 'Six players rotate.'],
    ['How many times may a volleyball team touch the ball before sending it over the net?', '3', ['1', '2', '5'], 'A block does not count.'],
    ['In a relay race, the baton must be passed within the…', 'changeover zone', ['penalty area', 'goal circle', 'shooting circle'], 'Passing outside it disqualifies the team.'],
    ['In netball, a player holding the ball must pass or shoot within…', '3 seconds', ['10 seconds', '1 minute', '5 seconds'], 'The 3-second rule.'],
  ]);

  T(8, 'g8cas-roles', 'Foundations of Creative Arts and Sports', '1.1–1.2, 3.1', 'Roles of CAS and Analysing Performances', `
<p>CAS has many roles in society: <b>economic</b> (jobs, income from art sales, sports and the music industry, tourism), <b>social</b> (unity, friendship, peace — e.g. inter-community sports), <b>cultural</b> (preserving heritage), <b>health</b> (fitness, reducing stress and lifestyle diseases), <b>education</b> and <b>communication</b> (passing messages through art, songs and drama).</p>
<p>Kenyan role models: <b>Eliud Kipchoge</b> (first person to run a marathon in under 2 hours, 2019), <b>Faith Kipyegon</b> (1500 m world record), <b>David Rudisha</b> (800 m world record), sculptors and painters at the Kuona Trust, and many musicians.</p>
<h4>Analysing performances</h4><p>When analysing a game or performance, look at skills, rules followed, teamwork, creativity, use of space and costume, and how the audience responded. Feedback should be specific, kind and helpful.</p>
<p><b>Sportsmanship</b>: respecting opponents and officials, accepting results gracefully, and playing fairly — no doping (using banned drugs). The Anti-Doping Agency of Kenya (<b>ADAK</b>) fights doping.</p>`, [
    ['Which Kenyan was the first person to run a marathon in under 2 hours?', 'Eliud Kipchoge', ['David Rudisha', 'Kipchoge Keino', 'Paul Tergat'], 'Vienna, 2019 (1:59:40).'],
    ['Which is an economic role of CAS?', 'Creating jobs and income', ['Causing conflict', 'Spreading disease', 'Reducing talent'], 'Artists and athletes earn a living.'],
    ['Using banned drugs to improve sports performance is…', 'doping', ['training', 'stretching', 'warming up'], 'It is cheating and harmful.'],
    ['Which Kenyan body fights doping in sport?', 'ADAK', ['KEBS', 'KICD', 'NTSA'], 'Anti-Doping Agency of Kenya.'],
    ['Respecting opponents and accepting defeat gracefully is…', 'sportsmanship', ['doping', 'cheating', 'arrogance'], 'Fair play is valued.'],
    ['Which is a health role of CAS?', 'Reducing stress and keeping fit', ['Causing injuries on purpose', 'Encouraging laziness', 'Increasing lifestyle diseases'], 'Exercise and art reduce stress.'],
    ['David Rudisha holds the world record in which race?', '800 metres', ['Marathon', '100 metres', 'Javelin'], 'He set it at the 2012 Olympics.'],
    ['Good feedback on a classmate\'s performance should be…', 'specific, kind and helpful', ['rude and general', 'only negative', 'about their clothes only'], 'Helpful feedback helps people improve.'],
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
