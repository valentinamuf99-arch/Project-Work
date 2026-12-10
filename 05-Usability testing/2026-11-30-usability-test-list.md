---
title: "Usability testing · What is still to test: every open assumption from specifications 00 to 05, grouped by how it can be checked"
date: 2026-11-30
activity: plan
source: "The 'Assumptions and open questions' sections of specifications 00 to 05 in 02-Research/06-Specifications/, as of 2026-11-30, gathered by AI on the author's request"
author: "Eugenia Valentina Muffolini"
channel: web
method: list of test items collected from the specifications, every item traced to its specification
tags: [train, routine, deciding, warning]
confidence: medium
grade: tertiary
status: draft
related: [2026-12-10-plan-usability-test-script.md, ../02-Research/plan.md, ../02-Research/06-Specifications/2026-11-02-spec-00-technical-base.md, ../02-Research/06-Specifications/2026-11-02-spec-01-my-train-and-my-limit.md, ../02-Research/06-Specifications/2026-11-02-spec-02-warned-about-my-own-train.md, ../02-Research/06-Specifications/2026-11-02-spec-03-another-way-to-make-the-trip.md, ../02-Research/06-Specifications/2026-11-02-spec-04-following-my-train-stop-by-stop.md, ../02-Research/06-Specifications/2026-11-02-spec-05-why-it-is-late.md]
---

# Usability testing · What is still to test

This note gathers, in one place, every item marked "Test:" in the specifications for the prototype (00 to 05), plus the assumptions they leave untested. Each item says what is assumed, why it is open and how to check it, with the specification and rule it comes from. Nothing here is new evidence: it is a list of questions. The specifications stay the source; when an item changes there, it changes here.

Items are grouped by how they can be checked: by watching participants use the prototype, by asking participants, or without participants.

## How to read the list

Each item is one line: **the assumption**, then why it is open, then the test, then the source in brackets (specification and rule). Participant codes (P1 to P6) are the interview participants named in the specifications. 23 items come from a "Test:" line; 2 more are open checks without one, marked "no test written yet".

## In the prototype session: watch what participants do

These are checked by giving participants the prototype and observing, without explaining first.

1. **The 5-minute default limit.** It rests on no participant: P2's limit is 30 minutes. Test: see whether participants change the 5 or keep it without reading it. (Spec 01, R3)
2. **The limit goes from 5 to 30 minutes, in steps of 5,** on a slider, so that a large limit takes one gesture. Only P2 states a limit, 30 minutes, the top of the range. Test: see whether 30 is enough, whether anyone wants a value between two steps (for example 8 or 12), and whether the slider is easy to use on the phone. (Spec 01, R3)
3. **Editing the set-up is not needed.** No rule exists: today the commuter removes the train and sets it up again. Test: see whether anyone looks for a way to edit. (Spec 01)
4. **Silence is understood as "no problem".** Nothing in the material tests it. Test: show P2 a calm morning with no warning and ask what he concludes. (Spec 02)
5. **Warnings at every change are welcome, not noise.** Test: show P2 a morning with three warnings in ten minutes and ask whether he would keep them on. (Spec 02)
6. **Showing both "first to leave" and "first to arrive" helps rather than confuses.** Author's decision. Test: show P2 and P6 the two lines and ask which one they would act on. (Spec 03)
7. **The reason for the delay helps the decision before boarding.** P2 decides on minutes, not causes. Test: show P2 and P6 the same warning with and without the reason and ask what each would do. (Spec 05)
8. **P6 would use a working app.** P6 uses no app today. Test: show P6 the warning and ask whether she would receive it on her phone. (Spec 05)
9. **Updated warnings that only add or change the reason are wanted, not a nuisance.** No participant gets any warning today, so the question never came up. Test: show P1 and P6 such a sequence and ask whether it helps or annoys. (Spec 05)

## Questions to ask participants

These are about the participant's own commute; the prototype can open the topic but the answer is a fact about their life.

10. **More than one usual train, and two is enough.** P4 takes either of two trains depending on her timetable. Test: ask each participant how many different trains they take in a week. (Spec 01)
11. **A commuter sets a threshold.** Only P2 states one. Test: ask P3, P5 and P6 at what delay they would change plans, and whether they would set it in advance. (Spec 01, R3)
12. **The commuter knows the train's number.** P3 does; nothing shows P2 or P6 do. Test: ask P2 and P6 how they name their train. (Spec 01, R1)
13. **Removing a saved train is needed.** It rests on no story. Test: ask whether their usual train changes with jobs, terms or timetables, and how often. (Spec 01, R5)
14. **The warning reaches the commuter at home.** P2 and P3 check before leaving; the benchmark claims they open an app only to buy tickets. Test: ask P2 how he checked on the last late morning. (Spec 02)
15. **The same limit fits on board.** On board the commuter may want smaller delays, for a connection at Mestre. Test: ask P2 what delay on board would change what he does. (Spec 02)
16. **There is a workable other way to show.** P2 says there is none on his route. Test: ask P2 what he actually did on the last morning the first train was late. (Spec 03)
17. **The commuter wants to buy the ticket from the warning.** P3 travels on a monthly pass. Test: ask P2 and P6 how they bought a ticket the last time they took a different train. (Spec 03, R4)
18. **Following the train stop by stop has a use.** No decision is shown that P3 would make with the time. Test: ask P3 what she did the last time she followed her train from home. (Spec 04)

## Without participants: data and author checks

These need no session; most depend on the open-data check, which the plan lists as never done.

19. **The delay is known before the commuter leaves.** Test: the open-data check, for one early train on the Bassano line across several mornings. (Spec 02)
20. **The operator's running information covers the other trains.** No test written yet: it depends on the same open-data check. (Spec 03)
21. **The operator's running information is right.** Reviewers say the live status is wrong. Test: the open-data check against the station board for several runs. (Spec 04)
22. **A cause is known when the warning is sent.** Test: the open-data check. (Spec 05)
23. **The mock values are realistic.** Train numbers and most times are invented. Test: the author checks the scenarios in the prototype's data before the first session. (Spec 00)
24. **The extra prototype modules are accepted.** Test: whether the author keeps the store module or prefers it inside the main script. (Spec 00)
25. **Bus times for other ways are made up.** A real product would need the bus operators' data. No test written yet. (Spec 03)

## Still open choices, not tests

These are decisions left open in the specifications, listed so they are not lost: spec 00, R4 light DOM or Shadow DOM, R9 clock moved by hand only or also running by itself, R10 facilitator controls on the same page or a second device, R12 system notifications or not; spec 01, R3 whether a limit of zero is allowed.
