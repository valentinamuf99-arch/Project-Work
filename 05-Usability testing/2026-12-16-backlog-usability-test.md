---
title: "Usability testing · Backlog from the first round's test report: one ticket per finding, NOW or LATER, and the specifications to update"
date: 2026-12-16
activity: plan
source: "The test report of 2026-12-16 (22 findings), specifications 01 to 05 and the prototype's components, turned into tickets following the course's backlog prompt (Lesson 12). T-23 was added on 2026-12-17 from the interviews, not from the test. Written by AI on the author's request; efforts are AI estimates, to be checked by the author"
author: "Eugenia Valentina Muffolini"
channel: web
method: backlog, one ticket per finding, sorted by severity then effort
tags: [train, warning, noticing, understanding, deciding, alternative, cancellation]
confidence: medium
grade: tertiary
status: draft
related: [2026-12-16-report-usability-test.md, 2026-12-10-plan-usability-test-script.md, ../02-Research/06-Specifications/2026-11-02-spec-01-my-train-and-my-limit.md, ../02-Research/06-Specifications/2026-11-02-spec-02-warned-about-my-own-train.md, ../02-Research/06-Specifications/2026-11-02-spec-03-another-way-to-make-the-trip.md, ../02-Research/06-Specifications/2026-11-02-spec-04-following-my-train-stop-by-stop.md, ../02-Research/06-Specifications/2026-11-02-spec-05-why-it-is-late.md]
---

# Usability testing · Backlog from the first round

One ticket per finding of `2026-12-16-report-usability-test.md`; the ticket ID carries the finding number (T-13 is finding #13). Evidence, severity and where are copied from the report.

Rules of the prompt:

- **NOW** = BLOCKS a task **and** effort S or M. Everything else is **LATER**.
- Order: severity first (BLOCKS, SLOWS, DETAIL), then effort (S, M, L).
- Effort: **S** a label, a line of text or one behaviour in one component; **M** a change across a component and its data or a specification rule; **L** a change of the idea or of the flow, across several components and specifications. Efforts are estimates.

Only one finding BLOCKS a task (T-13), and it is parked: its cause is not identifiable from the evidence, so there is nothing to fix; it was most likely a slip of the prototype during the live session (author's decision, 2026-12-16). No ticket is NOW. The designer's priority of 2026-12-16 (findings 1 to 10) does not change the cycle under these rules; it is marked in the last column so that it can be used when LATER tickets are picked.

## Tickets

| ID | title | evidence (quote or log line) | where (file, component, spec section) | severity | effort | cycle | designer's priority |
|---|---|---|---|---|---|---|---|
| T-13 | Find why P7 needed to be sent to Infomobilità | "aspetta perché forse non funziona tutto è Allora Prova ad andare su infomobilità" (00:13:49), speakers not separated | not identifiable from the evidence (the push banner, `mt-push.js`, opens Infomobilità; spec 02, R7) | BLOCKS | M | LATER: parked, not workable (author's decision, 2026-12-16): the cause is not in the evidence, most likely a slip of the prototype during the live session; to watch in the next round | |
| T-04 | "Aggiungi un altro treno" reads as buying another ticket | "aggiungi un altro treno e vedi alternative anche qui mi sembra un doppione" (00:17:18); "aggiungi un altro treno vuol dire che se io compro il treno per andare a Milano e poi dopo però da Milano devo prenderne un altro" (00:20:39) | `mt-my-trains.js`, label `addTrain` in `texts.json`; spec 01, step 7 | SLOWS | S | LATER: fixed on 2026-12-16 (branch `fix/T-04`), to check in the next round | yes |
| T-02 | Show the cancellation on the saved train, not only on the warning card | "io qua vorrei vedere subito che è il treno cancellato non vorrei dover schiacciare mostra il treno" (00:15:11); agent T3.06: "Expanded the "I miei treni" card below (out of view): "Cancellato."" | `mt-train-summary.js`, `mt-train-status.js`; spec 01, step 6; spec 04, R4 | SLOWS | M | LATER: fixed on 2026-12-17 (branch `fix/T-01`): state of today on the saved train, to check in the next round | yes |
| T-05 | "Vedi dove si trova il treno" moves the page and the commuter loses her place | "ah perché sono andata in su sono andata giù non sono no ho cambiato schermata" (00:08:48); "il fatto di poter tornare indietro e vedere che percorso ho fatto mi torna utile" (00:08:48); agent T2.08: "Tapped "Vedi dove si trova il treno". Nothing visible changed at the top of the screen" | "Vedi dove si trova il treno" in `mt-warnings.js`, opening `mt-train-status.js`; spec 02, R3 and R8; spec 04, R1 | SLOWS | M | LATER: fixed on 2026-12-17 (branch `fix/T-05`): the train unfolds inside the warning, to check in the next round | yes |
| T-14 | "Parte prima" led to an option that arrives after the late train | "prendo il treno alle 6 e 20 e quindi esco comunque di casa" (00:08:48); agent T2.06: "The 06:20 "Parte prima" arrives 07:40, later than everything else, so "prima" is misleading to me" | options in `mt-warnings.js`; spec 03, R1 and step 2 | SLOWS | M | LATER: fixed on 2026-12-17 (branch `fix/T-14`): the labels are gone, every way is written the same; the expected arrival of the late train is still not next to the ways; to check in the next round | |
| T-01 | The saved train is read as the train of that day, not as the train the commuter is warned about | "quello sotto è il treno che si è cancellato immagino" (00:15:11) | `mt-train-summary.js` in `mt-my-trains.js`; spec 01, step 6; spec 02, R8 | SLOWS | L | LATER: fixed on 2026-12-17 (branch `fix/T-01`): "Treni salvati" has only the saved trains, the warnings are on the page "Avvisi" opened from the bell; to check in the next round | yes |
| T-11 | The function is looked for in the ticket search, not in the "I miei treni" card | "stazione di partenza mi ha detto che è Bassano Mestre Bassano è la partenza e Mestre è l'arrivo" (00:02:26) | `mt-buy.js` and `mt-today.js` on the home; spec 02, R9 | SLOWS | L | LATER: closed on 2026-12-17 without a change (author's decision): the ticket search is a right way in, since its offer has "Ricevi avvisi su questo treno" | |
| T-03 | A cancelled train can be deleted, and the commuter does not see why | "non ho capito nemmeno perché c'è la possibilità di cestinarlo perché nel senso se è cancellato che cestino" (00:15:11) | remove button in `mt-train-summary.js`; spec 01, R5 | DETAIL | S | LATER: closed on 2026-12-17 without a change of its own (author's decision): the warning and the saved train were on the same screen, and since T-01 they are on two pages; to check in the next round | yes |
| T-09 | "Vedi dove si trova il treno" is offered for a cancelled train | agent T3.06: "The button label promises a location that a cancelled train does not have." | `mt-warnings.js`, `mt-train-status.js`; spec 02, R3; spec 04, R4 | DETAIL | S | LATER: fixed on 2026-12-17 (branch `fix/T-05`): not offered when the whole run is cancelled | yes |
| T-10 | The taxi has no action and no times | agent T2.05: ""Taxi" with no action" | options in `mt-warnings.js`; spec 03, R1 and R4 (as specified) | DETAIL | S | LATER: fixed on 2026-12-17 (branch `fix/T-10`): "Taxi · circa 60 min" and "Chiama un taxi"; the 60 minutes are made up, to check in the next round | yes |
| T-12 | The ticket search accepts a date in the past | "certo che il fatto che io possa selezionare il 30 di novembre perché posso selezionare le robe del passato" (00:02:26) | `mt-buy.js`; no specification covers the ticket search | DETAIL | S | LATER: closed on 2026-12-17 without a change (author's decision): the ticket search is not part of the study | |
| T-15 | At the slider the commuter is not sure she is the one to choose | "qual è il ritardo che cambierebbe i miei piani in minuti? lo scelgo io?" (00:04:06) | slider in `mt-train-setup.js`; spec 01, R3 | DETAIL | S | LATER | |
| T-16 | The sentence under the saved train is not remembered | "io adesso non mi ricordo più cosa ha scritto un avviso generico non so che avviso sia" (00:05:07) | confirmation in `mt-my-trains.js`; spec 01, R3 | DETAIL | S | LATER | |
| T-18 | The set-up block opens below the visible screen | agent T1.06: "On the screenshot the viewport stayed at the top: the new block is only a thin strip above the bottom bar" | `mt-train-setup.js`; spec 01, steps 2 to 5 | DETAIL | S | LATER: closed on 2026-12-17 without a change: not reproduced, the page scrolls to the slider when a train is tapped | |
| T-20 | The found train reads "→ Venezia 07:10" after a search to Mestre | agent T1.06: ""✓ Treno 20701 trovato Bassano 06:02 → Venezia 07:10"" | `mt-train-setup.js`; spec 01, R1 (the route shows the train's destination) | DETAIL | S | LATER: closed on 2026-12-17 without a change (author's decision): Venezia is where the train ends, and "scendi a Mestre" is said just below | |
| T-21 | The bottom menu bar sits in the middle of the screen after saving | agent T1.09: "the bottom menu bar sits in the middle of the screen with an empty white area under it" | `mt-tab-bar.js`; no specification | DETAIL | S | LATER | |
| T-22 | The ticket screen is missing from the accessibility snapshot | agent T2.07: "this dialog did not appear in the accessibility snapshot at all, only in the screenshot" | `mt-ticket.js`; spec 03, R4 | DETAIL | S | LATER: postponed on 2026-12-17 to the work on accessibility (author's decision) | |
| T-06 | The other ways do not say whether the commuter's ticket is valid on them | "se il mio biglietto vale anche per il treno che mi offrono alle 6 e 20 prendo il treno alle 6 e 20" (00:08:48) | options under "Vedi alternative" in `mt-warnings.js`; spec 03, R1 | DETAIL | M | LATER: fixed on 2026-12-17 (branch `fix/T-06`): each train and bus says whether the pass or the ticket is valid; tell participants which one they have in the next round | yes |
| T-23 | The app does not say that it stops selling a train's ticket five minutes before departure | not from this test: interviews, P5 [00:04:39] "tu non puoi fare il biglietto perché dicono che il treno è in partenza imminente"; P2 Pt.2.1 [00:07:50]; feature F6, raised by the author while working on T-06 | options in `mt-warnings.js`; spec 03, R4 | DETAIL | M | LATER: fixed on 2026-12-17 (branch `fix/T-23`): "entro le 06:27", then the card readers in the station; ways that have left are taken away; to check in the next round | |
| T-07 | The warning can arrive after the commuter has left home, and the set-up does not say how early it arrives | "però se arriva alle 5.50 tiro una bestemmia perché sono già in giro e vado comunque in stazione e aspetto al freddo" (00:07:47); agent, task 1 problems: "No setting for when to be warned (e.g. before leaving home)" | `mt-push.js`; spec 02, R1 | DETAIL | M | LATER: fixed in part on 2026-12-17 (branch `fix/T-07`): the set-up says that a warning can arrive a few minutes before the departure; the warning itself cannot arrive before the operator gives the delay; to check in the next round | yes |
| T-08 | The other ways do not say whether the same fault hits them | agent T2.06: "the screen does not say whether the alternatives are affected" | options in `mt-warnings.js`; spec 03, R1 | DETAIL | M | LATER: fixed on 2026-12-17 (branch `fix/T-08`): a sentence above the ways says which trains run on the same stretch of the line, and whether a delay is given for them; to check in the next round | yes |
| T-19 | "Parte prima" and "Arriva prima" have nothing to compare with when the train is cancelled | agent T3.05: "Here "Parte prima" / "Arriva prima" have nothing to compare with (my train is cancelled), so the labels read oddly" | options in `mt-warnings.js`; spec 03, step 2 | DETAIL | M | LATER: fixed on 2026-12-17 (branch `fix/T-14`), with T-14: the labels are gone | |
| T-17 | The reason for the delay did not change the choice | "è un segnale tra Bassano e Castelfranco vabbè alternative" (00:08:48); agent T2.06: "It does not change my choice, but I would want that information." | reason line in `mt-warnings.js`; spec 05, R1 | DETAIL | none: not a fault, an observation to repeat in the next round | LATER | |

## Spec to update

Findings that show a specification rule missing or wrong. Each one is a decision for the author before the matching ticket can be fixed.

| finding | specification | missing or wrong | status |
|---|---|---|---|
| #10 | spec 03, R1 and R4 | Wrong for the commuter: the taxi had no times and no action, as specified. | Updated on 2026-12-16 (commit fa1b3ea): estimate of the travel time and "Chiama un taxi", new R5. The prototype is updated on 2026-12-17. |
| #1, #2 | spec 01, step 6; spec 02, R8; spec 04, R4 | Missing: whether the saved train under a warning shows its state of the day, such as "Cancellato.". The summary has four lines and no state; the state is only on the home card (spec 02, R9) or once the train is opened. | Updated on 2026-12-17: spec 01, step 6; spec 02, R7, R8 and the new R10. The prototype is updated too. |
| #3 | spec 01, R5 | Missing: what removal does, or whether it is offered, on a train with an open warning or a cancellation. | Updated on 2026-12-17: spec 01, R5: always offered, and the train's warnings go with it. The prototype already did so. |
| #4 | spec 01, step 7 | Missing: the label for adding another usual train, and what tells it apart from the other ways of spec 03. | Updated on 2026-12-16: label "Ricevi avvisi su un altro treno" in step 7. The prototype is updated too. |
| #5 | spec 02, R3 and R8; spec 04, R1 | Missing: where "Vedi dove si trova il treno" opens on the screen, and how the commuter gets back to the warning. | Updated on 2026-12-17: spec 02, R8, and spec 04, R1: it unfolds inside the warning. The prototype is updated too. |
| #9 | spec 02, R3; spec 04, R4 | Unclear: the link is added to every warning, cancellation included, and for a cancelled train it opens only "Cancellato.". | Updated on 2026-12-17: spec 02, R3 and R8; spec 04, R4. The prototype is updated too. |
| #6 | spec 03, R1 | Missing: whether the commuter's ticket or pass is valid on the options shown. | Updated on 2026-12-17: spec 03, R4 and new R6; spec 00, R10 (pass or single ticket in a test). The prototype is updated too. Buses, cancelled trains and the second useful train rest on assumptions. |
| T-23, from the interviews | spec 03, R1 and R4 | Missing: until when the app sells the ticket of a way, and what happens to a way that has left. | Updated on 2026-12-17: spec 03, R1 and new R7. The prototype is updated too. |
| #14, #19 | spec 03, R1 and step 2 | Wrong or missing: "Parte prima" is shown whenever the earliest departure differs from the earliest arrival, also when it arrives after the late train; and nothing says what "prima" means when the train is cancelled. | Updated on 2026-12-17: spec 03, R1 and steps 1 to 3: the labels are removed. The prototype is updated too. |
| #8 | spec 03, R1 | Missing: whether the app says that another way runs on the same line as the fault. | Updated on 2026-12-17: spec 03, new R8; spec 00, `running.json`. The prototype is updated too. That the operator gives the stretch of the line is an assumption. |
| #7 | spec 02, R1; spec 01, R3 | Missing: the warning is not related to when the commuter leaves home, and the set-up does not say how early a warning can arrive. | Updated on 2026-12-17: spec 01, R3, and spec 02, R1. The prototype is updated too. |
| #12 | none | Missing: no specification covers the ticket search on the home, so nothing says whether past dates are allowed. | Closed on 2026-12-17: no rule, the ticket search is not part of the study (author's decision). |

## Proposals, not decided

Ideas written down while sorting, to discuss when the tickets are worked on. They are proposals, not decisions, unless marked as decided: no specification and no part of the prototype changes because of them until then.

- **T-04, the label of "Aggiungi un altro treno"** (spec 01, step 7, then `addTrain` in `texts.json`). Decided by the author on 2026-12-16: the first one. The three proposals were:
  - "Ricevi avvisi su un altro treno": names the purpose, the warnings, and echoes "Ricevi avvisi su questo treno" of the ticket purchase.
  - "Aggiungi un altro treno abituale": a small change; "abituale" sets it apart from today's trip, and it matches the title of the set-up it opens.
  - "Segui un altro treno": short, with no word of buying; "segui" is used nowhere else in the app.
