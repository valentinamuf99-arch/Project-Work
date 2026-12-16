---
title: "Usability testing · Test report of the first round: one participant (P7) and the browser agent, findings against the designer's notes"
date: 2026-12-16
activity: observation
source: "The P7 session (timestamped transcript of 2026-12-15 and the facilitator's spontaneous notes) and the browser agent run of 2026-12-14, read against the test script of 2026-12-10 and specifications 01 to 05. Written by AI on the author's request, following the course's report prompt (Lesson 12), with the facilitator's spontaneous notes used as the designer's note, author's decision"
author: "Eugenia Valentina Muffolini"
channel: web
method: test report, findings table with evidence, severity, kind and source
tags: [train, warning, noticing, understanding, deciding, alternative, cancellation]
confidence: medium
grade: secondary
status: needs-review
related: [2026-12-15-transcript-p7-timestamped.md, 2026-12-15-spontaneous-notes-p7.md, 2026-12-15-usability-test-p7.md, agent/2026-12-14-observation-browser-agent.md, 2026-12-10-plan-usability-test-script.md, ../02-Research/06-Specifications/2026-11-02-spec-01-my-train-and-my-limit.md, ../02-Research/06-Specifications/2026-11-02-spec-02-warned-about-my-own-train.md, ../02-Research/06-Specifications/2026-11-02-spec-03-another-way-to-make-the-trip.md, ../02-Research/06-Specifications/2026-11-02-spec-04-following-my-train-stop-by-stop.md, ../02-Research/06-Specifications/2026-11-02-spec-05-why-it-is-late.md]
---

# Usability testing · Test report of the first round

## Sources

The course prompt names generic files; in this repository they are:

| prompt | this repository |
|---|---|
| the spec | `02-Research/06-Specifications/`, spec 01 to 05 |
| DESIGN.md | none in the repository; the visual reference is `03-Prototype/pages/tokens.html` and was not needed for any finding |
| the repo | `03-Prototype/` (components in `js/components/`, labels in `data/texts.json`) |
| test/script.md | `2026-12-10-plan-usability-test-script.md` |
| test/human/transcript.md | `2026-12-15-transcript-p7-timestamped.md` |
| test/human/notes.md | `2026-12-15-spontaneous-notes-p7.md` |
| test/agent/log.md | `agent/2026-12-14-observation-browser-agent.md` |
| test/insights.md | `2026-12-15-spontaneous-notes-p7.md`, the facilitator's notes, used as the designer's note (author's decision, 2026-12-16) |

Limits of the evidence. One human participant only. The transcription does not separate speakers: who said what is inferred from the content, as in the P7 note. The recording has gaps (between [00:08:48] and [00:12:17], and between [00:12:17] and [00:13:49]); the scenario of task 3 and the closing questions are not in it. Minutes are given as in the transcript (hh:mm:ss).

## Findings

Ordered by the designer's priority of 2026-12-16 (rows 1 to 10, in the designer's order), then by what the spontaneous notes put first, then by severity. The severity column stays what the evidence shows in the task; the designer's priority is a separate judgement of what matters most, and it is marked in the last column. Rows 7 to 10 and 13 to 22 are not in the spontaneous notes.

| # | what happened | evidence | where | severity | kind | source | designer's note |
|---|---|---|---|---|---|---|---|
| 1 | P7 read the saved train under the warning as the train of that day, not as the train she is warned about. | "quello sotto è il treno che si è cancellato immagino" (00:15:11) | `mt-train-summary.js` in `mt-my-trains.js`; spec 01, step 6; spec 02, R8 | SLOWS | STRUCTURAL | HUMAN only | Designer's priority (2026-12-16). Confirms idea 8. |
| 2 | In task 3 the cancellation is on the warning card but not on the saved train: it shows only after "Mostra il treno". | "io qua vorrei vedere subito che è il treno cancellato non vorrei dover schiacciare mostra il treno" (00:15:11); agent T3.06: "Expanded the "I miei treni" card below (out of view): "Cancellato."" | `mt-train-summary.js`, `mt-train-status.js`; spec 01, step 6; spec 04, R4 | SLOWS | STRUCTURAL | BOTH (the agent saw it only after expanding and did not flag it) | Designer's priority (2026-12-16). Confirms idea 5. |
| 3 | P7 did not understand why a cancelled train can be deleted. | "non ho capito nemmeno perché c'è la possibilità di cestinarlo perché nel senso se è cancellato che cestino" (00:15:11) | remove button in `mt-train-summary.js`; spec 01, R5 | DETAIL | STRUCTURAL | HUMAN only | Designer's priority (2026-12-16). Confirms idea 6. |
| 4 | P7 read "Aggiungi un altro treno" as buying another ticket, and as a duplicate of "Vedi alternative". | "aggiungi un altro treno e vedi alternative anche qui mi sembra un doppione" (00:17:18); "aggiungi un altro treno vuol dire che se io compro il treno per andare a Milano e poi dopo però da Milano devo prenderne un altro" (00:20:39) | `mt-my-trains.js`, label `addTrain` in `texts.json`; spec 01, step 7 | SLOWS | SURFACE | HUMAN only | Designer's priority (2026-12-16). Confirms idea 7. |
| 5 | After a button in the warning card the page moved and P7 lost her place, and asked for a way back. | "ah perché sono andata in su sono andata giù non sono no ho cambiato schermata" (00:08:48); "il fatto di poter tornare indietro e vedere che percorso ho fatto mi torna utile" (00:08:48); agent T2.08: "Tapped "Vedi dove si trova il treno". Nothing visible changed at the top of the screen" | "Vedi dove si trova il treno" in `mt-warnings.js`, opening `mt-train-status.js`; spec 02, R3 and R8; spec 04, R1 | SLOWS | SURFACE | BOTH | Designer's priority (2026-12-16). Confirms idea 3. The recording does not name the button; the agent log does. |
| 6 | P7 made her choice of another train depend on whether her ticket is valid on it; the option does not say. | "se il mio biglietto vale anche per il treno che mi offrono alle 6 e 20 prendo il treno alle 6 e 20" (00:08:48) | options under "Vedi alternative" in `mt-warnings.js`; spec 03, R1 | DETAIL | STRUCTURAL | HUMAN only | Designer's priority (2026-12-16). Confirms idea 4. |
| 7 | A warning at 05:50 would reach P7 when she has already left home. | "però se arriva alle 5.50 tiro una bestemmia perché sono già in giro e vado comunque in stazione e aspetto al freddo" (00:07:47); agent, task 1 problems: "No setting for when to be warned (e.g. before leaving home)" | `mt-push.js`; spec 02, R1 | DETAIL | STRUCTURAL | BOTH | Designer's priority (2026-12-16). Confirms idea 9 in part, see list 0.  |
| 8 | The screen does not say whether the other trains are hit by the same fault. | agent T2.06: "the screen does not say whether the alternatives are affected" | options in `mt-warnings.js`; spec 03, R1 | DETAIL | STRUCTURAL | AGENT only | Designer's priority (2026-12-16). Not in the spontaneous notes.  |
| 9 | "Vedi dove si trova il treno" is offered for a cancelled train and opens only "Cancellato." and "Bassano cancellata". | agent T3.06: "The button label promises a location that a cancelled train does not have." | `mt-warnings.js`, `mt-train-status.js`; spec 02, R3; spec 04, R4 | DETAIL | SURFACE | AGENT only | Designer's priority (2026-12-16). Not in the spontaneous notes.  |
| 10 | "Taxi" is listed with no action and no times. | agent T2.05: ""Taxi" with no action" | options in `mt-warnings.js`; spec 03, R1 and R4 (as specified) | DETAIL | SURFACE | AGENT only | Designer's priority (2026-12-16). Not in the spontaneous notes.  |
| 11 | In task 1 P7 started from the ticket search, not from the "I miei treni" card. | "stazione di partenza mi ha detto che è Bassano Mestre Bassano è la partenza e Mestre è l'arrivo" (00:02:26) | `mt-buy.js` and `mt-today.js` on the home; spec 02, R9 | SLOWS | STRUCTURAL | HUMAN only (the agent went to the card at once, T1.02) | Confirms idea 1. |
| 12 | The ticket search let P7 pick a date in the past. | "certo che il fatto che io possa selezionare il 30 di novembre perché posso selezionare le robe del passato" (00:02:26) | `mt-buy.js`; no specification covers the ticket search | DETAIL | SURFACE | HUMAN only | Confirms idea 1. |
| 13 | In task 3 P7 asked if something was broken and the facilitator sent her to Infomobilità. Whether this exchange belongs to task 2 or task 3 is not in the recording. | "aspetta perché forse non funziona tutto è Allora Prova ad andare su infomobilità" (00:13:49), speakers not separated | not identifiable from the evidence (the push banner, `mt-push.js`, opens Infomobilità; spec 02, R7) | BLOCKS | not identifiable from the evidence | HUMAN only | Not in the spontaneous notes: they say only "gli viene detto che il treno è stato cancellato". |
| 14 | P7 chose the 06:20 "Parte prima", which reaches Mestre at 07:40, later than the late train itself (06:58 plus 35 minutes, 07:33). | "prendo il treno alle 6 e 20 e quindi esco comunque di casa" (00:08:48); agent T2.06: "The 06:20 "Parte prima" arrives 07:40, later than everything else, so "prima" is misleading to me" | options in `mt-warnings.js`; spec 03, R1 and step 2 | SLOWS | STRUCTURAL | BOTH | Not in the spontaneous notes. The note records only the ticket question on the same option. |
| 15 | At the slider P7 asked whether she was the one to choose, and understood after a neutral question. | "qual è il ritardo che cambierebbe i miei piani in minuti? lo scelgo io?" (00:04:06) | slider in `mt-train-setup.js`; spec 01, R3 | DETAIL | SURFACE | HUMAN only | Not in the spontaneous notes. |
| 16 | After saving, P7 did not recall the sentence under the saved train and expected "a generic warning". | "io adesso non mi ricordo più cosa ha scritto un avviso generico non so che avviso sia" (00:05:07) | confirmation in `mt-my-trains.js`; spec 01, R3 | DETAIL | SURFACE | HUMAN only | Not in the spontaneous notes. |
| 17 | The reason for the delay did not change the choice, for P7 or for the agent. | "è un segnale tra Bassano e Castelfranco vabbè alternative" (00:08:48); agent T2.06: "It does not change my choice, but I would want that information." | reason line in `mt-warnings.js`; spec 05, R1 | DETAIL | not a fault: an observation on spec 05 | BOTH | Not in the spontaneous notes. |
| 18 | After tapping a train, the block with the slider, the days and "Salva il treno" opened below the visible screen. | agent T1.06: "On the screenshot the viewport stayed at the top: the new block is only a thin strip above the bottom bar" | `mt-train-setup.js`; spec 01, steps 2 to 5 | DETAIL | SURFACE | AGENT only | Not in the spontaneous notes. |
| 19 | With the train cancelled, "Parte prima" and "Arriva prima" have nothing to compare with. | agent T3.05: "Here "Parte prima" / "Arriva prima" have nothing to compare with (my train is cancelled), so the labels read oddly" | options in `mt-warnings.js`; spec 03, step 2 | DETAIL | STRUCTURAL | AGENT only | Not in the spontaneous notes. |
| 20 | The found train reads "→ Venezia 07:10" although the search was to Mestre. | agent T1.06: ""✓ Treno 20701 trovato Bassano 06:02 → Venezia 07:10"" | `mt-train-setup.js`; spec 01, R1 (the route shows the train's destination) | DETAIL | SURFACE | AGENT only | Not in the spontaneous notes. |
| 21 | After saving, the bottom menu bar sat in the middle of the screen with empty space under it. | agent T1.09: "the bottom menu bar sits in the middle of the screen with an empty white area under it" | `mt-tab-bar.js`; no specification | DETAIL | SURFACE | AGENT only | Not in the spontaneous notes. |
| 22 | The ticket screen opened from "Acquista il biglietto" was missing from the accessibility snapshot. | agent T2.07: "this dialog did not appear in the accessibility snapshot at all, only in the screenshot" | `mt-ticket.js`; spec 03, R4 | DETAIL | SURFACE | AGENT only | Not in the spontaneous notes. |

## 0. The designer's ideas

The designer's note is `2026-12-15-spontaneous-notes-p7.md`, split into its ideas 1 to 8, and the designer's comment of 2026-12-16 on the priority list, idea 9.

1. "la partecipante per fare il primo task va direttamente sull'acquisto di un biglietto, mette la partenza, destinazione e orario corretti ma si domanda perche può mettere una data già passata": **CONFIRMED**, #11, #12.
2. "Abbandona quella strada e ritorna alla home. Si rende conto della card "aggiungi un treno", questo lo rimanda poi alla creazione dell'avviso. Segue i passi e finisce correttamente il primo task.": the end of task 1 is **CONFIRMED** (no finding row: a success, see list 1; "1,2,3,4,5 salva il treno", 00:04:06). The return to the home and the card are **NOT TESTED**: that moment is not in the recording.
3. "clicca su "vedi dove si trova il treno". Vedere che non è ancora partito ma non riesce a tornare indietro... dopo un po' capisce che in realtà quel bottone l'ha portata giù nella pagina": **CONFIRMED**, #5. The name of the button and "non è ancora partito" are not in the recording; the agent log confirms what the button does.
4. "Vede le alternative ma vorrebbe sapere se lo stesso biglietto è valido anche per gli altri": **CONFIRMED**, #6.
5. "non capisce perche sul treno nei "miei treni" non c'è l'informazione della cancellazione e c'è solo nell'avviso sopra": **CONFIRMED**, #2.
6. "perche si può cancellare il treno? è stato cancellato quindi non dovrebbe essere disponibile": **CONFIRMED**, #3.
7. "secondo lei "aggiungi un altro treno" vuol dire acquistare un'altro treno e non aggiungere un'altro treno per avere la notifica": **CONFIRMED**, #4.
8. "non ha capito che quel treno si riferisce al treno per cui vuole ricevere la notifica non il treno che deve prendere quel giorno": **CONFIRMED**, #1, with #2 and #3 consistent with it. The evidence is one sentence with "immagino"; P7 never says it in so many words.

9. "il fatto è che lei si chiedi quanto prima arriva la notifica, perche anche in base a quello decide se uscire di casa o meno, vorrebbe sapere quando prima arriva quindi. Io direi appena il sistema ferroviario lo sa, ma non è detto.. perche potrebbe essere un min prima della partenza quanto 30 min prima. Sarebbe da chiarirlo nella creazione dell'avviso": **CONFIRMED in part**, #7. P7 ties leaving home to the time of the warning ("se arriva alle 5.50 [...] sono già in giro", 00:07:47); the recording does not have her asking how early it arrives. That the set-up does not say how early a warning can arrive is in list 3; the last sentence is a proposal, not evidence.

## 1. Tasks passed and failed

| task | human (P7) | agent |
|---|---|---|
| 1 · Set up the warning | PASS: 20701 saved with Monday to Friday and a limit of 10 minutes, about three and a half minutes after the scenario. The only help was a reminder of the scenario's 6:00 time. Started from the ticket search (#11). | PASS: straight from the home card, limit left at 5 minutes. |
| 2 · The delay warning | PASS: said train, delay and reason, and opened "Vedi alternative" with no prompt audible in the recording. | PASS |
| 3 · The cancelled train | FAIL against "without help" if the exchange at 00:13:49 belongs to task 3 (#13); not decidable from the recording. She understood the train was cancelled; opening "Vedi alternative" is not in the recording. | PASS |

## 2. Where the human and the agent disagree

- **Where task 1 starts:** P7 went to the ticket search (#11); the agent went to the "I miei treni" card at once.
- **Task 3:** P7 may have needed the facilitator (#13); the agent needed no help.
- **Which other train:** P7 chose the 06:20 "Parte prima" (#14); the agent chose the 06:32 "Arriva prima" and read "Parte prima" as misleading.
- **The cancellation on the saved train:** P7 missed it and said so (#2); the agent saw "Cancellato." after expanding the card and did not count it as a problem.
- **"Aggiungi un altro treno":** P7 read it as buying a ticket (#4); the agent saw the label (T1.09) and made no remark.
- **The limit:** P7 chose 10 minutes for her own lateness (#15); the agent left 5.
- **What only the agent reported** (#8, #9, #10, #18 to #22) did not come up in the P7 session: either P7 did not meet it or it is not in the recording.

## 3. Spec missing or unclear

- **The saved train's state in Infomobilità.** Spec 01, step 6, gives the summary four lines (train, stops, limit, days) and no state of the day; spec 02, R9, shows the state on the home card only; spec 04, R4, says "Cancellato." only once the train is opened. No spec says whether the saved train under a warning shows that it is cancelled (#1, #2).
- **Removing a train while it has a warning.** Spec 01, R5, allows removal at any time and does not say what happens to a train with an open warning or a cancellation (#3).
- **The label for adding another train.** Spec 01, step 7, says the commuter "can add another usual train from the summary" and gives no label; nothing tells it apart from the other ways of spec 03 (#4).
- **Where "Vedi dove si trova il treno" opens.** Spec 02, R3, and spec 04, R1, say what is shown, not where on the screen, nor how to get back to the warning (#5).
- **Ticket validity on the other ways.** Spec 03 does not say whether the commuter's ticket or pass is valid on the options shown (#6).
- **"Parte prima" that arrives after the late train.** Spec 03, R1, shows the earliest departure whenever it differs from the earliest arrival, and compares the late train only with the earliest arrival; it does not cover an earliest departure that arrives after the late train (#14), nor what "prima" means when the train is cancelled (#19).
- **The other ways under the same disruption.** Spec 03, R1, shows each way's own delay, if any, and does not say whether the app tells the commuter that a way runs on the same line as the fault (#8).
- **When the warning arrives in the commuter's morning.** Spec 02, R1, warns as soon as the delay reaches the limit, from the trip day until the departure; it does not relate the warning to when the commuter leaves home, and nothing tells the commuter, at the set-up, how early a warning can arrive: as soon as the operator's running information has the delay, which can be minutes or half an hour before the departure (#7).
- **"Vedi dove si trova il treno" for a cancelled train.** Spec 02, R3, adds the link to every warning, cancellation included; spec 04, R4, then shows only "Cancellato." (#9).
