const cards = [
  [
    "Trace a save",
    "Draw the path from clicking Complete to seeing progress after refresh.",
    "Where does a checkmark live?",
    "The screen can change before storage does. Reload to test persistence."
  ],
  [
    "Trace a save",
    "Draw the path from clicking Complete to seeing progress after refresh.",
    "What crosses the network here?",
    "This first version stores progress in the browser. A future synced version needs a server."
  ],
  [
    "Trace a save",
    "Draw the path from clicking Complete to seeing progress after refresh.",
    "Clear site data. What survives?",
    "The lesson files survive. Local progress disappears. Use a test browser profile."
  ],
  [
    "Read a change",
    "Ask Codex to show the smallest code path for marking a lesson complete. Explain each handoff.",
    "Where do you start reading?",
    "Find the button label and follow its click handler."
  ],
  [
    "Read a change",
    "Ask Codex to show the smallest code path for marking a lesson complete. Explain each handoff.",
    "What is the contract?",
    "Given a lesson ID, record completion once and refresh the count."
  ],
  [
    "Read a change",
    "Ask Codex to show the smallest code path for marking a lesson complete. Explain each handoff.",
    "Why avoid reading every line?",
    "Start with inputs, outputs and failure paths. Inspect details when risk or uncertainty rises."
  ],
  [
    "Design a request",
    "Sketch a future save request and three responses on paper.",
    "What identifies the lesson?",
    "A stable lesson ID survives title changes."
  ],
  [
    "Design a request",
    "Sketch a future save request and three responses on paper.",
    "How do you report invalid input?",
    "Reject the request with a clear reason before writing anything."
  ],
  [
    "Design a request",
    "Sketch a future save request and three responses on paper.",
    "Does a timeout mean failure?",
    "A reply can get lost after the write succeeds."
  ],
  [
    "Model progress",
    "Draw two learners finishing the same lesson. Decide what must be unique.",
    "Why not key by lesson alone?",
    "Two learners would overwrite each other."
  ],
  [
    "Model progress",
    "Draw two learners finishing the same lesson. Decide what must be unique.",
    "What makes one completion unique?",
    "Use the pair of learner ID and lesson ID."
  ],
  [
    "Model progress",
    "Draw two learners finishing the same lesson. Decide what must be unique.",
    "What if lessons are reordered?",
    "Position-based IDs can attach progress to the wrong lesson. Preserve stable IDs."
  ],
  [
    "Choose boundaries",
    "Draw a single app with separate lesson, progress and display responsibilities.",
    "Who calculates the total?",
    "One progress module can count distinct completed lessons."
  ],
  [
    "Choose boundaries",
    "Draw a single app with separate lesson, progress and display responsibilities.",
    "Why separate storage?",
    "A small read and write interface lets you swap storage later."
  ],
  [
    "Choose boundaries",
    "Draw a single app with separate lesson, progress and display responsibilities.",
    "When split a service?",
    "Identify an independent scaling or deployment need first. Separate services add network failures."
  ],
  [
    "Catch a false success",
    "Ask Codex to simulate a failed storage write in a disposable copy. Predict the message.",
    "What can go wrong?",
    "Browser storage can be blocked or full."
  ],
  [
    "Catch a false success",
    "Ask Codex to simulate a failed storage write in a disposable copy. Predict the message.",
    "What should the learner see?",
    "Clearly distinguish temporary progress from a saved result."
  ],
  [
    "Catch a false success",
    "Ask Codex to simulate a failed storage write in a disposable copy. Predict the message.",
    "How do you verify recovery?",
    "Restore writes, save again and reopen the page."
  ],
  [
    "Boss 1 / The missing checkmark",
    "Without hints, diagnose a checkmark that vanishes on refresh. Show two competing explanations and a test that separates them.",
    "Could the write have failed?",
    "Inspect the stored value immediately after saving."
  ],
  [
    "Boss 1 / The missing checkmark",
    "Without hints, diagnose a checkmark that vanishes on refresh. Show two competing explanations and a test that separates them.",
    "Could the read be wrong?",
    "A correct stored value plus a blank screen suggests a read or display problem."
  ],
  [
    "Boss 1 / The missing checkmark",
    "Without hints, diagnose a checkmark that vanishes on refresh. Show two competing explanations and a test that separates them.",
    "Pass condition?",
    "Demonstrate a failure, trace the cause and explain a recovery in one minute."
  ],
  [
    "Grill the idea",
    "Use grill-me on a Review Later feature. Answer who needs it and when.",
    "What pain are we solving?",
    "A learner wants to revisit a hard question quickly."
  ],
  [
    "Grill the idea",
    "Use grill-me on a Review Later feature. Answer who needs it and when.",
    "What is out of scope?",
    "A simple flag can work without reminders or accounts."
  ],
  [
    "Grill the idea",
    "Use grill-me on a Review Later feature. Answer who needs it and when.",
    "How do you measure value?",
    "Try finding a flagged question after closing the lesson."
  ],
  [
    "Write the PRD",
    "Write a five-line PRD and ask Codex to challenge one assumption.",
    "What goes first?",
    "Describe a learner and a concrete problem."
  ],
  [
    "Write the PRD",
    "Write a five-line PRD and ask Codex to challenge one assumption.",
    "Which edge case matters?",
    "Removing the final flag should leave a useful empty state."
  ],
  [
    "Write the PRD",
    "Write a five-line PRD and ask Codex to challenge one assumption.",
    "What counts as done?",
    "A learner can flag, reopen, find and unflag a question."
  ],
  [
    "Slice the spec",
    "Turn the PRD into tickets with observable outcomes.",
    "What is a thin slice?",
    "Flag one question and see its state after refresh."
  ],
  [
    "Slice the spec",
    "Turn the PRD into tickets with observable outcomes.",
    "Why avoid a UI-only ticket?",
    "A visible flag can hide missing persistence."
  ],
  [
    "Slice the spec",
    "Turn the PRD into tickets with observable outcomes.",
    "Which dependency comes first?",
    "Choose a stable question identifier before storing references."
  ],
  [
    "Control context",
    "Run the same read-only question in two fresh Codex chats with different context. Compare evidence.",
    "What context helps?",
    "Include the goal, relevant files, constraints and a test."
  ],
  [
    "Control context",
    "Run the same read-only question in two fresh Codex chats with different context. Compare evidence.",
    "What can distract?",
    "Old plans can contradict current code."
  ],
  [
    "Control context",
    "Run the same read-only question in two fresh Codex chats with different context. Compare evidence.",
    "How do you detect guessing?",
    "Ask for a file location and verify the cited behavior yourself."
  ],
  [
    "Observe an agent",
    "Watch Codex investigate a bug. Write down each tool choice and its result.",
    "What is an agent loop?",
    "Choose an action, observe its result and revise the plan."
  ],
  [
    "Observe an agent",
    "Watch Codex investigate a bug. Write down each tool choice and its result.",
    "What does a tool add?",
    "A file read or test gives evidence beyond a prediction."
  ],
  [
    "Observe an agent",
    "Watch Codex investigate a bug. Write down each tool choice and its result.",
    "When should it stop?",
    "Stop when checks pass or a concrete blocker needs a decision."
  ],
  [
    "Test before building",
    "Ask Codex for a failing test for flag persistence. Check why it fails, then allow implementation.",
    "What makes a useful failure?",
    "It fails because the behavior is missing, not because setup broke."
  ],
  [
    "Test before building",
    "Ask Codex for a failing test for flag persistence. Check why it fails, then allow implementation.",
    "What should the test observe?",
    "Reload and find the same flagged question."
  ],
  [
    "Test before building",
    "Ask Codex for a failing test for flag persistence. Check why it fails, then allow implementation.",
    "Can a green test mislead?",
    "Remove the save step in a scratch copy. The test should fail again."
  ],
  [
    "Boss 2 / Workflow duel",
    "Compare your usual PStack ticket flow with a version that predicts failures first. Use separate copies of the same starting revision.",
    "What stays constant?",
    "Keep the ticket, model, starting files and final checks identical."
  ],
  [
    "Boss 2 / Workflow duel",
    "Compare your usual PStack ticket flow with a version that predicts failures first. Use separate copies of the same starting revision.",
    "What do you record?",
    "Time, available cost data, failed checks, interventions and your explanation."
  ],
  [
    "Boss 2 / Workflow duel",
    "Compare your usual PStack ticket flow with a version that predicts failures first. Use separate copies of the same starting revision.",
    "Pass condition?",
    "Show one difference with evidence and one reason the result may not generalize."
  ],
  [
    "Design sync",
    "Sketch an optional sync service. Ask Codex for a local mock with fake learners only.",
    "Who owns progress across devices?",
    "A shared store needs a rule for reconciling local and remote changes."
  ],
  [
    "Design sync",
    "Sketch an optional sync service. Ask Codex for a local mock with fake learners only.",
    "What happens offline?",
    "Keep pending changes visible and retry when connected."
  ],
  [
    "Design sync",
    "Sketch an optional sync service. Ask Codex for a local mock with fake learners only.",
    "Can a retry undo newer work?",
    "An old write can overwrite a newer edit. Compare versions."
  ],
  [
    "Race two saves",
    "Send two simultaneous completion requests to the local mock. Count records.",
    "Why can checking first fail?",
    "Both requests can read an empty result before either writes."
  ],
  [
    "Race two saves",
    "Send two simultaneous completion requests to the local mock. Count records.",
    "What protects the rule?",
    "Enforce uniqueness in storage and handle the conflict."
  ],
  [
    "Race two saves",
    "Send two simultaneous completion requests to the local mock. Count records.",
    "What is idempotence?",
    "Repeating the same operation leaves the intended state unchanged."
  ],
  [
    "Guard access",
    "Use two fake learners in the local mock. Verify one cannot read the other’s progress.",
    "Who is making the request?",
    "Authentication establishes identity."
  ],
  [
    "Guard access",
    "Use two fake learners in the local mock. Verify one cannot read the other’s progress.",
    "Who may see this record?",
    "Authorization checks permission for this specific resource."
  ],
  [
    "Guard access",
    "Use two fake learners in the local mock. Verify one cannot read the other’s progress.",
    "Is hiding a button sufficient?",
    "The server must enforce access even when the interface is bypassed."
  ],
  [
    "Measure a slow view",
    "Generate sample progress rows locally and time the review list before changing it.",
    "Which number matters?",
    "Measure how long learners wait for the list to become usable."
  ],
  [
    "Measure a slow view",
    "Generate sample progress rows locally and time the review list before changing it.",
    "What might an index cost?",
    "Extra storage and additional work during writes."
  ],
  [
    "Measure a slow view",
    "Generate sample progress rows locally and time the review list before changing it.",
    "When is caching risky?",
    "Stale flags can appear after removal. Decide how to refresh them."
  ],
  [
    "Debug with evidence",
    "Introduce a delayed mock response. Trace one request without logging private content.",
    "How do events connect?",
    "Use a request ID to group related log entries."
  ],
  [
    "Debug with evidence",
    "Introduce a delayed mock response. Trace one request without logging private content.",
    "Why keep timings per step?",
    "A slow response might come from storage, network or rendering."
  ],
  [
    "Debug with evidence",
    "Introduce a delayed mock response. Trace one request without logging private content.",
    "What does a useful error say?",
    "Describe what failed, what was saved and a safe next action."
  ],
  [
    "Review a pull request",
    "Have Codex review a change in a fresh context. Verify every finding before accepting it.",
    "What should a finding include?",
    "A location, a trigger and a concrete consequence."
  ],
  [
    "Review a pull request",
    "Have Codex review a change in a fresh context. Verify every finding before accepting it.",
    "Why inspect the diff?",
    "Unrelated changes can slip into a working feature."
  ],
  [
    "Review a pull request",
    "Have Codex review a change in a fresh context. Verify every finding before accepting it.",
    "What should CI do?",
    "Repeat the agreed checks on a clean checkout."
  ],
  [
    "Boss 3 / The lost reply",
    "In the mock, drop the reply after saving and retry. Prove one completion remains and a second learner is unaffected.",
    "Where did failure happen?",
    "The write succeeded before the response disappeared."
  ],
  [
    "Boss 3 / The lost reply",
    "In the mock, drop the reply after saving and retry. Prove one completion remains and a second learner is unaffected.",
    "What proves correctness?",
    "Inspect stored rows for both learners and the state after reload."
  ],
  [
    "Boss 3 / The lost reply",
    "In the mock, drop the reply after saving and retry. Prove one completion remains and a second learner is unaffected.",
    "Pass condition?",
    "Demonstrate the failure, show the fix and reproduce the check without hints."
  ],
  [
    "Compare architectures",
    "Draw a local-only and hosted version of the trainer. Choose one for the next ten learners.",
    "What does local buy you?",
    "Simple setup and no central collection of progress."
  ],
  [
    "Compare architectures",
    "Draw a local-only and hosted version of the trainer. Choose one for the next ten learners.",
    "What does hosting add?",
    "Shared access, operational costs and responsibility for stored data."
  ],
  [
    "Compare architectures",
    "Draw a local-only and hosted version of the trainer. Choose one for the next ten learners.",
    "What changes your decision?",
    "A real need for cross-device recovery can justify sync."
  ],
  [
    "Rehearse a release",
    "Run a local release rehearsal. Break a disposable copy and restore the last working version.",
    "What is a smoke test?",
    "Open a lesson, reveal a hint, save and reload."
  ],
  [
    "Rehearse a release",
    "Run a local release rehearsal. Break a disposable copy and restore the last working version.",
    "What can rollback miss?",
    "Older code may misread data written by a newer version."
  ],
  [
    "Rehearse a release",
    "Run a local release rehearsal. Break a disposable copy and restore the last working version.",
    "What belongs in a runbook?",
    "Symptoms, checks, recovery steps and proof of recovery."
  ],
  [
    "Read a workflow source",
    "Choose one current primary source for an AI workflow. Reproduce one claim on a small ticket.",
    "What is the claim?",
    "Turn advice into a prediction you can test."
  ],
  [
    "Read a workflow source",
    "Choose one current primary source for an AI workflow. Reproduce one claim on a small ticket.",
    "What is the comparison?",
    "Run the same ticket using your existing approach."
  ],
  [
    "Read a workflow source",
    "Choose one current primary source for an AI workflow. Reproduce one claim on a small ticket.",
    "When should you reject it?",
    "If overhead outweighs the measured benefit, keep the simpler approach."
  ],
  [
    "Coordinate agents",
    "Try a planner and independent reviewer on one ticket. Compare against a single Codex session.",
    "Where can work overlap?",
    "Independent review can happen without editing shared files."
  ],
  [
    "Coordinate agents",
    "Try a planner and independent reviewer on one ticket. Compare against a single Codex session.",
    "What creates conflicts?",
    "Two agents changing the same contract can make incompatible assumptions."
  ],
  [
    "Coordinate agents",
    "Try a planner and independent reviewer on one ticket. Compare against a single Codex session.",
    "Who resolves disagreement?",
    "You decide using requirements and reproducible checks."
  ],
  [
    "Build a skill",
    "Turn one repeated successful review routine into a private Codex skill. Test on an unseen diff.",
    "What triggers the skill?",
    "Describe a specific recurring task."
  ],
  [
    "Build a skill",
    "Turn one repeated successful review routine into a private Codex skill. Test on an unseen diff.",
    "What should it return?",
    "Evidence, unresolved risks and recommended checks."
  ],
  [
    "Build a skill",
    "Turn one repeated successful review routine into a private Codex skill. Test on an unseen diff.",
    "How do you detect overuse?",
    "Try an unrelated request and verify the skill stays out of the way."
  ],
  [
    "Choose your workflow",
    "Write a one-page guide for tiny fixes, risky changes and uncertain product ideas.",
    "When skip a full PRD?",
    "A small reversible fix with a clear test may need only a ticket."
  ],
  [
    "Choose your workflow",
    "Write a one-page guide for tiny fixes, risky changes and uncertain product ideas.",
    "When slow down?",
    "Access control and data loss deserve deeper review."
  ],
  [
    "Choose your workflow",
    "Write a one-page guide for tiny fixes, risky changes and uncertain product ideas.",
    "What belongs in every flow?",
    "An intended outcome and an independent way to verify it."
  ],
  [
    "Final boss / Own the release",
    "Pick a new trainer feature. Lead Codex from problem to tested local release and explain it without AI.",
    "What should you show first?",
    "State the user problem and rejected alternative."
  ],
  [
    "Final boss / Own the release",
    "Pick a new trainer feature. Lead Codex from problem to tested local release and explain it without AI.",
    "What evidence matters?",
    "Demonstrate normal use, a forced failure and recovery."
  ],
  [
    "Final boss / Own the release",
    "Pick a new trainer feature. Lead Codex from problem to tested local release and explain it without AI.",
    "Pass condition?",
    "Trace the data, defend one trade-off, catch a defect and demonstrate rollback. Repeat any missing step."
  ],
  [
    "Bonus / Transfer",
    "Apply the double-save lesson to booking the last seat.",
    "What must stay true?",
    "One seat can have at most one active booking."
  ],
  [
    "Bonus / Transfer",
    "Apply the double-save lesson to booking the last seat.",
    "Can disabling the button guarantee this?",
    "Two different devices can still compete."
  ],
  [
    "Bonus / Transfer",
    "Apply the double-save lesson to booking the last seat.",
    "What should the loser see?",
    "A clear unavailable message and a way to choose another seat."
  ],
  [
    "Bonus / Teach back",
    "Explain your final design to a friend using a restaurant analogy.",
    "What represents the request?",
    "A waiter carrying an order ticket."
  ],
  [
    "Bonus / Teach back",
    "Explain your final design to a friend using a restaurant analogy.",
    "What represents durable storage?",
    "A recorded order that survives a shift change."
  ],
  [
    "Bonus / Teach back",
    "Explain your final design to a friend using a restaurant analogy.",
    "Where does the analogy break?",
    "Digital requests can be repeated automatically without a person noticing."
  ]
];
