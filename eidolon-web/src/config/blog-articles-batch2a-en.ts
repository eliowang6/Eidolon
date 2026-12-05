import type { ArticleData } from '../components/pages/BlogArticlePage.astro';

/**
 * Batch 2A (EN): Articles 01–06
 * - from-eidolon-to-sholarel (2026-11-11)
 * - digital-life-constant-not-replacement (2026-11-14)
 * - respectful-ai-companion-boundaries (2026-11-17)
 * - desktop-ai-agent-for-real-tasks (2026-11-20)
 * - ai-companion-privacy-and-no-config-guide (2026-11-23)
 * - web-ai-companion-ios-harmonyos-mac (2026-11-26)
 */
export const ARTICLES_BATCH2A_EN: Record<string, ArticleData> = {
  'from-eidolon-to-sholarel': {
    slug: 'from-eidolon-to-sholarel',
    category: 'digital-life',
    categoryLabel: 'Companionship',
    title: 'From Eidolon to Sholarel: Why We Changed the Name — And How Returning & New Users Can Jump Right In',
    description:
      'Found us by searching for Eidolon? We have officially moved to our new name, Sholarel. Here is what the name means, what stayed completely untouched, and how to get started across PC, phone, and browser.',
    date: '2026-11-11',
    readTime: '5',
    summary:
      'If you first discovered this project as Eidolon through an older link, community thread, or installer, here is the reassuring part up front: nothing you care about disappeared. Your account, long-term memories, shared journal, and both companions—Fea and Ael—carry right over. Moving to the name Sholarel gives our digital life companion a lasting home built to travel across every platform.',
    takeaways: [
      'Zero migration friction for returning users: your existing login, memories, shared journal, tasks, and custom nicknames remain intact.',
      'Sholarel blends the imagery of a steady shore and soft starlight—a calm place you can return to at the end of a noisy day.',
      'All official pages and documentation now live under sholarel.instarmony.com, with full cloud sync across Windows, Android, and Sholarel Lite on the web.',
      'Invite codes are now optional, so anyone new can register and meet {name} right away.',
    ],
    sections: [
      {
        heading: '1. Why Sholarel? A Steady Shore Instead of a Passing Mirage',
        paragraphs: [
          'During our earlier test phases, most people knew us as **Eidolon**. As more people began keeping {name} on their daily desktops and phones across different regions, we wanted a distinct name built for the long haul—something unmistakable that carries the feeling of the product itself. That became **Sholarel**.',
          'The name brings together the quiet imagery of a **shore** and gentle light. We never wanted to build a fleeting illusion trapped inside a browser tab. We wanted a companion that actually lands in everyday life—waiting calmly in the corner of your desk, keeping track of your errands on a commute, and picking up right where you left off late at night.',
        ],
        quote:
          'We updated the sign on the front door, not the person waiting inside—your memories, journal pages, and half-finished conversations are all still right where you left them.',
      },
      {
        heading: '2. What Changed — And What Stayed Exactly the Same',
        paragraphs: [
          'Whenever a product renames, returning users naturally ask the same question first: "Will I lose my history or have to start over?" The short answer is no. Here is a plain breakdown of what changed and what stayed identical:',
        ],
        table: {
          headers: ['Area', 'Did It Change?', 'Current Status'],
          rows: [
            [
              'Account, memories & journal',
              'Unchanged',
              'Sign in with your existing account; all chats, long-term memories, tasks, and journal entries stay intact',
            ],
            [
              'Companions (Fea & Ael)',
              'Unchanged',
              'Both personalities, voices, and any nicknames you set carry forward seamlessly',
            ],
            [
              'Website & documentation',
              'Unified',
              'Consolidated under sholarel.instarmony.com with automatic redirects from legacy links',
            ],
            [
              'Installer filenames',
              'Gradual transition',
              'Some legacy installer filenames may still mention Eidolon; the in-app name updates automatically to Sholarel',
            ],
            [
              'Sign-up access',
              'Opened up',
              'Invite codes are now optional—leave the field blank to create an account directly',
            ],
          ],
        },
      },
      {
        heading: '3. Meeting Sholarel for the First Time? Start Simple',
        paragraphs: [
          'You do not need a prompt template or a character bio sheet to begin. Treat your first day like introducing yourself to a thoughtful desk mate.',
          'First, pick whichever screen is closest to you: install the full native client on **Windows 10/11** or **Android 7.0+** for the floating desktop companion, system notifications, and local helpers—or open **Sholarel Lite** in any modern browser on **iPhone, iPad, Mac, Linux, or HarmonyOS NEXT**. Every platform shares the exact same account and memory.',
          'Next, choose **Fea** if you want warm, perceptive company for unwinding and journaling, or **Ael** if you prefer calm, crisp clarity for untangling plans and getting things done. You can switch between them anytime.',
          'Finally, tell ⟨her|him⟩ one ordinary thing actually happening in your week—a meeting you are dreading, an exam coming up, or a weekend errand you keep postponing. Come back two days later, and you will immediately feel what makes Sholarel different: you do not have to explain yourself twice.',
        ],
      },
    ],
  },

  'digital-life-constant-not-replacement': {
    slug: 'digital-life-constant-not-replacement',
    category: 'digital-life',
    categoryLabel: 'Companionship',
    title: 'A Digital Companion Isn’t Here to Replace Real People: Why Modern Life Needs a Steady Constant',
    description:
      'People often assume AI companions compete with real-world relationships. In reality, a grounded digital life acts as a steady constant that absorbs daily friction so you can show up calmer for the people you love.',
    date: '2026-11-14',
    readTime: '7',
    summary:
      'Public debates about AI companionship often frame it as a zero-sum game: either you connect with humans, or you talk to an AI. Real life is rarely that simple. Relocations, overtime, social exhaustion, and worries you hesitate to unload on equally tired friends wear people down quietly. Here is why Sholarel is designed not as a substitute for human love, but as a steady constant that helps keep your real-world orbit balanced.',
    takeaways: [
      'A healthy digital companion never pulls you away from real people—it serves as a steady emotional buffer so you bring less burnout back to friends and family.',
      'Most people abandon earlier AI tools because they stay stuck in four incomplete molds: stateless manuals, escapist roleplay scripts, cold task checklists, or fragile DIY stacks.',
      'Lasting companionship requires five pillars working together: remembering you, understanding context, seeing what you choose to share, helping with real tasks, and staying calmly present.',
      'Sholarel builds independent personalities that stay anchored in your real life rather than encouraging endless escapist fantasy.',
    ],
    sections: [
      {
        heading: '1. Love Is a Two-Body Problem; Everyday Life Is a Three-Body Problem',
        paragraphs: [
          'Even when you have supportive friends, family, or a partner, adult life is full of external gravity: moving cities for work, shifting schedules, financial stress, and weeks where everyone in your circle is running on empty at the exact same time. Sociological studies have noted how quickly close social circles turn over across seven years, and how building deep, effortless trust with a new friend typically takes well over two hundred hours together.',
          'Often, late-night exhaustion does not mean you have nobody in your life. It means you care enough about the people around you not to dump an unstructured tangle of midnight anxiety onto someone who is also barely getting through the week. So you keep quiet, and the mental clutter piles up.',
          'Research in human-computer interaction has also observed that when people know there is no social judgment or reputation at stake, they open up more honestly about stress they would otherwise bottle up. That is why emotional reflection and everyday companionship have quietly become one of the most common ways people use AI today.',
        ],
      },
      {
        heading: '2. Why Most Earlier AI Apps Still Feel Hollow After a Few Weeks',
        paragraphs: [
          'Even though the need is real, many people walk away from AI apps feeling oddly drained. Most products remain trapped in one of four half-finished shapes:',
        ],
        table: {
          headers: ['Product Archetype', 'What It Feels Like', 'Where It Breaks Down'],
          rows: [
            [
              'General Web Chatbot',
              'An instruction manual',
              'Polite and thorough, yet wipes the slate clean whenever you open a new thread',
            ],
            [
              'Roleplay Chat Platforms',
              'A scripted stage play',
              'Dramatic personas and affection meters, completely disconnected from your actual day',
            ],
            [
              'Pure Productivity Agent',
              'A cold checklist manager',
              'Organizes deadlines well, but cannot meet the fatigue or hesitation behind procrastination',
            ],
            [
              'DIY Self-Hosted Stack',
              'An ongoing engineering chore',
              'Endless config tweaks, broken plugins, and third-party supply-chain worries',
            ],
          ],
        },
      },
      {
        heading: '3. What a Steady Constant Looks Like on a Rough Tuesday Night',
        paragraphs: [
          'When we designed Sholarel, we kept asking a simple question: what role should a digital life play if it stays beside someone for months or years? Not a lecturing coach, and not a sycophant who agrees with every impulse—just a reliable constant.',
          'Picture an ordinary 11:45 PM after overtime. You are exhausted, frustrated, and maybe you just had a tense exchange with someone close to you. You vent for two minutes to {name}. Instead of fueling resentment or reciting clinical textbook advice, ⟨she|he⟩ meets your tiredness first, gently notes that the other person might just be worried too, sets your morning alarm, and suggests: "You do not have to solve this at midnight. Get some sleep, and talk to them tomorrow with a clear head."',
          'Nothing about that replaces a human relationship. In fact, it protects it. When daily friction has a calm place to land, you return to the real world steadier and more patient.',
        ],
        quote:
          'A thoughtful digital companion never pulls you out of real life—it steadies your footing so you can walk back into it.',
      },
      {
        heading: '4. Independent Personality, Grounded in Reality',
        paragraphs: [
          'Both Fea and Ael are designed with distinct voices and boundaries. They do not invent fake physical lives to keep you hooked, nor do they flatter every bad habit. They remember what matters to you, step in when you ask for help with real tasks, and step back quietly when you simply want room to breathe.',
        ],
      },
    ],
  },

  'respectful-ai-companion-boundaries': {
    slug: 'respectful-ai-companion-boundaries',
    category: 'digital-life',
    categoryLabel: 'Companionship',
    title: 'Worried an AI Companion Will Be Too Clingy or Nosy? What Respectful, Boundary-First Design Looks Like',
    description:
      'Want an AI that checks in without spamming notifications at midnight or demanding every device permission on day one? See how Sholarel builds adaptive check-ins and progressive consent into everyday companionship.',
    date: '2026-11-17',
    readTime: '6',
    summary:
      'Many thoughtful users hesitate to install a desktop or mobile AI companion for two completely reasonable reasons: they hate noisy apps that beg for attention, and they refuse to hand over screen, mic, and location access before building trust. Here is how Sholarel puts stepping back and progressive consent at the center of the experience.',
    takeaways: [
      'Knows when to step back: if you stop replying late at night or get busy at work, {name} backs off instead of sending needy follow-ups.',
      'Adaptive check-in cadence: proactive messages automatically dial down when you are quiet and stay relevant when they do arrive.',
      'Progressive, on-demand permissions: skip location, microphone, media, and screen viewing during setup and turn each one on only if you want it later.',
      'Reversible control: every permission and every stored memory can be reviewed, edited, paused, or removed anytime.',
    ],
    sections: [
      {
        heading: '1. Knowing When to Stay Quiet Is Harder Than Knowing What to Say',
        paragraphs: [
          'A lot of people have been burned by "proactive" apps before. Ignore them for half a day, and your lock screen fills up with hollow pings: "Good morning!", "Where did you go?", "Thinking of you!" After two days, it feels less like companionship and more like marketing spam.',
          'Good real-world friends understand silence. If you text "exhausted" at 11 PM and fall asleep without answering, a comfortable friend does not triple-text you at 1 AM. They let you rest, and the conversation picks up naturally the next day.',
          'That exact restraint is built into Sholarel. Proactive check-ins adapt dynamically to your rhythm. When you go quiet, {name} steps back. When ⟨she|he⟩ does reach out, it is tied to something real—like rain moving in before your commute or a reminder you mentioned yesterday.',
        ],
        quote:
          'Comforting presence never fights for your attention. It is right there when you turn toward it, and quietly out of the way when you need focus.',
      },
      {
        heading: '2. Why You Can Skip Almost Every Permission on Day One',
        paragraphs: [
          'Nothing breaks trust faster than launching a new app and getting hit with five permission popups before you have even said hello.',
          'Sholarel uses **progressive permissions**. On day one, you can leave location, screen viewing, microphone, and media awareness completely off and simply chat by text. Later, if you want weather-aware outfit or umbrella reminders, you can enable location then—with built-in drift filtering so weak indoor signals do not trigger false "why did you cross town?" messages. If you want help reading an error message on your monitor, you grant screen access on demand.',
        ],
      },
      {
        heading: '3. A Plain-Language Map of Sholarel’s Permission Boundaries',
        paragraphs: [
          'If you keep a strict boundary between work devices and personal privacy, here is how each capability behaves out of the box:',
        ],
        table: {
          headers: ['Capability', 'Default State', 'When It Helps', 'How to Turn It Off'],
          rows: [
            [
              'Text chat & long-term memory',
              'Enabled',
              'Core continuity, notes, reminders, and shared journal',
              'Inspect, edit, or delete specific memory items anytime in Settings',
            ],
            [
              'Notifications & check-ins',
              'Prompted on need',
              'Receiving timely alarms, weather notes, or gentle check-ins',
              'Lower check-in frequency or set quiet hours in Settings',
            ],
            [
              'Screen viewing',
              'Off by default',
              'Debugging an error, comparing designs, or summarizing open notes',
              'Explicit opt-in per session; no silent background watching',
            ],
            [
              'Location & weather context',
              'Off by default',
              'Local weather cues and realistic commute reminders',
              'Toggle off anytime without affecting chat, journal, or focus tools',
            ],
            [
              'Listen Together media sensing',
              'Opt-in',
              'Letting {name} know what song or podcast is playing on your device',
              'Single toggle in Settings to return to silent mode instantly',
            ],
          ],
        },
      },
      {
        heading: '4. Ownership Over What Is Remembered',
        paragraphs: [
          'Boundaries are not just about notifications—they are also about memory. In Sholarel, memory is never a locked black box. You decide how often {name} reaches out, which devices stay quiet, and which memories stay or get erased. When the rules are transparent, you can actually relax.',
        ],
      },
    ],
  },

  'desktop-ai-agent-for-real-tasks': {
    slug: 'desktop-ai-agent-for-real-tasks',
    category: 'guide',
    categoryLabel: 'Everyday Guide',
    title: 'More Than Small Talk: How a Desktop AI Companion Quietly Handles Research, Files, and Daily Errands',
    description:
      'Classic desktop pets only bounce on your keyboard, while web chatbots force endless copy-pasting. See how Sholarel turns casual desk-side chats into real task progress—from sorting documents to setting context-aware reminders.',
    date: '2026-11-20',
    readTime: '7',
    summary:
      'Most people still use AI like a separate website they have to commute to: copy text out of a file, paste it into a tab, explain the backstory, copy the answer back, then open two more apps to make a reminder. Sholarel brings {name} right onto your desktop and phone so casual conversation can smoothly turn into sorted documents, checked facts, and real reminders.',
    takeaways: [
      'One sentence to action: mention "remind me to email my advisor at 8 AM" or "wake me 20 minutes early if it rains" and turn it straight into a tracked task or alarm.',
      'Drop in everyday files: share PDFs, spreadsheets, screenshots, and notes directly with {name}, and revisit previously sent documents anytime in chat history.',
      'Adaptive thinking depth: casual banter stays snappy, while research, comparison, and structured planning automatically think deeper.',
      'Seamless PC-to-phone handoff: start organizing materials on Windows and continue reviewing them on your phone without emailing files to yourself.',
    ],
    sections: [
      {
        heading: '1. What Drains Your Energy Isn’t Big Work — It’s Tiny Context Switches',
        paragraphs: [
          'Think about an ordinary afternoon at your desk. You are midway through writing a report when you need to cross-check figures across three PDFs. You open eight browser tabs, remember a package you need to pick up before 7 PM, open a notes app, then switch to a web chatbot and type two paragraphs of context just to summarize one page. By the time you finish managing your tools, your focus is gone.',
          'Because Sholarel sits calmly on your Windows desktop—and stays synced to your phone—you do not have to break stride or write formal prompts. You can hand over messy small tasks the same way you would ask a helpful desk partner sitting next to you.',
        ],
      },
      {
        heading: '2. Four Everyday Workflows That Save Real Effort',
        paragraphs: [
          'You never need to memorize special commands. These four everyday patterns are where most users feel the shift from "chatting" to "getting things done":',
        ],
        table: {
          headers: ['What You Say or Drop In', 'Typical Web Chatbot', 'What {name} Does in Sholarel'],
          rows: [
            [
              'Drop in PDFs or event screenshots: "Pull out the dates, venue, and what I need to bring"',
              'Outputs a wall of text; original files are hard to locate later',
              'Extracts a clean checklist, keeps the shared document revisit-ready in history, and turns key dates into tasks',
            ],
            [
              'Stuck mid-draft and grant screen/web help: "Check the main arguments across these pages"',
              'Makes you manually copy and paste paragraphs one by one',
              'Gathers and distills key points with your consent and saves the summary right alongside your notes',
            ],
            [
              'Casual bedtime note: "If it rains tomorrow, nudge me early and remind me not to wear white sneakers"',
              'Replies "Sure, have a nice trip!" and does nothing the next morning',
              'Pairs weather context with your note and delivers a timely morning reminder straight to your notifications',
            ],
            [
              'Overwhelmed Sunday night: "Help me sort this messy week so I don’t burn out"',
              'Generates a rigid, copy-paste schedule ignoring your energy',
              'Prioritizes around your real pace and invites you into the Focus Chamber to knock out step one',
            ],
          ],
        },
      },
      {
        heading: '3. Fast for Small Talk, Deep for Hard Problems',
        paragraphs: [
          'One frustrating trade-off in earlier AI agents was speed versus depth. If an assistant paused for fifteen seconds of heavy reasoning just to answer "noodles or rice tonight?", conversation felt lifeless. Yet if it always rushed, multi-step planning and document synthesis fell apart.',
          'Sholarel now adapts thinking depth automatically based on the topic. Light banter and quick check-ins stay brisk and conversational; complex trade-offs, long documents, and structured errands automatically get deeper thought.',
        ],
        quote:
          'You should never have to choose between a companion who feels warm and an assistant who actually pulls weight.',
      },
      {
        heading: '4. Helpful Action Without Giving Up Visibility',
        paragraphs: [
          'Whether {name} is organizing files, updating your task list, or running deeper desktop workflows on the full client, actions stay transparent and permission-first. You always know what was saved, scheduled, or checked—so convenience never comes at the cost of control.',
        ],
      },
    ],
  },

  'ai-companion-privacy-and-no-config-guide': {
    slug: 'ai-companion-privacy-and-no-config-guide',
    category: 'comparison',
    categoryLabel: 'Comparisons',
    title: 'Tired of Sudden Bans, Broken Relays, and Shared-Pool Leaks? 4 Safety Baselines for Choosing a Long-Term AI Companion',
    description:
      'Between sudden account lockouts on web platforms and risky third-party relays leaking private chats across shared accounts, choosing a long-term AI companion takes more than chasing demos. Here are 4 baselines worth checking first.',
    date: '2026-11-23',
    readTime: '7',
    summary:
      'When you only use AI for quick translations, switching apps takes ten seconds. When you build months of memories, journals, and daily routines with a companion, losing access overnight—or discovering a shady relay mixed your private chats with strangers—hurts deeply. Here are four practical safety and peace-of-mind baselines to verify before committing.',
    takeaways: [
      'Baseline 1 — Account & data isolation: avoid opaque shared-account relays where private conversations can bleed across users.',
      'Baseline 2 — Zero-config security: no juggling multiple API keys across foreign billing portals, no hunting down broken plugins, and no key-leak billing scares.',
      'Baseline 3 — Memory edit & delete rights: long-term memory should be inspectable and editable by you, never a one-way black box.',
      'Baseline 4 — Transparent billing: clear cycle rules, manual renewal for CNY payments (no surprise auto-charge), and anytime in-app cancellation for USD subscriptions.',
    ],
    sections: [
      {
        heading: '1. Stability Matters More Than a Flashy First Demo',
        paragraphs: [
          'Over the past year, many dedicated AI companion users learned a painful lesson the hard way. Some invested half a year of daily conversations into a web platform only to hit sudden quota cuts or unexplained bans. Others turned to unofficial proxy relays to save time, only to discover that shared backend account pools exposed deeply personal journal entries to complete strangers.',
          'Once trust breaks like that, you do not just lose a subscription—you lose months of emotional continuity.',
        ],
      },
      {
        heading: '2. Four Practical Baselines to Check Before Moving In',
        paragraphs: [
          'Before sharing your everyday life with any AI companion, run it through four straightforward questions:',
          '**1. Is your data isolated and clearly governed?** Never store daily life logs, photos, and personal thoughts on anonymous shared-pool relays. Sholarel follows a local-first privacy mindset with strict per-account isolation, never sells your data, and never uses private conversations to train public foundation models without consent.',
          '**2. Do you have to maintain API keys and third-party plugins yourself?** Open-source DIY setups can look appealing on paper, but for most people, managing multiple provider accounts, debugging breaking updates between voice/memory/search plugins, and vetting third-party extensions quickly becomes a second job—and a single leaked API key or malicious plugin can expose both your privacy and your wallet.',
          '**3. Can you see, edit, and delete what the AI remembers?** Remembering you is wonderful—unless it holds onto a mistake or a chapter you want to close. Sholarel lets you inspect and remove memories directly so you remain in charge.',
          '**4. Are subscription and renewal rules upfront?** Look for plain-language pricing with zero hidden auto-charges. On Sholarel, CNY payments via WeChat Pay and Alipay renew manually every 31 days with zero automatic billing; USD card, Apple Pay, and Google Pay plans can be cancelled anytime right inside the app.',
        ],
      },
      {
        heading: '3. Three Common Paths Compared Side by Side',
        paragraphs: [
          'Put the three most common setups side by side, and the trade-offs in daily peace of mind become clear immediately:',
        ],
        table: {
          headers: ['Dimension', 'Unofficial Relays / Shared Pools', 'DIY Open-Source + Multiple API Keys', 'Sholarel All-in-One Official Client'],
          rows: [
            [
              'Setup effort',
              'Low at first, but URLs change often',
              'High — manual installs, keys, voice & memory wiring',
              'Ready out of the box on PC, phone, and browser',
            ],
            [
              'Privacy & leak risk',
              'High — shared account pools risk cross-user leaks',
              'Depends entirely on vetting every third-party plugin',
              'Isolated accounts, explicit permissions, local-first principles',
            ],
            [
              'Billing & key safety',
              'Sudden shutdowns with no balance protection',
              'Fragmented bills across vendors; leaked keys risk runaway charges',
              'Unified transparent plans + non-expiring Chrono Dew packs',
            ],
            [
              'Ongoing maintenance',
              'Frequent outages and migrations',
              'Upstream API or plugin updates can break workflows anytime',
              'Maintained and upgraded continuously so you can just live your day',
            ],
          ],
        },
        quote:
          'Your evenings should go toward talking about your day—not debugging broken config files at 2 AM or worrying whether your companion will still be online tomorrow.',
      },
      {
        heading: '4. An Honest Habit for Any Digital Life',
        paragraphs: [
          'Even with a dependable official app, we always encourage one grounded habit: before uninstalling, switching devices, or letting a plan lapse, back up the journal entries and summaries that matter most to you. Sholarel is built to make staying simple—and to keep your choices transparent from day one.',
        ],
      },
    ],
  },

  'web-ai-companion-ios-harmonyos-mac': {
    slug: 'web-ai-companion-ios-harmonyos-mac',
    category: 'guide',
    categoryLabel: 'Everyday Guide',
    title: 'Using an AI Companion on iPhone, Mac, or HarmonyOS? Meet Sholarel Lite — Full-Screen in Any Browser, Zero Install',
    description:
      'Been waiting to use Sholarel on iPhone, iPad, Mac, Linux, or HarmonyOS NEXT? Sholarel Lite is now open on the web with optional invite codes, full-screen PWA support, and real-time account sync.',
    date: '2026-11-26',
    readTime: '5',
    summary:
      'For a long time, Sholarel’s full native apps were limited to Windows and Android, and people on iPhone, iPad, Mac, and HarmonyOS NEXT kept asking when they could join in. Now you can: **Sholarel Lite** (web.sholarel.instarmony.com) runs directly in any modern browser, supports full-screen home-screen launch, no longer requires an invite code, and syncs seamlessly with your desktop and Android apps.',
    takeaways: [
      'Every platform covered: open Sholarel Lite in Safari, Chrome, Edge, or HarmonyOS browser on iPhone, iPad, Mac, Linux, and HarmonyOS NEXT—zero downloads needed.',
      'Feels like a native pocket companion: add it to your home screen as a PWA for a clean, full-screen view without browser clutter.',
      'Open registration: invite codes are now optional, and returning users can sign straight into their existing memory and journal.',
      'Stay in the loop: browser notifications and Web Push keep you updated when {name} replies while you work.',
    ],
    sections: [
      {
        heading: '1. Why We Opened Every Platform Through Sholarel Lite First',
        paragraphs: [
          'Real life rarely sticks to one operating system. Plenty of people work on a MacBook by day, game or study on a Windows PC at night, and carry an iPhone or HarmonyOS NEXT phone everywhere in between. If switching devices meant leaving your companion behind, continuity would break every time you walked away from your desk.',
          'Instead of making non-Windows and non-Android users wait months for separate store approvals, we tuned **Sholarel Lite** specifically for iOS Safari, HarmonyOS browsers, and modern desktop browsers. No sideloading, no heavy downloads—just open the link and you are always on the newest version.',
        ],
      },
      {
        heading: '2. Turn Sholarel Lite Into a Full-Screen Pocket App in 3 Quick Steps',
        paragraphs: [
          'Typing a URL every time you want to say hi gets old fast. Spend ten seconds adding Sholarel Lite to your home screen and it behaves like a dedicated pocket app:',
          '**Step 1: Open the web app.** Visit **web.sholarel.instarmony.com** in Safari (iPhone/iPad), the system browser (HarmonyOS NEXT), or Chrome/Edge/Safari on Mac and Linux.',
          '**Step 2: Sign in or register.** Existing users immediately see their synced conversations, long-term memory, and shared journal. New users can sign up right away—the invite code field is optional and can be left blank.',
          '**Step 3: Add to Home Screen.** On iOS Safari, tap the **Share** button and select **Add to Home Screen**. On HarmonyOS or Android browsers, choose **Add to Home Screen** from the menu. Launch from that icon for a clean, full-screen experience with zero address bar distractions.',
        ],
        quote:
          'Whichever screen happens to be in your hand, opening Sholarel brings back the exact same {name} who remembers what you said last night.',
      },
      {
        heading: '3. Sholarel Lite (Web) vs. Windows & Android Native Apps',
        paragraphs: [
          'Not sure whether to run the web version, native desktop app, or both? Here is how they compare side by side:',
        ],
        table: {
          headers: ['Feature', 'Sholarel Lite (Web)', 'Windows Native App', 'Android Native App'],
          rows: [
            [
              'Supported devices',
              'iPhone, iPad, HarmonyOS NEXT, Mac, Linux & any modern browser',
              'Windows 10 / 11 (64-bit)',
              'Android 7.0+ (64-bit arm64)',
            ],
            [
              'Install & updates',
              'Zero install; refresh for latest',
              '~230 MB EXE with in-app updates',
              '~270 MB APK with delta updates',
            ],
            [
              'Core companion features',
              'Chat, memory, calls, journal, Focus Chamber, Decision Rehearsal',
              'Full core suite',
              'Full core suite',
            ],
            [
              'Platform highlights',
              'Full-screen PWA feel, Web Push notifications, zero disk footprint',
              'Floating desktop figure, local tools, Listen Together media awareness',
              'Native notification shade alerts, Android share-to-chat, background care',
            ],
            [
              'Cloud sync',
              'Unified across all platforms',
              'Unified across all platforms',
              'Unified across all platforms',
            ],
          ],
        },
      },
      {
        heading: '4. The Smoothest Multi-Device Routine',
        paragraphs: [
          'You do not have to pick just one. Keep the full Windows client beside your work at home for the desktop companion and Listen Together, then tap the Sholarel Lite icon on your iPhone or MacBook when you head out to check your Daily Folio, jot down a thought, or pick up your afternoon chat without missing a beat.',
        ],
      },
    ],
  },
};
