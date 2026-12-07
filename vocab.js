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
anxious|ängstlich, besorgt|She was anxious about the exam results.
upset|aufgebracht, traurig|He was upset that nobody had called him.
furious|wütend|My dad was furious when he saw the scratch on the car.
thrilled|begeistert, überglücklich|We were thrilled to hear the good news.
delighted|hocherfreut|I'd be delighted to come.
content|zufrieden|He's content with a simple life.
lonely|einsam|She felt lonely after moving to a new city.
homesick|heimwehkrank|In the first weeks abroad I was really homesick.
overwhelmed|überfordert, überwältigt|I'm a bit overwhelmed by all the paperwork.
moody|launisch|He's been moody all week.
cheerful|fröhlich, gut gelaunt|She's always cheerful in the morning.
grumpy|mürrisch, griesgrämig|Don't talk to him before his coffee, he's grumpy.
stubborn|stur|My grandfather is as stubborn as a mule.
patient|geduldig|Be patient, the bus will come soon.
impatient|ungeduldig|Children are often impatient on long journeys.
honest|ehrlich|To be honest, I didn't like the film.
dishonest|unehrlich|It would be dishonest to keep the money.
modest|bescheiden|He's very modest about his success.
arrogant|arrogant, überheblich|His arrogant comments annoyed everyone.
considerate|rücksichtsvoll|It was very considerate of you to call.
thoughtful|aufmerksam, nachdenklich|What a thoughtful present!
shy|schüchtern|He was too shy to ask her.
outgoing|kontaktfreudig|She's outgoing and makes friends easily.
easy-going|unkompliziert, locker|My boss is quite easy-going.
hard-working|fleißig|They're hard-working people.
lazy|faul|I feel lazy on rainy Sundays.
clumsy|ungeschickt, tollpatschig|I'm so clumsy, I dropped my phone again.
curious|neugierig|Children are naturally curious.
cautious|vorsichtig|Be cautious when you drive in the snow.
mature|reif, erwachsen|She's very mature for her age.
to get annoyed|sich ärgern|I get annoyed when people are late.
to cheer someone up|jemanden aufmuntern|Let's take her out to cheer her up.
to look forward to something|sich auf etwas freuen|I'm looking forward to the weekend.
to miss someone|jemanden vermissen|I miss my family a lot.
to regret|bereuen|I regret not studying harder.
to forgive someone|jemandem verzeihen|It took her a long time to forgive him.
to trust|vertrauen|I trust you completely.
to encourage|ermutigen|My teacher encouraged me to keep going.
to support|unterstützen|My family has always supported me.
to argue|streiten; argumentieren|My brothers argue about everything.
argument|Streit; Argument|We had an argument about money.
to make up with someone|sich mit jemandem versöhnen|They argued but made up the next day.
misunderstanding|Missverständnis|It was just a misunderstanding.
to get on well|sich gut verstehen|We get on well with our neighbours.
to ache|schmerzen|My back aches after gardening.
headache|Kopfschmerzen|I've got a terrible headache.
sore throat|Halsschmerzen|I have a sore throat and a cough.
to sneeze|niesen|The dust made me sneeze.
to cough|husten|He coughed all night.
fever|Fieber|The child has a high fever.
dizzy|schwindelig|I felt dizzy and had to sit down.
to faint|in Ohnmacht fallen|She fainted in the heat.
injury|Verletzung|He has a knee injury.
to injure oneself|sich verletzen|I injured myself playing football.
to sprain|verstauchen|I sprained my ankle on the stairs.
bruise|blauer Fleck|Where did you get that bruise?
bandage|Verband|The nurse put a bandage on my arm.
plaster|Pflaster|Have you got a plaster for this cut?
painkiller|Schmerzmittel|Take a painkiller if it gets worse.
side effect|Nebenwirkung|This medicine has few side effects.
allergic to|allergisch gegen|I'm allergic to cats.
check-up|Vorsorgeuntersuchung|I go for a check-up once a year.
waiting room|Wartezimmer|The waiting room was full.
surgery|Operation; Arztpraxis (BrE)|He needs surgery on his knee.
to make an appointment|einen Termin vereinbaren|I'd like to make an appointment with the doctor.
health insurance|Krankenversicherung|Does your health insurance cover this?
sick note|Krankmeldung|You need a sick note if you're off for more than three days.
to be on sick leave|krankgeschrieben sein|She's on sick leave this week.
to get some rest|sich ausruhen|You should get some rest.
to stay in shape|fit bleiben|I cycle to stay in shape.
healthy diet|gesunde Ernährung|A healthy diet includes lots of vegetables.
to lose weight|abnehmen|He's lost a lot of weight.
to put on weight|zunehmen|I put on weight over Christmas.
flat|Wohnung (BrE)|They live in a small flat in the city centre.
to move house|umziehen|We're moving house next month.
deposit|Kaution; Anzahlung|We paid a deposit of two months' rent.
lease|Mietvertrag|The lease runs for two years.
utility bills|Nebenkosten (Strom, Wasser, Gas)|Are the utility bills included in the rent?
heating|Heizung|The heating isn't working.
to fix|reparieren|Can you fix the tap?
plumber|Klempner|We need a plumber, the pipe is leaking.
to leak|undicht sein, tropfen|The roof leaks when it rains.
electrician|Elektriker|The electrician will come on Tuesday.
power cut|Stromausfall|There was a power cut last night.
to unpack|auspacken|We still haven't unpacked all the boxes.
furniture|Möbel|We bought some second-hand furniture.
cupboard|Schrank|The plates are in the cupboard.
drawer|Schublade|The scissors are in the top drawer.
shelf|Regal, Regalbrett|Put the books on the shelf.
staircase|Treppe|The staircase is very steep.
basement|Keller|We keep our bikes in the basement.
attic|Dachboden|The attic is full of old toys.
balcony|Balkon|We have breakfast on the balcony.
doorbell|Türklingel|The doorbell isn't working.
to lock|abschließen|Did you lock the front door?
spare key|Ersatzschlüssel|My neighbour has a spare key.
to vacuum|staubsaugen|I vacuum the flat every Saturday.
to dust|Staub wischen|I hate dusting.
dishwasher|Spülmaschine|Can you empty the dishwasher?
to do the washing-up|abwaschen|It's your turn to do the washing-up.
to iron|bügeln|I need to iron my shirt.
to hang out the washing|Wäsche aufhängen|It's sunny, let's hang out the washing.
rubbish|Müll (BrE)|Can you take out the rubbish?
bin|Mülleimer|Throw it in the bin.
recycling|Recycling, Wertstoffe|Paper goes in the recycling.
mess|Unordnung, Chaos|Sorry about the mess.
messy|unordentlich|His room is always messy.
tidy|ordentlich, aufgeräumt|Her desk is always tidy.
to be broke|pleite sein|I can't come, I'm broke until payday.
to save money|Geld sparen|We're saving money for a holiday.
savings|Ersparnisse|They spent all their savings on the house.
to lend|leihen (verleihen)|Can you lend me ten pounds?
to borrow|leihen (sich ausleihen)|Can I borrow your pen?
to owe|schulden|I still owe you five euros.
debt|Schulden|They're trying to pay off their debts.
loan|Kredit, Darlehen|We took out a loan to buy the car.
to pay back|zurückzahlen|I'll pay you back tomorrow.
cash|Bargeld|Do you take cash?
change|Wechselgeld; Kleingeld|Keep the change.
bank account|Bankkonto|I'd like to open a bank account.
bank transfer|Überweisung|You can pay by bank transfer.
to withdraw money|Geld abheben|I need to withdraw some money.
cash machine|Geldautomat|Is there a cash machine nearby?
PIN|Geheimzahl|Never tell anyone your PIN.
budget|Budget, Haushaltsplan|We need to stick to our budget.
price tag|Preisschild|The price tag is missing.
on sale|im Angebot, reduziert|These shoes are on sale.
sold out|ausverkauft|The concert is sold out.
in stock|vorrätig|Is this item in stock?
to try on|anprobieren|Can I try these jeans on?
changing room|Umkleidekabine|The changing rooms are over there.
size|Größe|Do you have this in a smaller size?
to fit|passen (Größe)|The jacket doesn't fit me.
to suit|stehen (Kleidung)|That colour really suits you.
to exchange|umtauschen|Can I exchange this for a bigger size?
to return|zurückgeben, zurückbringen|I want to return these trousers.
guarantee|Garantie|The fridge has a two-year guarantee.
queue|Warteschlange|There was a long queue at the checkout.
checkout|Kasse|Please pay at the checkout.
shopping list|Einkaufszettel|Don't forget the shopping list.
trolley|Einkaufswagen|I need a trolley, not a basket.
offer|Angebot|There's a special offer on coffee.
value for money|preiswert, gutes Preis-Leistungs-Verhältnis|The meal was good value for money.
expensive|teuer|London is very expensive.
affordable|bezahlbar|We're looking for affordable housing.
to haggle|feilschen|In the market you can haggle over the price.
delivery|Lieferung|Delivery is free for orders over fifty euros.
to order|bestellen|I ordered a new phone online.
parcel|Paket|A parcel arrived for you.
to track|verfolgen (Sendung)|You can track your parcel online.
job interview|Vorstellungsgespräch|I've got a job interview tomorrow.
application|Bewerbung; Antrag|Send your application by email.
CV|Lebenslauf|Please attach your CV.
qualification|Qualifikation, Abschluss|What qualifications do you have?
experience|Erfahrung|She has ten years' experience in sales.
skill|Fähigkeit|Communication skills are important.
to hire|einstellen|They hired three new people.
to fire|entlassen, feuern|He was fired for being late.
to be made redundant|betriebsbedingt gekündigt werden|Two hundred workers were made redundant.
unemployed|arbeitslos|He's been unemployed for six months.
full-time|Vollzeit|She works full-time.
part-time|Teilzeit|I work part-time in a café.
shift|Schicht|He works the night shift.
contract|Vertrag|Read the contract carefully before you sign it.
to sign|unterschreiben|Please sign here.
boss|Chef, Vorgesetzter|My boss is on holiday.
manager|Leiter, Manager|I'd like to speak to the manager.
staff|Personal, Belegschaft|The staff were very friendly.
team|Team, Mannschaft|We work as a team.
meeting|Besprechung, Treffen|The meeting has been moved to three o'clock.
agenda|Tagesordnung|What's on the agenda today?
to attend a meeting|an einer Besprechung teilnehmen|I have to attend a meeting at ten.
to take notes|Notizen machen|Could you take notes, please?
to run a business|ein Geschäft führen|They run a small business together.
customer|Kunde|The customer is always right.
client|Kunde, Mandant|She has a meeting with a client.
to deal with complaints|Beschwerden bearbeiten|He deals with customer complaints.
to be busy|beschäftigt sein|I'm busy at the moment, can I call you back?
to take a day off|einen Tag freinehmen|I'm taking a day off on Friday.
annual leave|Jahresurlaub|I have thirty days' annual leave.
business trip|Geschäftsreise|She's on a business trip to Paris.
to work from home|im Homeoffice arbeiten|I work from home on Mondays.
to get the job done|die Arbeit erledigen|It wasn't easy, but we got the job done.
progress|Fortschritt|We're making good progress.
goal|Ziel|What's your goal for this year?
to succeed|Erfolg haben|If you work hard, you'll succeed.
success|Erfolg|The party was a great success.
to fail|scheitern; durchfallen|He failed his driving test twice.
failure|Misserfolg, Versagen|Failure is part of learning.
mistake|Fehler|Everyone makes mistakes.
to make a decision|eine Entscheidung treffen|We need to make a decision today.
priority|Priorität|Your health is the priority.
to organize|organisieren|Who's organizing the party?
schedule|Zeitplan|We're behind schedule.
to be on schedule|im Zeitplan sein|The project is on schedule.
to book|buchen|I've booked a table for eight.
reservation|Reservierung|I have a reservation under the name Jauert.
to check out|auschecken|Check-out is at eleven.
boarding pass|Bordkarte|Please show your boarding pass.
gate|Flugsteig|The flight leaves from gate twelve.
platform|Bahnsteig, Gleis|The train leaves from platform four.
return ticket|Hin- und Rückfahrkarte|A return ticket to Oxford, please.
single ticket|einfache Fahrkarte|Just a single ticket, please.
to miss the train|den Zug verpassen|Hurry up or we'll miss the train.
to catch the bus|den Bus erwischen|I need to catch the bus at eight.
connection|Verbindung; Anschluss|I missed my connection in Frankfurt.
to change trains|umsteigen|You have to change trains in Cologne.
timetable|Fahrplan|Check the timetable before you leave.
journey|Reise, Fahrt|How was your journey?
trip|Ausflug, kurze Reise|We went on a trip to the coast.
sightseeing|Besichtigung|We did some sightseeing in Rome.
guided tour|Führung|There's a guided tour at ten.
souvenir|Andenken, Souvenir|I bought a souvenir for my mum.
passport|Reisepass|Don't forget your passport.
customs|Zoll|We had to go through customs.
suitcase|Koffer|My suitcase is too heavy.
to pack|packen|Have you packed yet?
jet lag|Jetlag|I still have jet lag.
to get lost|sich verlaufen, sich verfahren|We got lost in the old town.
directions|Wegbeschreibung|Can you give me directions to the station?
straight on|geradeaus|Go straight on and turn left.
crossroads|Kreuzung|Turn right at the crossroads.
roundabout|Kreisverkehr|Take the second exit at the roundabout.
pedestrian|Fußgänger|This street is for pedestrians only.
speed limit|Tempolimit|The speed limit here is thirty.
to give someone a lift|jemanden mitnehmen (im Auto)|Can you give me a lift to the station?
petrol station|Tankstelle|We need to stop at a petrol station.
to break down (car)|eine Panne haben|Our car broke down on the motorway.
flat tyre|Platten|We had a flat tyre on the way.
parking space|Parkplatz|I couldn't find a parking space.
fine|Bußgeld, Strafe|I got a parking fine.
to charge (a phone)|aufladen|I need to charge my phone.
battery|Akku, Batterie|My battery is almost dead.
charger|Ladegerät|Have you seen my charger?
password|Passwort|I forgot my password again.
to log in|sich anmelden|You need to log in first.
to log out|sich abmelden|Don't forget to log out.
to download|herunterladen|You can download the app for free.
to upload|hochladen|I uploaded the photos.
attachment|Anhang|I'll send the file as an attachment.
to forward|weiterleiten|Can you forward me the email?
to reply|antworten|She hasn't replied yet.
screen|Bildschirm|The screen is cracked.
to crash|abstürzen|My computer crashed and I lost everything.
to restart|neu starten|Have you tried restarting it?
wireless|kabellos|Is there wireless internet here?
signal|Empfang, Signal|There's no signal in the basement.
to turn on|einschalten|Turn on the light, please.
to turn off|ausschalten|Turn off your phone during the service.
form|Formular|Please fill in this form.
to fill out|ausfüllen|You need to fill out three forms.
registration|Anmeldung|Registration closes on Friday.
authorities|Behörden|You have to inform the authorities.
ID card|Personalausweis|You need your ID card to vote.
to renew|verlängern, erneuern|I have to renew my passport.
to expire|ablaufen (Frist, Ausweis)|My driving licence expires next year.
driving licence|Führerschein|She got her driving licence at eighteen.
signature|Unterschrift|We need your signature here.
proof|Nachweis, Beweis|Do you have proof of address?
to confirm|bestätigen|Please confirm your booking.
confirmation|Bestätigung|You'll receive a confirmation by email.
to request|anfordern, bitten um|I requested more information.
to inform|informieren, mitteilen|We'll inform you of any changes.
to be entitled to|Anspruch haben auf|You're entitled to a refund.
tax|Steuer|How much tax do you pay?
tax return|Steuererklärung|I still haven't done my tax return.
insurance|Versicherung|Do you have travel insurance?
to claim|beanspruchen; behaupten|He claimed he'd never been there.
How come?|Wie kommt's? Warum?|How come you're not at work today?
What's the matter?|Was ist los?|You look sad. What's the matter?
I'm afraid|Leider …|I'm afraid we're fully booked.
It's not worth it|Es lohnt sich nicht|Don't repair it, it's not worth it.
Fair enough|Na gut, einverstanden|Fair enough, let's do it your way.
Fingers crossed|Daumen drücken|Fingers crossed it stays dry tomorrow.
Make yourself at home|Fühl dich wie zu Hause|Come in and make yourself at home.
Help yourself|Bedien dich|Help yourself to some cake.
It's on me|Das geht auf mich|Put your wallet away, it's on me.
Just in case|Für alle Fälle|Take an umbrella, just in case.
No way!|Auf keinen Fall! Echt jetzt?|No way! I don't believe it.
Take your time|Lass dir Zeit|There's no rush, take your time.
That's a shame|Das ist schade|You can't come? That's a shame.
I don't mind|Es macht mir nichts aus|I don't mind waiting.
Would you mind|Würde es dir etwas ausmachen …?|Would you mind closing the window?
I see what you mean|Ich verstehe, was du meinst|I see what you mean, but I don't agree.
That reminds me|Da fällt mir ein|That reminds me, I need to call Tom.
By the way|Übrigens|By the way, have you seen my keys?
As far as I know|Soweit ich weiß|As far as I know, the shop is closed on Sundays.
In my opinion|Meiner Meinung nach|In my opinion, it's too expensive.
to agree with|zustimmen, einer Meinung sein|I totally agree with you.
to disagree|anderer Meinung sein|I'm afraid I disagree.
to have a point|nicht ganz unrecht haben|You have a point there.
to be right|recht haben|You were right about the weather.
to be wrong|sich irren|Sorry, I was wrong.
to explain|erklären|Can you explain that again?
to describe|beschreiben|Describe the man you saw.
to discuss|besprechen, diskutieren|We need to discuss this.
to interrupt|unterbrechen|Sorry to interrupt, but it's urgent.
to whisper|flüstern|She whispered something in his ear.
to shout|schreien, rufen|There's no need to shout.
to gossip|tratschen|They're always gossiping about the neighbours.
rumour|Gerücht|It's just a rumour.
to exaggerate|übertreiben|Don't exaggerate, it wasn't that bad.
to keep a secret|ein Geheimnis bewahren|Can you keep a secret?
to promise|versprechen|I promise I'll be on time.
to warn|warnen|I warned you it would rain.
to threaten|drohen|He threatened to call the police.
to refuse|sich weigern, ablehnen|She refused to answer.
to accept|annehmen, akzeptieren|I accept your apology.
to insist on|bestehen auf|He insisted on paying.
to agree to|einwilligen in|She agreed to help us.
to manage|schaffen; leiten|Don't worry, we'll manage.
to bother to do something|sich die Mühe machen|He didn't even bother to say thank you.
to look for|suchen|I'm looking for my glasses.
to search|durchsuchen|The police searched the house.
to wonder|sich fragen|I wonder where she is.
to guess|raten, vermuten|Guess who I met today!
to imagine|sich vorstellen|I can't imagine living without music.
to pretend|so tun, als ob|He pretended to be asleep.
to compare|vergleichen|Don't compare yourself to others.
to choose|wählen, aussuchen|It's hard to choose.
to decide|entscheiden|Have you decided yet?
to prefer|bevorzugen|I prefer tea to coffee.
to depend on|abhängen von|It depends on the weather.
to belong to|gehören|This bag belongs to my sister.
to last|dauern; halten|The film lasts two hours.
to happen|passieren|What happened?
to occur|vorkommen; einfallen|It never occurred to me.
to solve|lösen|We solved the problem together.
solution|Lösung|There's a solution to every problem.
reason|Grund|What's the reason for the delay?
cause|Ursache|What was the cause of the accident?
result|Ergebnis|The results will be published tomorrow.
consequence|Folge, Konsequenz|Think about the consequences.
to affect|beeinflussen, betreffen|The weather affects my mood.
effect|Wirkung|The medicine had no effect.
influence|Einfluss|Her parents had a big influence on her.
in fact|tatsächlich, eigentlich|In fact, I've never been there.
anyway|jedenfalls, sowieso|Anyway, let's get started.
besides|außerdem|Besides, it's too late now.
moreover|darüber hinaus|Moreover, the price is too high.
as a result|infolgedessen|It rained all day. As a result, the match was cancelled.
on the other hand|andererseits|On the other hand, it's very convenient.
even though|obwohl|Even though it was raining, we went out.
as long as|solange|You can stay as long as you like.
as soon as|sobald|Call me as soon as you arrive.
so that|damit, sodass|Speak slowly so that everyone understands.
in order to|um … zu|I got up early in order to catch the train.
due to|aufgrund|The train was late due to the snow.
according to|laut, gemäß|According to the forecast, it'll be sunny.
regarding|bezüglich|I'm writing regarding your letter.
apart from|abgesehen von|Apart from the rain, it was a great day.
rather|ziemlich; eher|It's rather cold today.
quite|ziemlich, recht|The film was quite good.
fairly|einigermaßen|I'm fairly sure he's right.
extremely|äußerst|It's extremely important.
completely|völlig|I completely forgot!
especially|besonders|I love fruit, especially strawberries.
probably|wahrscheinlich|It'll probably rain later.
definitely|auf jeden Fall|I'll definitely come.
actually (in fact)|eigentlich, tatsächlich|Actually, I've changed my mind.
eventually (finally)|schließlich, letztendlich|We eventually found the hotel.
recently|kürzlich, in letzter Zeit|Have you seen him recently?
lately|in letzter Zeit|I've been very tired lately.
nowadays|heutzutage|Nowadays everyone has a smartphone.
at the moment|im Moment|I'm busy at the moment.
so far|bisher|So far, so good.
yet|schon; noch (nicht)|Have you finished yet?
already|schon, bereits|I've already eaten.
still|immer noch|Are you still hungry?
ever since|seitdem|Ever since he moved, we haven't talked.
from time to time|ab und zu|I see him from time to time.
every now and then|hin und wieder|Every now and then we eat out.
at least|mindestens; wenigstens|At least nobody was hurt.
at first|zuerst, anfangs|At first I didn't like it.
in the end|am Ende, schließlich|In the end, everything was fine.
at last|endlich|At last, the holidays!
suddenly|plötzlich|Suddenly the lights went out.
immediately|sofort|Please call me immediately.
gradually|allmählich|The weather gradually improved.
unfortunately|leider|Unfortunately, I can't come.
luckily|zum Glück|Luckily, nobody noticed.
hopefully|hoffentlich|Hopefully we'll see you soon.
of course|natürlich|Of course you can come.
on the way|unterwegs|I'll buy some bread on the way.
on foot|zu Fuß|We went there on foot.
on my own|allein|I live on my own.
for sure|sicher, bestimmt|I don't know for sure.
news|Nachrichten|Did you watch the news last night?
headline|Schlagzeile|The story made the headlines.
article|Artikel|I read an interesting article about sleep.
journalist|Journalist|The journalist asked some difficult questions.
to report|berichten|The newspaper reported the accident.
to announce|bekannt geben, ankündigen|They announced their engagement.
announcement|Durchsage, Ankündigung|Listen to the announcement.
election|Wahl|The election is next Sunday.
politician|Politiker|Politicians often make promises.
law|Gesetz|There's a new law about smoking.
illegal|illegal, verboten|Parking here is illegal.
crime|Verbrechen, Kriminalität|Crime has fallen in this area.
criminal|Krimineller; kriminell|The criminal was caught.
to steal|stehlen|Someone stole my bike.
thief|Dieb|The thief ran away.
burglary|Einbruch|There was a burglary next door.
witness (to a crime)|Zeuge (eines Vorfalls)|Were there any witnesses to the accident?
accident|Unfall|He had a car accident last year.
emergency|Notfall|In an emergency, call 112.
ambulance|Krankenwagen|Call an ambulance!
fire brigade|Feuerwehr|The fire brigade arrived quickly.
to rescue|retten|The firefighters rescued the cat.
safety|Sicherheit|Safety comes first.
dangerous|gefährlich|It's dangerous to swim here.
poverty|Armut|Millions of people live in poverty.
wealthy|wohlhabend|They're a wealthy family.
homeless|obdachlos|There are many homeless people in the city.
refugee|Flüchtling|The refugees needed food and shelter.
war|Krieg|The war lasted four years.
peace|Frieden|Everyone wants peace.
disaster|Katastrophe|The flood was a disaster for the region.
flood|Überschwemmung|The flood destroyed many homes.
earthquake|Erdbeben|There was a strong earthquake.
drought|Dürre|The drought lasted all summer.
climate change|Klimawandel|Climate change affects us all.
pollution|Verschmutzung|Air pollution is a big problem in cities.
to protect|schützen|We must protect the environment.
to recycle|recyceln|We recycle glass and paper.
renewable energy|erneuerbare Energie|Solar power is a renewable energy.
countryside|Land, ländliche Gegend|I grew up in the countryside.
field|Feld, Wiese|The cows are in the field.
forest|Wald|We went for a walk in the forest.
hill|Hügel|The house is on a hill.
valley|Tal|The village lies in a valley.
coast|Küste|We drove along the coast.
shore|Ufer|We walked along the shore.
stream|Bach|There's a small stream behind the house.
pond|Teich|The children fed the ducks at the pond.
cliff|Klippe|Don't go too close to the edge of the cliff.
sunrise|Sonnenaufgang|We got up early to watch the sunrise.
sunset|Sonnenuntergang|What a beautiful sunset!
shower (weather)|Schauer|There will be showers in the afternoon.
breeze|Brise|There's a nice cool breeze.
thunderstorm|Gewitter|There was a thunderstorm last night.
lightning|Blitz|The tree was struck by lightning.
fog|Nebel|The fog was so thick we couldn't see.
frost|Frost|There was frost on the car this morning.
slippery|glatt, rutschig|The roads are slippery.
freezing|eiskalt|It's freezing outside.
boiling|kochend heiß|It's boiling in here.
mild|mild|It's mild for December.
temperature|Temperatur|The temperature dropped below zero.
season|Jahreszeit; Saison|Autumn is my favourite season.
recipe|Rezept (Kochen)|Can you give me the recipe?
to chop|klein schneiden|Chop the onions finely.
to peel|schälen|Peel the potatoes.
to boil|kochen (in Wasser)|Boil the eggs for five minutes.
to fry|braten|Fry the onions in a little oil.
to bake|backen|My grandmother baked bread every week.
to roast|im Ofen braten, rösten|We roasted a chicken.
to stir|umrühren|Stir the soup from time to time.
to add|hinzufügen|Add a pinch of salt.
to taste|schmecken; probieren|Taste the sauce.
tasty|lecker|The soup was really tasty.
spicy|scharf, würzig|I don't like spicy food.
bland|fade|The sauce is a bit bland.
sour|sauer|The milk has gone sour.
bitter|bitter|This coffee is very bitter.
fresh|frisch|Buy fresh vegetables at the market.
raw|roh|You can eat these vegetables raw.
frozen|tiefgekühlt, gefroren|We had frozen pizza.
starter|Vorspeise|What would you like as a starter?
main course|Hauptgericht|For the main course I'll have the fish.
dessert|Nachtisch|There's ice cream for dessert.
to be starving|riesigen Hunger haben|When's dinner? I'm starving.
to be full|satt sein|No more, thanks, I'm full.
to set the table|den Tisch decken|Can you set the table, please?
to clear the table|den Tisch abräumen|The kids clear the table after dinner.
tip|Trinkgeld; Tipp|We left a tip for the waiter.
vegetarian|vegetarisch; Vegetarier|Is there a vegetarian option?
takeaway|Essen zum Mitnehmen|Let's get a takeaway tonight.
birth|Geburt|Congratulations on the birth of your son!
childhood|Kindheit|I had a happy childhood.
teenager|Teenager|Teenagers need a lot of sleep.
adult|Erwachsener|Tickets for adults cost ten euros.
to get married|heiraten|They got married last summer.
wedding|Hochzeit|We're going to a wedding on Saturday.
husband|Ehemann|My husband is a teacher.
wife|Ehefrau|His wife is from Scotland.
anniversary|Jahrestag|It's our tenth wedding anniversary.
to get divorced|sich scheiden lassen|They got divorced after five years.
pregnant (expecting)|schwanger|She's expecting a baby in May.
to give birth|ein Kind bekommen, gebären|She gave birth to twins.
twins|Zwillinge|The twins look exactly alike.
grandchildren|Enkelkinder|They have six grandchildren.
in-laws|Schwiegereltern|We're visiting my in-laws this weekend.
nephew|Neffe|My nephew is starting school.
niece|Nichte|My niece lives in Canada.
funeral|Beerdigung|The funeral will be on Friday.
to die|sterben|He died peacefully in his sleep.
to be born|geboren werden|I was born in Hamburg.
generation gap|Generationenkonflikt|There's a big generation gap in our family.
spare time|Freizeit|What do you do in your spare time?
hobby|Hobby|My hobby is photography.
to go for a walk|spazieren gehen|Let's go for a walk after lunch.
to go hiking|wandern gehen|We go hiking in the mountains every summer.
to relax|sich entspannen|I just want to relax this weekend.
to have fun|Spaß haben|Have fun at the party!
to be bored|sich langweilen|I'm bored, let's do something.
boring|langweilig|The lecture was boring.
exciting|spannend|What an exciting match!
to join|beitreten; sich anschließen|Why don't you join us?
member|Mitglied|She's a member of the choir.
to invite|einladen|They invited us for dinner.
invitation|Einladung|Thanks for the invitation.
guest|Gast|We're expecting ten guests.
host|Gastgeber|The host welcomed everyone.
to celebrate|feiern|We celebrated with a big meal.
to get together|sich treffen, zusammenkommen|Let's get together next week.
to drop in|kurz vorbeischauen|Drop in any time.
to look round|sich umsehen|We looked round the market.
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
Almighty|der Allmächtige|Jehovah God the Almighty is holy.
Grand Creator|Großer Schöpfer|Remember your Grand Creator in the days of your youth.
heavenly Father|himmlischer Vater|Our heavenly Father knows what we need.
name|Name|Jesus taught us to pray that God's name be sanctified.
sovereignty|Souveränität, Herrschaft|The Bible shows that Jehovah's sovereignty is right.
purpose|Vorsatz, Vorhaben|God's purpose for the earth has not changed.
God's will|Gottes Wille|Jesus always did his Father's will.
only-begotten Son|einziggezeugter Sohn|God gave his only-begotten Son.
firstborn of all creation|Erstgeborener der ganzen Schöpfung|Jesus is the firstborn of all creation.
the Word|das Wort|In the beginning was the Word.
Lamb of God|Lamm Gottes|John called Jesus the Lamb of God.
Michael the archangel|Michael, der Erzengel|Michael the archangel fought against the Devil.
cherub|Cherub|Cherubs guarded the way to the tree of life.
seraph|Seraph|Isaiah saw seraphs standing above God's throne.
the Abyss|der Abgrund|Satan will be thrown into the abyss.
Tartarus|Tartarus|The disobedient angels were thrown into Tartarus.
heavenly hope|himmlische Hoffnung|Some Christians have a heavenly hope.
earthly hope|irdische Hoffnung|Most of God's servants have an earthly hope.
new heavens and a new earth|neue Himmel und eine neue Erde|God promised new heavens and a new earth.
Kingdom rule|Königreichsherrschaft|Under Kingdom rule, there will be no more war.
the great tribulation|die große Drangsal|Jesus spoke of a great tribulation.
the sign|das Zeichen|The disciples asked Jesus about the sign of his presence.
presence|Gegenwart|They asked about the sign of his presence.
conclusion of the system of things|Abschluss des Systems der Dinge|We live in the conclusion of the system of things.
system of things|System der Dinge|This system of things will soon end.
Babylon the Great|Babylon die Große|Revelation describes Babylon the Great.
the wild beast|das wilde Tier|John saw a wild beast coming out of the sea.
the 144,000|die 144 000|The 144,000 will rule with Christ.
the Lord's Evening Meal|das Abendmahl des Herrn|Jesus introduced the Lord's Evening Meal.
emblems|Symbole (Brot und Wein)|The emblems are unleavened bread and red wine.
unleavened bread|ungesäuertes Brot|They ate unleavened bread at the Passover.
Passover|Passah|The Israelites celebrated the Passover every year.
Festival of Booths|Laubhüttenfest|The Festival of Booths was a joyful time.
Pentecost|Pfingsten|Holy spirit was poured out at Pentecost.
Sabbath|Sabbat|The Israelites rested on the Sabbath.
Jubilee|Jubeljahr|In the Jubilee, land was returned to its owners.
burnt offering|Brandopfer|Noah offered burnt offerings after the Flood.
sin offering|Sündopfer|The priest presented a sin offering.
grain offering|Getreideopfer|A grain offering was made with fine flour.
communion sacrifice|Gemeinschaftsopfer|Part of the communion sacrifice was eaten by the family.
incense|Räucherwerk|Prayers are like incense before God.
lampstand|Leuchter|The golden lampstand stood in the Holy.
the Holy|das Heilige|Only priests could enter the Holy.
the Most Holy|das Allerheiligste|The high priest entered the Most Holy once a year.
curtain|Vorhang|The curtain of the temple was torn in two.
tabernacle|Stiftshütte|The tabernacle could be moved from place to place.
Levite|Levit|The Levites served at the temple.
Pharisee|Pharisäer|The Pharisees criticized Jesus.
Sadducee|Sadduzäer|The Sadducees did not believe in the resurrection.
scribe|Schriftgelehrter|The scribes knew the Law well.
synagogue|Synagoge|Jesus taught in the synagogue.
Sanhedrin|Sanhedrin (Hoher Rat)|The apostles were brought before the Sanhedrin.
tax collector|Steuereinnehmer|Matthew was a tax collector.
Samaritan|Samariter|A Samaritan helped the injured man.
Gentile|Nichtjude|Cornelius was the first Gentile to become a Christian.
people of the nations|Menschen aus den Nationen|The good news was also preached to people of the nations.
circumcision|Beschneidung|Circumcision was required under the Law.
patriarch|Patriarch|Abraham was a patriarch.
firstborn|Erstgeborener|Every firstborn of Egypt died.
birthright|Erstgeburtsrecht|Esau sold his birthright for a meal.
inheritance|Erbe|The land was their inheritance.
descendant|Nachkomme|Abraham's descendants became a great nation.
offspring|Nachkommen, Same|God promised an offspring who would crush the serpent.
the serpent|die Schlange|The serpent deceived Eve.
the Flood|die Sintflut|Noah survived the Flood.
ark|Arche|Noah built an ark.
rainbow|Regenbogen|The rainbow was a sign of God's covenant.
the Exodus|der Auszug aus Ägypten|After the Exodus, Israel came to Mount Sinai.
plague|Plage|Jehovah brought ten plagues on Egypt.
manna|Manna|The Israelites ate manna in the wilderness.
pillar of cloud|Wolkensäule|A pillar of cloud led them by day.
pillar of fire|Feuersäule|A pillar of fire gave light at night.
Ten Commandments|Zehn Gebote|The Ten Commandments were written on stone tablets.
commandment|Gebot|Love is the greatest commandment.
judge|Richter|Deborah was a judge in Israel.
judgment|Urteil, Gericht|God's judgments are always fair.
throne|Thron|David's throne will last forever.
scepter|Zepter|The king held out the golden scepter.
crown|Krone|A crown of thorns was put on Jesus' head.
anointed one|Gesalbter|David would not harm Jehovah's anointed one.
to anoint|salben|Samuel anointed David as king.
chariot|Streitwagen|Pharaoh's chariots followed the Israelites.
sling|Schleuder|David killed Goliath with a sling and a stone.
spear|Speer|Saul threw a spear at David.
shield|Schild|Faith is like a large shield.
armor|Rüstung|Put on the complete suit of armor from God.
sword of the spirit|Schwert des Geistes|The Word of God is the sword of the spirit.
plowshare|Pflugschar|They will beat their swords into plowshares.
pruning shears|Winzermesser|Their spears will become pruning shears.
threshing floor|Dreschplatz|Ruth went to the threshing floor at night.
to glean|Ähren lesen, nachlesen|Ruth gleaned in the field of Boaz.
sickle|Sichel|The harvest is ready, put in the sickle.
seed|Same, Saat|The seed fell on good soil.
soil|Boden, Erde|Some seed fell on rocky soil.
thorns|Dornen|Some seed fell among the thorns.
mustard grain|Senfkorn|Faith the size of a mustard grain can move mountains.
leaven|Sauerteig|A little leaven ferments the whole batch.
fig tree|Feigenbaum|Learn this illustration from the fig tree.
olive tree|Olivenbaum|The olive tree illustrates God's people.
vine|Weinstock|Jesus said: "I am the true vine."
branch|Zweig, Rebe|Every branch that bears fruit is pruned.
to bear fruit|Frucht tragen|A good tree bears fine fruit.
lost sheep|verlorenes Schaf|The shepherd searched for the lost sheep.
prodigal son|verlorener Sohn|The father ran to meet the prodigal son.
talent (money)|Talent (Geldsumme)|The master gave each slave talents.
denarius|Denar|A denarius was a day's wage.
steward (manager)|Verwalter|The faithful steward cared for the household.
master|Herr, Herrin|No one can slave for two masters.
slave|Sklave|A slave is not greater than his master.
neighbor|Nächster, Mitmensch|You must love your neighbor as yourself.
stranger|Fremder|Show hospitality to strangers.
widow|Witwe|Jesus saw a poor widow putting in two small coins.
orphan|Waise|Look after orphans and widows.
the poor|die Armen|Jehovah cares for the poor.
beggar|Bettler|A blind beggar sat by the road.
leprosy|Aussatz|Jesus healed a man with leprosy.
the blind|die Blinden|The blind received their sight.
lame|lahm|The lame man began to walk.
deaf|taub|The deaf will hear.
paralyzed|gelähmt|A paralyzed man was let down through the roof.
to raise from the dead|von den Toten auferwecken|Jesus raised Lazarus from the dead.
tomb|Gruft, Grab|The tomb was empty.
memorial tomb|Gedächtnisgruft|All those in the memorial tombs will hear his voice.
fruitage of the spirit|Frucht des Geistes|Love and joy are part of the fruitage of the spirit.
love|Liebe|God is love.
joy|Freude|The joy of Jehovah is your stronghold.
kindness|Freundlichkeit|Kindness is part of the fruitage of the spirit.
goodness|Güte, Gutsein|Goodness moves us to do good to others.
faithfulness|Treue|Jehovah rewards faithfulness.
loyalty|Loyalität|David showed loyalty to Jehovah.
hospitality|Gastfreundschaft|Abraham showed hospitality to strangers.
reasonableness|Vernünftigkeit, Nachgiebigkeit|Let your reasonableness become known to all.
modesty|Bescheidenheit|Modesty means knowing our limits.
zeal|Eifer|Jesus was full of zeal for his Father's house.
zealous|eifrig|Be zealous for fine works.
courage|Mut|Joshua was told to be courageous and strong.
courageous|mutig|Be courageous and very strong.
steadfast|standhaft|Be steadfast, immovable.
immovable|unerschütterlich|Stay immovable in your faith.
upright|rechtschaffen, aufrichtig|Job was blameless and upright.
blameless|untadelig|Noah was blameless among his contemporaries.
trustworthy (faithful)|vertrauenswürdig, zuverlässig|Elders must be trustworthy men.
contentment|Zufriedenheit|Godly devotion with contentment is a great gain.
godly devotion|Gottergebenheit|Train yourself with godly devotion as your aim.
gentleness|Sanftheit|Answer with gentleness and respect.
peaceable|friedfertig|The wisdom from above is peaceable.
peacemaker|Friedensstifter|Happy are the peacemakers.
happy|glücklich|Happy are those conscious of their spiritual need.
spiritual need|geistiges Bedürfnis|Happy are those conscious of their spiritual need.
spiritual|geistig, spirituell|We need spiritual food.
spirituality|Geistiggesinntheit|Prayer helps us to keep our spirituality strong.
to draw close to God|sich Gott nähern|Draw close to God, and he will draw close to you.
friendship with God|Freundschaft mit Gott|Abraham was called Jehovah's friend.
to walk with God|mit Gott wandeln|Noah walked with the true God.
to put faith in|Glauben schenken|Put faith in Jehovah your God.
to exercise faith|Glauben ausüben|Everyone exercising faith in him will have everlasting life.
to take refuge in|Zuflucht suchen bei|I take refuge in Jehovah.
refuge|Zuflucht|God is our refuge and strength.
stronghold|Festung, Bollwerk|Jehovah is my stronghold.
to trust in Jehovah|auf Jehova vertrauen|Trust in Jehovah with all your heart.
to lean on|sich stützen auf|Do not lean on your own understanding.
to fear God|Gott fürchten|Fear the true God and keep his commandments.
fear of Jehovah|Furcht vor Jehova|The fear of Jehovah is the beginning of wisdom.
to keep integrity|Integrität bewahren|Job kept his integrity.
to hold fast|festhalten|Hold fast to what is fine.
to keep on the watch|wachsam bleiben|Keep on the watch, because you do not know the day.
to stay awake|wach bleiben|Stay awake spiritually.
to be sober|nüchtern sein, besonnen sein|Keep your senses and be sober.
to stumble|straucheln; zum Straucheln bringen|Do not be a cause for stumbling.
to grieve|betrüben, traurig machen|Do not grieve God's holy spirit.
to please God|Gott gefallen|Without faith it is impossible to please God.
to honor|ehren|Honor your father and your mother.
to imitate|nachahmen|Become imitators of God.
example|Beispiel, Vorbild|Jesus set an example of humility.
model|Vorbild|Christ left you a model.
to follow in his steps|in seine Fußstapfen treten|Follow his steps closely.
to disown oneself|sich selbst verleugnen|Whoever wants to follow me must disown himself.
to bear one's torture stake|seinen Marterpfahl tragen|Pick up your torture stake and keep following me.
yoke|Joch|My yoke is kindly, and my load is light.
burden|Bürde, Last|Throw your burden on Jehovah.
anxiety|Sorge, Angst|Throw all your anxiety on him.
to comfort|trösten|God comforts us in all our trials.
to strengthen|stärken|God will strengthen you.
to refresh|erquicken, erfrischen|Come to me, and I will refresh you.
to restore|wiederherstellen|God will restore the earth.
to deliver|befreien, retten|Jehovah delivered them from their enemies.
to redeem|loskaufen|Jesus gave his life to redeem many.
reconciliation|Versöhnung|God made reconciliation possible through Christ.
to be reconciled|sich versöhnen|First make your peace with your brother.
atonement|Sühne|The Day of Atonement was held every year.
to atone|sühnen|The sacrifice atoned for sins.
transgression|Übertretung, Vergehen|Happy is the one whose transgression is pardoned.
error|Vergehen, Verfehlung|Wash me from my error.
to pardon|vergeben|Jehovah is ready to pardon.
guilt|Schuld|David felt the weight of his guilt.
to confess|bekennen|If we confess our sins, he is faithful to forgive.
to cleanse|reinigen|Cleanse me from my sin.
clean|rein|Create in me a pure heart.
unclean|unrein|The Law listed clean and unclean animals.
pure|rein, lauter|Happy are the pure in heart.
sexual immorality|sexuelle Unmoral|Flee from sexual immorality.
brazen conduct|schamloses Verhalten|The works of the flesh include brazen conduct.
uncleanness|Unreinheit|Uncleanness is one of the works of the flesh.
works of the flesh|Werke des Fleisches|The works of the flesh are plain to see.
the flesh|das Fleisch|The spirit is eager, but the flesh is weak.
greed|Gier, Habgier|Be on guard against every sort of greed.
envy|Neid|Love is not jealous.
pride|Stolz|Pride is before a crash.
haughty|hochmütig|God opposes the haughty.
slander|Verleumdung|Put away slander and abusive speech.
reviler|Schmäher|Revilers will not inherit God's Kingdom.
drunkenness|Trunkenheit|Avoid drunkenness and wild parties.
hypocrite|Heuchler|Jesus called the Pharisees hypocrites.
hypocrisy|Heuchelei|Love must be without hypocrisy.
false prophet|falscher Prophet|Beware of the false prophets.
apostasy|Abtrünnigkeit|Paul warned about the apostasy.
to deceive|täuschen, irreführen|Do not be deceived.
to mislead|irreführen|Many will mislead many.
to tempt|in Versuchung führen|God tempts no one.
to resist|widerstehen|Resist the Devil, and he will flee from you.
enemy|Feind|Continue to love your enemies.
to rebuke|zurechtweisen|Rebuke him, and if he repents, forgive him.
discipline|Zucht, Erziehung|Jehovah disciplines those he loves.
counsel|Rat|Listen to counsel and accept discipline.
to admonish|ermahnen|Keep on admonishing one another.
reproof|Zurechtweisung|A wise person loves reproof.
to warn (spiritually)|warnen|The watchman must warn the people.
watchman|Wächter|Ezekiel was appointed as a watchman.
Kingdom Hall|Königreichssaal|We meet at the Kingdom Hall on Sunday.
meeting (congregation)|Zusammenkunft|The midweek meeting starts at seven.
Watchtower Study|Wachtturm-Studium|We prepared for the Watchtower Study.
public talk|öffentlicher Vortrag|The public talk was about the resurrection.
Bible reading|Bibellesung|The Bible reading for this week is Isaiah 40.
song|Lied|We sang a song before the prayer.
to comment|einen Kommentar geben|She raised her hand to comment.
to prepare|vorbereiten|He prepared his talk carefully.
assignment|Aufgabe, Programmpunkt|I have an assignment at the meeting.
circuit assembly|Kreiskongress|The circuit assembly is next month.
regional convention|regionaler Kongress|Thousands attended the regional convention.
circuit overseer|Kreisaufseher|The circuit overseer visits twice a year.
Governing Body|leitende Körperschaft|The Governing Body gives direction.
brother|Bruder|The brothers welcomed us warmly.
sister|Schwester|A sister helped me with my Bible study.
the friends|die Brüder und Schwestern|The friends in the congregation are like a family.
brotherhood|Bruderschaft|We love the whole association of brothers.
publisher|Verkündiger|She became an unbaptized publisher.
pioneer|Pionier|He has been a regular pioneer for ten years.
the ministry|der Predigtdienst|We share in the ministry on Saturday mornings.
field service|Predigtdienst|Who's coming to field service?
house-to-house|von Haus zu Haus|They preached from house to house.
territory|Gebiet|Our territory includes a large village.
return visit|Rückbesuch|I'm making a return visit this afternoon.
Bible study|Bibelkurs, Bibelstudium|She started a Bible study with her neighbor.
informal witnessing|informelles Zeugnisgeben|Informal witnessing can happen anywhere.
public witnessing|öffentliches Zeugnisgeben|We joined the cart for public witnessing.
to share the good news|die gute Botschaft weitergeben|We love to share the good news with others.
dedication|Hingabe|Baptism is a symbol of dedication.
to dedicate oneself|sich hingeben|She dedicated her life to Jehovah.
baptism|Taufe|There were twenty baptisms at the convention.
to get baptized|sich taufen lassen|He got baptized last summer.
spiritual food|geistige Speise|We receive spiritual food at the right time.
family worship|Familienanbetung|We have family worship on Tuesday evenings.
personal study|persönliches Studium|Personal study helps us grow spiritually.
to grow spiritually|geistig wachsen|Daily Bible reading helps us grow spiritually.
to reason from the Scriptures|anhand der Schriften argumentieren|Paul reasoned with them from the Scriptures.
footnote|Fußnote|Read the footnote for another meaning.
cross-reference|Querverweis|The cross-references lead to related verses.
study note|Studienanmerkung|The study note explains the background.
book of the Bible|Bibelbuch|The Bible contains 66 books.
Hebrew Scriptures|Hebräische Schriften|The Hebrew Scriptures were written mainly in Hebrew.
Christian Greek Scriptures|Christliche Griechische Schriften|Paul wrote many books of the Christian Greek Scriptures.
inspired|inspiriert|All Scripture is inspired of God.
account|Bericht|Let's read the account of Jonah.
context|Zusammenhang, Kontext|Always read the context of a verse.
to apply|anwenden|Apply what you learn from the Bible.
principle|Grundsatz|The Bible gives us principles for life.
guidance|Anleitung, Führung|We look to God's Word for guidance.
to search the Scriptures|in den Schriften forschen|The Beroeans carefully searched the Scriptures.
to read aloud|laut vorlesen|Paul's letters were read aloud to the congregations.
to declare|verkünden, erklären|The heavens are declaring the glory of God.
glory|Herrlichkeit, Ehre|Give glory to God.
to glorify|verherrlichen|Let your light shine so that people glorify your Father.
to magnify|preisen, groß machen|Magnify Jehovah with me.
to exalt|erhöhen|Jehovah exalts the humble.
praiseworthy|lobenswert|Keep thinking about whatever is praiseworthy.
to give thanks|danken|Give thanks for everything.
thanksgiving|Danksagung|Let your requests be made known with thanksgiving.
supplication|Flehen, inständiges Gebet|Hannah made supplication to Jehovah.
to beg|flehen, inständig bitten|He begged Jesus to heal his daughter.
to hear prayer|Gebet erhören|Jehovah is the Hearer of prayer.
Amen|Amen|All the people said: "Amen!"
hallelujah|Halleluja|Praise Jah, you people! Hallelujah!
Jah|Jah|Let everything that breathes praise Jah.
holy name|heiliger Name|Let them praise your great and holy name.
to call on the name|den Namen anrufen|Everyone who calls on the name of Jehovah will be saved.
true worship|wahre Anbetung|True worship unites people.
false religion|falsche Religion|Revelation describes the end of false religion.
to keep separate from the world|getrennt von der Welt bleiben|Jesus' disciples are no part of the world.
no part of the world|kein Teil der Welt|Jesus said his followers are no part of the world.
neutral|neutral|Christians stay neutral in politics.
the ruler of this world|der Herrscher dieser Welt|Satan is called the ruler of this world.
to set one's mind on|seinen Sinn richten auf|Keep your minds fixed on the things above.
treasure in heaven|Schätze im Himmel|Store up treasures in heaven.
to store up|ansammeln|Do not store up treasures on earth.
riches|Reichtum|Do not trust in uncertain riches.
generous (spiritually)|freigebig, großzügig|The generous person will prosper.
to give|geben|There is more happiness in giving than in receiving.
contribution|Spende, Beitrag|Each one should give as he has resolved in his heart.
to rejoice in hope|sich in der Hoffnung freuen|Rejoice in the hope.
anchor for the soul|Anker für die Seele|Our hope is an anchor for the soul.
to endure to the end|bis ans Ende ausharren|The one who endures to the end will be saved.
to persevere|ausharren, beharrlich sein|Persevere in prayer.
weary|müde, erschöpft|Those hoping in Jehovah will not grow weary.
to regain power|neue Kraft gewinnen|They will regain power.
to soar|sich emporschwingen|They will soar on wings like eagles.
eagle|Adler|They will mount up with wings like eagles.
lion|Löwe|The lion will eat straw like the bull.
wolf|Wolf|The wolf will reside with the lamb.
lamb|Lamm|The wolf and the lamb will feed together.
dove|Taube|The spirit came down like a dove.
serpent (snake)|Schlange|Be cautious as serpents and innocent as doves.
donkey|Esel|Jesus rode into Jerusalem on a donkey.
camel|Kamel|It is easier for a camel to get through the eye of a needle.
locust|Heuschrecke|John ate locusts and wild honey.
fishermen|Fischer|Peter and Andrew were fishermen.
net|Netz|They let down their nets for a catch.
boat|Boot|Jesus taught from a boat.
storm|Sturm|Jesus calmed the storm.
to walk on water|auf dem Wasser gehen|Peter walked on the water toward Jesus.
loaves|Brote|Jesus fed thousands with five loaves.
to multiply|vermehren|He multiplied the loaves and fishes.
wine|Wein|Jesus turned water into wine.
water jar|Wasserkrug|The woman left her water jar and went into the city.
well|Brunnen|Jesus spoke with a woman at the well.
cave|Höhle|David hid in a cave.
mountain|Berg|Jesus went up the mountain to pray.
den of lions|Löwengrube|Daniel was thrown into the den of lions.
furnace|Feuerofen|Three young men were thrown into the fiery furnace.
handwriting on the wall|Schrift an der Wand|Daniel read the handwriting on the wall.
image|Standbild, Bild|Nebuchadnezzar dreamed of an immense image.
dream|Traum|Joseph explained Pharaoh's dreams.
vision|Vision|John saw a vision of the new Jerusalem.
captivity|Gefangenschaft|The Jews returned from captivity in Babylon.
exile|Exil|The prophets spoke about the exile.
to rebuild|wieder aufbauen|Nehemiah rebuilt the walls of Jerusalem.
wall|Mauer|The walls of Jericho fell down.
gate (of a city)|Tor|The elders sat in the city gate.
` },

{ id: 'namen', name: 'Namen & Orte der Bibel', icon: 'book', color: 'indigo', desc: 'Biblische Bücher, Personen und Orte – auf Englisch klingen viele ganz anders', src: `
Genesis|1. Mose (Genesis)|Genesis tells us how life began.
Exodus|2. Mose (Exodus)|Exodus describes Israel's escape from Egypt.
Leviticus|3. Mose (Levitikus)|Leviticus contains many laws for the priests.
Numbers|4. Mose (Numeri)|Numbers tells of Israel's forty years in the wilderness.
Deuteronomy|5. Mose (Deuteronomium)|Moses spoke to the people in Deuteronomy.
Joshua|Josua|Joshua led Israel into the Promised Land.
Judges|Richter|The book of Judges covers about 300 years.
Kings|Könige|The books of Kings tell about the kings of Israel and Judah.
Chronicles|Chronika|Chronicles repeats much of the history of the kings.
Nehemiah|Nehemia|Nehemiah rebuilt the walls of Jerusalem.
Psalms|Psalmen|David wrote many of the Psalms.
Proverbs|Sprüche|Proverbs is full of practical wisdom.
Ecclesiastes|Prediger|Ecclesiastes says there is nothing new under the sun.
Song of Solomon|Hohes Lied|The Song of Solomon is a love poem.
Isaiah|Jesaja|Isaiah foretold the coming of the Messiah.
Jeremiah|Jeremia|Jeremiah warned Jerusalem for forty years.
Lamentations|Klagelieder|Lamentations mourns the destruction of Jerusalem.
Ezekiel|Hesekiel|Ezekiel saw a vision of a temple.
Hosea|Hosea|Hosea compared Israel to an unfaithful wife.
Obadiah|Obadja|Obadiah is the shortest book of the Hebrew Scriptures.
Jonah|Jona|Jonah was swallowed by a big fish.
Micah|Micha|Micah foretold that the Messiah would be born in Bethlehem.
Habakkuk|Habakuk|Habakkuk asked Jehovah why he allowed injustice.
Zephaniah|Zephanja|Zephaniah urged people to seek Jehovah.
Haggai|Haggai|Haggai encouraged the Jews to rebuild the temple.
Zechariah|Sacharja|Zechariah saw eight visions in one night.
Malachi|Maleachi|Malachi is the last book of the Hebrew Scriptures.
Matthew|Matthäus|Matthew was a tax collector before he followed Jesus.
Mark|Markus|Mark wrote the shortest Gospel.
Luke|Lukas|Luke was a physician.
John|Johannes|John wrote five books of the Bible.
Acts|Apostelgeschichte|Acts tells how the Christian congregation grew.
Romans|Römer|Paul wrote Romans to the Christians in Rome.
Corinthians|Korinther|Paul wrote two letters to the Corinthians.
Galatians|Galater|Galatians lists the fruitage of the spirit.
Ephesians|Epheser|Ephesians describes the spiritual armor.
Philippians|Philipper|Philippians is a letter full of joy.
Colossians|Kolosser|Paul wrote Colossians while he was in prison.
Thessalonians|Thessalonicher|Paul wrote two letters to the Thessalonians.
Hebrews|Hebräer|Hebrews chapter 11 lists many examples of faith.
Revelation|Offenbarung|Revelation is the last book of the Bible.
Gospel|Evangelium|There are four Gospels about Jesus' life.
Eve|Eva|Eve was the first woman.
Cain|Kain|Cain killed his brother Abel.
Methuselah|Methusalem|Methuselah lived 969 years.
Isaac|Isaak|Isaac was the son of Abraham and Sarah.
Rebekah|Rebekka|Rebekah gave water to the camels.
Jacob|Jakob|Jacob had twelve sons.
Rachel|Rahel|Jacob loved Rachel.
Pharaoh|Pharao|Pharaoh refused to let the Israelites go.
Samson|Simson|Samson was very strong.
Delilah|Delila|Delilah betrayed Samson.
Naomi|Noomi|Ruth stayed with Naomi.
Boaz|Boas|Boaz married Ruth.
Hannah|Hanna|Hannah prayed for a son.
Eli|Eli|Eli was the high priest at Shiloh.
Bathsheba|Bathseba|Bathsheba became the mother of Solomon.
Solomon|Salomo|Solomon asked God for wisdom.
Elijah|Elia|Elijah prayed, and fire came down from heaven.
Elisha|Elisa|Elisha took over Elijah's work.
Jezebel|Isebel|Jezebel was a wicked queen.
Hezekiah|Hiskia|Hezekiah trusted in Jehovah.
Josiah|Josia|Josiah became king at the age of eight.
Nebuchadnezzar|Nebukadnezar|Nebuchadnezzar was king of Babylon.
Shadrach, Meshach, and Abednego|Schadrach, Meschach und Abednego|Shadrach, Meshach, and Abednego refused to bow down.
Belshazzar|Belsazar|Belshazzar saw the handwriting on the wall.
Cyrus|Kyrus|Cyrus allowed the Jews to return home.
Mordecai|Mordechai|Mordecai was Esther's cousin.
Ezra|Esra|Ezra was a skilled copyist of the Law.
John the Baptist|Johannes der Täufer|John the Baptist prepared the way for Jesus.
Mary|Maria|Mary was the mother of Jesus.
Peter|Petrus|Peter was a fisherman.
Andrew|Andreas|Andrew brought his brother to Jesus.
James|Jakobus|James was the half brother of Jesus.
Philip|Philippus|Philip explained the Scriptures to an Ethiopian.
Bartholomew|Bartholomäus|Bartholomew was one of the twelve apostles.
Judas Iscariot|Judas Iskariot|Judas Iscariot betrayed Jesus.
Stephen|Stephanus|Stephen was the first Christian martyr.
Paul|Paulus|Paul traveled thousands of kilometers to preach.
Timothy|Timotheus|Timothy traveled with Paul.
Priscilla and Aquila|Priszilla und Aquila|Priscilla and Aquila were tentmakers.
Herod|Herodes|Herod tried to kill the young child Jesus.
Pontius Pilate|Pontius Pilatus|Pontius Pilate washed his hands.
Caesar|Cäsar, Kaiser|Pay back Caesar's things to Caesar.
Egypt|Ägypten|Joseph was sold as a slave in Egypt.
Canaan|Kanaan|God promised the land of Canaan to Abraham.
Galilee|Galiläa|Jesus grew up in Galilee.
Judea|Judäa|Bethlehem is a town in Judea.
Sea of Galilee|See von Galiläa|Jesus walked on the Sea of Galilee.
Jordan River|Jordan|Jesus was baptized in the Jordan River.
Red Sea|Rotes Meer|The Israelites crossed the Red Sea.
Dead Sea|Totes Meer|The Dead Sea is very salty.
Mount Sinai|Berg Sinai|Moses received the Law on Mount Sinai.
Mount of Olives|Ölberg|Jesus often went to the Mount of Olives.
Garden of Eden|Garten Eden|God put Adam in the garden of Eden.
Assyria|Assyrien|Assyria conquered the northern kingdom.
Persia|Persien|Esther became queen of Persia.
Greece|Griechenland|Paul preached in Greece.
Nineveh|Ninive|Jonah preached in Nineveh.
Damascus|Damaskus|Paul was traveling to Damascus.
Antioch|Antiochia|The disciples were first called Christians in Antioch.
Thessalonica|Thessalonich|Paul preached in Thessalonica for three Sabbaths.
Corinth|Korinth|Paul stayed in Corinth for a year and a half.
Ephesus|Ephesus|Paul taught in Ephesus for two years.
Sodom and Gomorrah|Sodom und Gomorra|Sodom and Gomorrah were destroyed.
Israelites|Israeliten|The Israelites wandered for forty years.
Philistines|Philister|Goliath was a champion of the Philistines.
Babylonians|Babylonier|The Babylonians destroyed Jerusalem in 607 B.C.E.
B.C.E.|v. u. Z. (vor unserer Zeitrechnung)|Jerusalem was destroyed in 607 B.C.E.
C.E.|u. Z. (unserer Zeitrechnung)|Jesus was baptized in 29 C.E.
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
to bring back|zurückbringen; wachrufen|This song brings back memories.
to bring down|senken; stürzen|The government is trying to bring down prices.
to call back|zurückrufen|I'll call you back in ten minutes.
to calm down|sich beruhigen|It took him an hour to calm down.
to carry out|durchführen|The tests were carried out last week.
to check in|einchecken|We checked in at the hotel at three.
to clear up|aufräumen; klären|Let's clear up this mess.
to come back|zurückkommen|When are you coming back?
to come down with|krank werden an|I think I'm coming down with a cold.
to come over|vorbeikommen|Why don't you come over for dinner?
to come round|vorbeikommen; wieder zu sich kommen|She fainted but came round quickly.
to come up|aufkommen, zur Sprache kommen|Something has come up, I can't make it.
to count in|mitzählen, einplanen|If you're going to the beach, count me in.
to cut off|abschneiden, unterbrechen|We were cut off in the middle of the call.
to do up|zumachen; renovieren|They're doing up an old house.
to do without|auskommen ohne|I can't do without my morning coffee.
to drop off|absetzen; einnicken|I'll drop you off at the station.
to drop out|aussteigen, abbrechen|He dropped out of university.
to eat out|auswärts essen|We eat out on Fridays.
to fall behind|in Rückstand geraten|I fell behind with my work.
to fall for|hereinfallen auf; sich verlieben in|Don't fall for that old trick.
to find out about|erfahren von|How did you find out about the party?
to get away|wegkommen; entkommen|We want to get away for the weekend.
to get away with|davonkommen mit|He thinks he can get away with it.
to get back|zurückkommen|What time did you get back?
to get in|einsteigen; hineinkommen|Get in, I'll drive you home.
to get out|aussteigen; hinausgehen|Get out of the car slowly.
to get through|durchkommen; überstehen|We'll get through this together.
to get up|aufstehen|I get up at six every day.
to give away|verschenken; verraten|She gave away all her old clothes.
to give back|zurückgeben|Give me back my book!
to go ahead|anfangen, loslegen|Go ahead, I'm listening.
to go off|losgehen (Alarm); schlecht werden|The milk has gone off.
to go on|weitermachen; passieren|What's going on here?
to go out|ausgehen|Are you going out tonight?
to go up|steigen|Prices have gone up again.
to go without|verzichten auf|We had to go without electricity for two days.
to grow out of|herauswachsen aus|He's grown out of his shoes.
to hang up|auflegen; aufhängen|She hung up without saying goodbye.
to hold up|aufhalten|Sorry I'm late, I was held up in traffic.
to join in|mitmachen|Everyone joined in the singing.
to keep on|weitermachen, nicht aufhören|He kept on talking.
to keep away from|fernhalten von|Keep away from the edge.
to leave out|auslassen, weglassen|Don't leave out any details.
to let in|hereinlassen|Don't let the cat in.
to lie down|sich hinlegen|I need to lie down for a bit.
to live on|leben von|They live on a small pension.
to log on|sich einloggen|Log on with your password.
to look around|sich umsehen|We looked around the town.
to look back|zurückblicken|Looking back, it was a good decision.
to look over|durchsehen|Can you look over my letter?
to look through|durchsehen, durchblättern|I looked through the old photos.
to move in|einziehen|We moved in last week.
to move out|ausziehen|He moved out when he was eighteen.
to move on|weitergehen; hinter sich lassen|It's time to move on.
to note down|notieren|Let me note down your number.
to open up|sich öffnen, aus sich herausgehen|He finally opened up about his problems.
to pass on|weitergeben|Please pass on my thanks.
to pay off|abbezahlen; sich auszahlen|All the hard work paid off.
to pick out|aussuchen|She picked out a nice dress.
to put away|wegräumen|Put away your toys.
to put down|hinlegen; niedermachen|Put the knife down.
to put out|löschen|The firefighters put out the fire.
to put through|verbinden (Telefon)|Can you put me through to the manager?
to read out|vorlesen|She read out the names.
to run over|überfahren|The dog was run over by a car.
to see off|verabschieden|We saw them off at the airport.
to sell out|ausverkaufen|The tickets sold out in an hour.
to set aside|beiseitelegen|Set aside some time each day for reading.
to set out|aufbrechen|We set out early in the morning.
to settle in|sich einleben|Have you settled in yet?
to shut down|herunterfahren, schließen|The factory shut down last year.
to sign up|sich anmelden|I signed up for a cooking course.
to sit down|sich setzen|Please sit down.
to sleep in|ausschlafen|On Sundays I sleep in.
to speak up|lauter sprechen; seine Meinung sagen|Could you speak up, please?
to split up|sich trennen|They split up after five years.
to stand by|zu jemandem stehen|She stood by him through difficult times.
to stand for|stehen für|What does "NWT" stand for?
to stand up for|eintreten für|Stand up for what you believe.
to stay up|aufbleiben|We stayed up all night talking.
to switch off|ausschalten; abschalten|I can't switch off after work.
to take back|zurücknehmen|I take back what I said.
to take in|aufnehmen; hereinlegen|It was a lot of information to take in.
to take out|herausnehmen; ausführen|He took her out for dinner.
to tell off|ausschimpfen|The teacher told him off.
to think ahead|vorausdenken|It's good to think ahead.
to throw out|wegwerfen; hinauswerfen|We threw out a lot of old stuff.
to try out|ausprobieren|I want to try out the new recipe.
to turn around|sich umdrehen; umkehren|Turn around and look at me.
to turn into|sich verwandeln in|The caterpillar turned into a butterfly.
to wake up|aufwachen|I woke up at five.
to warm up|aufwärmen|Warm up before you exercise.
to watch out|aufpassen|Watch out, there's a car coming!
to wipe out|auslöschen, vernichten|The flood wiped out the whole village.
to write down|aufschreiben|Write down the address.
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
a wolf in sheep's clothing|ein Wolf im Schafspelz|Be careful, he's a wolf in sheep's clothing.
the apple of my eye|mein Augapfel, mein Ein und Alles|His granddaughter is the apple of his eye.
a fly in the ointment|ein Haar in der Suppe|The only fly in the ointment was the weather.
to wash your hands of something|seine Hände in Unschuld waschen|I wash my hands of the whole affair.
an eye for an eye|Auge um Auge|An eye for an eye only makes things worse.
in the twinkling of an eye|im Handumdrehen|It was all over in the twinkling of an eye.
a good Samaritan|ein barmherziger Samariter|A good Samaritan helped me change the tyre.
the patience of Job|eine Engelsgeduld (Geduld Hiobs)|Teachers need the patience of Job.
a doubting Thomas|ein ungläubiger Thomas|Don't be such a doubting Thomas.
to reap what you sow|ernten, was man sät|If you're lazy now, you'll reap what you sow.
nothing new under the sun|nichts Neues unter der Sonne|Fashion trends? There's nothing new under the sun.
a sign of the times|ein Zeichen der Zeit|Empty churches are a sign of the times.
the powers that be|die Obrigkeit, die da oben|The powers that be decided to close the library.
to cast the first stone|den ersten Stein werfen|Let him who is without sin cast the first stone.
a thorn in your side|ein Dorn im Auge|That noisy neighbour is a thorn in my side.
by the sweat of your brow|im Schweiße deines Angesichts|He earned his living by the sweat of his brow.
pearls before swine|Perlen vor die Säue|Explaining art to him is like casting pearls before swine.
to see the light|die Wahrheit erkennen|He finally saw the light and changed his ways.
to go the way of all flesh|den Weg allen Fleisches gehen|Old traditions go the way of all flesh.
a house divided|ein in sich gespaltenes Haus|A house divided against itself cannot stand.
to fall on deaf ears|auf taube Ohren stoßen|My warnings fell on deaf ears.
to be on cloud nine|im siebten Himmel sein|She's been on cloud nine since the wedding.
to cry over spilt milk|verschüttete Milch beweinen|It's done, there's no use crying over spilt milk.
to jump to conclusions|voreilige Schlüsse ziehen|Don't jump to conclusions before you know the facts.
to give someone the benefit of the doubt|im Zweifel für jemanden entscheiden|Let's give him the benefit of the doubt.
to be in the same boat|im selben Boot sitzen|We're all in the same boat.
to play it by ear|es auf sich zukommen lassen|We'll play it by ear and see how the weather is.
to have second thoughts|Bedenken bekommen|I'm having second thoughts about the trip.
to keep a low profile|sich bedeckt halten|He's keeping a low profile after the scandal.
to get out of hand|aus dem Ruder laufen|The party got out of hand.
to take it easy|es ruhig angehen lassen|Take it easy, you've been working too hard.
back to square one|zurück auf Anfang|The plan failed, so we're back to square one.
to miss the boat|den Anschluss verpassen|If you don't apply now, you'll miss the boat.
it's not rocket science|es ist keine Hexerei|Just follow the instructions, it's not rocket science.
to run in the family|in der Familie liegen|Musical talent runs in the family.
to speak your mind|offen sagen, was man denkt|She always speaks her mind.
on the tip of my tongue|liegt mir auf der Zunge|His name is on the tip of my tongue.
to lose track of time|die Zeit vergessen|I lost track of time and missed the bus.
to rain cats and dogs|in Strömen regnen|It's raining cats and dogs.
a storm in a teacup|ein Sturm im Wasserglas|Don't worry, it's just a storm in a teacup.
to have butterflies in your stomach|Schmetterlinge im Bauch haben|I always have butterflies in my stomach before a talk.
to break the bank|ein Vermögen kosten|A small gift won't break the bank.
to get the ball rolling|den Stein ins Rollen bringen|Let's get the ball rolling with the first question.
to be all ears|ganz Ohr sein|Tell me everything, I'm all ears.
to be over the moon|überglücklich sein|She was over the moon about the baby.
to put your foot in it|ins Fettnäpfchen treten|I really put my foot in it when I mentioned his ex-wife.
to drive someone up the wall|jemanden auf die Palme bringen|The noise is driving me up the wall.
to bend over backwards|sich ein Bein ausreißen|They bent over backwards to help us.
to turn over a new leaf|ein neues Kapitel aufschlagen|He promised to turn over a new leaf.
the tip of the iceberg|die Spitze des Eisbergs|These problems are just the tip of the iceberg.
to be in two minds|hin- und hergerissen sein|I'm in two minds about the job offer.
to get something off your chest|sich etwas von der Seele reden|It helps to get things off your chest.
to hold your tongue|den Mund halten|I wanted to say something, but I held my tongue.
in a nutshell|kurz gesagt|In a nutshell, we need more time.
the best of both worlds|das Beste aus beiden Welten|Working from home gives me the best of both worlds.
every cloud has a silver lining|alles hat auch sein Gutes|I lost my job, but every cloud has a silver lining.
actions speak louder than words|Taten sagen mehr als Worte|Don't just promise, actions speak louder than words.
don't count your chickens before they hatch|man soll den Tag nicht vor dem Abend loben|Don't count your chickens before they hatch.
where there's a will, there's a way|wo ein Wille ist, ist auch ein Weg|It's hard, but where there's a will, there's a way.
to know something by heart|etwas auswendig können|She knows the whole psalm by heart.
to learn the hard way|durch Schaden klug werden|I learned the hard way to back up my files.
to be a far cry from|weit entfernt sein von|This flat is a far cry from our old house.
to call the shots|das Sagen haben|At home, my wife calls the shots.
to keep your head|einen kühlen Kopf bewahren|In an emergency, try to keep your head.
to lend a hand|mit anpacken, helfen|Can you lend me a hand with these boxes?
to give someone a hand|jemandem helfen|Could you give me a hand with the dishes?
to be at a loss for words|sprachlos sein|I was at a loss for words.
to make a mountain out of a molehill|aus einer Mücke einen Elefanten machen|Stop making a mountain out of a molehill.
to beat the clock|es gerade noch rechtzeitig schaffen|We beat the clock and finished before midnight.
practice makes perfect|Übung macht den Meister|Keep practising, practice makes perfect.
better safe than sorry|Vorsicht ist besser als Nachsicht|Take an umbrella, better safe than sorry.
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
kind|freundlich (≠ Kind = child)|It's very kind of you to help.
fast|schnell (≠ fast = almost)|He's a fast runner.
hell|Hölle (≠ hell = bright)|The traffic was hell this morning.
to wink|zwinkern (≠ winken = to wave)|He winked at me across the room.
to wander|umherschlendern (≠ wandern = to hike)|We wandered around the old town.
to blame|die Schuld geben (≠ blamieren = to embarrass)|Don't blame yourself.
note|Notiz; Geldschein (≠ Note = grade, mark)|I left you a note on the table.
rat|Ratte (≠ Rat = advice)|We saw a rat near the river.
list|Liste (≠ List = cunning)|Make a list of what we need.
lack|Mangel (≠ Lack = paint, varnish)|The plants died from a lack of water.
spot|Fleck; Stelle (≠ Spott = mockery)|This is a nice spot for a picnic.
gross|eklig; brutto (≠ groß = big)|Eww, that's gross!
personal|persönlich (≠ Personal = staff)|Can I ask you a personal question?
dose|Dosis (≠ Dose = can, tin)|Take one dose twice a day.
hose|Schlauch (≠ Hose = trousers)|Water the garden with the hose.
hut|Hütte (≠ Hut = hat)|We stayed in a mountain hut.
lust|Begierde (≠ Lust = desire, wanting to)|Greed and lust destroy relationships.
caution|Vorsicht (≠ Kaution = deposit)|Drive with caution.
formula|Formel (≠ Formular = form)|What's the formula for this?
labour|Arbeit (≠ Labor = laboratory)|The labour costs were high.
critic|Kritiker (≠ Kritik = criticism)|The critics loved the film.
biscuit|Keks (≠ Biskuit = sponge cake)|Would you like a biscuit with your tea?
to overhear|zufällig mithören (≠ überhören = to fail to hear)|I overheard them talking about me.
to undergo|sich unterziehen (≠ untergehen = to sink)|He underwent an operation.
public viewing|Aufbahrung (AmE) (≠ Public Viewing = outdoor screening)|The public viewing will be held on Thursday.
body bag|Leichensack (≠ Bodybag = shoulder bag)|The police arrived with a body bag.
pension|Rente (≠ Pension = guesthouse)|My grandmother lives on a small pension.
carton|Packung, Tetrapak (≠ Karton = cardboard box)|Buy a carton of milk.
closet|Wandschrank (AmE) (≠ Klosett = toilet)|Hang your coat in the closet.
chips|Pommes (BrE) (≠ Chips = crisps)|Fish and chips, please.
objective|Ziel; sachlich (≠ Objektiv = lens)|Try to be objective.
will|werden (Zukunft) (≠ will = want)|I will call you tomorrow.
eventual|schließlich, letztendlich (≠ eventuell = possibly)|The eventual winner was a young woman.
actual|tatsächlich (≠ aktuell = current)|What was the actual cost?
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
