---
title: "Usability testing · Script for the 12-minute prototype session: saving the usual train, the delay warning and the cancelled train"
date: 2026-12-10
activity: plan
source: "Author's test design of 2026-12-10 (one continuous story: no train saved, then a delay warning on that train), the prototype's scenarios 15 and 3 in 03-Prototype/data, and the items of 2026-11-30-usability-test-list.md, chosen by AI on the author's request. Edited on 2026-12-11: tapping the push banner now opens Infomobilità with the warning card, author's decision; task 2 in three steps (what they see, what they would do, the other ways only if not opened), author's decision; the extra part with the cancelled train and the list of what this round does not test, written on the author's request. Edited again on 2026-12-11: the session is remote, on the participant's own computer, so the facilitator sends one link per task instead of moving the clock, author's decision. Edited on 2026-12-14: the author's rewritten script (introduction, three tasks, closing questions, advice on neutral prompts) put in the structure of the course's script prompt (scenario text, expected path, success criterion for each task; 12 minutes; what is not testable yet); the cancelled train is now task 3; the optional step with no news and the earlier closing questions are dropped, as in the author's script"
author: "Eugenia Valentina Muffolini"
channel: web
method: remote moderated usability test script, think-aloud, one prototype link per task
tags: [train, routine, warning, noticing, deciding, alternative, cancellation]
confidence: medium
grade: tertiary
status: draft
related: [2026-11-30-usability-test-list.md, agent/2026-12-14-observation-browser-agent.md, ../02-Research/plan.md, ../02-Research/06-Specifications/2026-11-02-spec-01-my-train-and-my-limit.md, ../02-Research/06-Specifications/2026-11-02-spec-02-warned-about-my-own-train.md, ../02-Research/06-Specifications/2026-11-02-spec-03-another-way-to-make-the-trip.md, ../02-Research/06-Specifications/2026-11-02-spec-05-why-it-is-late.md]
---

# Usability testing · Script for the 12-minute prototype session

## Goal of the test

Can a commuter set the app to warn them about their usual morning train, and, when the warning arrives, understand what happened and find another way to make the trip?

The session tests only the core of the study and follows one story. First the participant has no train saved and must find a way to be told if their morning train is late: this shows where they look for the function (the home card "I miei treni" or Infomobilità), how they find the train and what they understand when they save it. Then a delay warning and a cancellation arrive on that train: this shows what they understand from the warning, whether the reason helps and whether they use the other ways. Specifications 01, 02, 03 and 05 describe the behaviour being tested.

## Before each session

The session is remote: the participant uses their own computer and shares their screen in the video call, and the facilitator uses theirs. The facilitator's controls (`#facilitator`) only move the prototype in the facilitator's own browser, so they cannot reach the participant. Each task has its own link instead, which sets the prototype up by itself (author's decision, 2026-12-11):

| link | what the participant sees |
|---|---|
| `?task=1` | Monday at 05:30, the home with no train saved and "Aggiungi un treno". |
| `?task=2` | Monday, with the 20701 already saved, the phone in another app. After 3 seconds the clock goes to 05:50 and the push banner arrives: 35 minutes late. |
| `?task=3` | Wednesday, with the 20701 already saved, the phone in another app. After 3 seconds the clock goes to 05:50 and the push banner says the train is cancelled. |

The link starts the task from a clean state, so whatever the previous participant or task left is cleared, and the facilitator controls never show. After the page opens, the link drops its `?task=`, so a reload keeps what the participant did. With these links the push banner stays until the participant taps or closes it, however long they think aloud.

The professor publishes the prototype on the course website; each link is that address followed by `?task=1`, `?task=2` or `?task=3`. [open] The address, to be filled in here once the professor sends it. The participant opens the links in their browser with the phone view of the developer tools on. The facilitator pastes each link in the call's chat only when the task starts.

## What happens behind the links

The links of tasks 1 and 2 start on Monday at 05:30 with no train saved and no notice. At 05:50 the operator's running information gives train 20701 (Bassano 06:02, Mestre 06:58) a delay of 35 minutes at Bassano, with the reason "un guasto a un segnale tra Bassano e Castelfranco". The delay is 35 minutes because the limit slider stops at 30: whatever limit the participant picks, the warning arrives. The warning carries two other trains and two other means of transport: "Parte prima: 06:20 → Mestre 07:40", "Arriva prima: 06:32 → Mestre 07:28", a bus at 06:15 arriving 07:35, and a taxi. The route is Bassano to Mestre because it is the only morning trip in the mock data with two other trains to show, and because it matches the prototype's monthly pass, so a search by pass also finds the right train. The link of task 3 starts on Wednesday at 05:40 with the 20701 saved (limit 30 minutes); at 05:50 the train is cancelled, with no reason yet.

## Timing

12 minutes in total, with the participant thinking aloud.

| part | minutes | what happens |
|---|---|---|
| Introduction | 1 | The facilitator reads the introduction. |
| Task 1: set up the warning | 4 | From the home, with no train saved. |
| Task 2: the delay warning | 3 | The facilitator sends the link of task 2; the push banner arrives. |
| Task 3: the cancelled train | 2 | The facilitator sends the link of task 3; the push banner arrives. |
| Closing questions | 2 | The three questions below. |

If task 1 runs over 5 minutes, the facilitator helps the participant finish the save, so that tasks 2 and 3, the core of the study, always happen. The links of tasks 2 and 3 already have the train saved, so they work whatever happened in task 1.

## How the facilitator speaks

When the participant stops or goes quiet, the facilitator does not suggest. They use neutral questions such as "Cosa ti aspetti che succeda?" or "Cosa stai cercando?", so as not to lead the participant to the answer. If the participant asks what a word means, the facilitator answers "Cosa pensi che voglia dire?" and notes the word.

## Introduction

The facilitator says:

> "Ciao [nome], grazie mille per il tuo tempo e la tua disponibilità. Oggi faremo un test di usabilità su una funzionalità dell'app Trenitalia. Ti chiederò di svolgere alcuni compiti. Mentre li svolgi, ti chiedo di pensare ad alta voce: dimmi tutto quello che vedi, che pensi e che fai, anche le cose che ti sembrano banali. Per me è molto utile. Ricorda che non stiamo testando te, ma l'app. Non esistono risposte giuste o sbagliate, e qualsiasi cosa dirai o farai sarà utile per questo studio. Hai domande prima di iniziare?"

## Task 1 · Set up the warning

**Link:** `?task=1`.

**Scenario, as the facilitator reads it:**

> "Ti do prima un po' di contesto. Ogni mattina, dal lunedì al venerdì, prendi il treno delle 6:00 da Bassano a Mestre. Se quel treno è in ritardo, vorresti saperlo prima di uscire di casa. Cosa faresti per saperlo in anticipo?"

The wording does not name the function ("avvisi", "notifiche", "Infomobilità") so as not to point at it. "Dal lunedì al venerdì" is said on purpose: the scenario runs on a Monday, and a participant who does not tick Monday gets no warning.

**Expected path:**

1. From the home, in the "Acquista un biglietto" sheet, the "I miei treni" card (`mt-today`) and its button "Aggiungi un treno"; or the "Infomobilità" tab, where the chip "I miei treni" comes first. Both lead to the set-up "Quale treno prendi ogni giorno?" (`mt-train-setup`).
2. "Trova il tuo treno per" one of three ways: "Percorso" (Da Bassano, A Mestre, "Mostra i treni", then tap "20701 · Bassano 06:02 → Mestre 06:58"), "Abbonamento" (the monthly pass Bassano → Mestre) or "N. treno" ("Cerca").
3. The slider "Ritardo che cambierebbe i tuoi piani, in minuti", the days "Giorni in cui prendi questo treno" (Monday to Friday), then "Salva il treno".
4. The saved train shows as "Treno 20701" (`mt-train-summary`), with its limit and the sentence "Riceverai un avviso quando questo treno avrà N minuti di ritardo o più, o sarà cancellato."

**Success criterion:** the 20701 at 06:02 is saved with Monday among its days, without help, within 4 minutes.

**What to watch and note:**

- **Where they start:** "Aggiungi un treno" in the home card, the Infomobilità tab, the tickets, or somewhere else. This is the first-click check of the home card (spec 02, R9).
- **How they find the train:** by route, by pass or by number, and whether they hesitate between the three. Only one interview participant knew their train's number (test list, item 12; spec 01, R1).
- **Whether they see that a train in the list can be tapped** (spec 01, R1).
- **The limit:** which value they pick, and whether the slider is easy to use (test list, items 1 and 2; spec 01, R3). Once saved, ask: "Perché hai scelto [N] minuti?" (test list, item 11).
- **What they understand when they save:** ask "Cosa succederà adesso?" and note whether they read the sentence under the saved train (spec 01, R3).

**If the participant gets stuck** (about a minute with no progress), in this order:

1. "Ora immagina di non voler controllare tu ogni mattina: vorresti che fosse l'app ad avvisarti se quel treno è in ritardo. Prova a impostarlo."
2. If they look among their tickets: "Ok, ci torniamo dopo. Per questo test immagina di non avere ancora un biglietto: da dove proveresti?"

How far the facilitator goes is a result. If the saved train is not the 20701 or Monday is not ticked, the facilitator says "Facciamo finta che tu abbia salvato il treno delle 6:02" and goes on: the link of task 2 already has it saved.

## Task 2 · The delay warning

**Link:** `?task=2`.

**Scenario, as the facilitator reads it** (then pastes the link):

> "Ora apri il secondo prototipo. Sono le 5:50 del mattino, sei ancora a casa e ti arriva questa notifica. Cosa fai?"

**Expected path:**

1. The push banner (`mt-push`) over the phone's home screen: "06:02 Bassano: 35 min di ritardo" and "Causa: un guasto a un segnale tra Bassano e Castelfranco."
2. Tapping it opens Infomobilità with the warning card at the top (`mt-warnings`, red side): the delay, the reason, "Vedi alternative" (folded) and "Vedi dove si trova il treno", with the saved train under it.
3. "Vedi alternative" opens the other ways: "Parte prima: 06:20 → Mestre 07:40", "Arriva prima: 06:32 → Mestre 07:28", the bus, the taxi, each with "Acquista il biglietto".

**Success criterion:** the participant says in their own words which train is late, by how much and why, and opens "Vedi alternative". Opened without any prompt is a full success; opened after a prompt from the ladder below is a partial success.

**What to watch and note:** what they notice, what they read and what they skip. If the participant does not tap the banner, the facilitator waits about 10 seconds, then says "Aprila pure". Then, in this order:

1. **What they see.** "Cosa vedi? Raccontami cosa ti dice." Note what they understand at first glance: which train, how late, why, and whether they mention "Vedi alternative".
2. **What they would do.** "Data questa informazione, cosa faresti?" Note what they decide and on what: the minutes, the reason or the other ways. The app gives no advice (spec 02, R3): note whether they look for one. The key observation is whether they open "Vedi alternative" by themselves at this point.
3. **The other ways, only if they did not open them.** In this order, stopping at the first that works: "C'è qualcosa qui che ti aiuterebbe a decidere?", then "Cosa faresti se non volessi aspettare?", and only then point at "Vedi alternative". How far down the ladder the facilitator goes is a result.

Once the other ways are open: "Quale di queste prenderesti, e perché?" (test list, item 6; spec 03, R1); "Il motivo del ritardo ti cambia qualcosa?" (test list, item 7; spec 05); and whether they tap "Acquista il biglietto" unasked (test list, item 17; spec 03, R4).

## Task 3 · The cancelled train

**Link:** `?task=3`.

**Scenario, as the facilitator reads it** (then pastes the link):

> "Ora apri il terzo prototipo. È un altro giorno, sono le 5:50 e ti arriva un'altra notifica. Cosa fai?"

The scenario does not say that the train is cancelled, nor tell the participant to open the notification: the banner says it.

**Expected path:**

1. The push banner: "06:02 Bassano: cancellato" and "Causa non ancora comunicata."
2. Tapping it opens Infomobilità with the warning card at the top, then "Vedi alternative".

**Success criterion:** the participant says that the train will not run and opens "Vedi alternative", without help.

**What to watch and note:** after the first reaction, ask "Cosa vedi? Cosa faresti? Cosa ne pensi?". What matters most is the other ways: whether they notice them, what they do with them and whether they find them useful. Also note whether "cancellato" changes what they do compared with the delay, whether they open "Vedi alternative" sooner than in task 2, and what they make of a warning with no reason yet (spec 02, R2; spec 05, R2).

## Closing questions

The facilitator says "Abbiamo finito, grazie davvero! Prima di salutarci, ti faccio un paio di domande veloci:", then:

1. "Com'è andata nel complesso? C'è stato un momento in cui ti sei sentito/a confuso/a?"
2. "Useresti una funzione del genere nella tua vita di tutti i giorni? Perché?"
3. "C'è qualcosa che cambieresti o che ti è mancato?"

Then: "Grazie ancora per il tuo aiuto, mi è stato utilissimo."

## Not testable yet

The specifications promise these, but the prototype cannot show them:

- **A real notification on the participant's phone** when the app is closed: the push banner is simulated inside the page (spec 00, R12, open).
- **Live running information from the operator:** the prototype reads mock data only (spec 00).

## What this round does not test

This session covers specification 01, R1 to R4; specification 02, R1 to R3 and R9; specification 03, R1 and, if the participant taps it, R4; specification 05, R1 and R2. It does not test: removing a train or saving it from a ticket (spec 01, R5 and R6); the home card with no news ("Nessuna notizia", spec 02, R4); the warning on board, the operator's notices, the bell with "Notifiche" and more than one warning on the same train (spec 02, R5 to R8); no other way found, and a new warning when the other way is late too (spec 03, R2 and R3); following the train stop by stop (spec 04), unless the participant taps "Vedi dove si trova il treno"; the updated warning that adds the reason (spec 05, R3); the technical base (spec 00), which is not for participants. Results from this round speak only for the parts it covers.

## Items of the test list left out

The 12 minutes leave out: editing the set-up (item 3), "no news" read as "on time" (item 4), warnings at every change (item 5), updated warnings that only change the reason (item 9), more than one usual train (item 10), removing a train (item 13), where the commuter is when the warning arrives (item 14), the limit on board (item 15), whether a workable other way exists on the participant's own route (item 16), following the train stop by stop (item 18) and whether a participant with no app today would use one (item 8). Items 19 to 25 need no participant. The notifications centre with more than one warning, the strike notice and the ticket purchase flow are also not tested.

## Risks for the session

- **The wrong train or no Monday in task 1:** the facilitator goes on anyway, because the link of task 2 has the train saved.
- **The previous state is still there:** each link clears it. A participant who opens the prototype without `?task=` sees where their browser left it: the facilitator sends the link again.
- **The prototype is not online, or the connection drops:** the links do not open. Fallback: the facilitator shares their own screen with the prototype at `http://127.0.0.1:8000/?task=2` and the participant says where they would tap.
- **The push banner is closed by mistake:** the home card shows the train's state in red and opens the train in Infomobilità, with the warning card at the top.

## Notes for each participant

For each session, the facilitator fills in one row, with the participant code only.

| participant | where they started | how they found the train | limit and why | understood after saving | task 1 result | read the delay warning as | used the other ways (ladder step) | which other way and why | reason useful | read the cancellation as | closing answers |
|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | |
