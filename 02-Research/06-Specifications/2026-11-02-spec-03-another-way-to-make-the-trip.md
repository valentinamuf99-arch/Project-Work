---
title: "Specification 03 · Another way to make the trip: the warning comes with the next workable way for the same trip, trains first"
date: 2026-11-02
activity: desk-research
source: "Concept document 05-Ideation/2026-10-26-05-concept-ai.md (concept 11, verdict dropped), user story F1 in 04-Synthesis/2026-10-23-03-user-stories-ai.md, with the features, touchpoints, How-Might-We and gaps notes; written on 2026-11-05 following 2026-11-02-specification-instructions.md; other modes, the meaning of 'next', the re-warning and the ticket button added on 2026-11-16 by the author's decision. Interview notes and transcripts not read. Edited on 2026-12-09: R4 "Buy ticket" shown as a quiet link, and no vehicle pictures, author's decisions taken while testing the prototype. Edited on 2026-12-10: the quoted interface sentences replaced with the Italian ones the prototype now uses, author's decision to have the whole prototype in Italian. Edited again on 2026-12-10: options folded under "Vedi alternative" in the warning card, author's decision. Edited again on 2026-12-10: every option in the same compact card, author's decision. Edited on 2026-12-16: the taxi shows an estimate of the travel time and a link to call one (R5), author's decision after the first usability test (05-Usability testing/2026-12-16-report-usability-test.md, finding 10). Edited on 2026-12-17: the warning card is on the page "Avvisi", and the notifications screen with the unfolded options is gone (spec 02, R7), author's decision. Edited again on 2026-12-17: every train or bus says whether the commuter's pass or ticket is valid on it (R6), and 'Acquista il biglietto' is shown only where a ticket must be bought (R4), author's decision after the first usability test (finding 6), with the Trenitalia rules read on the web the same day: https://www.trenitalia.com/it/treni_regionali/nuovo-biglietto-digitale-regionale.html and the regional conditions of carriage, part 6, valid from 24.11.2025. Edited again on 2026-12-17: the ways shown are the ones that can still be taken now (R1), and the ticket of a train has a time limit in the app, with the way of paying that still works after it (R7, story F6), author's decisions; Trenitalia pages read the same day: https://www.trenitalia.com/it/regionale/viaggiare-con-il-regionale.html and the TAP&TAP questions and answers, https://www.trenitalia.com/content/dam/trenitalia/allegati/regionale/tap-and-tap/FAQ-tap-and-tap_2026-12-09.pdf. Edited again on 2026-12-17: the ways say which trains run on the stretch of the line the reason names (R8), author's decision after the first usability test (finding 8). Edited again on 2026-12-17: the labels 'Parte prima', 'Arriva prima' and 'Prossima soluzione' removed from the ways, author's decision after the first usability test (findings 14 and 19)."
author: "Eugenia Valentina Muffolini"
channel: web
method: functional specification from the concept's reduced set, every rule traced to a story
tags: [train, bus, work-commute, long-delay, cancellation, deciding, alternative]
confidence: low
grade: tertiary
status: draft
related: [../plan.md, 2026-11-02-specification-instructions.md, ../05-Ideation/2026-10-26-05-concept-ai.md, ../05-Ideation/2026-10-26-04-prioritisation-ai.md, ../04-Synthesis/2026-10-23-03-user-stories-ai.md, ../04-Synthesis/2026-10-23-02-features-ai.md, ../04-Synthesis/2026-10-23-01.1-touchpoints-ai.md, ../05-Ideation/2026-10-26-01.1-how-might-we-ai.md, ../01.3-Raw/2026-10-24-gaps-notes.md, ../04-Synthesis/User Stories/2026-10-23-user-story-01-f01-own-train-alert-before-leaving.md, 2026-11-02-spec-01-my-train-and-my-limit.md, 2026-11-02-spec-02-warned-about-my-own-train.md]
---

# Part A · Specification

## Purpose

When the commuter is warned that their usual train is late beyond their limit or cancelled, the warning also shows the next way that still makes the same trip: trains first, then other means of transport such as a bus or a taxi. It gives the commuter something to weigh against waiting, without deciding for them, and a direct way to the ticket. It belongs to the own-train warning, on the same day, before boarding.

## Who it is for

An office-day commuter on an early train from the Bassano line who, if the train is very late, may not go to the station at all and look for another way instead.

## Behaviour

| rule | actor | action | response | conditions and edges | state changes |
|---|---|---|---|---|---|
| R1 | The app | Sends a warning about the saved train (at or beyond the limit, or cancelled). | The app looks for the next way that leaves the commuter's get-on stop and reaches the get-off stop, and shows it with its departure and arrival times and its own delay, if any. Trains come first, from the operator's running information; other means of transport (bus, replacement bus, taxi and the like) come after the trains. | "Next" has two readings, and the app shows both when they differ: the way with the earliest arrival at the get-off stop, and the way with the earliest departure that goes to the same get-off stop. When one way is both, it is shown once. No label says which is which: the trains are in order of departure, each written like the bus, "Treno 06:xx → [get-off stop] 07:xx", and the commuter compares the times (author's decision, 2026-12-17). If the saved train, even late, still arrives first, it is shown as the next way. Trains always come before other means of transport, whatever their times. A taxi has no timetable: it is shown as a way without departure and arrival times, with an estimate of the travel time from the get-on stop to the get-off stop (author's decision, 2026-12-16). The times of other means of transport, and the taxi's estimate, are made up for the prototype (author's decision, 2026-11-16), not read from an operator. The ways are looked for again as time passes: one that has left is taken away and the next one takes its place, without a new warning, so whoever opens the warning late never reads a train that has gone (author's decision, 2026-12-17). | An option is shown with the warning. |
| R2 | The app | Finds no train and no other means of transport that reaches the get-off stop on the same day. | The app says that no other way was found for this trip today. It never invents an option. | If no train is found but another means of transport is, the app says that no other train was found and shows the other way. | "No other way found" is shown. |
| R3 | The operator's running information | Changes the way shown after the warning: it is late by the commuter's limit or more, or cancelled. | The app sends another warning, unasked, with the new delay or the cancellation, and the next way found again under R1. | The limit is the one the commuter set for the saved train (see "My train and my limit", R3); the same limit applies to the way shown. A delay under the limit sends no new warning. Same day window as the own-train warning (see "Warned about my own train"). | A new warning has been sent; the option shown is updated. |
| R4 | The commuter | Taps "Acquista il biglietto" next to an option. | The app opens the ticket purchase screen for that option, with the get-on stop, the get-off stop and the departure already filled in. | Only on options that sell a ticket (train, bus), and only where the commuter must buy one: where their pass or ticket is valid there is nothing to buy (R6; author's decision, 2026-12-17). A taxi has no ticket link: it has its own link instead (R5). "Acquista il biglietto" is a quiet text link, not a coloured button: the warning is there to inform and to show the ways, not to sell (author's decision, 2026-12-09). | The ticket purchase screen is open. |
| R5 | The commuter | Taps "Chiama un taxi" under the taxi option. | The app starts a call to a taxi service near the get-on stop. | Only on the taxi option. "Chiama un taxi" is a quiet text link, like "Acquista il biglietto" (R4). [open] Which taxi service is called, and how the app knows it. In the prototype no call is made: a screen says that the call is not part of the prototype, as the ticket screen does for price and payment (author's decision, 2026-12-16). | A call is started (in the prototype, the screen is open). |
| R6 | The app | Shows a train or a bus among the ways. | The app says whether what the commuter holds, a pass or a single ticket for their train, is valid on it. Valid: a tick and "Vale il tuo abbonamento" or "Vale il tuo biglietto", with nothing to buy. Not valid: a warning triangle, the reason, and "Acquista il biglietto" (R4). | **Pass:** valid on every train between two stops of its route, not valid on the bus ("Il tuo abbonamento non vale"). On a trip outside its route the pass is not mentioned. **Single ticket, until the scheduled departure of its train:** on another train, "Puoi usare il tuo biglietto: cambia l'orario entro le [departure]" with "Cambia orario", a quiet text link that opens the change of the ticket. **Single ticket, after that departure:** valid as it is on the first train that leaves; on a later one, "Il tuo biglietto vale solo sul primo treno utile" and "Acquista il biglietto", also once the first has gone. It stays valid on the commuter's own late train, and it is not valid on the bus ("Il tuo biglietto non vale"). The sentences change by themselves when the departure time passes, without a new warning. A taxi has none. In the prototype the change of the ticket is not made: a screen says so (author's decision, 2026-12-17). | The change of the ticket is open, if tapped. |
| R7 | The app | Shows a train whose ticket the commuter must buy (R6). | Next to "Acquista il biglietto" the app says until when it sells that ticket: "entro le [time]", five minutes before the scheduled departure. After that minute the link is gone and the app says "L'app non vende più questo biglietto" and "Paga con la carta ai lettori in stazione, alla partenza e all'arrivo". | The limit counts from the scheduled departure, also when that train is late. The sentences change by themselves, without a new warning. Not for a train on which the pass or the ticket is valid, and not for the bus: no rule was found for it (author's decision, 2026-12-17). | None. |
| R8 | The app | Shows the ways under a warning whose reason names a stretch of the line, such as a broken signal or works between two stations. | Above the ways the app says which of the trains shown run on that stretch too: "Anche questi treni passano tra [station] e [station]. Per ora Trenitalia non segnala ritardi." With one train only: "Anche il treno delle [departure] passa tra [station] e [station]. Per ora Trenitalia non segnala un suo ritardo." | Facts only: the app never says that those trains may be late too ("Why it is late", R1). When one of them is already late, the second sentence is left out, because the minutes are next to its times. The commuter's own train does not count, nor do buses and taxis. Nothing is said when the reason is about the train itself, or names no stretch, or is not known yet (author's decision, 2026-12-17). | None. |

## States and data

- **Data read:** the get-on and get-off stops and the limit (from "My train and my limit"); the pass and its route, or the single ticket and the scheduled departure of its train; trains between the two stops, their times, delays and cancellations (from the operator's running information); other means of transport between the two stops (times, and the taxi's travel time estimate, made up for the prototype).
- **States:** no option (no warning yet) → option shown (R1) or no other way found (R2) → option updated with a new warning (R3). From an option shown: ticket purchase screen open (R4), a call to a taxi started (R5), or the change of the ticket open (R6).

## What the commuter gets and does

1. **Warning with an option.** Under the warning: "Treno 06:xx → [get-off stop] 07:xx". If that train is late too, its delay follows on the same line. Under the line, whether the commuter's pass or ticket is valid on it, and a link only if there is something to do: "Cambia orario" or "Acquista il biglietto" (R6).
2. **Warning, first to leave and first to arrive differ.** Two lines, in order of departure, each with its times and its own line on the pass or ticket (R6).
3. **Warning, the late train still arrives first.** "Il tuo treno → [get-off stop] 07:xx", with its delay. The commuter sees that waiting is still the quickest.
4. **Warning, other means of transport.** After the trains: "Bus 06:xx → [get-off stop] 07:xx" with "Il tuo abbonamento non vale" or "Il tuo biglietto non vale" and "Acquista il biglietto" (R6); "Taxi · circa N min → [get-off stop]", without departure and arrival times, with "Chiama un taxi" instead of "Acquista il biglietto" (R5).
5. **Warning, no train found.** "Nessun altro treno trovato per questo viaggio oggi", followed by the other ways, if any.
6. **Warning, nothing found.** "Nessun'altra soluzione trovata per questo viaggio oggi."
7. **The option changes.** The shown way becomes late by the limit or more, or is cancelled: a new warning arrives, with the updated next way (R3).
8. The commuter can read the option, close it, or tap its link (R4, R5, R6). The app takes no other action for them.

Appearance constraint: in the warning card the options stay folded under "Vedi alternative", so the card keeps only the main facts; the commuter taps it to unfold them, and they stay open when a new warning arrives (author's decision, 2026-12-10). Every option, train, bus or taxi, has the same compact card, with little space around it (author's decision, 2026-12-10). Each option fits on one line under the warning, arrival time included, with "Acquista il biglietto" as a link under it. Trains are listed above other means of transport. No option carries a picture of the vehicle: a bus or a taxi has none, so trains get none either (author's decision, 2026-12-09).

## Example scenarios

1. **Cancelled early train.** Saved train from the Bassano line, get off at Mestre, about 06:00. Cancelled. The next train between the same stops leaves unspecified minutes later; the app shows it with its arrival at Mestre and the "Acquista il biglietto" link (step 1).
2. **Late, but still first.** Saved train 30 minutes late. The next train leaves later and arrives after it. The app shows the saved train as the next way (step 3).
3. **Leaves first, arrives later.** A regional train leaves first but stops everywhere; a faster one leaves after and arrives first at Mestre. The app shows both (step 2). Times: unspecified.
4. **No train, a bus.** The operator's running information gives no other train between the two stops that day; a bus reaches the get-off stop. The app says no other train was found and shows the bus (step 5). Times: unspecified.
5. **The next train is cancelled too.** After the warning, the train shown is cancelled. A new warning arrives with the next way found again (step 7).
6. **Nothing found.** No train and no other means of transport between the two stops that day. The app says so (step 6).

## Acceptance criteria

- Given a warning about the saved train, when another train between the same two stops arrives earlier, then the app shows that train with departure and arrival times. (R1)
- Given a warning, when the way that leaves first and the way that arrives first are different, then the app shows both. (R1, edge)
- Given a warning, when the saved train still arrives first, then the app shows the saved train as the next way. (R1, edge)
- Given a next way that is itself late, when it is shown, then its delay is shown too. (R1, edge)
- Given trains and other means of transport both found, when they are shown, then the trains come first. (R1)
- Given a taxi as an option, when it is shown, then it has an estimate of the travel time, no departure and arrival times, and "Chiama un taxi" instead of "Acquista il biglietto". (R1, R4, R5, edge)
- Given a warning, when no train reaches the get-off stop that day but a bus does, then the app says no other train was found and shows the bus. (R2, edge)
- Given a warning, when no way at all reaches the get-off stop that day, then the app says no other way was found. (R2)
- Given a way shown, when it becomes late by the commuter's limit or more, or is cancelled, then the app sends a new warning with the next way found again. (R3)
- Given a way shown, when its delay changes but stays under the limit, then the app sends no new warning. (R3, edge)
- Given a train or bus option, when the commuter taps "Acquista il biglietto", then the ticket purchase screen opens with the two stops and the departure filled in. (R4)
- Given the taxi option, when the commuter taps "Chiama un taxi", then a call to a taxi service near the get-on stop starts; in the prototype, a screen says the call is not part of the prototype. (R5)
- Given a pass for Bassano to Mestre, when another train between the two is shown, then it says "Vale il tuo abbonamento" and has nothing to buy. (R4, R6)
- Given a pass or a single ticket, when a bus is shown, then it says that the pass or the ticket is not valid and has "Acquista il biglietto". (R6)
- Given a single ticket for the 06:02, when another train is shown before 06:02, then it says that the ticket can be used by changing its time by 06:02 and has "Cambia orario". (R6)
- Given a single ticket for the 06:02, when 06:02 has passed, then the first train that leaves says "Vale il tuo biglietto", and a later one says that the ticket is valid only on the first train and has "Acquista il biglietto". (R6, edge)
- Given the ways unfolded, when 06:02 passes, then the sentences change, the ways stay unfolded and no new warning is sent. (R6, edge)
- Given a trip outside the route of the pass, when the ways are shown, then the pass is not mentioned. (R6, edge)
- Given a way shown, when it leaves, then it is taken away, the next one takes its place if there is one, and no new warning is sent. (R1, edge)
- Given a train at 06:32 whose ticket must be bought, when it is shown at or before 06:27, then "entro le 06:27" is next to "Acquista il biglietto". (R7)
- Given the same train, when it is 06:28 or later, then there is no "Acquista il biglietto", and the app says that it no longer sells the ticket and that the card readers in the station can be used. (R7)
- Given the same train running late, when it is 06:28, then the app has stopped selling its ticket all the same. (R7, edge)
- Given a broken signal between Bassano and Castelfranco, when two other trains on that stretch are shown and neither is late, then the app says above the ways that they run there too and that no delay is given for now. (R8)
- Given the same signal, when only one other train is shown, then the sentence names that train by its departure. (R8, edge)
- Given the same signal, when one of the trains shown is late, then the app does not say that no delay is given. (R8, edge)
- Given a saved train that is itself broken, or a reason not known yet, when the ways are shown, then no such sentence is there. (R8, edge)
- Given any option, when it is shown, then the app does not say whether to take it. (R1)
- Given a warning card on the page "Avvisi", when it is shown, then the options are folded under "Vedi alternative" and unfold on a tap. (R1)
- Given an option that sells a ticket, when it is shown, then "Acquista il biglietto" is a text link, less prominent than the warning and the option, and no option shows a vehicle picture. (R4)

## Out of scope

- Recommending options or saying whether to go. Listing trains before other means of transport is an order by type, not a recommendation.
- Lifts and car sharing.
- Ways after a change of train (the second leg).
- The ticket purchase screen and the purchase itself (price, payment, the ticket): this part only opens the screen.
- The taxi call itself and the taxi booking: this part only starts the call (R5).
- The change of the ticket itself: this part only opens it (R6).
- The price of the ticket to buy, and any refund of the one not used.

## Links to other parts of the app

- **Warned about my own train** triggers this part and shows its result under the warning; R3 follows its re-warning pattern.
- **My train and my limit** gives the two stops and the limit used in R3.
- **Ticket purchase** (out of scope) is opened by R4.

# Part B · Traceability

## User stories

> **F1 · Own-train alert before leaving.** As the office-day commuter who changes trains at Mestre (P2), in the minutes before leaving home at about six in the morning, when his first train, coming from Bassano, may already have built up delay, I want to be told that my own train is late or cancelled, so that I can decide not to go to the station at all and look for another way.

Source: F1 · P2 Pt.2 [00:06:15].

> **F15 · Is my ticket valid on it?** As the student who commutes from Bassano to Padova on a monthly pass (P3), on a strike day, about to board the replacement bus and having to ask the conductors whether her pass is valid on it, I want to be told whether my pass is valid on the replacement bus, so that I am not caught buying an extra ticket for a route my pass already covers.

Source: F15 · P3 [00:12:45]. Added on 2026-12-17 for R6 (author's decision): the story is about the bus, the usability test asks the same of the trains.

> **F6 · Last-minute purchase path.** As the student who drives to Rovigo station and takes the train to Padova (P5), in the last minutes before her train leaves, buying a single ticket in the app, I want to be told before I try that the app will no longer sell it and which way of paying still works, so that I can still pay for this train without having to go to the counter.

Source: F6 · P5 [00:04:39], [00:05:43]. Added on 2026-12-17 for R7 (author's decision), only for the trains shown under a warning.

The behaviour comes from F1's "so that" ("look for another way"), carried by concept 11 with its verdict dropped by the author. No feature in the reduced set supplies the way itself (concept, "Evidence for the next workable way"). Other means of transport, the two readings of "next", the re-warning and the ticket button are the author's decision (2026-11-16).

## References

| story | feature | HMW | touchpoints | key quotes | gaps |
|---|---|---|---|---|---|
| F1 | F1 · Own-train alert before leaving `[strong]` (`../04-Synthesis/2026-10-23-02-features-ai.md`) | #1 `[calibrated]`: "threshold or alternative-suggesting concepts all answer it" (`../05-Ideation/2026-10-26-01.1-how-might-we-ai.md`) | TP 10 ⚠C5 | P2 Pt.2 [00:06:15] "o cerco un modo alternativo"; P2 Pt.2.1 [00:07:50] "manca la soluzione alternativa proposta"; P6 [00:11:17] "mi sarei attivata in anticipo con eventuali altre soluzioni magari." Counter-evidence: P2 Pt.2.1 [00:01:34] "non c'è un'alternativa, io so che non c'è un'alternativa e di conseguenza non la cerco" | Concept assumption "There is a workable other way to show" (`../05-Ideation/2026-10-26-05-concept-ai.md`) |
| F15 | F15 · Is my ticket valid on it? `[strong]` (`../04-Synthesis/2026-10-23-02-features-ai.md`) | #14 `[narrow]` (`../05-Ideation/2026-10-26-01.1-how-might-we-ai.md`) | TP 50, TP 48 | P3 [00:12:45] "l'autobus non consentiva l'utilizzo dell'abbonamento, quindi ho dovuto fare un biglietto in più"; P2 Pt.2.1 [00:07:50] "Non è chiaro subito se con lo stesso biglietto puoi prendere magari quello dopo"; P7, usability test (00:08:48) "se il mio biglietto vale anche per il treno che mi offrono alle 6 e 20 prendo il treno alle 6 e 20" | The value comes from an observation, not from a stated outcome (How-Might-We note, F15) |
| F6 | F6 · Last-minute purchase path `[strong]` (`../04-Synthesis/2026-10-23-02-features-ai.md`) | #6 `[calibrated]` (`../05-Ideation/2026-10-26-01.1-how-might-we-ai.md`) | TP 7, TP 8, TP 9 | P5 [00:04:39] "tu non puoi fare il biglietto perché dicono che il treno è in partenza imminente"; P5 [00:05:12] "provo a fare tap and tap"; P2 Pt.2.1 [00:07:50] "non è più possibile acquistare un biglietto dall'applicazione se è antecedente ai 5 minuti dal prossimo treno" | Not looked for |

## Rule trace

| rule | story | touchpoint | rests on | marks |
|---|---|---|---|---|
| R1 | F1 | TP 10 | P2 Pt.2 [00:06:15] "o cerco un modo alternativo"; P2 Pt.2.1 [00:07:50]; concept 11 "the next workable way"; other means of transport, trains first, and the two readings of "next": author's decision | concept 11 `[thin]`: no feature in the set behind it; other modes and "first to leave" not in the sources; other modes' times made up |
| R2 | F1 | TP 10 | P2 Pt.2.1 [00:01:34] "non c'è un'alternativa" (counter-evidence, kept as the edge) | |
| R3 | F1 | TP 10 | Edge from TP 44 (the word changes late); limit from "My train and my limit" R3; re-warning: author's decision | not in the sources |
| R4 | F1 | TP 10 | Author's decision; shown as a link on 2026-12-09 so that the purpose of the warning stays informing | not in the sources |
| R5 | F1 | TP 10 | Usability test report of 2026-12-16, finding 10 (browser agent, T2.05: ""Taxi" with no action"); author's decision, 2026-12-16 | found by the browser agent only, not by a participant; the estimate is made up |
| R6 | F15 | TP 50, TP 48 | Usability test report of 2026-12-16, finding 6 (P7, 00:08:48); P3 [00:12:45]; P2 Pt.2.1 [00:07:50]; Trenitalia's page on the digital regional ticket and conditions of carriage, 6.2.1 (change of time until the scheduled departure, first useful train after it), read on 2026-12-17; wording: author's decision | buses, cancelled trains and the second useful train are not in Trenitalia's text: see the assumptions |
| R7 | F6 | TP 7, TP 8, TP 9 | P5 [00:04:39], [00:05:12], [00:05:43]; P2 Pt.2.1 [00:07:50], [00:09:10]; Trenitalia: the digital regional ticket is sold until five minutes before the scheduled departure, and the TAP&TAP readers need one tap at departure and one at arrival; wording: author's decision | not a finding of the usability test; nothing found for buses |
| R8 | F1 | TP 10 | Usability test report of 2026-12-16, finding 8 (browser agent, T2.06: "the screen does not say whether the alternatives are affected"); wording: author's decision | found by the browser agent only, which adds "It does not change my choice"; P7 read the reason and went on |

## Verifiability pass

| rule | how it fails | what is missing | what is uncheckable | severity |
|---|---|---|---|---|
| R1 | P2 knows his route has no alternative (Pt.2.1 [00:01:34]); the option adds nothing for him on the usual route, which is the only route this app saves. | Whether the option is worth showing on a familiar route. That is an idea question, not a writing one: noted, not attacked. | Nothing. | `[note]` |
| R1 | The bus times are made up, so the prototype cannot show whether a bus really makes the trip. | Nothing: made up by choice for the prototype. | Nothing. | `[note]` |
| R1 | P2's own "other way" includes asking someone ("chiedo a qualcuno"); lifts are out of scope. | Nothing: excluded by choice. | Nothing. | `[note]` |
| R2 | None within the rule. | | | `[note]` |
| R3 | The commuter has already bought a ticket for the way that is then cancelled. | What happens to that ticket: outside this part. | Nothing. | `[note]` |
| R4 | The purchase screen is out of scope, so "filled in" is checked only as far as the screen opening. | Nothing: out of scope by choice. | What happens on the purchase screen. | `[note]` |
| R5 | No taxi service is named, so the call has no number. | Which service is called. | Whether a call is what the commuter wants from a warning, rather than a booking app. | `[open]` |
| R6 | The app says "Vale il tuo biglietto" and the conductor does not agree. | The operator's rule for a cancelled train, for the second useful train and for buses. | Nothing: the operator can answer. | `[open]` |
| R6 | The commuter holds neither a pass nor a ticket yet. | What the ways say then. The prototype always gives one of the two. | Nothing. | `[fixable]` |
| R1, R3 | A train that takes the place of one that has left is then cancelled: it leaves the list, but no new warning is sent, because R3 follows only the ways found when the last warning was sent. | Whether R3 also follows the ways that come in later. | Nothing. | `[fixable]` |
| R7 | The commuter opens "Acquista il biglietto" one minute before the limit and the time runs out on the purchase screen. | What the purchase screen does then: out of scope. | Nothing. | `[note]` |
| R8 | The operator gives the reason as a text only, and the app cannot tell the stretch of the line from it. The sentence never shows. | The stretch as a separate piece of data. | Nothing. | `[open]` |

## Assumptions and open questions

- **There is a workable other way to show.** No feature in the set produces it, and P2 says that on his own route there is none (Pt.2.1 [00:01:34]); he misses a proposed alternative only in a place he does not know (Pt.2.1 [00:07:50]). Test: ask P2 what he actually did on the last morning the first train was late.
- **The operator's running information covers the other trains.** The open-data check was never done.
- **Other means of transport: times made up.** For the prototype the bus times are invented, not read from an operator (author's decision, 2026-11-16). A real product would need the bus operators' data, not checked.
- **Showing both the first to leave and the first to arrive helps rather than confuses.** Author's decision. In the first usability test P7 took the first to leave, labelled "Parte prima", which arrived after the late train (07:40 against 07:33); the labels were removed on 2026-12-17. The expected arrival of the commuter's own late train is still not shown next to the ways, so the comparison is left to them. Test: show P2 and P6 the two lines and ask which one they would act on.
- **The commuter wants to buy the ticket from the warning.** Author's decision; P3 travels on a monthly pass and would not need it. Test: ask P2 and P6 how they bought a ticket the last time they took a different train.
- **A taxi with an estimate and a call is worth showing.** Author's decision after the first usability test (2026-12-16), where only the browser agent noticed the taxi. Test: in the next round, note whether participants look at the taxi and whether they tap "Chiama un taxi".
- **The rules for the single ticket hold also when the train is cancelled (R6).** Trenitalia's text speaks of the scheduled departure and of the first useful train, not of cancellations. Test: ask Trenitalia's customer service.
- **The single ticket is not valid on the second useful train (R6).** Deduced from "primo treno utile", not stated. Test: the same question to customer service.
- **Neither the pass nor the ticket is valid on the bus (R6).** For the pass it rests on P3's experience on one strike day; for the ticket nothing was found. A replacement bus may follow other rules. Test: the same question.
- **The pass is valid on every regional train of its route (R6).** Not checked on Trenitalia's text. Test: ask P3 which trains she takes with it.
- **The app knows what the commuter holds (R6).** True only for a pass or a ticket bought in the app.
- **The wording is understood (R6).** Test: in the next round, tell participants whether they have a pass or a ticket before the task, then ask what they would have to pay on each way.
- **The card readers work in every station of the commuter's trip (R7).** Trenitalia lists Bassano del Grappa, Castelfranco Veneto, Padova and Venezia Mestre among the stations with TAP&TAP, and leaves out a few stops of Veneto. Outside Veneto it must be checked again.
- **A ticket can be changed to a train that leaves within five minutes (R6, R7).** Trenitalia gives the limit for the change as the departure of the train on the ticket, and says nothing on the new train. Test: ask Trenitalia's customer service.
- **The operator gives the stretch of the line a fault is on (R8).** In the prototype it is written by hand next to the reason. Whether Trenitalia's running information has it in a form an app can read was not checked. Test: the open-data check.
- **Knowing that the other trains run on the same stretch helps to choose (R8).** It may only worry. Test: in the next round, note whether participants read the sentence, and whether it changes the way they pick.
- **[open] choices:** which taxi service "Chiama un taxi" calls (R5).
