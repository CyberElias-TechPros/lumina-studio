import type { SessionLecture } from "../types";
import { understandingTheComputer } from "./computer-basics-understanding";

/**
 * Typing & Computer Basics — 2 weeks · 4 sessions.
 * Session 1 is the standalone tutorial in computer-basics-understanding.ts.
 * Session 2 is below. (Sessions 3 and 4 live in computer-basics-typing.ts.)
 */
export const computerBasicsTypingLessonsA: Record<string, SessionLecture> = {
  "understanding-the-computer": understandingTheComputer,

  "keyboard-and-mouse": {
    summary:
      "Practise the mouse or touchpad, find common keys and learn a comfortable home-row starting position. A short typing baseline shows where to begin; accuracy and comfort matter more than speed on the first day.",
    objectives: [
      "Use a single click, double-click, right-click, scrolling and drag-and-drop on a harmless task",
      "Locate common letter, number, modifier, editing and navigation keys",
      "Use a comfortable home-row position or an agreed accessible alternative",
      "Practise Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+S and Alt+Tab with sample text",
      "Record a timed typing baseline using the same method planned for the final check",
    ],
    blocks: [
      {
        heading: "Mouse and touchpad actions",
        body: [
          "A mouse or touchpad moves a pointer. A **single click** selects a button or item. A **double-click** commonly opens a desktop icon or file. A **right-click** opens a menu of actions for the selected item. **Scroll** moves through a page. **Drag-and-drop** holds an item while moving it, then releases it. The result depends on where you click, so watch the screen after each action.",
          "A laptop touchpad can use taps or gestures instead of separate buttons. Settings, click speed and gestures differ by machine. Use the input method available on your station, or ask for an accessible alternative. You are learning the task, not proving that one particular mouse works for every person.",
        ],
        remember: "One action at a time. Look at the pointer and screen to check what happened.",
      },
      {
        heading: "Find the keys you need",
        body: [
          "Most keyboards have letters, a number row, function keys and a group of editing/navigation keys. Find **Shift**, **Ctrl**, **Alt**, **Enter**, **Spacebar**, **Backspace**, **Delete** and the arrow keys on the keyboard in front of you. Labels and extra keys vary by model and language setting.",
          "A **modifier key** changes what another key does. In many programs, Ctrl+C copies selected text, Ctrl+V pastes, Ctrl+Z undoes, Ctrl+S saves, and Alt+Tab switches between open programs. These are useful examples, not rules for every app. Hold the modifier, tap the letter, then release.",
          "The Windows key usually opens Start. It may have a four-pane symbol. If the key is missing or unsuitable, use the on-screen Start control instead. Keyboard navigation is an option, not a requirement for every learner.",
        ],
        remember:
          "Learn a few useful keys through a harmless practice sentence; the layout can vary.",
      },
      {
        heading: "A comfortable starting position",
        body: [
          "Many touch typists begin with the left fingers on **A–S–D–F**, the right fingers on **J–K–L–;**, and thumbs near the spacebar. Small raised marks on F and J help some people find the row by touch. Start there if it feels comfortable, then move one finger at a time to nearby keys and return to your chosen starting position.",
          "There is no single posture that fits every body or keyboard. Sit or stand comfortably, keep shoulders relaxed and take breaks. Use the learner's preferred hand, touchpad, alternate keyboard or assistive technology. Stop if typing causes pain, numbness or strain and ask for an adjustment; do not practise through pain.",
        ],
        remember:
          "Choose a comfortable position and pause when needed. Accuracy and comfort come before speed.",
      },
      {
        heading: "Short, accurate practice",
        body: [
          "Start with a short line such as `asdf jkl;`. Type slowly enough to notice what appears on screen. If you make an error, correct it once and continue. A few short practice sessions are easier to repeat than one long session that leaves your hands tired.",
          "The class records a one-minute baseline using the supplied passage. For a consistent estimate, use `net WPM = (correct characters ÷ 5) ÷ minutes` and record accuracy separately as `correct characters ÷ total typed characters × 100`. Different test tools may calculate differently, so record the method and compare only like with like.",
          "The course practice target is 15 net WPM with 90% accuracy, but this is not a certificate gate. A learner can improve from their own baseline and leave with a realistic next step even if they are still below that target. Do not use another learner's score as a comparison.",
        ],
        remember:
          "Use the same passage, time and calculation method for baseline and final. Treat the score as feedback, not a ranking.",
      },
      {
        heading: "Save a practice line",
        body: [
          "Use only the class sentence, not a personal message. Select it, copy, paste and undo one action. Save the result as `session-2-practice.txt` in the instructor's named practice folder. Check the path after saving so you can find it again in the files lesson.",
          "If a shortcut does something unexpected, pause and use the program's menu or ask the instructor. The purpose of a shortcut is to do a known action, not to press keys quickly without checking.",
        ],
        remember: "Use practice text, check the result and save it in the requested folder.",
      },
    ],
    demonstration: {
      intro:
        "The instructor models one mouse/touchpad action at a time, shows the keys on the actual class keyboard, then completes a short typing baseline without ranking learners.",
      steps: [
        {
          step: "Demonstrate mouse and touchpad actions",
          detail:
            "On a harmless item, select with one click, open with a double-click, show the context menu, scroll and drag a practice window. If a touchpad is used, demonstrate the available tap/gesture equivalent.",
        },
        {
          step: "Locate common keys",
          detail:
            "Point to the letters, number row, Shift, Ctrl, Alt, Enter, Spacebar, Backspace/Delete and arrows. Name each key's basic purpose and note that layout can vary.",
        },
        {
          step: "Try a comfortable home-row position",
          detail:
            "Show A–S–D–F and J–K–L–; as one common starting position. Invite learners to adjust or use an accessible alternative; stop if the posture causes discomfort.",
        },
        {
          step: "Practise a few shortcuts",
          detail:
            "In the basic text editor, type the supplied sample, select it, copy, paste, undo and save. Verify each result before moving to the next shortcut.",
        },
        {
          step: "Record the baseline",
          detail:
            "Use the supplied one-minute passage and timer. Explain the formula, record WPM and accuracy, and state that the result is private feedback—not a grade or class ranking.",
        },
      ],
    },
    practice: {
      title: "Find, type, save",
      brief:
        "Complete five short tasks with the class sentence. Work comfortably, check each result and ask for a hint only after trying one safe next step.",
      steps: [
        "Use the available mouse or touchpad to select and open the named practice window.",
        "Find Shift, Ctrl, Alt, Enter, Spacebar, Backspace/Delete and the arrow keys.",
        "Type `asdf jkl;` or the agreed accessible alternative, then type the supplied practice sentence slowly.",
        "Copy the sentence, paste it once, undo once and save as `session-2-practice.txt` in the named practice folder.",
        "Take the one-minute baseline and record the method, result and one focus for practice.",
      ],
      standard:
        "The learner can use the available input method, complete the requested shortcut sequence on sample text, save the practice file and record the baseline honestly. The typing target is feedback, not a pass/fail threshold.",
    },
    exercises: [
      {
        title: "Choose the mouse action",
        kind: "Recognition",
        prompt:
          "The instructor asks you to open a desktop icon. Which action is commonly used? What should you look at afterwards?",
        expected:
          "A double-click commonly opens a desktop icon; the learner checks the screen for the opened program or item.",
        solution:
          "A double-click commonly opens an icon. One click may only select it. Watch the screen; touchpads and settings can differ, so ask if the result is unexpected.",
      },
      {
        title: "Copy, paste and undo",
        kind: "Guided",
        prompt:
          "In the practice text editor, type `Practice`, select it, copy and paste it on the next line, then undo once. What should remain?",
        expected:
          "The learner uses the shortcuts in the right order and checks that undo removes the last paste/action.",
        solution:
          "Ctrl+C copies the selected word, Ctrl+V pastes it, and Ctrl+Z undoes the most recent action in many programs. If the result differs, use the menu and ask the instructor rather than pressing keys repeatedly.",
      },
      {
        title: "Find a comfortable starting position",
        kind: "Variation",
        prompt:
          "Try the common home row if it is comfortable. If it is not, show or describe a position/input method that lets you type the practice line comfortably.",
        expected:
          "The learner locates the common home row or agrees on an accessible alternative and can begin the short practice line without pain.",
        solution:
          "A–S–D–F and J–K–L–; are one common starting point. The goal is a comfortable repeatable position; assistive input and adjustments are valid.",
      },
      {
        title: "Read a typing result",
        kind: "Mini-task",
        prompt:
          "A learner types 60 correct characters in one minute. Using the class formula, what is the net WPM? What else should be recorded?",
        expected: "12 net WPM by the formula; record accuracy and test method as well.",
        solution:
          "60 correct characters divided by 5 gives 12 standard words; divided by 1 minute gives 12 net WPM. Record accuracy separately and note the passage, timing and method so a later result can be compared fairly.",
      },
      {
        title: "Pause when typing feels uncomfortable",
        kind: "Challenge",
        prompt:
          "During a drill, a learner reports wrist pain. What should the learner and instructor do?",
        expected:
          "Stop the drill, adjust the setup or input method and ask what support is needed; do not continue through pain.",
        solution:
          "Pause typing, check that the learner is comfortable and offer an adjustment or different input method. Persistent pain needs appropriate support, not more practice.",
      },
    ],
    pitfalls: [
      {
        problem: "You click repeatedly because the computer is slow",
        fix: "Pause and wait for the first action to finish. Look at the pointer or screen before trying again.",
      },
      {
        problem: "The touchpad or mouse action differs from the demonstration",
        fix: "Ask which gesture or setting applies on this computer. Use an accessible equivalent rather than forcing a particular device.",
      },
      {
        problem: "You look down at every key and lose your place",
        fix: "Slow down, find your comfortable starting position and practise a shorter line. Do not cover the keyboard unless you choose that method.",
      },
      {
        problem: "A shortcut changes or closes something unexpectedly",
        fix: "Pause, use Undo if appropriate and ask before repeating it. Practise only on the supplied text.",
      },
      {
        problem: "Your hands hurt or feel numb",
        fix: "Stop typing and tell the instructor. Adjust the setup or use another input method; do not practise through pain.",
      },
      {
        problem: "You feel behind because someone else types faster",
        fix: "Compare your own baseline and final result using the same method. Set a small next goal; speed alone is not a course pass rule.",
      },
    ],
    expertNotes: [
      "Use one local passage and one timing/calculation method for baseline and final. Do not require a third-party typing website, account or software installation.",
      "Model a relaxed, adjustable position rather than prescribing a single posture. Ask privately what input or display support would help.",
      "Do not publish or compare individual speed scores in front of the cohort. The benchmark is formative, not a certificate gate.",
      "Check that shortcut examples behave as described in the specific text editor used in the lab; use menus as an accessible equivalent.",
    ],
    vocabulary: [
      { term: "Single-click", meaning: "Press a mouse button once to select or activate an item." },
      {
        term: "Right-click",
        meaning: "Open a menu of actions for an item in many desktop programs.",
      },
      {
        term: "Modifier key",
        meaning: "A key such as Shift, Ctrl or Alt that changes what another key does.",
      },
      {
        term: "Home row",
        meaning: "A common starting line for touch typing: A–S–D–F and J–K–L–;.",
      },
      {
        term: "Shortcut",
        meaning: "A key combination for an action, such as Ctrl+S to save in many programs.",
      },
      { term: "WPM", meaning: "Words per minute, calculated with the method stated for the test." },
      {
        term: "Accuracy",
        meaning:
          "The proportion of typed characters that match the passage under the stated method.",
      },
    ],
    homework: [
      {
        task: "A2 — Four short typing practices",
        detail:
          "Complete four five-minute practice sessions using the supplied passage when you have access to a computer. Record the date, minutes, result and one focus. If you do not have a device, arrange supervised lab practice. No account, paid service or installation is needed.",
      },
    ],
    mastery: [
      "I can use the mouse or touchpad action the task needs.",
      "I can find common keys and use the agreed comfortable starting position.",
      "I can use a few shortcuts on harmless practice text and check the result.",
      "I can record a baseline and explain why I should compare it only with the same test method.",
    ],
    rubric: [
      {
        criterion: "Mouse/keyboard use",
        passing:
          "Performs the requested action with the available input method and locates the named keys.",
        excellent:
          "Checks the screen after each action, uses an accessible method comfortably and recovers calmly from a mis-click.",
      },
      {
        criterion: "Shortcut sequence",
        passing: "Copies, pastes, undoes and saves the supplied practice text.",
        excellent:
          "Uses shortcuts deliberately, verifies each result and uses a menu/alternative method when needed.",
      },
      {
        criterion: "Typing practice record",
        passing: "Records baseline and final test using the stated method and includes accuracy.",
        excellent:
          "Uses the same passage/timing, notes a specific practice goal and describes progress without comparing against classmates.",
      },
    ],
    faqs: [
      {
        q: "Is the home row the only correct way to type?",
        a: "No. It is a common starting method. Use a comfortable, repeatable position or an accessible input method that works for you.",
      },
      {
        q: "What typing speed do I need to pass this course?",
        a: "There is no speed-only pass rule. The course target is 15 net WPM at 90% accuracy; your instructor records a baseline and final result and helps you choose a next step.",
      },
      {
        q: "Should I practise on a typing website?",
        a: "No account or outside site is needed. Use the class passage or a CEA practice tool approved by your instructor; do not enter personal information into an unfamiliar website.",
      },
      {
        q: "My hands feel uncomfortable. Should I keep going?",
        a: "No. Stop and tell your instructor. The setup or input method can be adjusted; do not practise through pain or numbness.",
      },
      {
        q: "Will this make me fast enough for paid data-entry work?",
        a: "This beginner course builds keyboard control and a practice routine; it does not certify a job-ready typing speed. Different jobs set different accuracy and speed requirements.",
      },
    ],
  },
};
