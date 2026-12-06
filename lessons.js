'use strict';
/* Lingora – Grammatik, Lesetexte, Sprechen und Übersetzen (B2)
   Grammatik-Aufgaben:  { q: 'Satz mit ___', a: ['richtig', 'auch richtig'] }   (Lücke ausfüllen)
                        { q: 'Frage', o: ['A', 'B', 'C'], a: 1 }                (Auswahl, a = Index) */
const GRAMMAR = [
{ id: 'pp-ps', title: 'Present Perfect oder Simple Past', short: 'have done oder did?',
  explain: '**Simple Past** für abgeschlossene Zeitpunkte in der Vergangenheit (yesterday, in 2019, last week, ago).\n**Present Perfect** (have/has + 3. Form) für Erfahrungen und alles mit Bezug zur Gegenwart, ohne genauen Zeitpunkt (ever, never, already, yet, just, since, for).\n- I *saw* him yesterday.\n- I*\'ve* never *seen* that film.',
  ex: [
    { q: 'I ___ (see) that film last week.', a: ['saw'] },
    { q: 'Have you ever ___ (be) to Scotland?', a: ['been'] },
    { q: 'She ___ (live) here since 2015.', a: ['has lived', "'s lived", 'has been living'] },
    { q: 'We ___ (meet) three years ago.', a: ['met'] },
    { q: 'Which is correct?', o: ['I have finished it yesterday.', 'I finished it yesterday.', 'I have finish it yesterday.'], a: 1 },
    { q: "I ___ (not / finish) my report yet.", a: ["haven't finished", 'have not finished'] },
    { q: 'When ___ you ___ (arrive)?', a: ['did arrive', 'did you arrive'], hint: 'did … arrive' },
    { q: 'Which is correct?', o: ['He has just left.', 'He just has left.', 'He has left just.'], a: 0 }
  ] },
{ id: 'ppc', title: 'Present Perfect Continuous', short: 'have been doing',
  explain: 'Für Handlungen, die in der Vergangenheit begonnen haben und **bis jetzt andauern** oder gerade aufgehört haben, oft mit *for* und *since*. Betont die Dauer.\n- I*\'ve been waiting* for an hour.\n- Your eyes are red. *Have* you *been crying*?',
  ex: [
    { q: "I ___ (wait) for you for two hours!", a: ["have been waiting", "'ve been waiting"] },
    { q: 'How long ___ you ___ (learn) English?', a: ['have been learning', 'have you been learning'], hint: 'have … been learning' },
    { q: "It ___ (rain) all day.", a: ["has been raining", "'s been raining"] },
    { q: 'Which fits best? "She is tired because she ___ all morning."', o: ['has been working', 'worked', 'has worked'], a: 0 },
    { q: 'We ___ (know) each other since school.', a: ['have known', "'ve known"], hint: 'know wird nicht in der -ing-Form verwendet' },
    { q: 'Which is correct?', o: ['I have been knowing him for years.', 'I have known him for years.', 'I know him for years.'], a: 1 },
    { q: "They ___ (talk) on the phone for ages.", a: ["have been talking", "'ve been talking"] },
    { q: 'Why are you out of breath? ___ you ___ (run)?', a: ['have been running', 'have you been running'], hint: 'Have … been running' }
  ] },
{ id: 'pastperf', title: 'Past Perfect', short: 'had done',
  explain: 'Für etwas, das **vor** einem anderen Zeitpunkt in der Vergangenheit passiert ist: *had* + 3. Form.\n- When we arrived, the film *had* already *started*.\n- She was nervous because she *had* never *flown* before.',
  ex: [
    { q: 'When I got to the station, the train ___ (leave).', a: ['had left', "'d left", 'had already left'] },
    { q: 'She ___ (never / see) the sea before that holiday.', a: ['had never seen', "'d never seen"] },
    { q: 'Which is correct?', o: ['After he had eaten, he went to bed.', 'After he has eaten, he went to bed.', 'After he ate, he had gone to bed.'], a: 0 },
    { q: 'I realized I ___ (forget) my keys.', a: ['had forgotten', "'d forgotten"] },
    { q: 'By the time we arrived, everyone ___ (go) home.', a: ['had gone', "'d gone"] },
    { q: 'They were tired because they ___ (work) all night.', a: ['had worked', 'had been working', "'d been working", "'d worked"] },
    { q: 'Which fits? "He ___ the book before he saw the film."', o: ['had read', 'has read', 'reads'], a: 0 },
    { q: 'We ___ (not / meet) before the party.', a: ["hadn't met", 'had not met'] }
  ] },
{ id: 'future', title: 'Zukunft: will, going to, Present Continuous', short: 'Pläne, Vorhersagen, Spontanes',
  explain: '**will** für spontane Entscheidungen, Versprechen und Vermutungen.\n**going to** für Pläne und Vorhersagen mit sichtbaren Anzeichen.\n**Present Continuous** für feste Verabredungen.\n- I*\'ll* help you!\n- Look at those clouds. It*\'s going to* rain.\n- I*\'m meeting* Tom at six.',
  ex: [
    { q: 'The phone is ringing. – I ___ get it!', o: ["'ll", "'m going to", "'m getting"], a: 0 },
    { q: "Look at the sky! It ___ rain.", o: ["will", "is going to", "rains"], a: 1 },
    { q: "I ___ (meet) my sister for lunch tomorrow. It's all arranged.", a: ["'m meeting", 'am meeting'] },
    { q: 'We have decided: we ___ (buy) a new car.', a: ["are going to buy", "'re going to buy"] },
    { q: 'I think it ___ be a great day.', o: ['will', 'is', 'is being'], a: 0 },
    { q: 'Which is a promise?', o: ["I won't tell anyone.", "I'm not telling anyone.", "I don't tell anyone."], a: 0 },
    { q: "What ___ you ___ (do) this weekend?", a: ['are doing', 'are you doing'], hint: 'are … doing' },
    { q: 'The train ___ (leave) at 7.45 tomorrow.', a: ['leaves'], hint: 'Fahrpläne: Simple Present' }
  ] },
{ id: 'cond12', title: 'If-Sätze Typ 1 und 2', short: 'If I see / If I saw',
  explain: '**Typ 1** (realistisch): If + Present, will + Grundform.\n**Typ 2** (unwahrscheinlich, gedacht): If + Past, would + Grundform. Bei *be* oft *were* für alle Personen.\n- If it *rains*, we*\'ll stay* at home.\n- If I *had* more time, I *would learn* Spanish.\n- If I *were* you, I*\'d* ask her.',
  ex: [
    { q: 'If it ___ (rain) tomorrow, we will stay inside.', a: ['rains'] },
    { q: 'If I ___ (have) more money, I would travel more.', a: ['had'] },
    { q: 'If I ___ you, I would apologize.', a: ['were', 'was'] },
    { q: 'She ___ (be) angry if you forget her birthday.', a: ["will be", "'ll be"] },
    { q: 'What ___ you do if you won the lottery?', a: ['would'] },
    { q: 'Which is correct?', o: ['If I would know, I would tell you.', 'If I knew, I would tell you.', 'If I know, I would tell you.'], a: 1 },
    { q: "Unless you hurry, you ___ (miss) the bus.", a: ["will miss", "'ll miss"] },
    { q: 'If we ___ (live) by the sea, we would swim every day.', a: ['lived'] }
  ] },
{ id: 'cond3', title: 'If-Sätze Typ 3 und gemischt', short: 'If I had known …',
  explain: '**Typ 3** (Vergangenheit, nicht mehr änderbar): If + Past Perfect, would have + 3. Form.\n**Gemischt**: Vergangenheit → Folge in der Gegenwart.\n- If I *had known*, I *would have helped*.\n- If I *had taken* the job, I *would be* rich now.',
  ex: [
    { q: 'If I ___ (know) about the party, I would have come.', a: ['had known', "'d known"] },
    { q: 'If she had studied, she ___ (pass) the exam.', a: ['would have passed', "'d have passed"] },
    { q: 'We would have missed the train if we ___ (not / leave) early.', a: ["hadn't left", 'had not left'] },
    { q: 'Which is correct?', o: ['If I had seen him, I would have told him.', 'If I would have seen him, I had told him.', 'If I saw him, I would have told him.'], a: 0 },
    { q: 'If I had taken that job, I ___ (be) in London now.', a: ["would be", "'d be"], hint: 'gemischt: Folge jetzt' },
    { q: 'If he ___ (not / eat) so much, he wouldn\'t feel sick now.', a: ["hadn't eaten", 'had not eaten'] },
    { q: 'What ___ you have done if you had lost your passport?', a: ['would'] },
    { q: 'Which fits? "If it hadn\'t rained, we ___ a picnic."', o: ['would have had', 'would had', 'had had'], a: 0 }
  ] },
{ id: 'passive', title: 'Passiv', short: 'is done, was done, has been done',
  explain: 'Form von **be** + 3. Form. Wichtig ist die Handlung, nicht wer sie tut. Der Handelnde folgt mit *by*.\n- English *is spoken* all over the world.\n- The bridge *was built* in 1890.\n- The letters *have been sent*.',
  ex: [
    { q: 'This house ___ (build) in 1920.', a: ['was built'] },
    { q: 'English ___ (speak) in many countries.', a: ['is spoken'] },
    { q: 'The results ___ (publish) next week.', a: ['will be published'] },
    { q: 'My car ___ (steal) last night.', a: ['was stolen'] },
    { q: 'The room ___ (just / clean).', a: ['has just been cleaned'] },
    { q: 'Which is correct?', o: ['The book was wrote by him.', 'The book was written by him.', 'The book written by him.'], a: 1 },
    { q: 'The work must ___ (finish) by Friday.', a: ['be finished'] },
    { q: 'The road ___ (repair) at the moment.', a: ['is being repaired'] }
  ] },
{ id: 'reported', title: 'Indirekte Rede', short: 'He said that …',
  explain: 'Nach *said/told* rückt die Zeit meist eine Stufe zurück: am → was, will → would, have done → had done. Orts- und Zeitangaben ändern sich (here → there, tomorrow → the next day).\n- "I am tired." → He said (that) he *was* tired.\n- "Do you like it?" → She asked *if I liked* it.',
  ex: [
    { q: '"I am hungry." → She said that she ___ hungry.', a: ['was'] },
    { q: '"I will call you." → He said he ___ call me.', a: ['would'] },
    { q: '"We have finished." → They said they ___ finished.', a: ['had'] },
    { q: '"Where do you live?" → She asked me where I ___.', a: ['lived'] },
    { q: '"Are you coming?" → He asked ___ I was coming.', a: ['if', 'whether'] },
    { q: 'Which is correct?', o: ['She told that she was busy.', 'She said me she was busy.', 'She told me she was busy.'], a: 2 },
    { q: '"Don\'t be late." → He told us ___ (not / be) late.', a: ['not to be'] },
    { q: '"I can swim." → He said he ___ swim.', a: ['could'] }
  ] },
{ id: 'modals', title: 'Vermutungen: must, can\'t, might have', short: 'must have been …',
  explain: '**must** = bestimmt, **can\'t** = bestimmt nicht, **might/may/could** = vielleicht.\nFür die Vergangenheit: Modalverb + **have** + 3. Form.\n- He *must be* tired. (jetzt)\n- She *can\'t have seen* us. (Vergangenheit)\n- They *might have missed* the bus.',
  ex: [
    { q: 'The lights are off. They ___ be at home.', o: ["can't", 'must', 'should'], a: 0 },
    { q: "He's been working for 12 hours. He ___ be exhausted.", o: ['must', "can't", 'might not'], a: 0 },
    { q: 'She isn\'t here yet. She ___ (miss) the bus.', a: ['might have missed', 'may have missed', 'could have missed', 'must have missed'] },
    { q: "You ___ (see) him yesterday – he was in Paris!", a: ["can't have seen", "couldn't have seen", 'cannot have seen'] },
    { q: 'The ground is wet. It ___ (rain).', a: ['must have rained', 'must have been raining'] },
    { q: 'Which means "vielleicht"?', o: ['must', 'might', "can't"], a: 1 },
    { q: 'You ___ (tell) me earlier! Now it\'s too late.', a: ['should have told'] },
    { q: 'Which is correct?', o: ['He must have forgot.', 'He must have forgotten.', 'He must forgotten.'], a: 1 }
  ] },
{ id: 'gerund', title: 'Gerund oder Infinitiv', short: 'enjoy doing / want to do',
  explain: 'Manche Verben stehen mit **-ing** (enjoy, avoid, mind, finish, suggest, keep), andere mit **to + Grundform** (want, decide, hope, plan, refuse, manage). Nach Präpositionen steht immer -ing.\nBei *remember/stop/try* ändert sich die Bedeutung.\n- I enjoy *reading*.\n- I decided *to stay*.\n- I stopped *smoking* ≠ I stopped *to smoke*.',
  ex: [
    { q: 'I enjoy ___ (swim) in the sea.', a: ['swimming'] },
    { q: 'She decided ___ (stay) at home.', a: ['to stay'] },
    { q: 'Would you mind ___ (open) the window?', a: ['opening'] },
    { q: 'We managed ___ (find) a parking space.', a: ['to find'] },
    { q: "I'm looking forward to ___ (see) you.", a: ['seeing'] },
    { q: 'He refused ___ (answer) the question.', a: ['to answer'] },
    { q: 'Which means "aufhören zu rauchen"?', o: ['stop smoking', 'stop to smoke'], a: 0 },
    { q: 'Remember ___ (lock) the door when you leave!', a: ['to lock'] },
    { q: 'She is good at ___ (cook).', a: ['cooking'] }
  ] },
{ id: 'relative', title: 'Relativsätze', short: 'who, which, that, whose, where',
  explain: '**who** für Personen, **which** für Dinge, **that** für beides (nicht nach Komma), **whose** = dessen/deren, **where** für Orte.\nNotwendige Relativsätze ohne Komma, Zusatzinfos mit Komma.\n- The man *who* lives next door is a doctor.\n- My car, *which* is ten years old, still works.',
  ex: [
    { q: 'The woman ___ called you is my aunt.', a: ['who', 'that'] },
    { q: 'This is the book ___ I told you about.', a: ['that', 'which'] },
    { q: "That's the man ___ dog bit me.", a: ['whose'] },
    { q: 'This is the town ___ I grew up.', a: ['where'] },
    { q: 'Which is correct?', o: ['My brother, that lives in Berlin, is a teacher.', 'My brother, who lives in Berlin, is a teacher.', 'My brother who, lives in Berlin, is a teacher.'], a: 1 },
    { q: 'The film ___ we watched was boring.', a: ['that', 'which'] },
    { q: 'Do you know anyone ___ speaks Japanese?', a: ['who', 'that'] },
    { q: 'He passed the exam, ___ surprised everyone.', a: ['which'] }
  ] },
{ id: 'wish', title: 'I wish / If only', short: 'Wünsche und Bedauern',
  explain: 'Wunsch für die **Gegenwart**: wish + Past (I wish I *had* more time).\nBedauern über die **Vergangenheit**: wish + Past Perfect (I wish I *had studied*).\nWunsch, dass sich jemand ändert: wish + would (I wish you *would* stop).',
  ex: [
    { q: 'I wish I ___ (have) more free time.', a: ['had'] },
    { q: 'I wish I ___ (study) harder for the exam.', a: ['had studied', "'d studied"] },
    { q: 'If only I ___ (be) taller!', a: ['were', 'was'] },
    { q: 'I wish you ___ stop interrupting me.', a: ['would'] },
    { q: 'Which is correct?', o: ['I wish I can swim.', 'I wish I could swim.', 'I wish I would can swim.'], a: 1 },
    { q: "She wishes she ___ (not / say) that.", a: ["hadn't said", 'had not said'] },
    { q: 'I wish it ___ (not / rain) so much here.', a: ["didn't rain", 'did not rain', "wouldn't rain"] },
    { q: 'If only we ___ (leave) earlier!', a: ['had left', "'d left"] }
  ] },
{ id: 'usedto', title: 'used to / be used to / get used to', short: 'früher / gewohnt sein / sich gewöhnen',
  explain: '**used to + Grundform** = früher (heute nicht mehr).\n**be used to + -ing** = an etwas gewöhnt sein.\n**get used to + -ing** = sich an etwas gewöhnen.\n- I *used to* smoke.\n- I*\'m used to* getting up early.\n- You*\'ll get used to* driving on the left.',
  ex: [
    { q: 'I ___ live in London, but now I live in Leeds.', a: ['used to'] },
    { q: "I'm used to ___ (work) at night.", a: ['working'] },
    { q: "You'll soon get used to ___ (drive) on the left.", a: ['driving'] },
    { q: 'Did you ___ play an instrument as a child?', a: ['use to'] },
    { q: 'Which means "Ich bin es gewohnt"?', o: ['I used to do it.', "I'm used to doing it.", 'I use to do it.'], a: 1 },
    { q: "She ___ (not / use to) like vegetables.", a: ["didn't use to", 'did not use to'] },
    { q: "It took me months to get used to ___ (live) alone.", a: ['living'] },
    { q: 'Which is correct?', o: ['I am used to wake up early.', 'I am used to waking up early.', 'I used to waking up early.'], a: 1 }
  ] }
];

/* ---------- Lesetexte (eigene Texte; biblische Texte frei nacherzählt) ---------- */
const TEXTS = [
{ id: 'neighbour', title: 'A New Neighbour', topic: 'Alltag', level: 'B1–B2', text:
`When Anna moved into her new flat, she didn't know anyone in the building. For the first few weeks, she only nodded politely to the people she met on the stairs. Then, one rainy evening, her doorbell rang.

An elderly man was standing outside, holding a small cake. "I'm Mr Lewis from the second floor," he said. "I noticed you've been carrying a lot of boxes, so I thought you might need something sweet."

Anna was surprised, but she invited him in. They talked for almost an hour. Mr Lewis had lived in the building for over thirty years and knew everybody. He told her which neighbours were friendly, which ones complained about noise, and where to find the best bakery in the neighbourhood.

Since that evening, Anna and Mr Lewis have become good friends. She helps him with his computer, and he looks after her plants when she goes abroad. "It's funny," Anna says. "I moved to the city to be independent, but what I appreciate most is having someone I can rely on."`,
  q: [
    { q: 'Why did Mr Lewis bring a cake?', o: ['It was Anna\'s birthday.', 'He had noticed she was moving in.', 'He wanted to complain about noise.'], a: 1 },
    { q: 'How long had Mr Lewis lived in the building?', o: ['About three years', 'Over thirty years', 'Since last winter'], a: 1 },
    { q: 'What does Anna appreciate most?', o: ['Being independent', 'The bakery', 'Having someone she can rely on'], a: 2 }
  ] },
{ id: 'homeoffice', title: 'Working from Home', topic: 'Beruf', level: 'B2', text:
`For many people, working from home used to be a rare privilege. Today it has become completely normal. But is it really as relaxing as it sounds?

Tom, a software developer, has been working from his kitchen table for two years. "At first, I loved it," he admits. "No commute, no traffic jams, and I could start work in my pyjamas." However, after a few months he noticed some disadvantages. He was working longer hours, often answering emails late at night, and he hardly saw his colleagues.

"The problem was that work and home weren't separate anymore," he explains. So Tom changed a few habits. He now gets dressed every morning as if he were going to the office, takes a proper lunch break, and switches off his laptop at six o'clock. Twice a week he goes into the office to catch up with his team.

"Working from home can be great," he says, "but only if you set clear limits. Otherwise, your job slowly takes over your whole life."`,
  q: [
    { q: 'What did Tom like at first?', o: ['Seeing his colleagues', 'Not having to commute', 'Working late at night'], a: 1 },
    { q: 'What was the main problem?', o: ['His laptop was too slow.', 'Work and home were no longer separate.', 'He had no kitchen table.'], a: 1 },
    { q: 'What is Tom\'s advice?', o: ['Never work from home.', 'Set clear limits.', 'Work in your pyjamas.'], a: 1 }
  ] },
{ id: 'train', title: 'The Train That Never Came', topic: 'Reisen', level: 'B2', text:
`It was supposed to be a simple trip: a train from Manchester to Edinburgh, departure at 9.15. Sarah arrived at the station in plenty of time, bought a coffee and checked the board. Her train was on time.

At 9.10 the screen suddenly changed. "Delayed." Ten minutes later: "Cancelled." A crowd of annoyed passengers gathered around the information desk. Nobody seemed to know what had happened.

Sarah had an important meeting at two o'clock, so she couldn't afford to wait. She quickly looked up the alternatives on her phone. There was a bus at ten, but it would take almost six hours. Then she noticed a man next to her who was also going to Edinburgh. "Shall we share a taxi to the next station?" he suggested. "Apparently the trains from there are running normally."

They took the risk. Forty minutes later they were sitting on a train to Scotland, laughing about the chaos. Sarah arrived just in time for her meeting – and the stranger turned out to be the colleague she was supposed to meet.`,
  q: [
    { q: 'Why couldn\'t Sarah wait?', o: ['She had an important meeting.', 'She had no money.', 'She was too tired.'], a: 0 },
    { q: 'Why didn\'t she take the bus?', o: ['It was cancelled.', 'It would take too long.', 'It was too expensive.'], a: 1 },
    { q: 'Who was the stranger?', o: ['A taxi driver', 'The colleague she was going to meet', 'An old school friend'], a: 1 }
  ] },
{ id: 'habits', title: 'Small Habits, Big Changes', topic: 'Leben', level: 'B2', text:
`Most of us have tried to change our lives with big decisions: a strict diet, a new sport, getting up at five every morning. And most of us have given up after a few weeks. Why is that?

According to many experts, the secret is not motivation but habits. A habit is something we do without thinking, like brushing our teeth. If we want to change, we should start with something so small that it seems almost ridiculous. Instead of reading for an hour every day, read one page. Instead of learning fifty words, learn five.

The idea is that small actions are easy to repeat, and repetition is what really makes a difference in the long run. Once a habit has become part of your routine, you can slowly increase it. One page becomes ten pages, five words become fifteen.

It also helps to connect the new habit with something you already do. For example: "After I make my morning coffee, I will review my English vocabulary." Sooner or later, you won't even need to think about it.`,
  q: [
    { q: 'According to the text, what matters most?', o: ['Motivation', 'Habits', 'Big decisions'], a: 1 },
    { q: 'How should you start a new habit?', o: ['With something very small', 'With a strict plan', 'At five in the morning'], a: 0 },
    { q: 'What is the coffee example about?', o: ['Drinking less coffee', 'Connecting a new habit to an old one', 'Getting up earlier'], a: 1 }
  ] },
{ id: 'ruth', title: 'Ruth: Loyal Love in Hard Times', topic: 'Bibel', level: 'B2', ref: 'Ruth 1–4', text:
`During the time of the judges, there was a famine in Israel. A man from Bethlehem moved with his wife, Naomi, and their two sons to the land of Moab. There the sons married two Moabite women, Orpah and Ruth. But then tragedy struck: Naomi's husband died, and later both of her sons died too.

Naomi decided to return to Bethlehem. She told her daughters-in-law to go back to their families. Orpah said goodbye, but Ruth refused to leave. She told Naomi that she would go wherever Naomi went, that Naomi's people would be her people, and that Naomi's God, Jehovah, would be her God.

In Bethlehem the two widows were poor. Ruth went to the fields during the harvest to gather the grain that the workers had left behind. The field belonged to Boaz, a relative of Naomi's husband. Boaz had heard about Ruth's loyal love for Naomi, and he treated her with great kindness.

Later, Boaz married Ruth. Their son, Obed, became the grandfather of King David. Ruth's story shows that loyalty and humility are precious in God's eyes, even when life is hard.`,
  q: [
    { q: 'Why did the family move to Moab?', o: ['Because of a war', 'Because of a famine', 'To find wives for the sons'], a: 1 },
    { q: 'What did Ruth do after the death of her husband?', o: ['She went back to her family.', 'She stayed with Naomi.', 'She married Orpah\'s brother.'], a: 1 },
    { q: 'How is Ruth connected to King David?', o: ['She was his mother.', 'She was his great-grandmother.', 'She was his sister.'], a: 1 }
  ] },
{ id: 'david', title: 'David and Goliath', topic: 'Bibel', level: 'B2', ref: '1. Samuel 17', text:
`The army of Israel and the army of the Philistines were facing each other across a valley. Every day, a giant named Goliath came out and shouted at the Israelites. He challenged them to send one man to fight him. If that man won, the Philistines would become their servants. But nobody dared to accept the challenge.

David, a young shepherd, came to bring food to his brothers, who were soldiers. When he heard Goliath mocking the army of the living God, he was shocked. "Who is this man, that he should insult God's people?" he asked.

King Saul did not want to let him fight. David was only a boy. But David explained that he had already protected his flock from a lion and a bear. He trusted that Jehovah would help him again. Saul offered him his armour, but it was too heavy, so David took only his staff, his sling and five smooth stones.

Goliath laughed when he saw him. But David said that he was coming in the name of Jehovah. He ran toward the giant, put a stone into his sling and threw it. The stone hit Goliath in the forehead, and he fell to the ground. David's courage came from his faith, not from his own strength.`,
  q: [
    { q: 'Why did David come to the battlefield?', o: ['To fight Goliath', 'To bring food to his brothers', 'To meet King Saul'], a: 1 },
    { q: 'Why didn\'t David use Saul\'s armour?', o: ['It was too heavy.', 'It was broken.', 'Saul refused to give it to him.'], a: 0 },
    { q: 'Where did David\'s courage come from?', o: ['From his strength', 'From his weapons', 'From his faith in Jehovah'], a: 2 }
  ] },
{ id: 'samaritan', title: 'A Neighbour on the Road', topic: 'Bibel', level: 'B2', ref: 'Lukas 10,25–37', text:
`A man who knew the Law well once asked Jesus a question: "Who really is my neighbour?" Instead of giving a short answer, Jesus told an illustration.

A man was travelling from Jerusalem down to Jericho when robbers attacked him. They took everything he had, beat him and left him half dead by the road. After a while, a priest came along the same road. When he saw the man, he crossed to the other side and kept walking. Later a Levite, who also served at the temple, did exactly the same.

Then a Samaritan came by. Jews and Samaritans usually avoided each other, so nobody would have expected him to help. But when he saw the injured man, he felt compassion. He cleaned and bandaged his wounds, put him on his own animal and took him to an inn. The next day he paid the innkeeper and promised to cover any further expenses.

Jesus then asked: "Which of these three proved to be a neighbour?" The answer was obvious: the one who showed mercy. "Go and do the same," Jesus said. Being a good neighbour does not depend on where someone comes from, but on how we treat them.`,
  q: [
    { q: 'What question did the man ask Jesus?', o: ['How can I become rich?', 'Who is my neighbour?', 'Where is Jericho?'], a: 1 },
    { q: 'What did the priest do?', o: ['He helped the man.', 'He walked past on the other side.', 'He called for help.'], a: 1 },
    { q: 'What is the main lesson?', o: ['Avoid dangerous roads.', 'Help others, wherever they come from.', 'Always travel in groups.'], a: 1 }
  ] },
{ id: 'noah', title: 'Noah Builds the Ark', topic: 'Bibel', level: 'B2', ref: '1. Mose 6–9', text:
`In Noah's time, the earth was full of violence. People had become wicked, and they did not care about God's standards. But Noah was different. The Bible describes him as a righteous man who walked with God.

Jehovah told Noah that he was going to bring a flood to destroy the wicked. He gave Noah detailed instructions to build an ark – a huge wooden box that could float. It was to be about 133 metres long, 22 metres wide and 13 metres high. Building it must have taken many years of hard work.

While Noah and his family were building, Noah also warned the people around him. But they did not pay attention. They carried on with their everyday lives, eating, drinking and marrying, until it was too late.

When the ark was finished, Noah, his wife, his three sons and their wives went inside together with the animals. Then the rain began. After the flood, Noah's family stepped out onto a cleansed earth. Noah's obedience saved his family, and his example still reminds us that it is wise to listen when God warns.`,
  q: [
    { q: 'How does the Bible describe Noah?', o: ['As a rich king', 'As a righteous man who walked with God', 'As a famous builder'], a: 1 },
    { q: 'How did the people react to Noah\'s warning?', o: ['They helped him.', 'They didn\'t pay attention.', 'They built their own boats.'], a: 1 },
    { q: 'What saved Noah\'s family?', o: ['His obedience', 'His wealth', 'Luck'], a: 0 }
  ] }
];

/* ---------- Sprechen: Sätze zum Nachsprechen ---------- */
const SPEAK = [
  "Could you tell me how to get to the station?",
  "I'm afraid I can't make it on Friday.",
  "Would you mind closing the window?",
  "I've been meaning to call you for ages.",
  "It doesn't really matter to me either way.",
  "I'd rather stay at home tonight, if that's okay.",
  "We should have left a bit earlier.",
  "Do you happen to know what time it closes?",
  "I'm not sure that's such a good idea.",
  "Thanks for letting me know so quickly.",
  "I'm looking forward to seeing you again.",
  "Let me think about it and get back to you.",
  "That's exactly what I was going to say.",
  "If I were you, I'd take the earlier train.",
  "I couldn't agree with you more.",
  "Sorry, could you say that again a bit more slowly?",
  "It's been a long day, but it was worth it.",
  "I'd like to book a table for four at seven.",
  "The weather was supposed to be better today.",
  "I wish I had more time to read.",
  "Jehovah is close to the brokenhearted.",
  "The disciples preached the good news of the Kingdom.",
  "Love is patient and kind.",
  "Happy are the peacemakers.",
  "The congregation meets on Thursday evening.",
  "Ruth showed loyal love to Naomi.",
  "Noah was a righteous man who walked with God.",
  "David trusted that Jehovah would help him.",
  "We should keep praying and never give up.",
  "The elders are like a hiding place from the wind."
];

/* ---------- Übersetzen (Deutsch → Englisch), mehrere richtige Lösungen ---------- */
const TRANSLATE = [
  { de: 'Ich habe ihn seit Jahren nicht gesehen.', en: ["I haven't seen him for years.", 'I have not seen him for years.', "I haven't seen him in years."] },
  { de: 'Wenn ich du wäre, würde ich früher gehen.', en: ["If I were you, I would leave earlier.", "If I were you, I'd leave earlier.", "If I was you, I would leave earlier.", "If I were you, I would go earlier.", "If I were you, I'd go earlier."] },
  { de: 'Wir freuen uns auf das Wochenende.', en: ["We're looking forward to the weekend.", 'We are looking forward to the weekend.'] },
  { de: 'Kannst du mich um acht abholen?', en: ['Can you pick me up at eight?', 'Could you pick me up at eight?'] },
  { de: 'Mir ist die Milch ausgegangen.', en: ["I've run out of milk.", 'I have run out of milk.', 'I ran out of milk.'] },
  { de: 'Er hat zugegeben, dass er falsch lag.', en: ['He admitted that he was wrong.', 'He admitted he was wrong.', 'He admitted that he had been wrong.'] },
  { de: 'Das Treffen wurde abgesagt.', en: ['The meeting was cancelled.', 'The meeting was canceled.', 'The meeting has been cancelled.', 'The meeting was called off.'] },
  { de: 'Ich bin es gewohnt, früh aufzustehen.', en: ["I'm used to getting up early.", 'I am used to getting up early.', "I'm used to waking up early."] },
  { de: 'Früher habe ich in London gewohnt.', en: ['I used to live in London.'] },
  { de: 'Hättest du es mir gesagt, hätte ich dir geholfen.', en: ["If you had told me, I would have helped you.", "If you'd told me, I'd have helped you.", "If you had told me, I'd have helped you.", "Had you told me, I would have helped you."] },
  { de: 'Ich wünschte, ich hätte mehr Zeit.', en: ['I wish I had more time.'] },
  { de: 'Sie muss den Bus verpasst haben.', en: ['She must have missed the bus.'] },
  { de: 'Das ergibt keinen Sinn.', en: ["That doesn't make sense.", 'That does not make sense.', "It doesn't make sense.", "This doesn't make sense."] },
  { de: 'Ich würde lieber zu Hause bleiben.', en: ["I'd rather stay at home.", 'I would rather stay at home.', "I'd rather stay home.", 'I would rather stay home.'] },
  { de: 'Lass uns Feierabend machen.', en: ["Let's call it a day.", 'Let us call it a day.'] },
  { de: 'Das Haus wurde 1920 gebaut.', en: ['The house was built in 1920.'] },
  { de: 'Er sagte, dass er müde sei.', en: ['He said that he was tired.', 'He said he was tired.'] },
  { de: 'Wie lange lernst du schon Englisch?', en: ['How long have you been learning English?', 'How long have you been studying English?'] },
  { de: 'Vergiss nicht, die Tür abzuschließen!', en: ["Don't forget to lock the door!", 'Do not forget to lock the door!', 'Remember to lock the door!'] },
  { de: 'Es kommt darauf an.', en: ['It depends.', 'That depends.'] },
  { de: 'Jehova ist barmherzig und geduldig.', en: ['Jehovah is merciful and patient.'] },
  { de: 'Die Jünger predigten die gute Botschaft.', en: ['The disciples preached the good news.'] },
  { de: 'Noah gehorchte Gott und baute die Arche.', en: ['Noah obeyed God and built the ark.'] },
  { de: 'Ruth blieb bei Noomi.', en: ['Ruth stayed with Naomi.'] },
  { de: 'Wir sollten nie aufhören zu beten.', en: ['We should never stop praying.', 'We should never give up praying.'] },
  { de: 'Jesus erzählte viele Gleichnisse.', en: ['Jesus told many illustrations.', 'Jesus told many parables.', 'Jesus used many illustrations.'] },
  { de: 'Die Ältesten kümmern sich um die Versammlung.', en: ['The elders take care of the congregation.', 'The elders care for the congregation.', 'The elders look after the congregation.'] },
  { de: 'Ich habe zufällig einen alten Freund getroffen.', en: ['I ran into an old friend.', 'I bumped into an old friend.', 'I met an old friend by chance.'] },
  { de: 'Du kannst dich immer auf mich verlassen.', en: ['You can always rely on me.', 'You can always count on me.'] },
  { de: 'Ich habe mir das Bein nicht absichtlich gebrochen.', en: ["I didn't break my leg on purpose.", 'I did not break my leg on purpose.'] }
];

/* Bibel auf Englisch lesen (NWT, offizielle Seite) */
const BIBLE_URL = 'https://www.jw.org/en/library/bible/study-bible/books/';
