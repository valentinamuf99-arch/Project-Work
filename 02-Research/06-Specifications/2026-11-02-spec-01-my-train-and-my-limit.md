---
title: "Specification 01 · My train and my limit: the commuter names their usual train, their stops and the delay that would change their plans"
date: 2026-11-02
activity: desk-research
source: "Concept document 05-Ideation/2026-10-26-05-concept-ai.md (concepts 41 and 3), user stories F1 and F8 in 04-Synthesis/2026-10-23-03-user-stories-ai.md, with the features, touchpoints, How-Might-We and gaps notes; written on 2026-11-05 following 2026-11-02-specification-instructions.md. Interview notes and transcripts not read. Edited on 2026-11-25: R3 default limit of 5 minutes and R4 days picked by the commuter, both author decisions taken while testing the prototype. Edited again on 2026-11-25: R5 removing a saved train, author's decision. Edited on 2026-11-30: R3 limit chosen on a slider from 5 to 30 minutes in steps of 5, author's decision taken while testing the prototype, to be tested with participants. Edited on 2026-12-02: R6 starting the set-up from the ticket purchase, author's decision taken while adding the Trenitalia purchase flow (04-Moodboard/reference-trenitalia 13 to 18) to the prototype. Edited on 2026-12-09: R1 finding the train by route, by the commuter's pass or by number, author's decision taken while testing the prototype, after reading the P2, P3, P5 and P6 interview notes on how they buy tickets and name their train. Edited again on 2026-12-09: R1 trips with one change when no direct train runs, and a sentence above the list saying that a train can be tapped, author's decisions taken while testing the prototype. Edited on 2026-12-10: the quoted interface sentences replaced with the Italian ones the prototype now uses, author's decision to have the whole prototype in Italian. Edited again on 2026-12-10: link to the "I miei treni" card on the home, a third way into the set-up, author's decision. Edited again on 2026-12-10: the home card's "Aggiungi un treno" button, author's decision. Edited on 2026-12-16: step 7 the label for adding another usual train, author's decision after finding 4 of the first usability test report. Edited again on 2026-12-16: step 6 the summary reworded and reordered after finding 1 of the same report, a first version the author will revise. Edited on 2026-12-17: step 6 the saved train drawn as the "Treni seguiti" card of the Trenitalia app, from a screenshot shared by the author, with its state today (spec 02, R10); R7 changing a saved train; Infomobilità replaced by the page "Treni salvati"; the departures board out of scope; author's decisions. Edited again on 2026-12-17: R5 the remove button stays also on a cancelled train, and removing a train takes its warnings away, author's decision after the first usability test (finding 3). Edited again on 2026-12-17: R3 the set-up says when a warning can arrive, author's decision after the first usability test (finding 7). Edited again on 2026-12-17: R3 the limit is asked with a question, and the sentence after saving names the train and the notification, author's decisions after the first usability test (findings 15 and 16)."
author: "Eugenia Valentina Muffolini"
channel: web
method: functional specification from the concept's reduced set, every rule traced to a story
tags: [train, work-commute, university-commute, routine, deciding, warning]
confidence: low
grade: tertiary
status: draft
related: [../plan.md, 2026-11-02-specification-instructions.md, ../05-Ideation/2026-10-26-05-concept-ai.md, ../05-Ideation/2026-10-26-04-prioritisation-ai.md, ../04-Synthesis/2026-10-23-03-user-stories-ai.md, ../04-Synthesis/2026-10-23-02-features-ai.md, ../04-Synthesis/2026-10-23-01.1-touchpoints-ai.md, ../05-Ideation/2026-10-26-01.1-how-might-we-ai.md, ../01.3-Raw/2026-10-24-gaps-notes.md, ../04-Synthesis/User Stories/2026-10-23-user-story-01-f01-own-train-alert-before-leaving.md, ../04-Synthesis/User Stories/2026-10-23-user-story-06-f08-own-train-stop-by-stop.md, 2026-11-02-spec-02-warned-about-my-own-train.md, 2026-11-02-spec-03-another-way-to-make-the-trip.md, 2026-11-02-spec-04-following-my-train-stop-by-stop.md, ../../04-Moodboard/2026-11-23-design-moodboard.md, ../01.1-Notes/2026-10-07-interview-matteo-galvagni.md, ../01.1-Notes/2026-10-07-interview-lorena-tonuzi.md, ../01.1-Notes/2026-10-09-interview-anna-baggio.md, ../01.1-Notes/2026-10-09-interview-benedetta-rossi.md]
---

# Part A · Specification

## Purpose

On a calm day, the commuter tells the app which train they take every day, where they get on and off, and how many minutes of delay would change their plans. This is the set-up of the own-train warning: everything the app later says about the bad morning depends on it. It happens once, before any trip.

## Who it is for

- An office-day commuter who takes the same early train every morning, from a line that starts upstream at Bassano, and changes at Mestre. He has his own rule: if the train is half an hour late, he may not go to the station at all.
- A student on a monthly pass who takes the same train between Bassano and Padova and wants to follow it by its number.

## Behaviour

| rule | actor | action | response | conditions and edges | state changes |
|---|---|---|---|---|---|
| R1 | The commuter | Finds their usual train in one of three ways: by route (two stations, the way offered first), by their pass (its two stations, already known to the app), or by its number. | By route or by pass, the app lists the direct trains from the first station to the second, by departure time, each with its number and its scheduled times at the two stations; when the commuter picks one, the app shows, on a page of its own without the search and the list, its route (origin, stops, destination and scheduled times) with the two stations already chosen as the get-on and get-off stops (R2); "Cambia treno" at the top goes back to the list (author's decision, 2026-12-18: a list can hold trains all day long and would hide the chosen train). By number, the app finds the train in the operator's running information and shows its route. | Only trains the operator's running information knows. By route, both stations are required and must differ. If no direct train runs between them, the app says so and lists the trips with one change instead: a first train to a change stop, then a second train leaving that stop at least 5 minutes after the first arrives; each train of the trip is tapped and set up on its own, with its own two stops. If no trip with one change exists either, the app says so. Above every list, one sentence says that tapping a train sets up warnings for it, and each train carries a chevron. By number, if the number is not found, the app says so and saves nothing; it never guesses a near match. The commuter can save more than one usual train: each one is set up on its own, with its own stops, limit and days (R2 to R4). A number already saved is not saved twice: the app says so. | A train is chosen, not yet saved. |
| R2 | The commuter | Picks, on that route, the stop where they get on and the stop where they get off. | The app shows the scheduled departure from the first and arrival at the second, and saves the train with the two stops. | The get-off stop must come after the get-on stop on the route. If the commuter changes trains (for example at Mestre), the get-off stop is where they leave this train; the second train is unspecified. | The usual train is saved, with the commuter's two stops. |
| R3 | The commuter | Sets the delay, in minutes, that would change their plans. | The app saves it as the commuter's limit and confirms it with a success snackbar, green with a tick, above the tab bar: "Treno [number] salvato" and, in one sentence, what the limit means: "Ti mandiamo una notifica se il treno [number] ha almeno N minuti di ritardo o è cancellato." The snackbar goes away by itself after a few seconds (author's decision, 2026-12-18). | A limit is required to save the set-up. The field starts at 5 minutes, which the commuter can change (author's decision, 2026-11-25). The set-up asks for it with a question, "Da quanti minuti di ritardo vuoi ricevere un avviso?", so it is clear that the commuter is the one to choose (author's decision, 2026-12-17). The commuter picks the limit on a slider from 5 to 30 minutes, in steps of 5 (author's decision, 2026-11-30; to be tested with participants). Above the save button the set-up, also when a saved train is changed, says when a warning can arrive: "Ti avvisiamo appena Trenitalia segnala il ritardo: può succedere anche pochi minuti prima della partenza." (author's decision, 2026-12-17). [open] Whether a limit of zero (told of any delay) is allowed. | The limit is saved; the warning is active for this train. |
| R4 | The commuter | Chooses on which days they take the train. | The app saves the days. | The days are asked with a question, like the limit: "In quali giorni prendi questo treno?" (author's decision, 2026-12-18). The app offers only the days the train runs, none ticked; the commuter ticks the days they take it (author's decision, 2026-11-25). At least one day is required to save the set-up. | The days are saved. |
| R5 | The commuter | Removes a saved train. | The app asks for confirmation, then removes the train with its stops, limit and days, and says, in a snackbar that goes away by itself: "Treno N rimosso. Non riceverai più avvisi su di esso." | A usual train can matter only for a period (a job, a term), so it must be possible to stop following it. Nothing is removed without the confirmation. When the last train is removed, the app goes back to step 1. The remove button is always there, also on a day the train is late or cancelled: it removes the usual train, not the trip of that day. The train's warnings leave the page "Avvisi" with it (author's decision, 2026-12-17). | The train is no longer saved; no warning is sent for it. |
| R6 | The commuter | While buying a ticket for one train, on the screen where they choose the class and the offer, asks to get warnings about that train. | The app opens the set-up with the train already found (R1) and the get-on and get-off stops of the ticket already chosen (R2), showing their scheduled times. The commuter then sets the limit (R3) and the days (R4) and saves as usual. | The stops come from the ticket and the commuter can still change them; the route search ("Da", "A") holds the ticket's two stations too, so "Cambia treno" lists the trains between them (author's decisions, 2026-12-18). The limit starts at 5 minutes and no day is ticked, as in R3 and R4. A train already saved is not saved twice: the app says it is already saved (R1). Leaving the set-up without saving saves nothing. After saving, a button "Torna all'acquisto del biglietto" above the saved trains takes the commuter back to the offer screen of the same train, with the search as it was (author's decision, 2026-12-18); it is shown only when the set-up was opened from a ticket. | The train is saved with its stops, limit and days, as after R2 to R4. |
| R7 | The commuter | Taps "Modifica" on a saved train. | The app opens the set-up titled "Modifica gli avvisi del treno N", without the search, with the stops, the limit and the days as saved. The commuter changes what they want and saves; the app confirms with the sentence in R3. | The checks of R2 to R4 apply. The train keeps its place in the list. Leaving without saving changes nothing. | The train is saved with the new stops, limit and days. |

## States and data

- **Data from the commuter, for each saved train:** the train number, the get-on stop, the get-off stop, the limit in minutes, the days (R4).
- **Data from the operator's running information:** the train's route, its stops and scheduled times.
- **Data from the commuter's account with the operator:** the pass, when they have one: its two stations (R1).
- **States, for each train:** no train saved → train chosen (R1 by route, pass or number, or from a ticket being bought, R6) → train saved with stops (R2) → warning active (R3) → removed (R5), back to no train saved. A commuter with one train saved can start again from R1 to add another.

## What the commuter gets and does

1. **No train saved.** The app asks which train the commuter takes every day and offers three ways to find it: "Percorso" (chosen first), "Abbonamento" and "N. treno" (R1).
2. **Train found.** By route: the commuter picks the two stations and taps "Mostra i treni"; the app lists the direct trains between them, under the sentence "Tocca un treno per attivare i suoi avvisi." With no direct train, it says so and lists the trips with one change ("Cambio a Padova · 06:10 → 08:30"), each with its two trains to tap one at a time; with none at all, it says no train runs between them, not even with one change. By pass: the app shows the pass's two stations ("Il tuo abbonamento mensile: Bassano → Mestre") and lists the direct trains between them at once. Picking a train from either list opens it on a page of its own, with its route and the two stations already chosen, and the set-up goes on from step 3; "Cambia treno" goes back to the list (R1). By number: the app shows the route with its stops and times, or says "Nessun treno trovato con questo numero" and keeps the field open (R1).
3. **Stops chosen.** The app shows "Sali a A alle 06:xx e scendi a B alle 07:xx." with the scheduled times (R2).
4. **Limit set.** The slider shows 5 minutes; the commuter keeps it or moves it, in steps of 5, up to 30. The app confirms with the sentence in R3.
5. **Days chosen.** The commuter ticks the days they take the train, among the days it runs (R4).
6. **Set-up done.** The page "Treni salvati" shows the train as a card: "Regionale" and the number, with the remove button; the two stops with their scheduled times and the duration between them; the limit ("Avviso da 30 min di ritardo") and the days ("Ogni Lun, Mar"); "Modifica" (R7) and the train's state today ("Warned about my own train", R10). Tapping the stops and times opens the train ("Following my train stop by stop"). Above the cards a subtitle, in the size and colour of the body text, says what the page is for: "I treni che prendi di solito. Ti avvisiamo se sono in ritardo o cancellati." (author's decisions, 2026-12-17 and 2026-12-18). From now on it stays silent until the limit is passed or the train is cancelled (see "Warned about my own train").
7. **Another train.** At the bottom of the page, just above the tab bar and apart from the saved trains, the commuter taps "Ricevi avvisi su un altro treno" to add another usual train; the button looks like "Aggiungi un treno" on the home card (author's decision, 2026-12-18). The label names the warnings, so that it is not read as buying a ticket or as another way to make today's trip ("Another way to make the trip"). The set-up opens with the title "Ricevi avvisi su un altro treno abituale"; steps 1 to 6 run again for it. The saved trains are listed one after the other.
8. **From a ticket.** On the offer screen of the ticket purchase the commuter taps "Ricevi avvisi su questo treno". The set-up opens at step 3, with the train and the ticket's two stops already chosen; steps 4 to 6 follow; after saving, "Torna all'acquisto del biglietto" goes back to the offer (R6).
9. **Train removed.** From a train's summary the commuter removes it; after the confirmation the app says it is removed and lists the remaining trains, or goes back to step 1 (R5).

Appearance constraint: the card follows the "Treni seguiti" card of the Trenitalia app (screenshot of 2026-12-17); the limit, written in minutes, and the days are the only lines added to it.

## Example scenarios

1. **The office-day commuter.** Train number: unspecified. Route: from Bassano to Venezia via Mestre (the stops in between: unspecified). Get on: unspecified, a stop after Bassano. Get off: Mestre, where he changes. Departure: about six in the morning. Limit: 30 minutes. He finds the train by route, from his get-on stop to Mestre, and picks the one leaving at about six. Steps 1 to 6 run without an edge.
2. **The student on a pass.** Train number: unspecified. Route: through Vicenza (the train she follows passes Vicenza, arriving 13:08 and leaving 13:12). Get on and get off: unspecified, on her trip between Bassano and Padova. Limit: unspecified. She finds the train from her pass, or by its number, which she already uses on ViaggiaTreno. Steps 1 to 6.
3. **Number not found.** The commuter types a number the operator's running information does not know. Step 2 shows "Nessun treno trovato con questo numero"; nothing is saved.
4. **Two usual trains.** A commuter who takes one of two trains depending on her timetable (P4 in the concept's assumptions) saves the first, then adds the second (step 7). Train numbers, stops and limits: unspecified.
5. **No direct train.** By route, the commuter picks Bassano and Verona. Step 2 says no direct train runs between them and shows one trip with a change at Padova: 20811 from Bassano to Padova, then 2210 from Padova to Verona (train numbers from the prototype's mock data). The commuter taps the first train and sets it up, then adds the second (step 7).
6. **No train at all.** By route, the commuter picks two stations that no train links, not even with one change (in the prototype, Verona and Bassano). Step 2 says so; nothing is listed or saved.

## Acceptance criteria

- Given two stations linked by direct trains, when the commuter finds by route, then the app lists those trains by departure time, each with its number and its scheduled times at the two stations. (R1)
- Given a commuter with a pass, when they find by pass, then the app shows the pass's two stations and lists the direct trains between them without asking for anything else. (R1)
- Given a list of trains by route or by pass, when the commuter picks one, then the app shows its route with the two stations already chosen as the get-on and get-off stops. (R1, R2)
- Given a train picked from a list, when its page opens, then the search and the list are not shown and "Cambia treno" goes back to the same list. (R1)
- Given a missing station, or the same station twice, when the commuter asks for the trains, then the app lists nothing and says why. (R1, edge)
- Given two stations no direct train links, when the commuter finds by route, then the app says no direct train runs between them and lists the trips with one change, each second train leaving at least 5 minutes after the first arrives. (R1, edge)
- Given a trip with one change, when the commuter taps one of its trains, then the set-up opens for that train with its own get-on and get-off stops. (R1, R2)
- Given two stations no train links, not even with one change, when the commuter finds by route, then the app says so and saves nothing. (R1, edge)
- Given a list of trains, when it appears, then a sentence above it says that tapping a train sets up warnings for it. (R1)
- Given a train number the operator's running information knows, when the commuter enters it, then the app shows that train's route with its stops and scheduled times. (R1)
- Given a number the operator's running information does not know, when the commuter enters it, then the app says no train was found and saves nothing. (R1, edge)
- Given one usual train saved, when the commuter adds a second train with its own stops and limit, then both are saved, each with its own stops, limit and days. (R1)
- Given a train already saved, when the commuter enters its number again, then the app says it is already saved and does not save it twice. (R1, edge)
- Given a train's route, when the commuter picks a get-off stop that comes before the get-on stop, then the app does not save and says why. (R2, edge)
- Given a train with two stops chosen, when the commuter saves, then the app shows the scheduled departure and arrival times at those stops. (R2)
- Given no limit entered, when the commuter tries to finish the set-up, then the app does not activate the warning and asks for a limit. (R3, edge)
- Given a new set-up, when the limit field appears, then it shows 5 minutes and the commuter can change it. (R3)
- Given the limit slider, when the commuter moves it, then it stops only at 5, 10, 15, 20, 25 and 30 minutes. (R3)
- Given a train found, when the days appear, then only the days the train runs are offered and none is ticked. (R4)
- Given no day ticked, when the commuter tries to save, then the app does not save and asks for at least one day. (R4, edge)
- Given the set-up of a new train or of a saved one, when the limit and the days are shown, then the app says above the save button that a warning can arrive a few minutes before the departure. (R3)
- Given a saved train, when the commuter removes it and confirms, then the train is no longer listed, no warning is sent for it, and the app says it is removed. (R5)
- Given a saved train, when the commuter starts removing it and does not confirm, then nothing changes. (R5, edge)
- Given a saved train that is cancelled today, when its card is shown, then the remove button is there as on any other day. (R5, edge)
- Given a saved train with a warning, when the commuter removes it and confirms, then its warning is no longer on the page "Avvisi". (R5, edge)
- Given a ticket being bought for a train, when the commuter asks for warnings about that train, then the set-up opens with that train found and the ticket's get-on and get-off stops chosen, the limit at 5 minutes and no day ticked. (R6)
- Given a ticket being bought from A to B, when the set-up opens, then the route search shows A in "Da" and B in "A". (R6)
- Given a train saved from a ticket being bought, when the confirmation appears, then a button "Torna all'acquisto del biglietto" opens the offer screen of that train with the same search; a train saved from "Treni salvati" shows no such button. (R6)
- Given a ticket being bought for a train already saved, when the commuter asks for warnings about it, then the app says it is already saved and saves nothing twice. (R6, edge)
- Given a saved train with a limit of 30 minutes, when the commuter taps "Modifica", sets 10 minutes and saves, then the train is saved once, with a limit of 10 minutes, the same days and the same place in the list. (R7)
- Given a limit of N minutes, when the commuter saves it, then a green snackbar with a tick shows "Treno [number] salvato" and "Ti mandiamo una notifica se il treno [number] ha almeno N minuti di ritardo o è cancellato." (R3)

## Out of scope

- Saving a whole journey with its changes, or the second train after a change.
- Suggesting a train, a limit or a time to leave home.
- Trips with more than one change. A trip with one change is set up one train at a time, not as one journey.
- Buying the ticket itself (prices, payment) and passes: the purchase is the operator's existing flow; this part only takes the train and the two stops from it (R6).
- The departures board of a station ("Partenze" in Infomobilità): it is not part of the study (author's decision, 2026-12-17). Searching by route and by train number, the other two sections of Infomobilità, are ways to find a train to save (R1).
- Any warning: this part only saves. Warning is "Warned about my own train".

## Links to other parts of the app

- **Warned about my own train** reads the saved train, the two stops, the limit and the days.
- **Another way to make the trip** reads the get-on and get-off stops.
- **Following my train stop by stop** reads the saved train and the get-on stop.
- **Ticket purchase** (the operator's existing flow, Trenitalia references 13 to 18) is a second way into the set-up: it hands over the train and the two stops (R6).
- **The commuter's pass** (the operator's existing account) hands over its two stations (R1).
- **The home** shows the "Treni salvati" card ("Warned about my own train", R9). With no train saved, the card says "Aggiungi il treno che prendi ogni giorno" and its button "Aggiungi un treno" opens step 1; the saved trains are listed on the page "Treni salvati", which takes the place of Infomobilità in the bottom bar (author's decision, 2026-12-17).

# Part B · Traceability

## User stories

> **F1 · Own-train alert before leaving.** As the office-day commuter who changes trains at Mestre (P2), in the minutes before leaving home at about six in the morning, when his first train, coming from Bassano, may already have built up delay, I want to be told that my own train is late or cancelled, so that I can decide not to go to the station at all and look for another way.

Source: F1 · P2 Pt.2 [00:06:15].

> **F8 · Own train, stop by stop.** As the student who commutes from Bassano to Padova on a monthly pass (P3), before going to the station, when the Trenitalia app does not say whether her train is running, I want to follow my own train stop by stop in the operator's own channel, so that I know when it will reach my stop.

Source: F8 · P3 [00:13:55], [00:14:51].

Why they share this behaviour: both need the app to know which train is "my own train" before anything else can happen. F1 adds the limit (P2's "mezz'ora"); F8 adds naming the train by its number and "my stop". The concept carries this as concepts 41 (Saved usual train) and 3 (Delay threshold alert).

## References

| story | feature | HMW | touchpoints | key quotes | gaps |
|---|---|---|---|---|---|
| F1 | F1 · Own-train alert before leaving `[strong]` (`../04-Synthesis/2026-10-23-02-features-ai.md`) | #1 `[calibrated]` (`../05-Ideation/2026-10-26-01.1-how-might-we-ai.md`) | TP 10 ⚠C5, TP 11 (?), TP 44 | P2 Pt.2 [00:06:15] "se vedo che mezz'ora di ritardo, magari neanche vado in stazione" | Concept assumption "A commuter sets a threshold" and "There is one usual train to save" (`../05-Ideation/2026-10-26-05-concept-ai.md`) |
| F8 | F8 · Own train, stop by stop `[weak]` | #7 `[narrow]`, thin "so that" | TP 12, TP 14 | P3 [00:14:51] "puoi inserire il numero del tuo treno e ti dà aggiornamenti in tempo reale" | Open data check never done (`../01.3-Raw/2026-10-24-gaps-notes.md`, plan.md) |

## Rule trace

| rule | story | touchpoint | rests on | marks |
|---|---|---|---|---|
| R1 | F8, F1 | TP 12 | P3 [00:14:51] "puoi inserire il numero del tuo treno"; concept 41. By route and by pass: author's decision 2026-12-09, because only P3 names her train by its number (P3 note [00:16:12], ViaggiaTreno), while P3, P5 and P6 travel on a pass that covers two stations, not one train (P5 note [00:03:25], P6 note [00:03:29]) | `[weak]` no participant was asked how they would find their train |
| R2 | F8, F1 | TP 12, TP 10 | F8 "when it will reach my stop"; F1 "changes trains at Mestre"; concept 11 needs the trip's end to find another way | `[weak]` |
| R3 | F1 | TP 10 | P2 Pt.2 [00:06:15] "se vedo che mezz'ora di ritardo"; concept 3; "the commuter keeps their own threshold" (concept) | only P2 states a threshold |
| R4 | F1 | TP 10 | F1 "office-day commuter": the train is not taken every day; author's decision 2026-11-25 | `[weak]` |
| R5 | none | none | Author's decision 2026-11-25: a usual train matters only for a period of the commuter's life | no story asks for it |
| R6 | F8, F1 | TP 12 | Author's decision 2026-12-02, taken while adding the Trenitalia purchase flow to the prototype: the commuter names the train and the stops once, when buying, instead of typing the number again | `[weak]` no participant was asked |
| R7 | none | none | Author's decision 2026-12-17: "Modifica" is on the "Treni seguiti" card of the Trenitalia app, and a limit or the days can change | no story asks for it |

## Verifiability pass

| rule | how it fails | what is missing | what is uncheckable | severity |
|---|---|---|---|---|
| R1 | A commuter who ticks the same day for two trains is warned about both on that morning. | Whether that is wanted; the app allows it. | Nothing. | `[note]` |
| R1 | A commuter whose trip needs a change sets up two trains and gets two separate warnings; the warning about the first train does not say whether the change still works. | Whether to link the two trains of a trip. | Nothing. | `[fixable]` |
| R1 | A commuter who bought the pass on the website (P6) may not find it in the app. | Whether the operator's account links a pass bought on the website to the app. | Whether the operator's account holds it. | `[note]` |
| R2 | The commuter who changes at Mestre is never told about the second train. | The second leg is out of scope by choice; the rule says so. | Nothing. | `[note]` |
| R3 | A commuter without a number in mind (P6 calls ten minutes "not excessive", a judgement, not a limit) keeps the 5 minutes without choosing it, and is warned more often than they would want. | Whether 5 is a sensible start: no participant names it. | Nothing. | `[fixable]` |
| R4 | A commuter who forgets a day is not warned on that day. | Nothing: the summary lists the saved days. | Nothing. | `[note]` |
| R5 | A commuter who removes a train by mistake loses its limit and days. | An undo; the confirmation is the only guard. | Nothing. | `[note]` |
| R6 | A commuter who buys a ticket for a one-off trip turns on warnings for a train they do not take every day. | Whether to offer it on every purchase or only on trains bought more than once. | Nothing. | `[note]` |
| R7 | A commuter lowers the limit while the train is late today: a warning may be due at once. | Whether a changed limit applies to today's trip or from the next one. | In the prototype it applies at once. | `[note]` |

## Assumptions and open questions

- **More than one usual train can be saved** (author's decision, 2026-11-16). It answers the concept assumption "There is one usual train to save": P4 takes either of two trains depending on her timetable (concept, Assumptions). Test: ask each participant how many different trains they take in a week, to check whether two is enough or the list must be longer.
- **A commuter sets a threshold.** Only P2 states one. Test: ask P3, P5 and P6 at what delay they would change plans, and whether they would set it in advance.
- **Finding the train by route, by pass or by number** (R1, author's decision, 2026-12-09). Only P3 knows her train's number; nothing shows P2 or P6 do, so the route is offered first and the number last. Test: in the prototype test, see which way each participant picks first, and ask P2 and P6 how they name their train.
- **Trains in the list look tappable** (author's decision, 2026-12-09): a sentence above the list and a chevron on each train. Test: in the prototype test, see whether participants tap a train without being told.
- **[open] The list shows every direct train of the day.** Whether it should start from a time of day, as the ticket search does. Test: see whether participants scroll a long list or look for a time field.
- **Removing a saved train** (R5, author's decision, 2026-11-25) rests on no story. Test: ask participants whether their usual train changes with jobs, terms or timetables, and how often.
- **The sentence on when a warning arrives is read (R3).** It is a small grey note above the save button, and it speaks of the delay only, not of a cancellation. Test: in the next round, ask participants, before the warning, when they expect it and at what time they would leave home.
- **The remove button is understood on a cancelled train (R5).** In the first usability test P7 asked why a cancelled train can be deleted (00:15:11), when the warning and the saved train were on the same screen. They are now on two pages, "Avvisi" and "Treni salvati", and the author expects the doubt to be gone. The card still shows "Oggi: cancellato" under the button. Test: in the next round, ask what the button does on a day the train is cancelled.
- **Editing the set-up** has no rule: no story asks for it. Today the commuter removes the train and sets it up again. Test: whether the prototype needs editing at all.
- **The 5-minute default** (author's decision, 2026-11-25) departs from the earlier "no default value". It rests on no participant: P2's limit is 30 minutes. Test: in the prototype test, see whether participants change the 5 or keep it without reading it.
- **The limit goes from 5 to 30 minutes, in steps of 5** (author's decision, 2026-11-30), so that a large limit takes one gesture instead of many taps. It rests on no participant: P2's 30 minutes is the only limit stated, and it sits at the top of the range. Test: in the prototype test, see whether 30 is enough, whether anyone wants a value between two steps (for example 8 or 12), and whether the slider is easy to use on the phone.
- **Starting from the ticket** (R6, author's decision, 2026-12-02) rests on no participant: nobody was asked whether they would turn on warnings while buying. Test: in the prototype test, see whether participants notice "Ricevi avvisi su questo treno" on the offer screen, and whether they expect it before or after paying.
- **[open] choices:** R3 limit of zero; R1 time of day for the list.
