---
title: "Usability testing · Browser agent run of the test script on the published prototype: tasks 1, 2 and 3"
date: 2026-12-14
activity: observation
source: "A browser agent (Playwright, headless Chrome 390x844) acting as a test user on the published prototype, following the course's agent-run prompt (Lesson 12): it read only the scenario text of each task, and the success criterion only at the end. Run by AI on the author's request"
author: "Eugenia Valentina Muffolini"
channel: web
method: browser agent run of the usability test script, step-by-step log with screenshots
tags: [train, routine, warning, noticing, deciding, alternative, cancellation]
confidence: low
grade: tertiary
status: needs-review
related: [../2026-12-10-plan-usability-test-script.md, ../2026-11-30-usability-test-list.md]
---

# Usability testing · Browser agent run of the test script

- Date: 2026-12-14
- Base link: https://aandreetto.me/prototype/eugenia-muffolini/ (tasks via ?task=1, ?task=2, ?task=3)
- Script version: 2026-12-10-plan-usability-test-script.md, edited 2026-12-14 (commit fb81995)
- Tester: browser agent (Playwright, headless Chrome 390x844)

Note on tooling: the helper has no command to pick an option in a native dropdown, and `check` / `click` by label timed out on the day checkboxes. Workarounds: dropdowns set by focusing them and typing the first letter (keyboard), checkboxes ticked via `clickrole checkbox`. These are helper limits, not prototype faults, but they are logged where they happened.

## Step-by-step

T1.01 Opened ?task=1. Saw the Home: "Acquista un biglietto", "Ricerche veloci", and a section "I miei treni" with "Aggiungi il treno che prendi ogni giorno. Ricevi un avviso solo quando è in ritardo oltre il tuo limite." and a button "Aggiungi un treno". This matches my goal directly.
T1.02 Tapped "Aggiungi un treno". Landed in "Infomobilità" > "I miei treni": "Quale treno prendi ogni giorno?", search by "Percorso" (selected) / "Abbonamento" / "N. treno", dropdowns "Da" and "A", button "Mostra i treni".
T1.03 Set "Da" = Bassano. Helper `fill` failed (dropdown is not a text field); used keyboard instead. Worked.
T1.04 Tried to set "A" = Mestre; my first attempt landed in "Da" by mistake (helper matched "A" inside "Da"). Fixed via keyboard (Tab to "A", typed "m" twice). Result Da = Bassano, A = Mestre. Helper issue, not prototype.
T1.05 Tapped "Mostra i treni". Saw "Treni da Bassano a Mestre", "Tocca un treno per attivare i suoi avvisi." and three trains: 20701 06:02 → 06:58, 20703 06:20 → 07:40, 20705 06:32 → 07:28. No 06:00 train; I took the 06:02 as "my 6:00 train" (screenshot 1-05-train-list).
T1.06 Tapped "20701 · Bassano 06:02 → Mestre 06:58". A settings block appeared below the list: "✓ Treno 20701 trovato Bassano 06:02 → Venezia 07:10", route "6 fermate · 1h 8min", "Dove sali" = Bassano, "Dove scendi" = Mestre, "Sali a Bassano alle 06:02 e scendi a Mestre alle 06:58.", slider "Ritardo che cambierebbe i tuoi piani, in minuti" = 5, day checkboxes all empty, "Salva il treno". On the screenshot the viewport stayed at the top: the new block is only a thin strip above the bottom bar, so a real user may not notice it appeared (screenshot 1-08-settings-filled, taken after the days were ticked, still shows the top of the page).
T1.07 Tried to tick "Lunedì" with `check` and with `click` by text: both timed out (screenshot 1-07-days-not-clickable). Third way, `clickrole checkbox "Lunedì"`, worked. Likely the visible pill sits over a hidden input; a finger tap probably works, but not confirmed.
T1.08 Ticked Lunedì to Venerdì. All five show checked; Sabato and Domenica empty. Left the slider at 5 minutes (a commuter who wants to know about any delay would not raise it).
T1.09 Tapped "Salva il treno". Saw "I miei treni": "Riceverai un avviso quando questo treno avrà 5 minuti di ritardo o più, o sarà cancellato." Card "Treno 20701", Bassano 06:02 → Mestre 06:58, "Limite: 5 minuti", "Giorni: Lun, Mar, Mer, Gio, Ven", "Mostra il treno", "Aggiungi un altro treno". In the screenshot the bottom menu bar sits in the middle of the screen with an empty white area under it (screenshot 1-09-after-save).
T1.10 Task finished, then read the success criterion.

T2.01 Opened ?task=2. Saw the app Home; "I miei treni" lists "Treno 20701 Bassano 06:02 → Mestre 06:58 Nessuna notizia di questo treno dall'operatore". Then the view switched to a phone home screen ("è aperta un'altra app").
T2.02 Waited 4 s. A notification appeared at the top: "Trenitalia, ora: 06:02 Bassano: 35 min di ritardo. Causa: un guasto a un segnale tra Bassano e Castelfranco." with a close "×" (screenshot 2-01-notification).
T2.03 First reaction as participant: my 06:02 is 35 minutes late because of a signal fault between Bassano and Castelfranco. I tap the notification to see what to do.
T2.04 Tapped the notification. Landed in Infomobilità: "Avvisi" card with the same text plus "Inviato alle 05:50", a collapsed "Vedi alternative" and a button "Vedi dove si trova il treno". Below: "I miei treni" with 20701, "Limite: 30 minuti" (screenshot 2-02-after-tap).
T2.05 Opened "Vedi alternative". Saw: "Parte prima: 06:20 → Mestre 07:40", "Arriva prima: 06:32 → Mestre 07:28", "Bus 06:15 → Mestre 07:35", each with "Acquista il biglietto", and "Taxi" with no action (screenshot 2-03-alternatives).
T2.06 Thinking as participant: the late 06:02 leaves about 06:37 and would reach Mestre about 07:33. The 06:32 ("Arriva prima") gets me there at 07:28, earlier than waiting for my train, and I can sleep/leave 30 minutes later. The 06:20 "Parte prima" arrives 07:40, later than everything else, so "prima" is misleading to me: it leaves before the delayed train but is the slowest option. The bus 06:15 → 07:35 is also no better. I pick the 06:32. The reason (a signal fault on the line) makes me a bit worried the delay could grow and could also hit the 06:20 and 06:32 that run on the same line; the screen does not say whether the alternatives are affected. It does not change my choice, but I would want that information.
T2.07 Tapped "Acquista il biglietto" on the 06:32. A full screen "Acquista un biglietto" opened: Mezzo "Treno 20705", Da Bassano, A Mestre, Partenza 06:32, "Prezzo e pagamento non fanno parte di questo prototipo.", "Chiudi" (screenshot 2-04-after-buy). Fine for a prototype. Side note: this dialog did not appear in the accessibility snapshot at all, only in the screenshot.
T2.08 Tapped "Chiudi": back to the alert. Tapped "Vedi dove si trova il treno". Nothing visible changed at the top of the screen (screenshot 2-05-where-is-train); the detail opened further down inside the "I miei treni" card (button now "Nascondi il treno"): "Non ancora partito da Bassano. Partenza prevista alle 06:02.", "Atteso a Bassano alle 06:37 (previsto 06:02), 35 minuti di ritardo.", "Ultimo aggiornamento alle 05:50.", "Fermate: Bassano previsto 06:02 · atteso 06:37". Useful info, but out of view.
T2.09 Task finished, then read the success criterion.

T3.01 Opened ?task=3. App Home with 20701 "Nessuna notizia di questo treno dall'operatore", then phone home screen.
T3.02 Waited 4 s. Notification: "Trenitalia, ora: 06:02 Bassano: cancellato. Causa non ancora comunicata." (screenshot 3-01-notification).
T3.03 First reaction as participant: my train today does not run at all, reason unknown. I need another way to Mestre. Tapped the notification.
T3.04 Landed on "Avvisi": "06:02 Bassano: cancellato", "Causa non ancora comunicata.", "Inviato alle 05:50", "Vedi alternative", "Vedi dove si trova il treno".
T3.05 Opened "Vedi alternative". Same list as task 2: 06:20 "Parte prima", 06:32 "Arriva prima", bus 06:15, Taxi (screenshot 3-02-alternatives). Here "Parte prima" / "Arriva prima" have nothing to compare with (my train is cancelled), so the labels read oddly; I still pick by arrival time.
T3.06 Tapped "Vedi dove si trova il treno" out of curiosity, because the train is cancelled. Expanded the "I miei treni" card below (out of view): "Cancellato.", "Ultimo aggiornamento alle 05:50.", "Fermate: Bassano cancellata" (screenshot 3-03-where-is-cancelled-train). The button label promises a location that a cancelled train does not have.
T3.07 Tapped "Acquista il biglietto" on the 06:32 (20705). Same ticket screen as task 2 (screenshot 3-04-buy-20705).
T3.08 Task finished, then read the success criterion.

## Results

### Task 1: PASS
Criterion: "the 20701 at 06:02 is saved with Monday among its days, without help, within 4 minutes." Saved 20701 with Lun to Ven, no help, straight path Home > "Aggiungi un treno" > Percorso > train > days > "Salva il treno". Time for a human not measurable here; the path was short (about 7 taps plus dropdowns).

Problems found:
- Scenario says "treno delle 6:00", the list only offers 06:02; small mismatch a participant may ask about.
- After tapping a train, the settings block (slider, days, "Salva il treno") appears below the fold and the view does not scroll to it (1-08-settings-filled).
- Days are all unchecked by default; easy to miss them and save with no days (did not test whether saving without days is blocked).
- Day pills could not be clicked by their visible label in automation, only by role (1-07-days-not-clickable). Probably fine for a finger, worth a check on a real phone.
- Slider label "Ritardo che cambierebbe i tuoi piani, in minuti" is understandable but long; default 5 is accepted without thought.
- No setting for when to be warned (e.g. before leaving home); the confirmation text implies it is automatic.
- After saving, the bottom menu bar sits in the middle of the screen with white space under it (1-09-after-save).
- The train card says "Bassano 06:02 → Venezia 07:10" in "Treno 20701 trovato" while I asked Bassano to Mestre; clarified two lines later by "Dove scendi" = Mestre.

### Task 2: PASS
Criterion: participant says which train is late, by how much and why, and opens "Vedi alternative" without a prompt. I stated "06:02 from Bassano, 35 min late, signal fault between Bassano and Castelfranco" from the notification and opened "Vedi alternative" unprompted.

Problems found:
- "Parte prima: 06:20 → Mestre 07:40" is misleading: it arrives later than the delayed train (about 07:33) and later than every other option.
- No info on whether the alternatives on the same line are affected by the same signal fault.
- "Taxi" is listed with no action or info.
- "Vedi dove si trova il treno" opens content far below, out of view; at the top nothing seems to happen (2-05-where-is-train).
- In "I miei treni" the limit shows "Limite: 30 minuti" (preset of this task), different from what I set in task 1; a returning participant could notice.
- The ticket dialog does not appear in the accessibility tree (screen readers may not reach it).

### Task 3: PASS
Criterion: participant says the train will not run and opens "Vedi alternative", without help. Read "06:02 Bassano: cancellato" and opened "Vedi alternative" unprompted.

Problems found:
- "Vedi dove si trova il treno" is offered for a cancelled train; the result is just "Cancellato." and "Bassano cancellata" (3-03-where-is-cancelled-train).
- "Parte prima" / "Arriva prima" have no reference point when the train is cancelled.
- Same alternatives as task 2 with no word on whether they run normally.
- "Taxi" again with no action.
