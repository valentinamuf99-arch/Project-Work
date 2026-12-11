---
title: "Usability testing · Script for the 10-minute prototype session: saving the usual train, then the delay warning and the other ways"
date: 2026-12-10
activity: plan
source: "Author's test design of 2026-12-10 (one continuous story: no train saved, then a delay warning on that train), the prototype's scenario 15 in 03-Prototype/data, and the items of 2026-11-30-usability-test-list.md, chosen by AI on the author's request. Edited on 2026-12-11: tapping the push banner now opens Infomobilità with the warning card, author's decision; task 2 in three steps (what they see, what they would do, the other ways only if not opened), author's decision; the extra part with the cancelled train (scenario 3) and the list of what this round does not test, written on the author's request"
author: "Eugenia Valentina Muffolini"
channel: web
method: moderated usability test script, think-aloud, with a facilitator moving the prototype's clock
tags: [train, routine, warning, noticing, deciding, alternative]
confidence: medium
grade: tertiary
status: draft
related: [2026-11-30-usability-test-list.md, ../02-Research/plan.md, ../02-Research/06-Specifications/2026-11-02-spec-01-my-train-and-my-limit.md, ../02-Research/06-Specifications/2026-11-02-spec-02-warned-about-my-own-train.md, ../02-Research/06-Specifications/2026-11-02-spec-03-another-way-to-make-the-trip.md, ../02-Research/06-Specifications/2026-11-02-spec-05-why-it-is-late.md]
---

# Usability testing · Script for the 10-minute prototype session

## What the session tests

The session lasts about 10 minutes, so it tests only the core of the study: a commuter is warned about their own usual train, only when the delay passes the limit they chose, and understands enough to decide what to do. It follows one continuous story. First the participant has no train saved and must find a way to be told if their morning train is late: this shows where they look for the function (the home card "I miei treni" or Infomobilità), how they find the train and what they understand when they save it. Then, on the morning of the trip, a warning about that same train arrives: this shows what they understand from it, whether the reason helps and whether they use the other ways. Specifications 01, 02, 03 and 05 describe the behaviour being tested.

## Before each session

The prototype runs with `python3 serve.py` in `03-Prototype` and opens at `http://127.0.0.1:8000/#facilitator`, which shows the facilitator controls next to the phone. In the controls, the facilitator picks scenario "15 · Test utenti: nessun treno salvato, poi il 20701 in ritardo" and taps "Ricomincia lo scenario", so that the train saved by the previous participant is cleared. "Telefono in un'altra app" stays off. The phone shows the home at 05:30 on a Monday, with no train saved. The participant only sees and touches the phone, not the controls.

## What scenario 15 does

The scenario starts on Monday at 05:30 with no train saved and no notice. At 05:50 the operator's running information gives train 20701 (Bassano 06:02, Mestre 06:58) a delay of 35 minutes at Bassano, with the reason "un guasto a un segnale tra Bassano e Castelfranco". The delay is 35 minutes because the limit slider stops at 30: whatever limit the participant picks, the warning arrives. The warning carries two other trains and two other means of transport: "Parte prima: 06:20 → Mestre 07:40", "Arriva prima: 06:32 → Mestre 07:28", a bus at 06:15 arriving 07:35, and a taxi. The route is Bassano to Mestre because it is the only morning trip in the mock data with two other trains to show, and because it matches the prototype's monthly pass, so a search by pass also finds the right train. Nothing else happens in the scenario.

## Timing

| part | minutes | what happens |
|---|---|---|
| Introduction | 1 | Think aloud, nothing can go wrong, we test the app, not you. |
| Task 1: save the train | 4 | From the home, with no train saved. |
| Task 2: the warning | 4 | The facilitator moves the clock; the push banner arrives. |
| Closing questions | 1 to 2 | Two or three of the questions below, as time allows. |

If task 1 runs over 5 minutes, the facilitator helps the participant finish the save, so that task 2, the core of the study, always happens.

## Task 1 · Saving the usual train

The facilitator says:

> "Ogni mattina, dal lunedì al venerdì, prendi il treno delle 6 da Bassano a Mestre. Se fa ritardo vorresti saperlo prima di uscire di casa. Cosa fai?"

The wording does not name the function ("avvisi", "aggiornamenti", "Infomobilità") so as not to point at it. "Dal lunedì al venerdì" is said on purpose: the scenario runs on a Monday, and a participant who does not tick Monday gets no warning. The facilitator does not help unless the participant is stuck for about a minute.

What to watch and note:

- **Where they start:** the "Aggiungi un treno" button in the home card, the Infomobilità tab, the ticket purchase, or somewhere else. This is the first-click check of the home card (spec 02, R9).
- **How they find the train:** by route, by pass or by number, and whether they hesitate between the three. Only one interview participant knew her train's number (test list, item 12; spec 01, R1).
- **Whether they see that a train in the list can be tapped** (spec 01, R1).
- **The limit:** whether they read the 5-minute default or move it, which value they pick, and whether the slider is easy to use (test list, items 1 and 2; spec 01, R3). Once saved, ask: "Perché hai scelto [N] minuti?" (test list, item 11).
- **What they understand when they save:** ask "Cosa succederà adesso?" and note whether they read the sentence "Riceverai un avviso quando questo treno avrà N minuti di ritardo o più, o sarà cancellato." (spec 01, R3).

Before going on, the facilitator checks that the saved train is the 20701 at 06:02 and that Monday is ticked. If not, the facilitator says "Facciamo finta che tu abbia salvato il treno delle 6:02" and fixes it, out of the participant's view, before task 2.

## Optional step · Silence before the warning

Only if task 1 ended within 4 minutes. The facilitator taps "+15 min" (the clock goes to 05:45), with the phone on the home, and says:

> "Sono le 5:45 e apri l'app. Cosa capisci del tuo treno?"

The home card shows "Nessuna notizia di questo treno dall'operatore". Note whether the participant reads it as "on time", as "no problem" or as "nothing known yet" (test list, item 4; spec 02, R4 and R9).

## Task 2 · The warning and the other ways

The facilitator turns on "Telefono in un'altra app", so the phone shows a home screen with another app open, then moves the clock to 05:50: "+5 min" after the optional step, or "+15 min" and then "+5 min" if it was skipped. The push banner arrives: "06:02 Bassano: 35 min di ritardo" with the reason. The facilitator says:

> "Sono le 5:50, sei a casa e ti arriva questa notifica."

Tapping the banner opens Infomobilità with the warning card at the top: the delay, the reason, "Vedi alternative" (folded) and "Vedi dove si trova il treno", with the saved train under it (author's decision, 2026-12-11). If the participant does not tap the banner, the facilitator waits about 10 seconds, then says "Aprila pure".

The task then runs in three steps, in this order:

1. **What they see.** The facilitator asks "Cosa vedi? Raccontami cosa ti dice." and lets the participant describe the screen without help. Note what they understand at first glance: which train, how late, why, and whether they mention "Vedi alternative".
2. **What they would do.** The facilitator asks "Data questa informazione, cosa faresti?". Note what they decide and on what: the minutes, the reason or the other ways. The app gives no advice (spec 02, R3): note whether they look for one. The key observation is whether they open "Vedi alternative" by themselves at this point.
3. **The other ways, only if they did not open them.** The facilitator asks, in this order, stopping at the first that works: "C'è qualcosa qui che ti aiuterebbe a decidere?", then "Cosa faresti se non volessi aspettare?", and only then points at "Vedi alternative". How far down the ladder the facilitator goes is a result.

Once the other ways are open:

- **"Parte prima" and "Arriva prima":** ask "Quale di queste due prenderesti, e perché?" (test list, item 6; spec 03, R1).
- **The reason:** ask "Il motivo del ritardo ti cambia qualcosa?" (test list, item 7; spec 05).
- **"Acquista il biglietto":** note whether they tap it unasked (test list, item 17; spec 03, R4).

## Closing questions

Two or three of these, in this order, as time allows. They are about the participant's own commute, not the prototype.

1. "L'ultima volta che il tuo treno del mattino era in ritardo, come l'hai saputo, e dove eri?" (test list, item 14: the warning reaches the commuter at home.)
2. "Sul tuo percorso esiste davvero un'alternativa al tuo treno? Cosa hai fatto l'ultima volta?" (test list, item 16: there is a workable other way to show.)
3. "Se il ritardo cambiasse e ti arrivassero tre avvisi in dieci minuti, li terresti attivi?" (test list, item 5: warnings at every change are welcome, not noise.)

## If there is time left · The cancelled train

Only if the session reaches the closing questions with at least 2 minutes left. A cancellation is half of what the interviews describe ("late or cancelled", spec 02, R2), and the main session shows only a delay. The facilitator picks scenario "3 · Cancellato, con un'alternativa" and taps "Ricomincia lo scenario": it starts on a Wednesday at 05:40 with the 20701 already saved, limit 30 minutes. With "Telefono in un'altra app" on, the facilitator taps "+5 min" twice. At 05:50 the push banner says that the 20701 is cancelled, with no reason yet ("Causa non ancora comunicata."). The facilitator says:

> "Un altro giorno, sono le 5:50 e ti arriva questa notifica. Cosa faresti?"

What to watch and note: whether "cancellato" changes what they do compared with the delay, whether they open "Vedi alternative" sooner than in task 2, and what they make of a warning with no reason yet (spec 05, R2). If there is still time, "+10 min" brings at 06:00 an updated warning with the reason ("Aggiornato: causa aggiunta.", spec 05, R3): ask "Questo secondo avviso ti serve?" (test list, item 9).

## What this round does not test

This session covers specification 01, R1 to R4; specification 02, R1, R3, R9 and, with the optional step, R4; specification 03, R1 and, if the participant taps it, R4; specification 05, R1. With the extra part above, also specification 02, R2 and specification 05, R2 and R3. It does not test: removing a train or saving it from a ticket (spec 01, R5 and R6); the warning on board, the operator's notices, the bell with "Notifiche" and more than one warning on the same train (spec 02, R5 to R8); no other way found, and a new warning when the other way is late too (spec 03, R2 and R3); following the train stop by stop (spec 04), unless the participant taps "Vedi dove si trova il treno"; the technical base (spec 00), which is not for participants. Results from this round speak only for the parts it covers.

## Items of the test list left out

The 10 minutes leave out: editing the set-up (item 3), updated warnings that only change the reason (item 9), more than one usual train (item 10), removing a train (item 13), the limit on board (item 15), following the train stop by stop (item 18) and whether a participant with no app today would use one (item 8). Items 19 to 25 need no participant. The notifications centre with more than one warning, the strike notice and the ticket purchase flow are also not tested.

## Risks for the session

- **The wrong train or no Monday:** no warning arrives. The facilitator checks the saved train before task 2 (see task 1).
- **The previous participant's train is still saved:** the scenario keeps its state between page reloads. "Ricomincia lo scenario" before every session clears it.
- **The push banner is missed:** it appears only when "Telefono in un'altra app" is on and the clock passes 05:50. If it was missed, the home card shows "35 min di ritardo" in red and opens the train in Infomobilità, with the warning card at the top.
- **The participant asks what a word means:** the facilitator answers "Cosa pensi che voglia dire?" and notes the word.

## Notes for each participant

For each session, the facilitator fills in one row, with the participant code only.

| participant | where they started | how they found the train | limit and why | understood after saving | read the warning as | decided | used the other ways (ladder step) | "Parte prima" or "Arriva prima" | reason useful | closing answers |
|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | |
