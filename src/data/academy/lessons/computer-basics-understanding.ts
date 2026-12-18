import type { SessionLecture } from "../types";

/**
 * Typing & Computer Basics — session 1.
 * Public lesson reconciled with the proposed CEA-OFF-001 Session 1 teaching note.
 * Hands-on steps require an authorised practice computer and instructor/owner direction.
 */
export const understandingTheComputer: SessionLecture = {
  reviewed: "2026-12-16",
  summary:
    "Identify common computer parts, reach an authorised Windows practice desktop, open and close one simple program, and choose a safe way to leave the machine. If a screen stays dark or an account is unfamiliar, pause and ask for help; do not open the case or change cables.",
  objectives: [
    "Point to the monitor, computer body, keyboard and pointing device, and describe their basic jobs",
    "Find Start on a Windows practice desktop, open a simple program and close it",
    "Choose sign out or shut down for the situation and explain why cutting power or forcing shutdown is not the first step",
    "Follow a safe first response when a screen stays dark and know when to stop and ask for help",
  ],
  learningPath: {
    fits: "This is the first session of Typing & Computer Basics. It introduces a desktop workflow before the course moves on to keyboard practice, files, the internet and simulated email. You do not need previous computer experience, a personal computer or a personal account to learn these steps.",
    prerequisites: [
      "No computer knowledge is required. A phone is not a substitute for the computer practice, but it can display this lesson while you are in class.",
      "A practice computer is supplied during class. You do not need to own or buy a device for this session.",
      "For hands-on work, use only a computer and classroom practice account assigned by the instructor or an owner who has authorised the practice. A paper or instructor demonstration is an alternative.",
    ],
    unlocks:
      "Session 2, Keyboard & Mouse, builds on finding the desktop and opening a program. Later sessions introduce file organisation, internet practice and local email/form simulations.",
    nextLesson: {
      label: "Session 2: Keyboard & Mouse",
      href: "/classes/computer-basics-typing/keyboard-and-mouse",
    },
    practiceTime:
      "The CEA classroom plan is 105 minutes. The public reading can be paused and revisited. Do hands-on steps only on an authorised practice computer, with the instructor's direction; no shutdown or home practice is required.",
    definitionOfDone: [
      "I can identify the monitor, computer body, keyboard and mouse or touchpad, and describe their basic roles.",
      "On an authorised practice desktop, I can find Start, open a simple program and close it.",
      "I can explain when the instructor wants me to sign out or shut down, and why I must not pull a plug or force a shutdown.",
      "If a screen stays dark or a sign-in screen is unfamiliar, I pause and ask rather than guessing or changing the equipment.",
    ],
    assumptions: [
      "The demonstrated menus are for Windows. Menu names, positions and available options can differ by device and version.",
      "Classroom practice uses an instructor-prepared account. No personal email account, password or verification code is needed.",
      "Shutdown is practised only when the instructor or owner explicitly authorises it. Observing or using a paper scenario is a valid alternative.",
    ],
  },
  blocks: [
    {
      heading: "Start with what you can see",
      body: [
        "A computer can look like one complicated object. You can learn it in small parts: identify the screen and computer body, find the keyboard and pointing device, then notice what the screen shows. The goal today is not to memorise every button. It is to take one safe next step and ask when something is unclear.",
        "Amaka is a fictional learner who uses a phone but has not used a desktop before. Her phone experience is useful, but it does not mean she should already know where Start is or which button belongs to the monitor. The instructor demonstrates first; learners practise on an assigned classroom computer or follow on a picture card.",
        "If you are reading this on a phone, you can read the explanations here. You do not need to find a computer or try any power steps at home. During class, follow the instructor's directions and use only the practice account assigned to you.",
        "A shorter companion note, [Sitting down at a computer for the first time](/blog/sitting-down-at-a-computer), introduces the same idea. This lesson provides the classroom sequence and practice choices.",
      ],
      remember:
        "Pause, identify what is in front of you, and use only the computer and account the instructor has authorised.",
    },
    {
      heading: "Name common parts and their jobs",
      body: [
        "A computer takes information in, works with it, keeps saved information and gives information back. These jobs help you describe what you are looking at; they are not a repair checklist.",
        "**Input** is how information goes in. A keyboard, mouse or touchpad lets you give the computer instructions. **Processing** is work carried out inside the computer. The CPU is a chip inside the computer body, not the whole tower.",
        "**Storage** keeps saved files when the computer is off. **Memory/RAM** is temporary workspace; unsaved changes can be lost if power stops. **Output** is what the computer shows or plays, such as a screen or speakers. A dark screen alone does not tell you what has gone wrong.",
        "You do not need to identify parts inside a case or diagnose a fault in this session. If something does not look right, stop and tell the instructor or owner.",
      ],
      remember:
        "Keyboard and mouse are input; the screen is output. The computer body and the monitor are not the same thing.",
    },
    {
      heading: "Desktop and laptop: identify, do not dismantle",
      body: [
        "On a desktop, the **monitor** is the screen. The **system unit** (also called the computer body or tower) contains the computer's working parts. The keyboard and pointing device provide input. A separate display cable carries the picture from the computer body to the monitor.",
        "A laptop joins the screen, keyboard and computer body in one device. It may have a touchpad below the keyboard, and an external mouse may also be connected. The position and appearance of power buttons and ports vary by model; a picture is a guide to common parts, not a map of every machine.",
        "Point to or name the parts from a safe distance. Do not open a case, force a connector, move a power cable or handle damaged equipment. Tell the instructor if a cable, plug or socket looks unsafe. You do not need a surge protector, UPS or any new equipment to complete this lesson.",
      ],
      remember:
        "A desktop monitor is the screen; the system unit is the computer body. A laptop joins those parts together.",
    },
    {
      heading: "Safe start, sign-in and a dark screen",
      body: [
        "Before anyone presses a button, the instructor confirms that the computer is assigned for practice and ready to use. If the instructor asks you to start it, press the computer's power button once and release it. Wait for the screen to change; repeated presses do not make a slow start safer. If the instructor is demonstrating, watch rather than reaching for the controls.",
        "At sign-in, use only the classroom practice account the instructor has assigned. Do not guess a password, use somebody else's account, say a password aloud or write a password on the workbook. If a password or account is unfamiliar, stop and ask the instructor. No personal password is part of this lesson.",
        "If a screen stays dark, pause. Notice whether the monitor appears to be on and whether the instructor's demonstration has reached the expected screen. Do not press the power button repeatedly, move cables, switch a socket, open the case or try another person's account. Tell the instructor or owner and follow their safe next step.",
        "A dark screen can have more than one cause. This lesson teaches you to notice, pause and ask—not to diagnose or repair the computer. If a device, cable or socket looks damaged, do not touch it; tell the instructor or owner.",
      ],
      remember:
        "Use the assigned account. For a dark screen or unfamiliar prompt: pause, do not guess or handle cables, and ask.",
    },
    {
      heading: "Find the desktop and open one program",
      body: [
        "After the authorised account opens, you may see the **desktop**: the main Windows work screen. The **taskbar** is a strip that usually includes Start and buttons for open programs. Start may appear in a different place on different Windows versions. Look for the Start symbol or ask the instructor rather than changing settings.",
        "A **window** is the area where a program is open. Its controls may include minimise, maximise and close. The icons and exact arrangement can look different between computers. The computer being arranged differently does not mean you have broken it.",
        "With the instructor's direction, open the basic text editor chosen for class—for example, Notepad—using Start search or the route shown by the instructor. Type the fictional word `Practice`, not a password or personal information. Close the program using its window control. If the temporary word triggers a save question, choose not to save only when the instructor confirms it is the practice text.",
        "If the program or menu is missing, stop and ask. Do not install software, change a setting, delete an icon or open a different account to make the screen match this page.",
      ],
      remember:
        "Use Start to find the class program. Practise with fictional text, then close the program—not the computer's power button.",
    },
    {
      heading: "Choose how to leave the computer",
      body: [
        "**Sign out** ends the current user session while leaving the computer on. It is often the right choice on a shared computer when the instructor says the next person will use it. Follow the classroom sign-out procedure; do not leave another person's work open.",
        "**Shut down** closes programs and turns the computer off. Choose it only when the instructor or owner says that this computer should be turned off. Save work that must be kept first, and wait for the shutdown to finish.",
        "**Restart** closes programs and starts the computer again. It is a separate action and is used only when the instructor, owner or support person directs it. This session does not ask you to change power settings or enable options such as Hibernate.",
        "Do not pull a plug, switch off a wall socket, hold the power button or unplug a desktop to end an ordinary session. Those actions can interrupt work or equipment. If the computer stops responding, tell the instructor or owner and follow the local support procedure.",
        "When you are unsure whether to sign out or shut down, pause and ask. The owner or instructor—not the learner—decides whether a shared or classroom computer should be turned off.",
      ],
      remember:
        "Sign out ends your session; shut down turns the computer off. Follow the instructor's direction and never cut power to finish ordinary work.",
    },
    {
      heading: "When the screen or menu looks different",
      body: [
        "Windows versions can place Start and other controls differently. A centred Start button, a left-aligned Start button or a different menu label can all be normal. The instructor can show the equivalent control on the classroom computer.",
        "A classroom computer may already be open when you arrive. Do not type into it or use an account that is not assigned to you. Ask the instructor or owner what to do; do not shut down a machine that other people may need.",
        "If you are using a Mac, Chromebook or phone, the ideas of input, output, saved work and asking for help still apply, but this Windows click-path may not. Do not search for a Windows control on another device. Ask for a demonstration on the device you are authorised to use.",
        "A paper card, picture or instructor demonstration can be used when a computer is unavailable, locked or unsuitable for practice. You are not expected to bring a device, buy equipment or practise an unsupervised shutdown at home.",
      ],
      remember:
        "The screen can differ from the illustration. Follow the job the instructor shows, not a guessed button or account.",
    },
  ],
  figures: [
    {
      id: "four-jobs",
      src: "/images/classes/computer-basics/four-jobs.jpg",
      alt: "A diagram of input, processing, storage and output, showing examples of each computer job.",
      caption:
        "A simple model of a computer's jobs: input carries information in, processing works with it, storage keeps saved work and output shows or plays results. RAM is temporary memory, so unsaved work may be lost if power stops.",
      afterHeading: "Name common parts and their jobs",
    },
    {
      id: "desktop-setup",
      src: "/images/classes/computer-basics/desktop-setup.jpg",
      alt: "A desktop diagram labelling the monitor, keyboard, mouse, system unit and visible power controls.",
      caption:
        "The monitor is the screen; the system unit is the computer body. Use the labels to identify parts from a safe distance. Do not handle cables or sockets as part of this lesson.",
      afterHeading: "Desktop and laptop: identify, do not dismantle",
    },
    {
      id: "laptop-parts",
      src: "/images/classes/computer-basics/laptop-parts.jpg",
      alt: "An open laptop diagram labelling its screen, keyboard, touchpad and common connection areas.",
      caption:
        "A laptop combines parts that are separate on a desktop. Button and port positions vary by model; use the illustration for recognition, not as a reason to press or plug anything without permission.",
      afterHeading: "Desktop and laptop: identify, do not dismantle",
    },
    {
      id: "dark-screen",
      src: "/images/classes/computer-basics/dark-screen.jpg",
      alt: "A safe response to a dark screen: pause, observe without handling equipment, and tell the instructor or owner.",
      caption:
        "The safe first response is to pause and ask. This beginner lesson does not ask learners to move cables, switch sockets, open a case or diagnose a hardware fault.",
      afterHeading: "Safe start, sign-in and a dark screen",
    },
    {
      id: "desktop-screen",
      src: "/images/classes/computer-basics/desktop-screen.jpg",
      alt: "A simplified Windows desktop labelling Start, the taskbar, icons, a program window and its controls.",
      caption:
        "An illustration of common screen areas, not a screenshot of every Windows version. Start and the taskbar may appear in different positions.",
      afterHeading: "Find the desktop and open one program",
    },
  ],
  demonstration: {
    intro:
      "Tell learners what you will do before touching the computer. Use an academy practice device and the prepared classroom account. Learners may observe or use a paper card if the device is not assigned, is already in use or requires a credential they have not been given. Never use a learner's personal account or ask anyone to disclose a password.",
    steps: [
      {
        step: "Identify the parts",
        detail:
          "Point to the monitor, system unit or laptop body, keyboard and mouse/touchpad. Describe their basic roles. Do not ask learners to open the case, move cables or handle a damaged device.",
      },
      {
        step: "Confirm permission before starting",
        detail:
          "Confirm the computer is assigned for class and ready. The instructor demonstrates the power button. A learner may press it once only when specifically invited; otherwise, they observe. Wait for the sign-in screen without repeated presses.",
      },
      {
        step: "Use the authorised practice account",
        detail:
          "Open the temporary classroom practice account using the academy's approved method. Do not display, write down, say aloud or reuse a personal password. If an account or prompt is unfamiliar, stop and resolve it with the instructor before continuing.",
      },
      {
        step: "Find the desktop",
        detail:
          "Point out Start, the taskbar, an icon and an open program window. Note that Start can be left-aligned or centred. Menu names and positions may vary; learners do not change settings to match the diagram.",
      },
      {
        step: "Open a basic program",
        detail:
          "Open the instructor-selected text editor from Start search or the route available on this computer. Type the fictional word `Practice`. No learner name, password or other personal information is needed.",
      },
      {
        step: "Close the program safely",
        detail:
          "Close the text editor. If a save question appears for the temporary word, explain that the instructor has chosen not to keep this practice text, then choose not to save. If the prompt is different, stop and read it together.",
      },
      {
        step: "Choose the appropriate way to leave",
        detail:
          "Show the difference between Sign out and Shut down. Use the option the instructor has assigned for this computer. Shut down only when explicitly authorised; otherwise leave the computer on and follow the classroom sign-out procedure. Never unplug the machine or open its case.",
      },
    ],
  },
  practice: {
    title: "Identify, open, close and choose",
    brief:
      "Work only at a computer assigned by the instructor, with the prepared practice account. If no suitable computer is available, use a picture card or observe the instructor. Do not shut down, move cables or enter a password unless the instructor has authorised the exact step.",
    steps: [
      "Point to or name the monitor, computer body, keyboard and mouse or touchpad.",
      "Find Start and the taskbar on the assigned Windows practice desktop.",
      "Open the class text editor, type the fictional word `Practice`, then close it.",
      "If the temporary text prompts to save, check with the instructor and choose not to save only when told it is safe to discard.",
      "For a shared-computer scenario, say whether the instructor wants you to sign out or shut down; do not make that decision for an unassigned computer.",
      "For a dark-screen scenario, pause, avoid touching the equipment and tell the instructor or owner.",
    ],
    standard:
      "The learner identifies the main parts, finds Start, opens and closes the assigned simple program, uses only fictional text, and chooses or describes the instructor-directed exit. The learner stops and asks about unknown accounts, prompts or dark screens. No shutdown, password entry, cable handling or home computer is required.",
  },
  exercises: [
    {
      title: "Name the parts and their jobs",
      kind: "Recognition",
      prompt:
        "Use the diagram or a classroom computer assigned to you. Identify the monitor, computer body, keyboard and pointing device. Name one thing that sends information in and one thing that shows information out.",
      expected:
        "The learner distinguishes a desktop monitor from its system unit, or identifies the combined laptop body. Keyboard and mouse/touchpad are input; the monitor is output. No internal component needs to be located.",
      solution:
        "On a desktop, the monitor is the screen and the system unit is the computer body. A keyboard and mouse provide input; the monitor provides visual output. A laptop joins the screen, keyboard and computer body. If the device or labels differ, ask the instructor rather than opening or moving it.",
    },
    {
      title: "Open and close a practice program",
      kind: "Guided",
      prompt:
        "On an instructor-assigned Windows practice computer, find Start and open the text editor selected for class. Type the fictional word `Practice`, then close the program. If you do not have an assigned computer, arrange the steps on the paper card instead.",
      hint: "Do not type your name, a password or personal information. Ask before choosing an answer to an unfamiliar save prompt.",
      expected:
        "The learner finds Start, opens the assigned basic program, types only the fictional word and closes the program. No settings, files or accounts are changed.",
      solution:
        "Start opens search or a program list on many Windows computers, though its position varies. Use the class route to open the selected editor. The fictional practice word is temporary; follow the instructor's direction if a save prompt appears. Close the program window, not the computer's power.",
    },
    {
      title: "Choose the safe way to leave",
      kind: "Mini-task",
      prompt:
        "For each classroom situation, say what you would do: (1) the instructor says another learner will use the same computer; (2) the instructor says this assigned practice computer should be turned off; (3) nobody has told you whether you may change the computer's state.",
      expected:
        "The learner follows the instructor's sign-out procedure for the shared computer, shuts down only when explicitly told to, and pauses to ask when no direction has been given. No one pulls a plug or switches off a socket.",
      solution:
        "For a shared computer, follow the instructor's sign-out procedure. Shut down only when the owner or instructor has authorised that action. If there is no instruction, ask before changing the computer's state. Never use a cable or wall switch as the ordinary way to finish.",
    },
    {
      title: "A dark screen: pause and ask",
      kind: "Challenge",
      prompt:
        "A classroom screen stays dark after the instructor has started the demonstration. Write or say one safe first response and two things you will not do.",
      expected:
        "Pause and tell the instructor or owner. Do not repeatedly press buttons, move cables, switch a socket, open the case or guess a password.",
      solution:
        "Stop and tell the instructor or owner. This lesson does not ask you to diagnose a computer. Do not handle cables or sockets, open the case, force a shutdown or try another person's account.",
    },
    {
      title: "An unfamiliar sign-in prompt",
      kind: "Variation",
      prompt:
        "The sign-in screen shows a name you do not recognise, or asks for a password you were not given. What is the next safe step?",
      expected:
        "Stop and ask the instructor or owner. Do not guess, copy a password from someone else or type a personal credential into the unfamiliar account.",
      solution:
        "Pause and ask the instructor or owner to confirm the assigned practice account and approved sign-in method. Do not make guesses or use someone else's credentials. A learner is not expected to solve an account problem during this lesson.",
    },
  ],
  pitfalls: [
    {
      problem: "You press the power button more than once because nothing changes immediately",
      fix: "Stop pressing and wait for the instructor's direction. A slow screen is not permission to keep pressing or to force the computer off.",
    },
    {
      problem: "You are not sure whether the screen or the computer body is the computer",
      fix: "On a desktop, the monitor is the screen and the system unit is the computer body. Point to each from a safe distance or use the diagram. A laptop joins the parts together.",
    },
    {
      problem: "The sign-in screen shows an unfamiliar account or asks for an unknown password",
      fix: "Stop and ask the instructor or owner. Do not guess, use another person's account, write down a password or share a personal credential.",
    },
    {
      problem: "Start or another menu is in a different place from the illustration",
      fix: "Windows versions arrange controls differently. Ask the instructor to show the equivalent control. Do not change settings just to match the picture.",
    },
    {
      problem: "You reach for a cable, socket or computer case to fix a dark screen",
      fix: "Do not handle or open equipment as part of this lesson. Pause and tell the instructor or owner; they decide whether a safe check or support request is needed.",
    },
    {
      problem: "A save question appears after the temporary practice word",
      fix: "Read it with the instructor. Choose not to save only when the instructor confirms the text is disposable practice. Do not close an unfamiliar document or prompt on a shared computer.",
    },
  ],
  troubleshooting: [
    {
      symptom: "The screen stays dark or does not show the expected sign-in screen.",
      likelyCause:
        "The cause is not clear from the screen alone. It may involve the display, the computer or the current setup; a beginner should not diagnose it.",
      check:
        "Pause. Observe from a safe distance and tell the instructor or owner what you see. Do not press repeatedly, move cables, touch a socket, open the case or try a different account.",
      fix: "Let the instructor or owner decide the next safe step or arrange support. Learners may observe or continue with the paper exercise.",
      prevention:
        "Before practice, confirm that the computer is assigned and ready, and know whom to ask if the screen does not respond as expected.",
      whenToStop:
        "Stop immediately if equipment, a cable, plug or socket appears damaged, hot, wet or otherwise unsafe. Do not touch it; alert the instructor or owner.",
    },
    {
      symptom: "The sign-in screen shows an unfamiliar account or asks for an unknown password.",
      likelyCause:
        "The computer may not be on the assigned practice account, or the approved sign-in method may not be available to the learner.",
      check:
        "Read only enough to tell the instructor that the account or prompt is unfamiliar. Do not test a password or ask another learner to enter theirs.",
      fix: "Pause and ask the instructor or owner to provide or confirm the authorised account and procedure. Do not continue until they say it is safe.",
      prevention:
        "The instructor prepares the classroom account before the session and explains how learners can request help without disclosing a personal credential.",
      whenToStop:
        "Stop if the assigned account cannot be confirmed or the screen requests a personal password or verification code.",
    },
    {
      symptom: "The text editor or another program does not close as expected.",
      likelyCause:
        "The program may be waiting for a response or may not be responding. This lesson does not require learners to diagnose or force it closed.",
      check:
        "Pause and read the prompt with the instructor. If no prompt appears or the screen does not respond, tell the instructor or owner.",
      fix: "Follow the instructor's direction. Do not use Task Manager, hold the power button, unplug the device or discard unfamiliar work.",
      prevention:
        "Use only the assigned practice program and the fictional word `Practice`; ask before dismissing a prompt you do not recognise.",
      whenToStop:
        "Stop if the program contains another person's work, a prompt is unfamiliar or the device becomes unresponsive.",
    },
  ],
  safetyNotes: [
    "Use only the classroom practice account and device assigned by the instructor. No personal email account, password, verification code or personal file is needed.",
    "Do not guess a password, share a credential, use another person's account or leave a shared session open. Ask the instructor to confirm the approved sign-in and sign-out method.",
    "Do not open the case, move or unplug cables, force connectors, touch a damaged socket or switch off a wall supply. Report unsafe equipment to the instructor or owner.",
    "Do not shut down or restart a shared or classroom computer unless the instructor or owner explicitly directs you. If the computer stops responding, use the local support procedure rather than an emergency power action.",
    "Learners can use a picture card, observation or an accessible alternative input method. No one needs to buy equipment, own a computer or practise power controls at home.",
  ],
  expertNotes: [
    "The exact Start position, taskbar layout, account prompt and power-menu wording vary by device and Windows version. Teach learners to identify the control's purpose and ask for the local route, not to change settings to match a screenshot.",
    "The input/processing/storage/output model is a vocabulary aid, not a diagnostic tool. In Session 1, the observable learning is component recognition, basic navigation, safe exit decisions and a safe response to a dark screen.",
    "For the demonstration account, use fictional content and clear any temporary practice material using the academy's approved reset procedure after class. Do not use a learner's personal account for the demonstration.",
  ],
  vocabulary: [
    {
      term: "Monitor",
      meaning: "The screen used with a desktop computer. A laptop has a screen joined to its body.",
    },
    {
      term: "System unit / computer body",
      meaning:
        "The main computer body in a desktop, often called the tower. It is separate from the monitor. A laptop joins these parts together.",
    },
    {
      term: "Input",
      meaning:
        "Information or instructions going into the computer, often through a keyboard, mouse or touchpad.",
    },
    {
      term: "Output",
      meaning: "Information the computer shows or plays, such as a screen image or sound.",
    },
    {
      term: "Storage",
      meaning: "The place where saved files are kept when the computer is off.",
    },
    {
      term: "RAM / memory",
      meaning:
        "Temporary workspace used while a computer is running. Unsaved work may be lost if power stops.",
    },
    {
      term: "Desktop",
      meaning: "The main Windows work screen after an authorised account opens.",
    },
    {
      term: "Taskbar",
      meaning:
        "A Windows screen area that commonly includes Start and buttons for open programs. Its position can vary.",
    },
    {
      term: "Sign out / shut down",
      meaning:
        "Sign out ends the current user session while the computer stays on. Shut down closes programs and turns the computer off.",
    },
  ],
  homework: [
    {
      task: "Assignment A1 — put safe steps in order",
      detail:
        "Use the learner card to order these steps: confirm permission; if invited, press the computer's power button once and wait; use the assigned practice account; open and close the assigned program; follow the instructor's direction to sign out or shut down; wait for an authorised shutdown to finish. Add one sentence explaining why you should not pull the plug. A printed card or spoken response is acceptable. No home computer is required.",
    },
    {
      task: "Explain the parts from a picture",
      detail:
        "Optional: use the lesson diagram to name the monitor, computer body, keyboard and pointing device. Explain one input and one output. Do not handle equipment or practise a shutdown at home.",
    },
  ],
  mastery: [
    "I can distinguish a desktop monitor from its computer body, or identify the combined body of a laptop.",
    "I can name the keyboard and pointing device as input and the monitor as output.",
    "On an authorised practice account, I can find Start, open a simple program and close it.",
    "I can explain when the instructor wants a sign-out or an authorised shutdown.",
    "If a screen or account is unfamiliar, I pause and ask instead of guessing, moving cables or opening the case.",
  ],
  rubric: [
    {
      criterion: "Component identification",
      passing:
        "Identifies the monitor, computer body, keyboard and mouse or touchpad, with the desktop/laptop distinction correct.",
      excellent:
        "Also explains a basic input and output role without claiming to diagnose or repair the device.",
    },
    {
      criterion: "Desktop navigation",
      passing:
        "On the authorised practice account, finds Start, opens the instructor-selected simple program and closes it.",
      excellent:
        "Uses only fictional practice text and asks before responding to an unfamiliar save prompt or menu.",
    },
    {
      criterion: "Safe session exit",
      passing:
        "Selects or describes sign out or shut down according to the instructor's direction and does not cut power.",
      excellent:
        "Explains that sign out leaves the computer on while shut down turns it off, and asks when no direction is given.",
    },
    {
      criterion: "Dark-screen response",
      passing:
        "Pauses and tells the instructor or owner instead of repeatedly pressing controls, guessing credentials or opening equipment.",
      excellent:
        "Can state why a dark screen alone is not a diagnosis and identifies unsafe equipment as a stop-and-report situation.",
    },
  ],
  faqs: [
    {
      q: "Do I need my own computer or need to practise at home?",
      a: "No. The academy supplies a practice computer during class. You can use a picture card or observe the instructor when hands-on practice is not appropriate. No home shutdown or device purchase is required.",
    },
    {
      q: "What if I see a password prompt or an account I do not know?",
      a: "Stop and ask the instructor or owner to confirm the assigned classroom account. Do not guess, use another person's account, or share a personal password or verification code.",
    },
    {
      q: "Do I always shut down when I finish?",
      a: "No. Follow the instructor or owner's direction. A shared computer may need to stay on for the next person, so the class may ask you to sign out instead. Shut down only when authorised.",
    },
    {
      q: "What should I do if the screen stays dark?",
      a: "Pause and tell the instructor or owner. Do not repeatedly press buttons, move cables, switch off a socket or open the computer case. This lesson teaches a safe first response, not hardware repair.",
    },
    {
      q: "My Windows screen looks different from the diagram. Is it wrong?",
      a: "Not necessarily. Start and other controls move between devices and Windows versions. Ask the instructor to show the matching control; do not change settings just to copy the illustration.",
    },
  ],
};
