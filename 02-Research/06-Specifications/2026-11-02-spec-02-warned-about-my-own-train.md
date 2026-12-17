---
title: "Specification 02 · Warned about my own train: told unasked, the same day before boarding and on board, that my train is past my limit or cancelled"
date: 2026-11-02
activity: desk-research
source: "Concept document 05-Ideation/2026-10-26-05-concept-ai.md (concepts 1 and 3), user story F1 in 04-Synthesis/2026-10-23-03-user-stories-ai.md, with the features, touchpoints, How-Might-We and gaps notes; written on 2026-11-05 following 2026-11-02-specification-instructions.md. Interview notes and transcripts not read. Edited on 2026-12-09: R6 operator notices passed on, R7 the notifications screen opened from the bell, R8 one card per train; author's decisions taken while testing the prototype, from two screenshots of the Trenitalia "Notifiche" screen (Smart caring tab, a strike notice) shared by the author. Edited on 2026-12-10: the quoted interface sentences replaced with the Italian ones the prototype now uses, author's decision to have the whole prototype in Italian Edited again on 2026-12-10: R9 the "I miei treni" card on the home, with each saved train's state today, and the Infomobilità chip renamed "I miei treni", author's decisions after a discussion on the name "Infomobilità". Edited again on 2026-12-10: R9 the card placed after "Ricerche veloci", showing the first saved train with "Vedi tutti i tuoi treni (N)", and "Aggiungi un treno" when none is saved; the "I miei treni" chip first; author's decisions. Edited again on 2026-12-10: R9 the card in the "Acquista un biglietto" sheet, the photo cropped and "Ricerche veloci" moved into the sheet so the card shows without scrolling, author's decisions. Edited on 2026-12-11: R7 the push banner opens Infomobilità with the warning cards, not the notifications screen, author's decision. Edited on 2026-12-17: R7 and R8 the bell and the push banner open the page "Avvisi", with one card per train, in place of "Notifiche" and of the warning cards in Infomobilità; R9 the names "Treni salvati"; R10 the state of today on the saved train, after findings 1, 2 and 5 of the first usability test report; author's decisions. Edited again on 2026-12-17: R3 and R8 "Vedi dove si trova il treno" unfolds inside the warning and is not offered for a train cancelled for its whole run, after findings 5 and 9 of the first usability test report; author's decisions. Edited again on 2026-12-17: R1 says when the warning is sent, and that it can arrive after the commuter has left home, author's decision after the first usability test (finding 7)."
author: "Eugenia Valentina Muffolini"
channel: web
method: functional specification from the concept's reduced set, every rule traced to a story
tags: [train, venezia, work-commute, long-delay, cancellation, noticing, deciding, warning]
confidence: low
grade: tertiary
status: draft
related: [../plan.md, 2026-11-02-specification-instructions.md, ../05-Ideation/2026-10-26-05-concept-ai.md, ../05-Ideation/2026-10-26-04-prioritisation-ai.md, ../04-Synthesis/2026-10-23-03-user-stories-ai.md, ../04-Synthesis/2026-10-23-02-features-ai.md, ../04-Synthesis/2026-10-23-01.1-touchpoints-ai.md, ../05-Ideation/2026-10-26-01.1-how-might-we-ai.md, ../01.3-Raw/2026-10-24-gaps-notes.md, ../04-Synthesis/User Stories/2026-10-23-user-story-01-f01-own-train-alert-before-leaving.md, ../04-Synthesis/User Stories/2026-10-23-user-story-08-f11-why-stopped-and-for-how-long.md, 2026-11-02-spec-01-my-train-and-my-limit.md, 2026-11-02-spec-03-another-way-to-make-the-trip.md, 2026-11-02-spec-04-following-my-train-stop-by-stop.md, 2026-11-02-spec-05-why-it-is-late.md]
---

# Part A · Specification

## Purpose

On the day of the trip, from home up to the platform, the app tells the commuter without being asked that their usual train is late beyond their limit or cancelled. The warning gives the facts and leaves the decision to the commuter: go to the station, wait, or look for another way. It belongs to the own-train warning and is the moment the whole app exists for.

Once the commuter is on board, the warnings go on: delays also build up while the commuter is on the train, and the app tells them how late the train will reach the next stop.

## Who it is for

An office-day commuter who takes an early train, about six in the morning, on a line that starts upstream at Bassano and changes at Mestre. By the time he leaves home the train may already have built up delay on its way. If it is half an hour late, he may not go to the station at all. Once on board, the train can still lose time before his get-off stop.

## Behaviour

| rule | actor | action | response | conditions and edges | state changes |
|---|---|---|---|---|---|
| R1 | The operator's running information | Gives a delay for the saved train, at the commuter's get-on stop, equal to or greater than the commuter's limit. | The app warns the commuter unasked: the train, its scheduled departure from the get-on stop, and the delay in minutes. | Only on a day the commuter takes the train, and only until the train's departure from the get-on stop. While the delay stays under the limit, the app says nothing. If the delay changes after the warning, the app warns again at every change, with the new minutes. If the delay falls back under the limit after the warning, the app sends a new warning saying the delay is now under the limit, with the minutes; after that it is silent again until the delay reaches the limit once more. The warning is sent as soon as the operator gives the delay: it is not tied to when the commuter leaves home, and it can arrive a few minutes before the departure. The set-up says so ("My train and my limit", R3; author's decision, 2026-12-17). | The train is "at or beyond the limit", or back "under the limit"; a warning has been sent. |
| R2 | The operator's running information | Marks the saved train as cancelled. | The app warns the commuter unasked that the train is cancelled. | Whatever the limit. Also after an R1 warning for the same train. Same day window as R1. | The train is "cancelled"; a warning has been sent. |
| R3 | The app | Sends a warning under R1 or R2. | The warning carries, besides the facts: the reason, if known (see "Why it is late"); a way to see where the train is, unless it is cancelled for its whole run (see "Following my train stop by stop"); the next way to make the trip (see "Another way to make the trip"). | The warning never says whether to go or not, and never recommends one option. | No change. |
| R4 | The operator's running information | Has no information about the saved train on the day of the trip, or none newer than the scheduled time. | The app sends no warning. When the commuter opens the train, the app says it has no news of this train, and never shows "on time". | The app cannot tell "no news" from "on time" unless the operator's running information says so. | The train is "no news". |
| R5 | The operator's running information | Gives, after the train has left the get-on stop, a delay at the next stop equal to or greater than the commuter's limit. | The app warns the commuter unasked, on board: the next stop, its scheduled arrival time, and the delay in minutes at that stop. | Only on a trip day, from the departure from the get-on stop until the arrival at the get-off stop. The delay is the one the operator gives for the next stop; if it gives none, the app shows the delay at the last stop reached and says so, and does not compute one (as in "Following my train stop by stop"). Changes and falling back under the limit follow R1: a new warning at every change, and one when the delay is back under the limit. | The train is "on board, at or beyond the limit" or "on board, under the limit"; a warning has been sent. |
| R6 | The operator | Sends a notice that concerns the saved train, such as a national strike or works on the line. | The app passes it on unasked, in the operator's words, as "Avviso di Trenitalia sul treno N". | Any day, whatever the limit. A notice carries no reason line and no next way, and does not change the train's state (R1 to R5 go on as before). | A notice has been sent. |
| R7 | The commuter | Taps the bell at the top right of the app header, or a push banner. | The app opens the page "Avvisi", over the whole app, with the warnings as in R8. The X closes it and the commuter is back where they were. | The bell is part of the app header, anchored at the top while the screen scrolls, on "Treni salvati" and on the home. It shows the number of unread warnings and notices. There is one place for the warnings: no separate "Notifiche" screen, no "Promozioni" tab, and no warning cards above the saved trains (author's decision, 2026-12-17, replacing those of 2026-12-09 and 2026-12-11). With no warning, the page says "Nessun avviso oggi." | All the warnings and notices are read; the bell's count goes away. |
| R8 | The app | Shows the warnings of the saved trains. | On the page "Avvisi", one card per train, with "Regionale" and the train's number at the top: its newest warning (a notice only when the train has nothing else), with the reason, the next way and "Vedi dove si trova il treno". The older warnings and notices of that train fold under "Altri N aggiornamenti". | A notice shows its full text. "Vedi dove si trova il treno" unfolds the train's stops inside the card, as "Vedi alternative" does, and folds them again: the commuter never leaves the warning. Both stay open when a new warning arrives. A train cancelled for its whole run has no "Vedi dove si trova il treno"; one cancelled for part of the run keeps it. | No change. |
| R9 | The commuter | Opens the app, which starts on the home. | On the home, inside the "Acquista un biglietto" sheet, after the stations and "Ricerche veloci", the card "Treni salvati" shows the first saved train: "Treno N", its two stops with their scheduled times, and its state today, read from the operator's running information at that moment: "[N] min di ritardo" (in red when at or over the limit), "Cancellato." or "Cancellato da [stop] a [stop].", "In orario secondo l'operatore" only when the operator gives a delay of 0, "Oggi non prendi questo treno." on a day the commuter does not take it, and otherwise "Nessuna notizia di questo treno dall'operatore" (R4). Tapping a train opens the page "Treni salvati", with that train open (see "Following my train stop by stop"). With more than one saved train, the link "Vedi tutti i tuoi treni (N)" under it opens the page "Treni salvati". | The card warns nobody: it shows the state when the commuter looks, whatever the limit. With no train saved, the card says "Aggiungi il treno che prendi ogni giorno" and "Ricevi un avviso solo quando è in ritardo oltre il tuo limite.", with the button "Aggiungi un treno", which opens the set-up (see "My train and my limit"). The page that lists the saved trains has the same name as the card; it takes the place of Infomobilità in the bottom bar, without its chips (author's decision, 2026-12-17, replacing the "I miei treni" chip of 2026-12-10). The home shows one train only, so it stays short; the card sits under the ticket search, which stays the home's first task. To bring the card into view without scrolling, the photo at the top of the home is cropped at the bottom and "Ricerche veloci" sits in the same sheet as the ticket search, with less space around it (author's decisions, 2026-12-10). | No change. |
| R10 | The commuter | Looks at a saved train on "Treni salvati". | The card shows the train's state today: "Oggi: cancellato" or "Oggi: cancellato da [stop] a [stop]", in red; "Oggi: N min di ritardo", in red at or over the limit, in yellow under it; "Non partito" before it leaves its first stop; "In orario" only when the operator gives a delay of 0 to a train that has left; otherwise "Nessuna notizia" (R4). Tapping the state opens the page "Avvisi" on that train's card. | Nothing is shown on a day the commuter does not take the train. The state can be tapped only when the train has a warning: a delay under the limit sends none. A cancellation of part of the run stays shown after the train has moved on. [open] Whether a cancelled part before the commuter's get-on stop should be less alarming than red. | No change. |

## States and data

- **Data read:** the saved train, the get-on stop, the get-off stop, the limit, the days (from "My train and my limit"); the train's delay at the get-on stop and at the next stop, the last stop reached, its cancellation, its reason (from the operator's running information).
- **States of the saved train on a trip day, before boarding:** under the limit (silent) → at or beyond the limit (R1) or cancelled (R2). From at or beyond the limit it can change minutes (new warning, R1), fall back under the limit (new warning, R1) or move to cancelled (R2). Any state can be "no news" when the information is missing (R4).
- **On board (R5):** after the departure from the get-on stop, the same states apply to the delay at the next stop, until the arrival at the get-off stop. After that, no state is reported.
- **Data read for notices (R6):** each notice's time, the trains it concerns and its text, from the operator.
- **Per warning and notice (R7):** read or unread. In the prototype the read state lasts for the session only.

## What the commuter gets and does

1. **No problem.** Nothing. The app is silent.
2. **Delay beyond the limit.** A warning arrives unasked: "06:xx [get-on stop]: [N] min di ritardo" Under it, the reason line, the link to the train's stops and the next way (R3). The commuter can open any of the three, or do nothing.
3. **Cancellation.** A warning arrives unasked: "06:xx [get-on stop]: cancellato" Then the same three items.
4. **Delay changes after the warning.** A new warning at every change: "06:xx [get-on stop]: [N] min di ritardo", with "Il ritardo è cambiato dall'ultimo avviso." (R1)
5. **Delay back under the limit.** A new warning: "06:xx [get-on stop]: [N] min di ritardo", with "Ora sotto il tuo limite." Then silence until the delay reaches the limit again. (R1)
6. **Cancelled after a delay warning.** A second warning, as in step 3.
7. **On board.** A warning arrives unasked when the delay at the next stop reaches the limit: "[next stop]: [N] min di ritardo", with "Arrivo previsto alle [hh:mm]." New warnings at every change and when the delay is back under the limit, until the get-off stop. (R5)
8. **No news.** No warning. If the commuter opens the train, the app says "Nessuna notizia di questo treno dall'operatore" (R4).
9. **A notice from the operator.** A notice arrives unasked, for example the strike text: "Buongiorno, dalle ore 21:00 di giovedì 3 dicembre alle ore 21:00 di venerdì 4 dicembre, è indetto uno sciopero nazionale del personale del Gruppo FS, Trenitalia, Trenitalia Tper e Trenord. I treni possono subire variazioni o cancellazioni. [...]" (R6)
10. **More than one warning.** The bell shows how many are unread. Tapping it opens the page "Avvisi", where each train has one card with its newest warning and "Altri N aggiornamenti", and marks them read (R7, R8).
11. **A look at the home.** Whenever the commuter opens the app, the "Treni salvati" card on the home, under "Ricerche veloci", shows the first saved train and its state today, also when nothing was sent; a tap opens the train, and "Vedi tutti i tuoi treni (N)" opens the full list (R9).

Appearance constraint: the first line of the warning holds the train and the minutes (or "cancellato"), in that order, and fits on one line. On board, the first line holds the next stop and the minutes, in that order.

## Example scenarios

1. **The bad morning.** Saved train: the early train from the Bassano line, scheduled departure from the commuter's stop about 06:00 (exact time unspecified). Limit: 30 minutes. At home before leaving, the operator's running information gives a 30-minute delay. The warning arrives (step 2). The commuter reads it and decides for himself.
2. **A calm morning.** Same train, a delay under 30 minutes (value unspecified). Nothing arrives (step 1).
3. **Cancelled.** Same train, the operator marks it cancelled. The warning says so (step 3).
4. **No news yet.** The operator's running information has nothing on the train at 05:45. No warning; opening the train shows "Nessuna notizia di questo treno dall'operatore" (step 8).
5. **The delay grows, then shrinks.** Limit 30 minutes. The warning says 30 minutes (step 2); ten minutes later the operator gives 40 minutes, and a new warning says 40 (step 4); later it gives 25, and a warning says the delay is now under the limit (step 5).
6. **Late on board.** The commuter has boarded on time. Between two stops the train stops and the operator gives a 35-minute delay at the next stop. A warning arrives on board with the next stop and "35 min di ritardo" (step 7).
7. **A strike notice before the delay.** At 05:42 the operator sends the strike notice for the saved train; at 05:50 and 05:55 the delay warnings follow. The bell shows 3; on the page "Avvisi" the card for the train shows the newest delay warning and "Altri 2 aggiornamenti" (steps 9 and 10).
8. **A glance before leaving.** At 05:45 the commuter opens the app with no warning received. The home card shows the saved train with "Nessuna notizia di questo treno dall'operatore"; at 05:55, after a 30-minute delay, it shows "30 min di ritardo" in red (step 11).

## Acceptance criteria

- Given a limit of 30 minutes, when the delay at the get-on stop becomes 30 minutes on a trip day before departure, then the app warns with the train and "30 min di ritardo". (R1)
- Given a limit of 30 minutes, when the delay is under 30 minutes, then the app sends nothing. (R1, edge)
- Given a warning for 30 minutes, when the delay becomes 40 minutes before departure, then the app sends a new warning with "40 min di ritardo". (R1, change)
- Given a warning for 30 minutes, when the delay falls to 25 minutes before departure, then the app sends a warning saying the delay is now under the limit, with "25 min di ritardo". (R1, back under)
- Given a delay back under the limit already warned, when it stays under the limit, then the app sends nothing more. (R1, edge)
- Given a limit of 30 minutes and the train has left the get-on stop, when the delay at the next stop becomes 30 minutes before the get-off stop, then the app warns on board with the next stop and "30 min di ritardo". (R5)
- Given the train has reached the get-off stop, when a delay is given for a later stop, then the app sends nothing. (R5, edge)
- Given the operator gives no delay for the next stop, when an on-board warning is sent, then it shows the delay at the last stop reached and says so. (R5, edge)
- Given a day the commuter does not take the train, when the train is at or beyond the limit, then the app sends nothing. (R1, edge, depends on the [open] choice in "My train and my limit")
- Given any limit, when the train is cancelled on a trip day before departure, then the app warns "cancellato". (R2)
- Given a delay warning already sent, when the train is then cancelled, then the app sends a second warning "cancellato". (R2, edge)
- Given a warning, when the commuter reads it, then it contains no advice to go or not to go. (R3)
- Given no information about the train, when the commuter opens it, then the app shows "Nessuna notizia di questo treno dall'operatore" and not "on time". (R4)
- Given a notice from the operator about the saved train, when it arrives, then the app passes it on with the operator's text, without a reason line or a next way, and the train's state does not change. (R6)
- Given three warnings, none opened, when the commuter looks at the app header, then the bell shows 3, on "Treni salvati" and on the home, also after scrolling. (R7)
- Given unread warnings, when the commuter taps the bell on the home, then the page "Avvisi" opens, the bell's count goes away, and the X brings the commuter back to the home. (R7)
- Given a push banner, when the commuter taps it, then the page "Avvisi" opens with the warning, and the bell's count goes away. (R7, R8)
- Given a train with three warnings, when the commuter opens the page "Avvisi", then there is one card for the train, with its number, the newest warning and "Altri 2 aggiornamenti". (R8)
- Given a delay warning, when the commuter taps "Vedi dove si trova il treno", then the train's stops appear inside the same card and the page does not change; a second tap folds them. (R8)
- Given a train cancelled for its whole run, when its warning is shown, then "Vedi dove si trova il treno" is not offered. (R3, R8, edge)
- Given a saved train with a 30-minute delay and a limit of 30 minutes, when the commuter opens the home, then the "Treni salvati" card shows "30 min di ritardo" in red, and a tap opens the train on "Treni salvati". (R9)
- Given no information about the saved train, when the commuter opens the home, then the card shows "Nessuna notizia di questo treno dall'operatore" and not "In orario secondo l'operatore". (R9, R4)
- Given no train saved, when the commuter taps "Aggiungi un treno" on the card, then the set-up opens. (R9, edge)
- Given three saved trains, when the commuter opens the home, then the card shows the first one and "Vedi tutti i tuoi treni (3)", which opens the page "Treni salvati". (R9)
- Given a saved train cancelled today, when the commuter opens "Treni salvati", then its card shows "Oggi: cancellato" without opening the train, and a tap on it opens the warning. (R10)
- Given a limit of 30 minutes and a delay of 10 minutes, when the commuter opens "Treni salvati", then the card shows "Oggi: 10 min di ritardo" in yellow, and it opens nothing. (R10, edge)
- Given a train not yet left after its scheduled time, when the commuter opens "Treni salvati", then the card does not show "In orario". (R10, R4, edge)

## Out of scope

- A verdict or a recommendation (go, don't go, leave now).
- Warnings after the train has reached the get-off stop.
- Notices about the whole network that name no saved train. Strikes and works reach the commuter only when the operator ties them to a saved train (R6).
- Promotions: the Trenitalia app has a tab for them among its notifications; here there is none (author's decision, 2026-12-17).
- Warnings about trains other than the saved one.

## Links to other parts of the app

- **My train and my limit** gives the train, the get-on stop, the limit and the days.
- **Why it is late** gives the reason line for the warning.
- **Following my train stop by stop** unfolds inside the warning, on the same train.
- **Another way to make the trip** opens from the warning, with the get-on and get-off stops.

# Part B · Traceability

## User stories

> **F1 · Own-train alert before leaving.** As the office-day commuter who changes trains at Mestre (P2), in the minutes before leaving home at about six in the morning, when his first train, coming from Bassano, may already have built up delay, I want to be told that my own train is late or cancelled, so that I can decide not to go to the station at all and look for another way.

Source: F1 · P2 Pt.2 [00:06:15].

> **F11 · Why it is stopped, and for how long.** As the commuter who chains boat, train and bus from the Lido di Venezia (P1), on the train home stopped near Padova, moving a little and stopping again with no explanation, I want to be told why it is stopped and how long it is expected to stay, so that I can work out what to do instead of panicking late in the evening.

Source: F11 · P1 [00:10:02], [00:16:19].

F1 is the main story. The concept narrows the moment to the same day, from home up to the platform, and adds the limit (concept 3) and "no verdict" (concept 11, verdict dropped by the author). The on-board warning (R5) and the re-warnings (R1) are the author's decision of 2026-11-16; F11 supports the on-board moment only in part, since it asks for why and how long, not for the delay at the next stop.

## References

| story | feature | HMW | touchpoints | key quotes | gaps |
|---|---|---|---|---|---|
| F1 | F1 · Own-train alert before leaving `[strong]` (`../04-Synthesis/2026-10-23-02-features-ai.md`) | #1 `[calibrated]` (`../05-Ideation/2026-10-26-01.1-how-might-we-ai.md`) | TP 10 ⚠C5, TP 11 (?), TP 44 | P2 Pt.2 [00:06:15] "Il mio parte da Bassano, fa in tempo ad accumulare un tot di ritardo e quindi, se vedo che mezz'ora di ritardo, magari neanche vado in stazione"; P3 [00:14:29] "può essere che ti avvisi proprio pochi minuti 1º" (?); P1 [00:10:16] "letteralmente 2 minuti 1º del... Dell'annuncio, mi è arrivata una mail." | Open data check never done (`../01.3-Raw/2026-10-24-gaps-notes.md`); concept assumption "The delay is known before the commuter leaves" |

## Rule trace

| rule | story | touchpoint | rests on | marks |
|---|---|---|---|---|
| R1 | F1 | TP 10, TP 11 | P2 Pt.2 [00:06:15] "se vedo che mezz'ora di ritardo"; concepts 1 and 3; moment "same day, from home up to the platform" (concept); re-warning at every change and "back under the limit" warning: author's decision | TP 11 (?); re-warnings not in the sources |
| R2 | F1 | TP 10 | F1 capability "late or cancelled" | |
| R3 | F1 | TP 10 | F1 "so that I can decide"; concept: "the warning gives the facts; the decision stays with the commuter" | concept 8 V `[weak]`; concept 11 `[thin]` |
| R4 | F1 | TP 11, TP 44 | TP 11 and TP 44: the word arrives minutes ahead or late; concept assumption "The delay is known before the commuter leaves" | TP 11 (?) |
| R5 | F11 (in part) | | F11 P1 [00:10:02] "vediamo che il treno sta fermo", [00:16:19] "qual è la tempistica"; on-board warning: author's decision | not in the concept; F11 asks for how long it stays, not the delay at the next stop |
| R6 | F1 (in part) | TP 10 | Author's decision 2026-12-09, from a screenshot of a Trenitalia strike notice (Smart caring) shared by the author | `[weak]` not in the interview material |
| R7 | none | none | Author's decision 2026-12-17: the bell on the home used to lead into another section of the app; a page of its own does what the bell does in other apps. It replaces the decision of 2026-12-09, from screenshots of the Trenitalia "Notifiche" screen | no story asks for it; P7 did not use the bell in the recording |
| R8 | none | none | Author's decision 2026-12-09 (option C of three): the card shows the state at a glance, the notifications keep the history | no story asks for it |
| R9 | F1 (in part) | TP 10 | Author's decision 2026-12-10, after a discussion on the name "Infomobilità": the commuter opens the app on the home, and participants speak of "il mio treno" (P2 Pt.2 [00:06:15] "Il mio parte da Bassano"; P3 [00:14:51] "il numero del tuo treno") | `[weak]` the card is a design choice; no story asks for a home summary |
| R10 | F1 (in part) | TP 10 | Author's decision 2026-12-17, after the first usability test: P7 wanted to see at once that the saved train was cancelled (05-Usability testing/2026-12-16-report-usability-test.md, finding 2) | `[thin]` one participant |

## Verifiability pass

| rule | how it fails | what is missing | what is uncheckable | severity |
|---|---|---|---|---|
| R1 | The delay is given late by the operator (TP 44: minutes before, or half an hour after), so the warning arrives after the commuter has left home. The rule is met; the story is not. | A latest useful time for the warning. In the first usability test P7 says that at 05:50 she would already be out (00:07:47). Known limit: the app cannot warn before the operator does, so since 2026-12-17 the set-up only says that it can happen. | Whether the warning is "in time" cannot be checked without one. | `[note]` |
| R1 | The delay changes often and the commuter gets many warnings in a few minutes. | A minimum change or minimum interval between warnings. | Nothing. | `[fixable]` |
| R2 | None found within the rule's conditions. | | | `[note]` |
| R3 | The reason or the next way is empty and the warning looks broken. | Handled in "Why it is late" and "Another way to make the trip" (they say so). | Nothing. | `[note]` |
| R4 | The commuter reads silence as "on time" and goes to the station. | Whether the app should warn about "no news" unasked. | Nothing. | `[fixable]` |
| R5 | The operator gives no delay for the next stop, and the delay at the last stop reached is out of date. | Nothing the app can check; the rule says what it shows. | Whether the shown delay holds at the next stop. | `[note]` |
| R6 | A long notice pushes the delay warning out of sight in the push banner and the list. | How long a notice may be: the page "Avvisi" shows it in full, under the delay warning when there is one. | Nothing. | `[note]` |
| R7 | The read state is lost on reload in the prototype, so the bell counts warnings already read. | Nothing for the prototype; a real app keeps it. | Nothing. | `[note]` |
| R10 | The home card and the saved train say the same thing in different words ("In orario secondo l'operatore", "In orario"). | Whether the two should use the same words. | Nothing. | `[note]` |

## Assumptions and open questions

- **The delay is known before the commuter leaves.** F1's own circumstance is a train that builds delay on its way; TP 11 and TP 44 show the word arriving minutes ahead or late. Test: the open-data check, for one early train from the Bassano line across several mornings.
- **Silence is understood as "no problem".** Nothing in the material tests it. Test: show P2 a calm morning with no warning and ask what he concludes.
- **The warning reaches the commuter at home.** TP 10 has P2 and P3 checking before leaving; ⚠C5 says the benchmark claims they open an app only to buy tickets. Test: ask P2 how he checked on the last late morning.
- **Warnings at every change are welcome, not noise.** Nothing in the material tests it. Test: show P2 a morning with three warnings in ten minutes and ask whether he would keep them on.
- **The bell and the page "Avvisi" are found and understood** (R7, author's decision, 2026-12-17). Test: in the prototype test, after three warnings, ask participants to find the first one; see whether they use the bell, the state on the saved train, "Altri N aggiornamenti" or none of them. After "Vedi dove si trova il treno", see whether they notice that it unfolds in place and can still find "Vedi alternative".
- **The same limit fits on board.** The limit was set for deciding whether to leave home; on board the commuter may want to know smaller delays, for a connection at Mestre. Test: ask P2 what delay on board would change what he does.
- **The home card is where the commuter looks** (R9, author's decision, 2026-12-10). Nothing in the material shows where participants would look first. Test: a first-click test on the home, asking "dove tocchi per sapere se il tuo treno delle 6 è in ritardo". Watch for confusion between "Treni salvati" and the app's "I miei viaggi" (the tickets bought).
