'use strict';
/* Lingora – Wortschatz (B2). Format je Zeile: Englisch | Deutsch | Beispielsatz
   Die Karten-ID entsteht aus Stapel + englischem Ausdruck; deshalb Einträge nicht umbenennen, nur ergänzen. */
const DECKS = [
{ id: 'alltag', name: 'Alltag B2', icon: 'chat', color: 'blue', desc: 'Wörter und Wendungen, die im Alltag ständig vorkommen', src: `
appointment|Termin (z. B. beim Arzt)|I've got a dentist appointment on Monday.
to postpone|verschieben (auf später)|They had to postpone the meeting until next week.
to cancel|absagen, stornieren|Our flight was cancelled because of the storm.
reliable|zuverlässig|She's the most reliable person I know.
convenient|praktisch, günstig gelegen|Is Friday convenient for you?
inconvenient|ungünstig, lästig|Sorry, this is an inconvenient time to talk.
to apologize|sich entschuldigen|You should apologize to her.
to complain|sich beschweren|He complained about the noise.
complaint|Beschwerde|We received several complaints about the service.
refund|Rückerstattung|I'd like a refund, please.
receipt|Kassenbon, Quittung|Keep the receipt in case you need to return it.
discount|Rabatt|Students get a ten percent discount.
bargain|Schnäppchen|This jacket was a real bargain.
to afford|sich leisten|We can't afford a new car right now.
expense|Ausgabe, Kosten|Travel expenses will be paid by the company.
bill|Rechnung|Could we have the bill, please?
rent|Miete|The rent is due at the beginning of the month.
landlord|Vermieter|Our landlord fixed the heating quickly.
tenant|Mieter|The tenants complained about the lift.
neighbourhood|Nachbarschaft, Viertel|It's a quiet neighbourhood.
to commute|pendeln|I commute to work by train.
traffic jam|Stau|We were stuck in a traffic jam for an hour.
delay|Verspätung, Verzögerung|There's a thirty-minute delay.
to be in charge of|verantwortlich sein für|Who is in charge of the project?
responsibility|Verantwortung|It's your responsibility to lock the door.
deadline|Frist, Abgabetermin|The deadline is Friday at noon.
colleague|Kollege, Kollegin|My colleagues are very helpful.
employer|Arbeitgeber|My employer pays for the training.
employee|Arbeitnehmer, Mitarbeiter|The company has 200 employees.
to apply for|sich bewerben um|She applied for a job in London.
salary|Gehalt|The salary is paid monthly.
raise|Gehaltserhöhung|He finally got a raise.
promotion|Beförderung|She got a promotion last year.
to resign|kündigen, zurücktreten|He resigned after ten years.
to retire|in Rente gehen|My father retired at sixty-five.
workload|Arbeitspensum|My workload has doubled this month.
overtime|Überstunden|I had to work overtime yesterday.
to cope with|bewältigen, zurechtkommen mit|How do you cope with stress?
prescription|Rezept (vom Arzt)|You need a prescription for this medicine.
symptom|Symptom|What are your symptoms?
to recover|sich erholen|It took weeks to recover from the flu.
to recommend|empfehlen|Can you recommend a good restaurant?
to suggest|vorschlagen|I suggest we leave early.
to persuade|überreden|She persuaded me to come along.
to convince|überzeugen|I'm not convinced it's a good idea.
to admit|zugeben|He admitted that he was wrong.
to deny|leugnen, bestreiten|She denied taking the money.
to doubt|bezweifeln|I doubt that he'll come.
to assume|annehmen, vermuten|I assume you've already eaten.
to expect|erwarten|We didn't expect so many people.
to realize|erkennen, merken|I suddenly realized I'd left my keys at home.
to notice|bemerken|Did you notice anything strange?
to remind|erinnern (jemanden)|Remind me to call my mother.
to mention|erwähnen|She didn't mention it.
to consider|in Betracht ziehen|Have you considered moving abroad?
to hesitate|zögern|Don't hesitate to ask.
point of view|Standpunkt|From my point of view, it's too risky.
to negotiate|verhandeln|They negotiated a better price.
compromise|Kompromiss|We finally reached a compromise.
issue|Thema, Problem|That's a sensitive issue.
to avoid|vermeiden|Try to avoid sugar.
to prevent|verhindern|Washing your hands helps prevent illness.
to improve|verbessern|My English has improved a lot.
to increase|steigen, erhöhen|Prices have increased again.
to reduce|reduzieren|We need to reduce costs.
to rely on|sich verlassen auf|You can always rely on him.
trustworthy|vertrauenswürdig|She is honest and trustworthy.
polite|höflich|It's polite to say thank you.
rude|unhöflich|Don't be rude to the waiter.
generous|großzügig|It was very generous of you.
mean|gemein; geizig|That was a mean thing to say.
selfish|egoistisch|Stop being so selfish.
confident|selbstbewusst, zuversichtlich|I'm confident we'll win.
grateful|dankbar|I'm really grateful for your help.
to appreciate|schätzen, zu schätzen wissen|I really appreciate it.
worthwhile|lohnend|It was a worthwhile experience.
effort|Mühe, Anstrengung|Learning a language takes effort.
to achieve|erreichen|She achieved all her goals.
to struggle|sich abmühen, kämpfen|He struggled to stay awake.
challenge|Herausforderung|Moving abroad was a real challenge.
opportunity|Gelegenheit, Chance|It's a great opportunity to learn.
advantage|Vorteil|One advantage is the price.
disadvantage|Nachteil|The main disadvantage is the noise.
to benefit from|profitieren von|Everyone will benefit from the changes.
likely|wahrscheinlich|It's likely to rain later.
apparently|anscheinend|Apparently, the shop is closed today.
obviously|offensichtlich|Obviously, we were disappointed.
however|jedoch|It's expensive. However, it's worth it.
although|obwohl|Although it was late, we went out.
despite|trotz|Despite the rain, we had fun.
whereas|wohingegen|I love tea, whereas my wife prefers coffee.
therefore|deshalb, daher|He was ill and therefore stayed at home.
nevertheless|dennoch, trotzdem|It was hard. Nevertheless, we finished.
meanwhile|währenddessen, inzwischen|Meanwhile, the kids were playing outside.
otherwise|sonst, andernfalls|Hurry up, otherwise we'll miss the bus.
instead|stattdessen|Let's walk instead.
unless|es sei denn, wenn nicht|I'll come unless it rains.
in case|falls, für den Fall dass|Take an umbrella in case it rains.
whether|ob|I don't know whether he's coming.
hardly|kaum|I could hardly hear him.
nearly|beinahe, fast|I nearly forgot!
approximately|ungefähr|It takes approximately two hours.
on purpose|absichtlich|He didn't do it on purpose.
by accident|aus Versehen|I deleted the file by accident.
in advance|im Voraus|Please book in advance.
for ages|seit Ewigkeiten|I haven't seen her for ages.
in the long run|auf lange Sicht|It will save money in the long run.
sooner or later|früher oder später|Sooner or later, you'll have to decide.
it depends|es kommt darauf an|"Are you coming?" – "It depends."
it's up to you|das liegt bei dir|We can eat out or cook. It's up to you.
never mind|macht nichts, egal|Never mind, it's not important.
no wonder|kein Wunder|No wonder you're tired!
I'd rather|ich würde lieber|I'd rather stay at home tonight.
to take something for granted|etwas für selbstverständlich halten|Don't take your health for granted.
to make sense|Sinn ergeben|That doesn't make sense.
to make a difference|einen Unterschied machen|Small changes can make a big difference.
to do someone a favour|jemandem einen Gefallen tun|Could you do me a favour?
to get used to|sich gewöhnen an|I'm getting used to the cold.
to run errands|Besorgungen machen|I have to run some errands this afternoon.
groceries|Lebensmittel (Einkäufe)|I need to buy groceries.
leftovers|Reste (vom Essen)|We had leftovers for lunch.
from scratch|von Grund auf, selbst gemacht|She made the cake from scratch.
ingredient|Zutat|You only need four ingredients.
accommodation|Unterkunft|Accommodation in the city is expensive.
luggage|Gepäck|How much luggage do you have?
departure|Abfahrt, Abflug|Departure is at 7 a.m.
arrival|Ankunft|Our arrival was delayed.
abroad|im Ausland, ins Ausland|Have you ever lived abroad?
landmark|Wahrzeichen|Big Ben is a famous landmark.
weather forecast|Wettervorhersage|The weather forecast says it'll be sunny.
chilly|kühl, frisch|It's a bit chilly this morning.
humid|schwül, feucht|It's very humid today.
siblings|Geschwister|Do you have any siblings?
relatives|Verwandte|We're visiting relatives at Christmas.
to raise children|Kinder großziehen|They raised four children.
to grow up|aufwachsen|I grew up in a small village.
elderly|älter, betagt|She takes care of elderly people.
household chores|Hausarbeit|We share the household chores.
to do the laundry|Wäsche waschen|I do the laundry on Saturdays.
to tidy up|aufräumen|Please tidy up your room.
out of order|außer Betrieb|The lift is out of order.
to replace|ersetzen, austauschen|We need to replace the battery.
to charge|aufladen; berechnen|I need to charge my phone.
device|Gerät|Turn off all electronic devices.
to update|aktualisieren|Don't forget to update the app.
settings|Einstellungen|You can change it in the settings.
privacy|Privatsphäre, Datenschutz|I value my privacy.
to be aware of|sich bewusst sein|Are you aware of the risks?
environment|Umwelt|We should protect the environment.
waste|Abfall; Verschwendung|It's a waste of time.
sustainable|nachhaltig|We need more sustainable solutions.
government|Regierung|The government announced new rules.
to vote|wählen, abstimmen|Did you vote in the election?
society|Gesellschaft|Technology has changed society.
volunteer|Freiwilliger|She works as a volunteer at the hospital.
charity|Wohltätigkeit, Hilfsorganisation|They donated money to charity.
to attend|teilnehmen an, besuchen|About fifty people attended the meeting.
to take place|stattfinden|The wedding will take place in June.
audience|Publikum|The audience loved the show.
to bother|stören; sich die Mühe machen|Sorry to bother you.
annoying|nervig, ärgerlich|That noise is really annoying.
to be fed up with|die Nase voll haben von|I'm fed up with waiting.
to be keen on|begeistert sein von|I'm not very keen on horror films.
to be about to|im Begriff sein zu|I was about to call you.
to be supposed to|sollen (erwartet werden)|You're supposed to be here at nine.
to tend to|dazu neigen|I tend to eat too fast.
to manage to|es schaffen zu|We managed to get tickets.
to look forward to|sich freuen auf|I'm looking forward to the holidays.
to get on someone's nerves|jemandem auf die Nerven gehen|His jokes get on my nerves.
to keep in touch|in Kontakt bleiben|Let's keep in touch!
to catch a cold|sich erkälten|I think I've caught a cold.
to be in a hurry|es eilig haben|Sorry, I'm in a hurry.
to waste time|Zeit verschwenden|Let's not waste time.
on time|pünktlich|The train arrived on time.
in time|rechtzeitig|We got there just in time.
to get rid of|loswerden|I need to get rid of these old clothes.
to look like|aussehen wie|It looks like rain.
to feel like|Lust haben auf|I don't feel like going out.
to run late|sich verspäten|Sorry, I'm running late.
straight away|sofort|I'll do it straight away.
to make up your mind|sich entscheiden|Have you made up your mind yet?
to change your mind|es sich anders überlegen|I've changed my mind.
to keep your word|sein Wort halten|He always keeps his word.
reasonable|vernünftig; angemessen|The prices are reasonable.
to be in favour of|dafür sein|Most people are in favour of the plan.
to be against|dagegen sein|I'm against the idea.
to break the rules|die Regeln brechen|He was punished for breaking the rules.
habit|Gewohnheit|Reading before bed is a good habit.
to give advice|Ratschläge geben|Can you give me some advice?
to pay attention|aufpassen, Acht geben|Please pay attention.
to take care of|sich kümmern um|Who takes care of your dog?
to be worried about|sich Sorgen machen um|I'm worried about my exam.
to be proud of|stolz sein auf|We're very proud of you.
to be ashamed of|sich schämen für|He was ashamed of his behaviour.
to be afraid of|Angst haben vor|She's afraid of spiders.
to be jealous of|eifersüchtig, neidisch sein|Are you jealous of him?
to be responsible for|verantwortlich sein für|Who's responsible for this mess?
to be disappointed|enttäuscht sein|I was disappointed with the result.
to be embarrassed|verlegen sein, sich schämen|I was so embarrassed!
to be exhausted|erschöpft sein|After the hike we were exhausted.
to be relieved|erleichtert sein|I was relieved to hear the news.
to be surprised|überrascht sein|I was surprised to see him there.
` },

{ id: 'bibel', name: 'Bibel lesen', icon: 'book', color: 'purple', desc: 'Begriffe, wie sie in der Neuen-Welt-Übersetzung (NWT) vorkommen', src: `
Jehovah|Jehova|Jehovah is the name of the true God.
the Most High|der Höchste|Jehovah is the Most High over all the earth.
Sovereign Lord|Souveräner Herr|The prophet prayed to the Sovereign Lord Jehovah.
Jehovah of armies|Jehova der Heerscharen|The prophets often spoke of Jehovah of armies.
Creator|Schöpfer|We should remember our Grand Creator.
creation|Schöpfung|All creation praises God.
holy spirit|heiliger Geist|God gives holy spirit to those who ask him.
congregation|Versammlung|The congregation meets twice a week.
elder|Ältester|The elders care for the congregation.
ministerial servant|Dienstamtgehilfe|Ministerial servants help the elders.
the faithful and discreet slave|der treue und verständige Sklave|Jesus spoke of the faithful and discreet slave.
discreet|verständig, umsichtig|A discreet person thinks before speaking.
Kingdom|Königreich|Jesus taught his disciples to pray for God's Kingdom.
the good news|die gute Botschaft|The good news of the Kingdom will be preached.
to preach|predigen|The apostles preached from house to house.
preaching work|Predigtwerk|The preaching work is done in many languages.
disciple|Jünger|A disciple is someone who learns from a teacher.
apostle|Apostel|Jesus chose twelve apostles.
prophet|Prophet|Isaiah was a prophet.
prophecy|Prophezeiung|The prophecy came true.
to fulfill|erfüllen|Jesus fulfilled many prophecies.
fulfillment|Erfüllung|We see the fulfillment of Bible prophecy.
the last days|die letzten Tage|The Bible describes the last days.
Armageddon|Harmagedon|The war of Armageddon is described in Revelation.
Paradise|Paradies|The earth will become a paradise.
resurrection|Auferstehung|Jesus taught about the resurrection.
everlasting life|ewiges Leben|God promises everlasting life.
ransom|Lösegeld|Jesus gave his life as a ransom.
sacrifice|Opfer|Abraham was willing to offer a sacrifice.
torture stake|Marterpfahl|Jesus died on a torture stake.
Memorial|Gedächtnismahl|The Memorial of Christ's death is held once a year.
anointed|gesalbt|David was anointed as king.
the great crowd|die große Volksmenge|John saw a great crowd that no man could number.
other sheep|andere Schafe|Jesus said: "I have other sheep."
the Devil|der Teufel|The Devil is called the father of the lie.
Satan|Satan|Satan means "Resister".
demon|Dämon|Jesus expelled demons.
angel|Engel|An angel appeared to Mary.
heaven|Himmel|Jesus returned to heaven.
the nations|die Nationen|The good news is for all the nations.
covenant|Bund|God made a covenant with Abraham.
the Law covenant|der Gesetzesbund|The Law covenant was made through Moses.
altar|Altar|Noah built an altar.
priest|Priester|The priests served at the temple.
high priest|Hohepriester|Aaron was the first high priest.
temple|Tempel|Solomon built the temple in Jerusalem.
tent of meeting|Zelt der Zusammenkunft|Moses set up the tent of meeting.
ark of the covenant|Bundeslade|The ark of the covenant was very holy.
tribe|Stamm|Israel had twelve tribes.
the Promised Land|das Verheißene Land|After forty years they entered the Promised Land.
wilderness|Wildnis|The Israelites wandered in the wilderness.
scroll|Schriftrolle|Jesus read from the scroll of Isaiah.
the Scriptures|die Schriften|Jesus quoted the Scriptures.
verse|Vers|Let's read the next verse.
chapter|Kapitel|Read chapter three tonight.
illustration|Veranschaulichung, Gleichnis|Jesus used many illustrations.
miracle|Wunder|Jesus performed many miracles.
to heal|heilen|He healed the sick.
leper|Aussätziger|Jesus touched the leper.
shepherd|Hirte|David was a shepherd.
flock|Herde|Shepherd the flock of God.
vineyard|Weingarten|A man planted a vineyard.
harvest|Ernte|The harvest is great, but the workers are few.
servant|Diener|Abraham sent his servant to find a wife for Isaac.
steward|Verwalter|Be a good steward of your time.
godly fear|Gottesfurcht|Godly fear protects us from doing wrong.
conscience|Gewissen|Keep a clean conscience.
to obey|gehorchen|We must obey God as ruler.
obedience|Gehorsam|Noah showed obedience.
to rebel|rebellieren|The people rebelled against Moses.
idol|Götze|They bowed down to an idol.
idolatry|Götzendienst|Flee from idolatry.
to bow down|sich verbeugen, niederbeugen|They refused to bow down to the image.
to worship|anbeten|Worship Jehovah your God.
worship|Anbetung|Pure worship pleases God.
prayer|Gebet|Prayer brings peace of mind.
to praise|preisen, lobpreisen|Praise Jah!
to sanctify|heiligen|Let your name be sanctified.
holy|heilig|God is holy.
sacred|heilig, geheiligt|Life is sacred.
sin|Sünde|Everyone has inherited sin.
to repent|bereuen, umkehren|Repent and turn around.
repentance|Reue|True repentance leads to change.
forgiveness|Vergebung|God offers forgiveness.
to forgive|vergeben|Forgive others freely.
mercy|Barmherzigkeit|God is rich in mercy.
merciful|barmherzig|Be merciful, just as your Father is merciful.
compassion|Mitgefühl|Jesus felt compassion for the crowd.
loyal love|loyale Liebe|Jehovah's loyal love never ends.
undeserved kindness|unverdiente Güte|We are saved by undeserved kindness.
righteous|gerecht|Noah was a righteous man.
righteousness|Gerechtigkeit|Seek first the Kingdom and his righteousness.
wicked|böse, schlecht|The wicked will be no more.
humble|demütig|God helps the humble.
humility|Demut|Humility leads to honor.
mild-tempered|mild gesinnt|Happy are the mild-tempered.
integrity|Lauterkeit, Integrität|Job kept his integrity.
endurance|Ausharren|Endurance produces an approved condition.
to endure|ausharren, ertragen|The one who endures to the end will be saved.
trial|Prüfung, Schwierigkeit|Joseph faced many trials.
temptation|Versuchung|Do not bring us into temptation.
to persecute|verfolgen|The early Christians were persecuted.
persecution|Verfolgung|They stayed faithful despite persecution.
deliverance|Befreiung, Rettung|Jehovah provides deliverance.
salvation|Rettung|Salvation belongs to our God.
Messiah|Messias|Jesus is the promised Messiah.
the Christ|der Christus|Peter said: "You are the Christ."
Son of man|Menschensohn|Jesus often called himself the Son of man.
Judgment Day|Gerichtstag|Judgment Day will bring blessings.
soul|Seele|The Bible says the soul can die.
the Grave|das Grab (Hades)|The dead are asleep in the Grave.
Gehenna|Gehenna|Gehenna is a symbol of everlasting destruction.
to bless|segnen|Jehovah blessed Abraham.
blessing|Segen|Obedience brings blessings.
curse|Fluch|The curse came because of sin.
wisdom|Weisheit|Wisdom is the most important thing.
discernment|Unterscheidungsvermögen|Discernment helps us make good choices.
insight|Einsicht|Insight makes a person slow to anger.
accurate knowledge|genaue Erkenntnis|Grow in accurate knowledge.
to meditate|nachsinnen|Meditate on what you read.
to exhort|ermahnen|Keep exhorting one another.
encouragement|Ermunterung|We need encouragement every day.
to rejoice|sich freuen, jubeln|Rejoice in the hope.
mildness|Milde|Mildness is part of the fruitage of the spirit.
self-control|Selbstbeherrschung|Self-control is part of the fruitage of the spirit.
patience|Geduld|Love is patient and kind.
faith|Glaube|Faith is the assured expectation of what is hoped for.
hope|Hoffnung|The resurrection hope gives comfort.
generation|Generation|One generation goes, another comes.
to impale|an den Pfahl schlagen|The soldiers impaled him.
to proclaim|verkünden|Proclaim the word.
witness|Zeuge|"You are my witnesses," says Jehovah.
` },

{ id: 'phrasal', name: 'Phrasal Verbs', icon: 'bolt', color: 'orange', desc: 'Verb + Partikel – typisch für gesprochenes Englisch', src: `
to bring up|ansprechen (Thema); großziehen|She brought up an interesting point.
to put off|verschieben; abschrecken|Don't put off your homework.
to put up with|sich abfinden mit, ertragen|I can't put up with this noise any longer.
to come across|zufällig finden, stoßen auf|I came across an old photo.
to get over|hinwegkommen über|It took him months to get over it.
to give up|aufgeben|Never give up!
to run out of|ausgehen (Vorrat)|We've run out of milk.
to turn down|ablehnen; leiser stellen|She turned down the job offer.
to figure out|herausfinden, verstehen|I can't figure out how this works.
to carry on|weitermachen|Carry on, I'm listening.
to set up|gründen, einrichten|They set up their own business.
to take up|anfangen (Hobby); Platz einnehmen|I've taken up swimming.
to take over|übernehmen|Who will take over the company?
to break down|kaputtgehen; zusammenbrechen|Our car broke down on the motorway.
to show up|auftauchen, erscheinen|He didn't show up for the meeting.
to end up|am Ende landen|We ended up eating pizza.
to find out|herausfinden|Did you find out who called?
to get along with|auskommen mit|I get along well with my boss.
to look after|sich kümmern um|Can you look after the kids?
to look into|untersuchen, prüfen|We'll look into the problem.
to make up|erfinden; sich versöhnen|He made up an excuse.
to make up for|wiedergutmachen|How can I make up for it?
to point out|hinweisen auf|She pointed out a mistake.
to rule out|ausschließen|We can't rule out that possibility.
to sort out|klären, regeln|Let's sort out this problem.
to work out|trainieren; klappen; ausrechnen|Things will work out in the end.
to catch up with|aufholen; einholen|I'll catch up with you later.
to cut down on|einschränken|I'm trying to cut down on sugar.
to drop by|vorbeischauen|Drop by any time!
to fall apart|auseinanderfallen|My old shoes are falling apart.
to fill in|ausfüllen|Please fill in this form.
to get by|über die Runden kommen|We get by on one salary.
to go through|durchmachen; durchgehen|She went through a difficult time.
to hold on|warten; festhalten|Hold on a second.
to keep up with|mithalten mit|It's hard to keep up with the news.
to let down|enttäuschen, im Stich lassen|I won't let you down.
to look up to|aufschauen zu, bewundern|I've always looked up to my grandfather.
to pass away|sterben, verscheiden|His grandmother passed away last year.
to pick up|abholen; aufschnappen|I'll pick you up at eight.
to run into|zufällig treffen|I ran into an old friend yesterday.
to settle down|sesshaft werden; sich beruhigen|They settled down in a small town.
to stand out|herausstechen|Her red coat really stood out.
to take after|ähneln (Eltern)|He takes after his father.
to think over|überdenken|Let me think it over.
to turn up|auftauchen; lauter stellen|He turned up late.
to call off|absagen|The game was called off.
to come up with|sich ausdenken|She came up with a great idea.
to back up|unterstützen; sichern|Always back up your files.
to bring about|herbeiführen|The war brought about many changes.
to cheer up|aufmuntern|This song always cheers me up.
to count on|zählen auf|You can count on me.
to deal with|sich befassen mit|I'll deal with it tomorrow.
to get across|vermitteln, rüberbringen|He couldn't get his message across.
to go over|durchgehen, überprüfen|Let's go over the plan again.
to hand in|abgeben, einreichen|Hand in your essays on Friday.
to look down on|herabsehen auf|Don't look down on others.
to mess up|vermasseln|I really messed up the interview.
to put up|unterbringen; aufhängen|Can you put me up for the night?
to set off|aufbrechen, losfahren|We set off early in the morning.
to slow down|langsamer werden|Slow down, please!
to step down|zurücktreten|The manager stepped down.
to throw away|wegwerfen|Don't throw away the receipt.
to wear out|abnutzen; erschöpfen|The kids wore me out.
to look up|nachschlagen|Look it up in a dictionary.
to get on with|weitermachen mit; auskommen mit|Let's get on with the work.
to fall out with|sich zerstreiten mit|She fell out with her sister.
to put on|anziehen; zunehmen|Put on a jacket.
to take off|ausziehen; abheben|The plane took off on time.
to turn out|sich herausstellen|It turned out to be true.
to break up|sich trennen; auflösen|They broke up last month.
to hang out|abhängen, Zeit verbringen|We hung out at the beach.
to run away|weglaufen|The dog ran away.
to give in|nachgeben|Finally, he gave in.
to look out|aufpassen|Look out! A car!
to come along|mitkommen|Do you want to come along?
` },

{ id: 'idioms', name: 'Redewendungen', icon: 'quote', color: 'teal', desc: 'Idioms – manche stammen sogar aus der Bibel', src: `
a piece of cake|ein Kinderspiel|The test was a piece of cake.
to break the ice|das Eis brechen|He told a joke to break the ice.
to hit the nail on the head|den Nagel auf den Kopf treffen|You've hit the nail on the head.
under the weather|angeschlagen, kränklich|I'm feeling a bit under the weather.
once in a blue moon|alle Jubeljahre|We only go out once in a blue moon.
the last straw|der Tropfen, der das Fass zum Überlaufen bringt|That was the last straw!
to get cold feet|kalte Füße bekommen|He got cold feet before the wedding.
to spill the beans|ein Geheimnis ausplaudern|Come on, spill the beans!
to call it a day|Feierabend machen|Let's call it a day.
to beat around the bush|um den heißen Brei herumreden|Stop beating around the bush.
to cost an arm and a leg|ein Vermögen kosten|That car cost an arm and a leg.
to let the cat out of the bag|die Katze aus dem Sack lassen|Who let the cat out of the bag?
to be on the same page|auf dem gleichen Stand sein|Let's make sure we're on the same page.
to be in hot water|in der Klemme stecken|He's in hot water with his boss.
to keep an eye on|ein Auge haben auf|Can you keep an eye on my bag?
the ball is in your court|du bist am Zug|I've done my part. The ball is in your court.
to cut corners|pfuschen, abkürzen|Don't cut corners on safety.
a blessing in disguise|ein Glück im Unglück|Losing that job was a blessing in disguise.
better late than never|besser spät als nie|You came! Better late than never.
to bite off more than you can chew|sich übernehmen|I've bitten off more than I can chew.
by the skin of your teeth|mit knapper Not (aus Hiob 19,20)|We escaped by the skin of our teeth.
the writing on the wall|die Zeichen der Zeit (aus Daniel 5)|The writing was on the wall for the old system.
to go the extra mile|die Extrameile gehen (aus Matthäus 5,41)|She always goes the extra mile for her friends.
the salt of the earth|das Salz der Erde (aus Matthäus 5,13)|My grandparents were the salt of the earth.
at the eleventh hour|in letzter Minute (aus Matthäus 20)|He finished at the eleventh hour.
to see eye to eye|einer Meinung sein (aus Jesaja 52,8)|We don't always see eye to eye.
to turn the other cheek|die andere Wange hinhalten (aus Matthäus 5,39)|He chose to turn the other cheek.
the blind leading the blind|ein Blinder führt den anderen (aus Matthäus 15,14)|It's the blind leading the blind.
a drop in the bucket|ein Tropfen auf den heißen Stein (aus Jesaja 40,15)|Our donation is just a drop in the bucket.
a labour of love|eine Herzensangelegenheit|This garden is a labour of love.
to fly off the handle|aus der Haut fahren|He flew off the handle over nothing.
to sit on the fence|sich nicht festlegen|You can't sit on the fence forever.
to take something with a pinch of salt|etwas mit Vorsicht genießen|Take his stories with a pinch of salt.
when pigs fly|wenn Schweine fliegen können|He'll clean his room when pigs fly.
out of the blue|aus heiterem Himmel|She called me out of the blue.
not my cup of tea|nicht mein Ding|Opera is not my cup of tea.
to make ends meet|über die Runden kommen|It's hard to make ends meet.
to get the hang of it|den Dreh raushaben|You'll get the hang of it soon.
to pull someone's leg|jemanden auf den Arm nehmen|Relax, I'm just pulling your leg.
to hit the road|sich auf den Weg machen|It's late. Let's hit the road.
to have a lot on your plate|viel um die Ohren haben|I have a lot on my plate right now.
up in the air|noch ungewiss|Our plans are still up in the air.
to sleep on it|eine Nacht darüber schlafen|Let me sleep on it.
to keep your fingers crossed|die Daumen drücken|Keep your fingers crossed for me!
to face the music|die Konsequenzen tragen|Sooner or later you'll have to face the music.
to go from bad to worse|immer schlimmer werden|Things went from bad to worse.
to kill two birds with one stone|zwei Fliegen mit einer Klappe schlagen|Let's kill two birds with one stone.
easier said than done|leichter gesagt als getan|Relax? That's easier said than done.
` },

{ id: 'falsefriends', name: 'False Friends', icon: 'warn', color: 'red', desc: 'Wörter, die deutsch klingen, aber etwas anderes bedeuten', src: `
to become|werden (≠ bekommen = to get)|I want to become a teacher.
gift|Geschenk (≠ Gift = poison)|Thank you for the lovely gift.
chef|Koch, Köchin (≠ Chef = boss)|The chef prepared a wonderful meal.
eventually|schließlich, irgendwann (≠ eventuell = possibly)|Eventually, we found the hotel.
actually|eigentlich, tatsächlich (≠ aktuell = current)|Actually, I've never been there.
sensible|vernünftig (≠ sensibel = sensitive)|That's a sensible decision.
sensitive|empfindlich, sensibel|She's very sensitive to criticism.
brave|mutig (≠ brav = well-behaved)|The firefighter was very brave.
fabric|Stoff (≠ Fabrik = factory)|This fabric is soft.
bald|glatzköpfig (≠ bald = soon)|My uncle went bald in his thirties.
billion|Milliarde (≠ Billion = trillion)|The project cost a billion dollars.
consistent|konsequent, beständig (≠ konsistent im Sinne von dickflüssig)|You need to be consistent with children.
familiar|vertraut, bekannt (≠ familiär = family-related)|Your face looks familiar.
gymnasium|Turnhalle (≠ Gymnasium = grammar school)|The students played basketball in the gymnasium.
meaning|Bedeutung (≠ Meinung = opinion)|What's the meaning of this word?
mist|Nebel, Dunst (≠ Mist = rubbish)|The hills were covered in mist.
to oversee|beaufsichtigen (≠ übersehen = to overlook)|She oversees the whole project.
prospect|Aussicht (≠ Prospekt = brochure)|The prospects are good.
rock|Felsen, Stein (≠ Rock = skirt)|We sat on a rock by the sea.
sympathetic|mitfühlend (≠ sympathisch = likeable)|She was very sympathetic when I was ill.
undertaker|Bestatter (≠ Unternehmer = entrepreneur)|The undertaker arranged the funeral.
sea|Meer (≠ See = lake)|We swam in the sea.
to spend|ausgeben; verbringen (≠ spenden = to donate)|We spent a week in Italy.
chance|Zufall; Möglichkeit|We met by chance.
provision|Bereitstellung, Vorsorge (≠ Provision = commission)|The provision of food was well organized.
irritated|verärgert, gereizt (≠ irritiert = confused)|He was irritated by the delay.
engaged|verlobt; besetzt (≠ engagiert = committed)|They got engaged last summer.
self-conscious|befangen, unsicher (≠ selbstbewusst = confident)|She feels self-conscious about her accent.
also|auch (≠ also = so, therefore)|I also like tea.
brief|kurz (≠ Brief = letter)|Please keep it brief.
pregnant|schwanger (≠ prägnant = concise)|My sister is pregnant.
handy|praktisch, nützlich (≠ Handy = mobile phone)|A torch is very handy at night.
map|Landkarte (≠ Mappe = folder)|Let's check the map.
art|Kunst (≠ Art = kind, type)|I love modern art.
dome|Kuppel (≠ Dom = cathedral)|The dome of the building is golden.
stark|kahl, krass (≠ stark = strong)|The room looked stark and empty.
` }
];

/* Text → Karten-Objekte */
const slug = s => s.toLowerCase().replace(/^to /, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const CARDS = [];
const CARD = {};
DECKS.forEach(d => {
  d.cards = [];
  d.src.trim().split('\n').forEach(line => {
    const [en, de, ex] = line.split('|').map(x => (x || '').trim());
    if (!en || !de) return;
    const c = { id: d.id + ':' + slug(en), deck: d.id, en, de, ex: ex || '' };
    if (CARD[c.id]) return;
    CARD[c.id] = c; CARDS.push(c); d.cards.push(c);
  });
  delete d.src;
});
