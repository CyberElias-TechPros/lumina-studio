import type { SessionLecture } from "../types";

/** Typing & Computer Basics — sessions 3 and 4. */
export const computerBasicsTypingLessonsB: Record<string, SessionLecture> = {
  "files-and-internet": {
    summary:
      "Files are easier to find when you know their names and locations. Practise a small folder structure, the main file operations, a browser search and a download from a known CEA practice link. Use fictional files only; an extension or padlock icon is not proof that a file is safe.",
    objectives: [
      "Explain the difference between a file, a folder, a filename and a path",
      "Create folders and practise rename, copy, move, delete and restore with supplied files",
      "Use a clean practice USB drive without removing it during a file operation",
      "Navigate a browser and refine a search using a few specific words",
      "Find and download the known CEA practice file after checking its source and expected type",
      "Explain what upload means and why only approved, non-sensitive practice files should be uploaded",
    ],
    blocks: [
      {
        heading: "Files, folders and paths",
        body: [
          "A **file** is one saved item: a text note, photograph or spreadsheet. A **folder** holds files and other folders. On a Windows computer, File Explorer lets you see and organise them. A path shows where an item is. In `Documents\\CEA-Practice\\Notes\\class-note.txt`, the folders are `CEA-Practice` and `Notes`; `class-note.txt` is the file.",
          "A filename often has an **extension** after the last dot, such as `.txt`, `.jpg` or `.pdf`. It gives a clue about the type of file, but it does not prove that the contents are safe or that the name is honest. Windows may hide extensions. If the instructor turns them on, use the setting for the Windows version in the lab; the menu may look different.",
          "Start in the folder named for the task. Look at the address/path area to check where you are. If you cannot find an item, pause and read the path before searching everywhere or saving another copy.",
        ],
        remember:
          "A path is the file's address. Check the folder location before you save or move anything.",
      },
      {
        heading: "Six useful file operations",
        body: [
          "**Create** makes a new folder or file. **Rename** changes its name. **Copy** creates another version and leaves the first one where it was. **Move** changes where the item is stored. **Delete** removes it from its current folder. On many Windows computers, a file deleted from the internal drive can be restored from the Recycle Bin; removable-drive and permanent-delete behaviour may differ.",
          "Practise these actions only with the supplied fictional files. After a copy, check both locations. After a move, check that the file appears in its new location. If something was deleted, ask the instructor before emptying the Recycle Bin. The Recycle Bin is not a backup and does not guarantee secure erasure.",
          'A clear name helps another person recognise the file later. A simple pattern is date, subject and version, for example `2026-12-16_class-note_v1.txt`. Spaces are usually acceptable; use a short, consistent name and avoid characters Windows does not allow, such as `\\ / : * ? " < > |`.',
        ],
        remember:
          "Copy leaves an original; move changes its location. Verify the result before deleting a practice item.",
      },
      {
        heading: "USB drives: wait, close, follow the lab steps",
        body: [
          "A USB drive is removable storage. Open File Explorer to see whether Windows recognises it. Copy the instructor's harmless practice file, wait for the copy to finish, close any file opened from the drive, and use the Windows Eject option if the lab's procedure calls for it. Follow any on-screen message before removing the drive.",
          "Windows settings and drive types differ, so do not assume every computer shows the same icon or message. The important habits are: use a clean practice drive, do not pull it out while copying or while a file is open, and ask for help if Windows says it is still in use. A USB copy is useful practice, but one removable copy is not a complete backup plan.",
        ],
        remember:
          "Wait for transfers to finish, close files, and follow the lab's safe-removal procedure.",
      },
      {
        heading: "Browser and search",
        body: [
          "A **browser** opens websites. Its **address bar** shows the current web address and can also accept search words. A **tab** holds one page; Back returns to the previous page. Use the controls shown in your browser—the exact icons and shortcuts can differ.",
          "A search works better when you choose a few useful words. For example, search `CEA computer basics practice file` rather than typing a long request. Add a location or year only when it matters. If results are poor, change the words and check who published the page before using it.",
          "Read the website address, not only the page design. HTTPS means the connection is encrypted; it does not prove that the website is genuine. If the address is unexpected or you are not sure who owns it, stop and ask the instructor.",
        ],
        remember:
          "Check the website address and who published the page. A polished page or HTTPS alone is not a trust check.",
      },
      {
        heading: "Download and upload safely",
        body: [
          "A **download** copies a file from a website to your device. For this lesson, use the known CEA file: [download the fictional practice attachment](/files/computer-basics/practice-attachment.txt). Check that you are on the CEA course page, that the expected name is `practice-attachment.txt`, and that the type matches the task. Find it in Downloads before opening it. If the source, name or type differs, stop and ask. If internet is unavailable, use the clean offline copy supplied by the instructor and schedule the live source/download check for later; do not substitute an unfamiliar file.",
          "An extension such as `.txt` or `.pdf` is only one clue. Do not open an unexpected attachment or run an installer just because its name looks familiar. Do not install software in this course. The supplied text file is fictional and intended for the practice activity.",
          "An **upload** sends a file from your device to a website. A Choose File or Browse button lets you locate an item before confirming. Sites may set file-size or format limits; read their instructions rather than guessing. For class, use only the fictional file and a CEA practice destination. Never upload personal, customer, bank, health or employer information into an unknown service.",
        ],
        remember:
          "Use the known CEA sample, check its source and expected name/type, and never use private data in practice.",
      },
    ],
    demonstration: {
      intro:
        "The instructor creates a small folder structure, demonstrates one file operation at a time, then downloads the known CEA practice attachment. The example uses only fictional material.",
      steps: [
        {
          step: "Create a folder and read its path",
          detail:
            "In Documents, create `CEA-Practice`, then `Notes` inside it. Point to the path and read it left to right so learners can see where the folder lives.",
        },
        {
          step: "Save a practice note",
          detail:
            "Open the text editor, type `Practice note`, and save it as `class-note.txt` in the Notes folder. Reopen the folder and check the location.",
        },
        {
          step: "Copy, rename and move a duplicate",
          detail:
            "Use a supplied duplicate: copy it to Downloads, rename the copy `practice-copy.txt`, move that copy to Notes, and verify the original remains in its starting location.",
        },
        {
          step: "Restore a practice file",
          detail:
            "Delete only the instructor-provided duplicate, then check whether it appears in the Recycle Bin and restore it. Explain that removable drives and permanent deletion can behave differently.",
        },
        {
          step: "Use a clean USB drive",
          detail:
            "Copy the harmless sample, wait until the operation has finished, close the file and follow the lab's Eject/removal procedure. Do not remove it during a transfer.",
        },
        {
          step: "Check the CEA source and download the known file",
          detail:
            "When online, open the CEA course page, point to its address and practice link, then download the fictional text file and locate it in Downloads. Check its expected name/type before opening. If internet is unavailable, demonstrate with the clean instructor-provided copy and mark the live source/download check pending for a connected session.",
        },
      ],
    },
    practice: {
      title: "Create, place, find",
      brief:
        "Use the supplied practice file to build a two-folder structure, perform the named file operations and download one known CEA file. Practise safely and check the result after each action.",
      steps: [
        "In Documents, create `CEA-Practice` with `Notes` and `Downloads` inside it.",
        "Save a short fictional note in Notes and read its path.",
        "Copy the supplied attachment to Downloads, rename the copy, and move it to Notes.",
        "Delete and restore only the instructor-provided duplicate, if the lab machine supports it.",
        "When online, download the known CEA practice file, check its source/name/type, and show where it was saved. If offline, use the instructor-provided copy and record the live download check as pending.",
        "If a clean USB drive is available, copy the practice file and follow the lab's removal steps.",
      ],
      standard:
        "The final folder names and file paths match the task; the learner can distinguish copy from move, finds the downloaded CEA sample and checks its source/name/type before opening it. Any USB task is performed without interrupting a transfer.",
    },
    exercises: [
      {
        title: "Read a file path",
        kind: "Recognition",
        prompt:
          "Look at `Documents\\CEA-Practice\\Notes\\class-note.txt`. Name the folder that directly contains the file and the filename.",
        expected:
          "The `Notes` folder directly contains `class-note.txt`; it is inside `CEA-Practice` under Documents.",
        solution:
          "Read the path left to right. `Documents` contains `CEA-Practice`, which contains `Notes`, which contains `class-note.txt`.",
      },
      {
        title: "Copy or move?",
        kind: "Guided",
        prompt:
          "Grace Stores wants one copy of a fictional stock note in the Archive folder and wants to keep the working note in Notes. Should you copy or move it?",
        hint: "Which action leaves the original in Notes?",
        expected:
          "Copy the note, then check that one version remains in Notes and a second is in Archive.",
        solution:
          "Copy, because Grace Stores needs both the working file and an archived copy. Move would take the only item out of Notes. Use only the supplied fictional example.",
      },
      {
        title: "Check a known download",
        kind: "Variation",
        prompt:
          "The instructor asks you to download `practice-attachment.txt` from the CEA course page. What source, name and type will you check before opening it?",
        expected:
          "The learner checks the CEA address, the expected filename `practice-attachment.txt`, and `.txt`; if any detail differs, they stop and ask.",
        solution:
          "Start from the CEA course page, check the address and link, then confirm the name and expected text-file type. Those checks lower risk but do not make every download automatically safe; ask if it differs from the task.",
      },
      {
        title: "What does upload mean?",
        kind: "Mini-task",
        prompt:
          "A practice form has a Choose File button. In one sentence, explain what happens when you select the supplied fictional text file and confirm the upload.",
        expected:
          "The file is sent from the computer to the website; the learner knows to use only an approved practice destination and fictional data.",
        solution:
          "Uploading sends a file from your device to a website. Check the destination and instructions first, and use only a supplied fictional file for class.",
      },
      {
        title: "A missing file",
        kind: "Challenge",
        prompt:
          "You saved `class-note.txt` but cannot see it in the folder you expected. Name two calm checks before you save another copy.",
        expected:
          "The learner checks the current path/location, Downloads or the Save dialog location, and uses File Explorer search only if needed.",
        solution:
          "Read the path in File Explorer and check the location shown in the Save dialog. Look in the named practice folders or Downloads; if you still cannot find it, search by the exact filename or ask the instructor before making duplicates.",
      },
    ],
    pitfalls: [
      {
        problem: "You save a file and cannot find it",
        fix: "Read the path and check the Save dialog's location. Look in the named folder or Downloads before saving another copy.",
      },
      {
        problem: "You are not sure whether an action copied or moved the file",
        fix: "Check both the original and destination folders. Copy should leave the original; move changes its location.",
      },
      {
        problem: "A file is missing after removal of a USB drive",
        fix: "Do not format the drive or keep trying random repairs. Tell the instructor, who can check the practice file and drive safely.",
      },
      {
        problem: "The download name or source differs from the lesson",
        fix: "Do not open it. Stop and ask the instructor; extension and page appearance are not proof of safety.",
      },
      {
        problem: "A form asks you to upload a personal document",
        fix: "Do not use it for this practice. Use only the supplied fictional file and approved CEA practice destination.",
      },
    ],
    expertNotes: [
      "Demonstrate one file action at a time and ask learners to predict where the file will appear before clicking.",
      "Do not use learner-owned files, customer data or real account documents. Reset the practice folder and browser after the cohort.",
      "Use the static CEA sample link as the known source. Confirm the link and filename still work before class; if not, mark the live download evidence pending and reschedule it.",
      "USB removal policy and Recycle Bin behaviour vary across Windows versions and drive settings. Teach the lab's actual steps, close files and never interrupt a transfer.",
      "HTTPS encrypts a connection but does not certify the publisher. Keep the lesson focused on the known source, expected task and asking when something differs.",
    ],
    vocabulary: [
      { term: "File", meaning: "One saved item, such as a text note or photograph." },
      { term: "Folder", meaning: "A container for files and other folders." },
      { term: "Path", meaning: "The location of a file, read from its drive/folder to its name." },
      {
        term: "Extension",
        meaning: "The filename ending that gives a clue about file type; not proof of safety.",
      },
      { term: "Copy / move", meaning: "Make another version / change where the item is stored." },
      {
        term: "Download / upload",
        meaning: "Copy from a website to your device / send a file from your device to a website.",
      },
      { term: "Browser", meaning: "A program used to visit websites." },
      {
        term: "Source",
        meaning:
          "The website or person that provides a page or file; check that it is the intended one.",
      },
    ],
    homework: [
      {
        task: "Practise the folder path",
        detail:
          "If you have access to a practice computer, make `CEA-Practice\\Notes` and `CEA-Practice\\Downloads` with the supplied fictional files. If not, draw the folder tree in your workbook and arrange a supervised practice time. Do not reorganise personal or work files.",
      },
      {
        task: "Refine one safe search",
        detail:
          "Write a broad search phrase for the CEA practice file, then a shorter phrase using its name. Compare which helps you identify the intended CEA link. Do not click unfamiliar results or sign in to a service.",
      },
    ],
    rubric: [
      {
        criterion: "File and folder management",
        passing:
          "Creates the named folders and performs the requested file operation with supplied files.",
        excellent:
          "Reads the path, explains copy versus move, checks the result and uses a clear filename without changing unrelated files.",
      },
      {
        criterion: "USB handling",
        passing:
          "Copies the practice file and follows the lab's removal steps without interrupting a transfer.",
        excellent:
          "Closes the file, waits for the transfer and can explain why the lab uses its eject procedure.",
      },
      {
        criterion: "Browser and source check",
        passing: "Finds the CEA practice link, downloads the expected file and locates it.",
        excellent:
          "Checks the CEA source, expected filename/type and saved location; stops if any detail differs.",
      },
      {
        criterion: "Upload concept and privacy",
        passing:
          "Explains that upload sends a file to a website and selects only approved fictional practice data.",
        excellent:
          "Checks the destination and stated requirements before confirming; refuses to upload private data to an unknown service.",
      },
    ],
    faqs: [
      {
        q: "Why did my downloaded file open in the browser instead of saving?",
        a: "Some browsers display a text or PDF file. Use the browser's download control or right-click/save option if available, then check the Downloads folder. The exact control varies by browser.",
      },
      {
        q: "Does a `.txt` or `.pdf` ending prove a file is safe?",
        a: "No. It is a clue about the expected type, not proof. Check the intended source and task; ask the instructor if anything differs.",
      },
      {
        q: "Should I empty the Recycle Bin?",
        a: "Not during practice. The instructor may need to restore a supplied sample. Ask before deleting or emptying anything you do not recognise.",
      },
      {
        q: "When can I remove a USB drive?",
        a: "Wait for copying to finish, close files from the drive and follow the lab's safe-removal instructions. Settings can vary by computer.",
      },
      {
        q: "Can I use my own customer or family files to practise?",
        a: "No. Use the fictional files supplied for class. Do not upload or share private information during a practice task.",
      },
    ],
  },

  "digital-independence": {
    summary:
      "Practise a safe message, a simple form and a response to a suspicious request without using a personal account. The CEA pages are local simulations: they do not send email or submit answers. Finish by showing a short computer workflow on fictional practice files.",
    objectives: [
      "Identify the recipient, subject, message and attachment in an email",
      "Attach a supplied fictional file and complete a simulated send to an example.test address",
      "Complete a mock form using supplied fictional details and read its confirmation",
      "Explain why passwords and one-time codes must stay private",
      "Recognise a pressure or credential request and choose a safe way to verify it",
      "Complete the short final computer workflow independently",
    ],
    blocks: [
      {
        heading: "Email has four parts to check",
        body: [
          "A message has a **recipient** (To), a **subject**, a **body** and sometimes an **attachment**. The recipient decides who sees it. The subject tells them what it is about. The body contains the message. The attachment is a separate file included with it. Before sending, check all four. A clear subject such as `Practice file attached` is easier to understand than `Hello`.",
          "The academy has a [local email practice page](/files/computer-basics/email-practice.html). It has a sample inbox, a compose form and a simulated Sent folder. It does **not** connect to an email provider. It does not send or save your message, read the contents of your file, or need a password. When you close or reload it, the practice message disappears.",
          "Download the fictional `practice-attachment.txt` from the sample inbox. Use the file the instructor names; do not choose a photo or document from your own device. In the compose form, use the fictional `practice.partner@example.test` address, write a short subject and message, attach the practice file, then check the recipient and filename before you select **Send simulated email**. The confirmation means the practice steps worked; it does not mean a real person received anything.",
          "In a real email service, the buttons may look different. The order still helps: choose the recipient, write a useful subject, write the message, attach the intended file and check everything before sending. Never use a personal inbox during this class, and never type a password or verification code into a message.",
        ],
        remember:
          "Check To, subject, body and attachment. The CEA practice page simulates sending; it does not send mail.",
      },
      {
        heading: "Forms: read the label, then check the result",
        body: [
          "A form collects answers in fields. A text box takes words; a menu offers choices; a checkbox records a yes/no selection. An asterisk often means a field is required. Read the label before typing, complete only the information the practice asks for, and check your answers before selecting Submit.",
          "The [CEA form practice page](/files/computer-basics/practice-form.html) is local. It uses fictional sample details and displays a confirmation in the browser. It does not transmit or store the answers. If you see a validation message, read it and correct one field at a time. That is normal; it is not a sign that you have broken the computer.",
          "Real forms can request sensitive information. Before entering it, check that you are on the intended website and that the information is necessary. Do not enter bank details, passwords or private records into an unfamiliar form. If a field or request does not make sense, stop and ask a trusted person before submitting.",
        ],
        remember:
          "A confirmation on a practice page confirms only the practice. Use fictional details, and check a real form before sharing sensitive information.",
      },
      {
        heading: "Keep passwords and codes private",
        body: [
          "A **password** or **passphrase** is a secret that helps prove you may use an account. Keep it private and use a different one for each important account. Long, hard-to-guess passwords are generally easier to protect with a reputable password manager than by reusing one short password everywhere. Service rules differ, so do not rely on a fixed mix of capital letters and symbols as the only test of strength.",
          "A **password manager** can help generate and store unique passwords behind one master secret. Use one only if you understand the product and can protect its master secret; the academy does not ask learners to install one during this beginner course. Never write your personal master secret in this workbook or tell it to an instructor.",
          "**Multi-factor authentication (MFA)** adds another way to confirm that it is you, such as an authenticator prompt, security key or one-time code. It can make an account safer, but a code is still private. Do not read a code to a caller or type it into a page opened from an unexpected message. The instructor will explain the idea; learners do not change security settings on their personal accounts during class.",
        ],
        remember:
          "A real support worker should not need you to reveal your password or one-time code. Keep both private, even when a message sounds urgent.",
      },
      {
        heading: "Pause and verify suspicious messages",
        body: [
          "**Phishing** is a message that pretends to be from someone trustworthy so you will share information, send money or open a link or file. Warning signs can include an unexpected request, pressure to act immediately, a request for a password or code, an unfamiliar sender, or a link whose address does not match the organisation. A mistake-free message can still be fake, and a spelling error alone does not prove a scam.",
          "If a message says an account will close, a prize is waiting or a fee must be paid now, pause. Do not reply, use the message's link or share a code. Open the official app you already use, type a known address yourself, or contact the organisation through a number or address you found independently. If you are unsure, ask the instructor or a trusted adult before acting.",
          "Class examples are fictional cards, not real screenshots. Do not bring a private message to class or show someone else's account. If you receive a real suspicious message, follow the organisation's official reporting instructions and avoid forwarding private information to classmates.",
        ],
        remember:
          "Pause → do not share a secret → verify through a contact route you choose independently.",
      },
      {
        heading: "Optional next steps: meetings and cloud storage",
        body: [
          "An online meeting lets people talk or see a shared screen. Cloud storage keeps files on a provider's computers so they can be reached from another device. These are useful topics, but this short course does not assess account setup, sharing permissions or meeting controls. Do not upload a real file or create a cloud account for today's practice.",
          "When you learn those tools later, use fictional practice files, check who can view a shared link and ask before sharing a screen. Never assume that a file is private just because it is stored in a cloud folder.",
        ],
        remember:
          "Meetings and cloud storage are optional orientation here, not a skill this course certifies.",
      },
    ],
    demonstration: {
      intro:
        "The instructor demonstrates the local email and form simulations with fictional information, then models how to pause before responding to a suspicious request. No personal inbox or account is opened.",
      steps: [
        {
          step: "Read the privacy notice",
          detail:
            "Open `/files/computer-basics/email-practice.html`. Point out that it has no password box, accepts only an `@example.test` address and states that nothing is sent or stored.",
        },
        {
          step: "Download the sample attachment",
          detail:
            "Open the sample inbox message, select `Download practice-attachment.txt`, and locate the harmless text file in the browser's Downloads folder. Do not open an unexpected file.",
        },
        {
          step: "Compose and check",
          detail:
            "Use `practice.partner@example.test`, subject `Practice file attached`, a short fictional body and the supplied file. Before selecting Send simulated email, read the address and attachment filename aloud.",
        },
        {
          step: "Verify the simulation result",
          detail:
            "Show the confirmation and simulated Sent folder. Repeat that no message or file left the browser and that the page resets when closed or reloaded.",
        },
        {
          step: "Complete a mock form",
          detail:
            "Open `/files/computer-basics/practice-form.html`, use its fictional sample values, explain the required marker and submit. Read the local confirmation and say what would be different on a real website.",
        },
        {
          step: "Respond to a fictional code request",
          detail:
            "Show the scenario card: `Your account will close now. Tell us the code we sent you.` Think aloud: pause, do not share the code or use the link, and verify independently.",
        },
      ],
    },
    practice: {
      title: "Email and form practice — fictional data only",
      brief:
        "Use the two local CEA simulations with the sample details. If the files have not been downloaded before an offline class, use the instructor's printed sequence for teaching, then schedule computer practice; do not substitute a real inbox.",
      steps: [
        "Download the sample attachment from the simulated inbox and save it in the instructor's named practice folder.",
        "Compose to `practice.partner@example.test` with a clear subject and short fictional body.",
        "Attach the supplied text file, check the recipient and filename, simulate sending, and find the message in Sent.",
        "Complete the local mock form with its sample details and read the confirmation.",
        "Read the fictional one-time-code request and describe a safe response without sharing a code.",
      ],
      standard:
        "The learner checks the recipient and attachment, uses only fictional data, identifies the result as a simulation, and refuses to disclose a password or code. No real account or external email is used.",
    },
    exercises: [
      {
        title: "Name the email parts",
        kind: "Recognition",
        prompt:
          "On the practice page, point to or name the recipient, subject, message body and attachment. Which item tells the other person who should receive it?",
        expected:
          "The learner identifies To, subject, body and attached file; To names the recipient.",
        solution:
          "To names the recipient. The subject is a short description, the body is the message, and the attachment is a separate file included with it. The CEA page shows only a simulated message.",
      },
      {
        title: "Check before simulated send",
        kind: "Guided",
        prompt:
          "Use the fictional address and sample file. Compose a message, then pause before sending. What three details will you check?",
        hint: "Read the recipient, the subject/body and the attachment filename.",
        expected:
          "The learner uses an `@example.test` address, a relevant subject and fictional message, and the supplied attachment. They check the fields before selecting the simulation button.",
        solution:
          "Check who receives the message, whether the subject/body say what you intend, and whether the correct file is attached. The practice page will reject a non-example.test address and will say that nothing was transmitted.",
      },
      {
        title: "Fix a form validation message",
        kind: "Variation",
        prompt:
          "On the local form page, ask the instructor to show one required-field error. Read the message, correct only that field using fictional information, and submit again.",
        expected:
          "The learner follows the label and validation message, uses the sample information, and sees a local confirmation.",
        solution:
          "A required field or selection may be missing. Read the prompt, correct that field, check the sample values and submit again. The page is local and does not send or save your answers.",
      },
      {
        title: "Pause before sharing a code",
        kind: "Challenge",
        prompt:
          "A fictional caller says they are from support and need the one-time code on your screen to stop your account closing. What do you do next?",
        expected:
          "The learner refuses to share the code, ends the interaction or pauses, and checks through a separate known route or asks a trusted person.",
        solution:
          "Do not read, type or forward the code. Do not use the caller's link or number to verify. Open the known official app/site or contact the organisation using a number/address you found independently; ask a trusted person if unsure.",
      },
    ],
    pitfalls: [
      {
        problem: "You start entering a real email address or password",
        fix: "Stop and clear it. Use only the fictional `@example.test` address. The page needs no password and sends nothing.",
      },
      {
        problem: "You click Send and assume a real person received the message",
        fix: "Read the notice and confirmation. The local simulator does not connect to an email service or store messages.",
      },
      {
        problem: "The attachment is missing or has the wrong name",
        fix: "Choose the supplied practice text file again and check its filename before simulated send.",
      },
      {
        problem: "The mock form shows an error",
        fix: "Read the field label and message, change one sample answer, and try again. Do not add real personal information.",
      },
      {
        problem: "A message looks professional, so you trust its link",
        fix: "A polished design is not proof. Pause and verify through a known app, address or contact you choose independently.",
      },
      {
        problem: "You think every message with urgency or a spelling error is definitely fake",
        fix: "Those are warning signs, not proof by themselves. Do not act through the message; check independently and ask if unsure.",
      },
      {
        problem: "You feel pressure to set up MFA or a password manager during class",
        fix: "Today's lesson explains the idea only. Do not change personal security settings or reveal a master secret in the classroom.",
      },
    ],
    expertNotes: [
      "Never ask learners to create personal accounts, sign in to a private inbox, disclose a password, expose a verification code or record credentials in a workbook.",
      "The local tools are simulations, not email providers or secure form services. State that limit before and after practice; do not describe a simulated send as delivery.",
      "Use fictional scam scenarios. Do not ask learners to disclose real scam messages, bank details or family experiences in front of the class.",
      "If the simulator or download link fails, teach with the supplied offline copy and arrange any required live browser evidence later. Record pending rather than inventing a successful result.",
      "The course does not certify live account creation, MFA setup, cloud sharing or video-meeting operation. Keep those as optional orientation or a later lesson.",
    ],
    vocabulary: [
      {
        term: "Recipient (To)",
        meaning:
          "The fictional or real address selected to receive an email. Check it before sending.",
      },
      { term: "Subject", meaning: "A short line describing the message." },
      { term: "Body", meaning: "The words written in the message." },
      {
        term: "Attachment",
        meaning: "A file included with a message; check its name and recipient.",
      },
      {
        term: "Simulation",
        meaning:
          "A practice activity that resembles a real task but does not send or store information.",
      },
      {
        term: "Passphrase",
        meaning: "A longer secret used to protect an account; keep it private and unique.",
      },
      { term: "MFA", meaning: "An extra way to confirm identity beyond a password." },
      {
        term: "Phishing",
        meaning:
          "A deceptive message that pressures someone to share information, send money or open a harmful link/file.",
      },
    ],
    homework: [
      {
        task: "Reflect on the message workflow",
        detail:
          "Without using a real account, write the four checks you would make before sending a message and one safe response to a request for a code. Bring the notes to your next class if you want feedback.",
      },
      {
        task: "Continue typing practice",
        detail:
          "Repeat one five-minute accuracy-first drill when you have access to a suitable computer. If you do not have a device, ask about supervised practice. No account or paid site is required.",
      },
    ],
    mastery: [
      "I can name the recipient, subject, body and attachment.",
      "I can explain that the CEA email/form pages are simulations and do not send or store data.",
      "I keep passwords and one-time codes private.",
      "I can pause and name an independent way to verify an urgent request.",
    ],
    rubric: [
      {
        criterion: "Email workflow in simulation",
        passing:
          "Uses the fictional recipient, a relevant subject/body, attaches the supplied file and identifies the Sent result as simulated.",
        excellent:
          "Checks all four fields before simulated send, finds the temporary Sent item and explains that no message or file was transmitted.",
      },
      {
        criterion: "Mock form",
        passing:
          "Uses the sample details, completes required items and reads the local confirmation.",
        excellent:
          "Uses a validation message to correct one field calmly and explains the form's no-send/no-storage limit.",
      },
      {
        criterion: "Credential and scam safety",
        passing: "Does not share a password or one-time code and names a safe verification route.",
        excellent:
          "Recognises pressure without overgeneralising, pauses, refuses to use the message's link and explains how to verify independently.",
      },
      {
        criterion: "Independent workflow",
        passing: "Completes the required file and simulator steps with no step-by-step help.",
        excellent:
          "Checks the saved file and source, corrects a mistake safely and explains one decision in their own words.",
      },
    ],
    faqs: [
      {
        q: "Does this practice page send a real email?",
        a: "No. It is a local simulation. The confirmation appears only in the browser and disappears when the page is closed or reloaded.",
      },
      {
        q: "Do I need to create an email account for class?",
        a: "No. The course uses fictional `@example.test` addresses. Do not share a personal password or verification code with the academy.",
      },
      {
        q: "Is every urgent message a scam?",
        a: "Urgency is a warning sign, not proof. Do not use the message's link or share a code; verify through an official app/site or contact you choose independently.",
      },
      {
        q: "What should I do if a page asks for more information than the exercise needs?",
        a: "Stop before entering it. Check that you are on the intended site and ask a trusted instructor or adult if you are unsure.",
      },
      {
        q: "What do I learn next?",
        a: "Choose a course that matches your goal, such as Microsoft Office or Data Entry. Keep practising the safe file and typing routines, and ask for help before installing unfamiliar software.",
      },
    ],
  },
};
