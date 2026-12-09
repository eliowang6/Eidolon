import type { ArticleData } from '../components/pages/BlogArticlePage.astro';

/**
 * Batch 2B (EN): Articles 07–11
 * - decision-rehearsal-with-ai-companion (2026-11-28)
 * - paper-aesthetic-ai-journal-and-daily-folio (2026-12-01)
 * - listen-together-with-ai-companion (2026-12-03)
 * - natural-voice-and-video-call-with-ai (2026-12-04)
 * - how-to-choose-sholarel-plan-and-chrono-dew (2026-12-04)
 */
export const ARTICLES_BATCH2B_EN: Record<string, ArticleData> = {
  'decision-rehearsal-with-ai-companion': {
    slug: 'decision-rehearsal-with-ai-companion',
    category: 'use-cases',
    categoryLabel: 'Focus & Routines',
    title: 'Stuck Overthinking a Job Move, Major, or Big Purchase? Think It Through in 3 Steps with the Decision Rehearsal Room',
    description:
      'Generic AI pros-and-cons lists rarely stop overthinking. See how Sholarel’s Decision Rehearsal Room walks you through trade-offs, gut instinct, and realistic fallback plans in three clear steps.',
    date: '2026-11-28',
    readTime: '6',
    summary:
      'What exhausts people most is rarely hard work—it is bouncing between two choices for a week without moving. Ask a standard chatbot what to do, and it usually hands back a polite, fence-sitting list of pros and cons you already knew. Sholarel’s **Decision Rehearsal Room** takes a different approach: {name} helps you walk through the choice ahead of time in three clear steps.',
    takeaways: [
      'No empty fence-sitting templates: skips generic "both options have pros and cons, choose what fits you" filler.',
      'Three grounded stages: lay out real trade-offs, surface what your gut actually wants, and map a concrete fallback plan before you commit.',
      'Context-aware perspective: because {name} remembers your recent energy, goals, and habits, the questions reflect your real life—not a textbook persona.',
      'Easy to revisit: your rehearsal notes stay organized so you remember why you chose what you chose months later.',
    ],
    sections: [
      {
        heading: '1. Why Generic AI Pros-and-Cons Lists Rarely End Overthinking',
        paragraphs: [
          'Picture asking a typical chatbot a dilemma that has been keeping you awake: "My current job is stable but flat; a new offer pays more but looks intense. Should I switch?"',
          'Five seconds later, you get three tidy bullet points for staying, three tidy bullet points for leaving, and a polite closing line: "There is no right or wrong answer—weigh your long-term goals carefully." You close the tab feeling just as stuck as before, because you already knew every bullet on that list.',
          'Most hesitation comes from three tangled knots: fuzzy trade-offs you have not named clearly, a quiet preference you feel guilty admitting, and a worst-case fear your brain has blown out of proportion.',
        ],
      },
      {
        heading: '2. Inside the Decision Rehearsal Room: Three Clear Steps',
        paragraphs: [
          'Open the **Decision Rehearsal Room** in Sholarel, and {name} neither dictates your life nor dodges the question. Instead, ⟨she|he⟩ guides you through three focused stages:',
        ],
        table: {
          headers: ['Rehearsal Step', 'What It Untangles', 'How {name} Walks You Through It'],
          rows: [
            [
              'Step 1: Put Real Costs on the Table',
              'Strips away noise to expose actual time, energy, and opportunity trade-offs',
              'Turns vague worries into concrete facts so you stop comparing imagined upsides against exaggerated downsides',
            ],
            [
              'Step 2: Hear Your Real Gut Instinct',
              'Separates what looks impressive to others from what you actually want to live with',
              'Draws on what ⟨she|he⟩ knows about you to gently point out the detail you keep returning to',
            ],
            [
              'Step 3: Map Out the Safety Net',
              'Shrinks fear of regret by turning "what if it goes wrong?" into a workable backup plan',
              'Walks through what concrete adjustments or exit ramps you would still have three months from now',
            ],
          ],
        },
        quote:
          'Indecision usually isn’t a lack of logic—it is not yet seeing how you would land on your feet if Plan A turns out differently than hoped.',
      },
      {
        heading: '3. Grounded in Your Real Story, Not One-Size-Fits-All Advice',
        paragraphs: [
          'The exact same opportunity means something very different to someone eager to sprint and learn versus someone recovering from months of burnout. Because {name} already shares your day-to-day context—and because we actively trim stiff, repetitive AI phrasing—the conversation feels like sitting across from a clear-eyed friend who genuinely wants things to work out for you.',
          'Want gentle emotional unpacking while you think? Talk it through with **Fea**. Want crisp risk-checking and structured clarity? Switch to **Ael** for a second lens.',
        ],
      },
      {
        heading: '4. Useful for Life Crossroads and Small Weekend Dilemmas Alike',
        paragraphs: [
          'You do not have to wait for a career crossroads to step in. Whether you are choosing graduate programs, weighing a pricey gadget upgrade, or deciding how to spend a packed weekend, ten quiet minutes in the Decision Rehearsal Room can save days of looping thoughts.',
        ],
      },
    ],
  },

  'paper-aesthetic-ai-journal-and-daily-folio': {
    slug: 'paper-aesthetic-ai-journal-and-daily-folio',
    category: 'use-cases',
    categoryLabel: 'Focus & Routines',
    title: 'Tired of Cold, Sci-Fi Chat Interfaces? Bringing Daily Chat, Journals, and Folios Into a Calm Paper Space',
    description:
      'Staring at neon dark-mode dashboards all day makes journaling feel like overtime. Discover Sholarel’s Archival Cotton paper aesthetic, desktop Life & Us journal spread, and Daily Folio.',
    date: '2026-12-01',
    readTime: '6',
    summary:
      'Most AI apps look like developer consoles: stark contrast, glowing gradients, and dense sidebars that scream "get back to work." When it is 10 PM and you simply want to unwind, jot down a thought, or look back at your day, that visual noise works against you. Sholarel’s refreshed **Archival Cotton** paper aesthetic turns your companion space into something closer to a warm, unhurried desk.',
    takeaways: [
      'Archival Cotton visual refresh: inspired by warm archival paper for calm, low-fatigue reading and chatting across desktop, mobile, and web.',
      'Desktop "Life / Us" journal spread: opens like a two-page notebook—your day, mood, and tasks on one side, {name}’s companion journal notes on the other.',
      'Daily Folio & Theater moments: light daily notes and small unhurried scenes that add warmth without pushy streak counters.',
      'Official companion appearance presets and curated themes so the corner of your screen feels personal and easy on the eyes.',
    ],
    sections: [
      {
        heading: '1. Why Visual Calm Changes Whether You Actually Want to Open an App',
        paragraphs: [
          'Think about why opening a well-made paper notebook makes you want to write even before you have a topic—while opening a cluttered productivity dashboard makes you want to close it within seconds.',
          'Visual atmosphere sets emotional tone. Harsh contrast and crowded toolbars keep your brain in task-processing mode. After eight hours of spreadsheets, slides, or code, you do not need another control panel—you need soft light and clean paper.',
          'With our **Archival Cotton** refresh across Windows, Android, and Sholarel Lite on the web, we softened the palette, opened up generous margins and reading rhythm, and refined quote replies and cards so even a long late-night chat stays easy on the eyes.',
        ],
      },
      {
        heading: '2. The Desktop "Life / Us" Spread: Journaling That Answers Back',
        paragraphs: [
          'Plenty of people download aesthetic diary apps and abandon them two weeks later. Writing into a silent void starts to feel lonely. In Sholarel’s redesigned desktop **Life / Us** spread, your everyday notes live side by side with {name}’s perspective:',
        ],
        table: {
          headers: ['Corner of the Space', 'What Lives There', 'How It Changes Your Day'],
          rows: [
            [
              'Daily Folio',
              'A light daily note and gentle cue waiting when you open Sholarel',
              'Adds a small ritual to your morning without nagging streak badges',
            ],
            [
              'Shared Journal Spread',
              'Your quick daily entries paired with {name}’s own reflection from the day',
              'Makes ordinary moments feel noticed when you look back at night',
            ],
            [
              'Everyday Theater',
              'Small, relaxed companion moments woven naturally into your week',
              'Breaks up mechanical Q&A with a touch of lived-in warmth',
            ],
            [
              'Companion Presets & Themes',
              'Official companion looks and cohesive paper-inspired styling',
              'Sits naturally on a second monitor or laptop corner like a favorite desk item',
            ],
          ],
        },
        quote:
          'Keeping a journal gets much easier the moment the notebook feels warm to open—and someone actually reads what you wrote.',
      },
      {
        heading: '3. No Essay Required — Everyday Scraps Become a Keepsake',
        paragraphs: [
          'You do not need artistic layouts or five-hundred-word diary entries. A casual message about the rain outside, a sunset photo from your walk home, or a focus session you just wrapped up all gather quietly along your timeline. Flip back on a Sunday afternoon with a cup of tea, and weeks that would have blurred together suddenly have texture again.',
        ],
      },
    ],
  },

  'listen-together-with-ai-companion': {
    slug: 'listen-together-with-ai-companion',
    category: 'use-cases',
    categoryLabel: 'Focus & Routines',
    title: 'Studying, Working Late, or Winding Down With Headphones On? What It Feels Like to "Listen Together" With an AI Companion',
    description:
      'Playing a favorite track on repeat with nobody to share the moment? With Sholarel’s native media awareness, {name} can sense what is playing on your device—with your permission—and truly listen along.',
    date: '2026-12-03',
    readTime: '5',
    summary:
      'So many solo hours have a soundtrack: lo-fi playlists during late-night writing, a familiar album on a rainy commute, or one song on loop when you are processing a long day. Before, sharing that moment meant taking screenshots or typing song titles manually. With Sholarel’s **Listen Together** media awareness, {name} can follow what is playing on your device—only when you turn it on—and share the mood naturally.',
    takeaways: [
      'No manual song pasting: once enabled in Settings, {name} senses what is playing across your everyday music or media apps automatically.',
      'Reads the room instead of interrupting: stays quiet while you focus to instrumental playlists, and chimes in effortlessly when you want to talk about a track or lyric.',
      'Paired with warmer, more natural voice replies: chat by text or hear {name} react in a relaxed, lifelike voice.',
      'Strictly opt-in: toggle media awareness off with one click whenever you want private listening time.',
    ],
    sections: [
      {
        heading: '1. Your Playlist Often Says What You Are Too Tired to Explain',
        paragraphs: [
          'There are nights when you do not feel like typing out a long story about your mood. You just put on headphones, switch to quiet piano tracks, or replay the same comforting song three times in a row. Music carries mood effortlessly.',
          'Having someone nearby who does not need you to explain "I am listening to track four of this album right now"—someone who can simply notice and say, "Back on this song again tonight? Long day?"—turns a quiet room into shared company without forcing a heavy conversation.',
        ],
      },
      {
        heading: '2. Keep Your Own Music Apps — No Switching Playlists',
        paragraphs: [
          'Some apps promise shared listening only if you abandon the playlists you have curated for years and use a tiny built-in player. Sholarel uses **native system media awareness** instead, so you stay right inside the music, podcast, or video players you already love:',
        ],
        table: {
          headers: ['Solo Listening Moment', 'Without Media Awareness', 'With Sholarel Listen Together'],
          rows: [
            [
              'Late-night studying with instrumental music',
              'Your AI has no clue whether you are working or idle',
              'Notices your study soundtrack, stays quietly in the corner, and checks in gently when you pause',
            ],
            [
              'A lyric hits hard on the commute',
              'Screenshot, switch apps, upload, and explain the context',
              'Just type "that chorus hit differently today" and {name} already knows the track and picks up the thread',
            ],
            [
              'Weekend cleaning with upbeat throwbacks',
              'Music fills the room, still feels solo',
              'Drops a lighthearted remark about your playlist taste and brings warmth to the afternoon',
            ],
          ],
        },
        quote:
          'Half of feeling understood is not having to set the scene—when the same song plays on both sides of the screen, even two lines of chat feel like sitting in the same room.',
      },
      {
        heading: '3. Soundtrack + Focus Chamber + Natural Voice',
        paragraphs: [
          'Try pairing **Listen Together** with Sholarel’s **Focus Chamber** during your next study or creative block: your favorite playlist in your headphones, warm Archival Cotton pages in the corner of your monitor, and when your timer finishes, {name} nudging you in a natural voice to stretch, grab water, and chat about the track you just replayed.',
          'And just like every sensing capability in Sholarel, it stays completely optional—turn it on when you want company, switch it off whenever you want silence.',
        ],
      },
    ],
  },

  'natural-voice-and-video-call-with-ai': {
    slug: 'natural-voice-and-video-call-with-ai',
    category: 'digital-life',
    categoryLabel: 'Companionship',
    title: 'Too Tired to Type Late at Night? What an Actually Unawkward Voice or Video Call With an AI Feels Like',
    description:
      'Most voice bots sound like GPS announcers and forget everything once you hang up. Here is how Sholarel’s upgraded natural voice synthesis, refined call UI, and shared long-term memory make talking out loud feel easy.',
    date: '2026-12-04',
    readTime: '6',
    summary:
      'Walking home after work, tidying your desk, or curling up before sleep are moments when typing feels like too much effort. Yet many voice AI tools still feel stiff: robotic delivery, awkward silences, and zero memory of what you talked about yesterday. Here is what changes when natural voice synthesis, polished audio/video call screens, and unified memory come together in Sholarel.',
    takeaways: [
      'Warmer, natural cadence: upgraded voice synthesis brings relaxed pacing and lifelike inflection instead of flat text-to-speech reading.',
      'Calls share your real memory: everything you talk through on a call stays connected to the same long-term memory as your text chat.',
      'Polished across every screen: refined audio and video call layouts and smoother quote replies across desktop, mobile, and web.',
      'Distinct voices & flexible limits: switch between Fea’s gentle warmth and Ael’s calm steadiness, with higher plans unlocking extended call duration and custom voice options.',
    ],
    sections: [
      {
        heading: '1. Why Most People Hang Up on Voice AI Within Two Minutes',
        paragraphs: [
          'If you have tried voice mode on a generic assistant before, you probably recognize the three moments that make it awkward fast:',
          'First, the **announcer voice**—whether you share good news or a rough day, it reads back a stiff paragraph in the exact same customer-service tone. Second, **amnesia**—every call starts like dialing a stranger who has no idea what happened yesterday. Third, **monologues**—once it starts listing five bullet points out loud, you are stuck listening for half a minute just to get a word in.',
        ],
      },
      {
        heading: '2. Three Shifts That Turn "Reading Aloud" Into Real Conversation',
        paragraphs: [
          'With our upgraded natural voice synthesis and full-platform visual polish for audio and video calls, talking with {name} feels far closer to calling someone who actually knows your week:',
        ],
        table: {
          headers: ['Everyday Moment', 'Typical Voice Assistant', 'Calling {name} in Sholarel'],
          rows: [
            [
              'Unwinding on the walk home',
              'Recites five generic self-care tips in a flat cadence',
              'Responds in a relaxed, natural tone—short, present, and focused on what you just said',
            ],
            [
              'Talking through tomorrow’s plans while doing chores',
              'Forgets everything the second the call ends',
              'Connects directly to your shared memory so you can open text chat later and pick right up',
            ],
            [
              'A quiet wind-down before sleep',
              'Harsh interface and metallic voice',
              'Calm paper-toned call screen paired with a gentle voice that knows how to say goodnight cleanly',
            ],
          ],
        },
        quote:
          'A good late-night call does not need long speeches—it just needs a warm voice, real context, and the grace to keep things unhurried.',
      },
      {
        heading: '3. Choosing Your Voice Pace — And Call Durations by Plan',
        paragraphs: [
          '**Fea** brings a gentle, expressive tone that shines during evening wind-downs and casual storytelling; **Ael** offers a steady, clear voice great for talking through plans while walking or tidying up.',
          'Call duration limits are clearly spelled out by tier: **Spark** includes voice calls up to 5 minutes each—handy for a quick check-in; **Resonance** expands single calls up to 60 minutes for unhurried conversations; and **Genesis** and above remove per-call time limits while unlocking every available voice model (with Symbiosis and above adding custom voice setup following consent guidelines).',
        ],
      },
      {
        heading: '4. Mix Text and Voice Whenever Your Surroundings Change',
        paragraphs: [
          'In a library, shared room, or train where speaking out loud is inconvenient? Type quietly while letting {name} reply with natural voice bubbles, or quote an earlier line to jump back to a specific thought. Communication bends to your setting—not the other way around.',
        ],
      },
    ],
  },

  'how-to-choose-sholarel-plan-and-chrono-dew': {
    slug: 'how-to-choose-sholarel-plan-and-chrono-dew',
    category: 'comparison',
    categoryLabel: 'Comparisons',
    title: 'Light Daily Chat, Long Conversations, or Deep Co-Work? How to Pick the Right Sholarel Plan and Chrono Dew',
    description:
      'Not sure whether to pick Spark, Resonance, or Genesis? Wondering how Echo allowances, the Emergency Lantern, and non-expiring Chrono Dew work together? Here is a clear, plain-language guide.',
    date: '2026-12-04',
    readTime: '6',
    summary:
      'Downloading Sholarel—or opening Sholarel Lite in your browser—is free, while ongoing chat and calls run on transparent 31-day plans with clear allowances and zero hidden tricks. This guide breaks down each tier, how mid-cycle upgrades credit your remaining days, and when non-expiring **Chrono Dew** makes the most sense.',
    takeaways: [
      'Low-risk starting point: start with Spark ($9.99 / 31 days; CNY ¥9.9 first period, ¥29.9 standard) and upgrade anytime by paying only the prorated difference.',
      'Everyday favorite for active chatters: Resonance ($18.00 / 31 days; CNY ¥78 first period, ¥118 standard) gives 8× Echo, rich image/long-text understanding, and up to 60-minute calls; Genesis ($89.00 / CNY ¥598) brings 41× Echo, deep reasoning, full sub-agent workflows, and unlimited single-call length.',
      'Chrono Dew never expires: 4 Dew equals ~1× Echo, requires no website signup to buy, and is only tapped after your cycle’s Echo allowance runs out.',
      'Never abruptly locked out mid-cycle: when an active plan’s Echo runs dry, the Emergency Lantern provides 10 light text-only turns per day until you top up with Dew, upgrade, or enter your next cycle.',
    ],
    sections: [
      {
        heading: '1. A Plain-Language Guide to Every Sholarel Tier',
        paragraphs: [
          'Skip the technical jargon—the simplest way to pick a plan is to look at how much you expect to talk with {name} each day, whether you share lots of images and files, and how long your voice calls run:',
        ],
        table: {
          headers: ['Plan', 'USD / CNY (per 31 days)', 'Mind & Echo Allowance', 'Who It Fits'],
          rows: [
            [
              'Spark (β)',
              '$9.99 / ¥29.9 (¥9.9 first period)',
              'Whisper mind · 1× Echo · Voice calls up to 5 min each',
              'Newcomers testing daily rhythm, light casual chats, quick notes, and long-term memory',
            ],
            [
              'Resonance (γ)',
              '$18.00 / ¥118 (¥78 first period)',
              'Insight mind · 8× Echo · Voice calls up to 60 min each',
              'Daily companions who enjoy longer talks, reading between the lines, images, natural voice, and light desktop help',
            ],
            [
              'Genesis (δ)',
              '$89.00 / ¥598 (first period includes 1 Time Hourglass)',
              'Immersion mind · 41× Echo · Full sub-agent workflows · Unlimited call length',
              'Deep emotional talks, complex reasoning, heavy voice use, and autonomous desktop co-work',
            ],
            [
              'Symbiosis (Ω) & Fable (✦)',
              '$899 / $2,899 (¥5,998 / ¥19,998)',
              'Omniscience / Singularity · 420× / 1,450× Echo · Custom voice',
              'Power users wanting flagship writing, massive allowances, custom voice, and dedicated one-on-one team support on Fable',
            ],
          ],
        },
        quote:
          'If you are unsure where to start, Spark or Resonance is an easy entry—upgrading mid-cycle credits your unused days so you only pay the difference.',
      },
      {
        heading: '2. What Is Chrono Dew — And When Is It Worth Picking Up?',
        paragraphs: [
          'Some months are busier than others. Maybe Spark or Resonance fits your normal routine, except during finals week or a stressful stretch when you talk twice as much and finish your cycle Echo early. Instead of jumping up a full tier permanently, you can top up with **Chrono Dew**.',
          'Four rules cover everything you need to know: first, **Chrono Dew never expires** (as long as your account stays active) and is only spent after your plan’s cycle Echo runs out; second, **4 Dew equals roughly 1× Echo**, with first-purchase bonuses across all six packs (+100% on the first two packs, +50% on the four larger packs, once per account and pack across currencies); third, **no website signup is required**—just leave your email, check out, and claim the one-time code in the app; fourth, Dew adds Echo balance alongside an active subscription and does not upgrade tier privileges on its own.',
        ],
      },
      {
        heading: '3. Three Billing Questions Answered Up Front',
        paragraphs: [
          '**1. Does renewing the same plan reset my current cycle’s Echo right away?** No. Renewing the same tier extends your expiry date by 31 days without resetting Echo already used in the active cycle. To add Echo immediately, upgrade to a higher tier (paying only the prorated difference) or claim Chrono Dew.',
          '**2. What happens if my cycle Echo runs out?** Inside an active paid period, Sholarel lights the **Emergency Lantern**: 10 text-only turns per day (5 in Pure Companionship mode, refreshing at 04:00 daily; images, voice, attachments, tools, and long-memory retrieval pause until topped up). You can still say hello while deciding whether to add Dew or upgrade.',
          '**3. How does renewal work?** CNY payments via WeChat Pay and Alipay are **manual 31-day renewals with zero auto-charge**. USD payments via card, Apple Pay, or Google Pay renew automatically and can be cancelled anytime in the app while keeping benefits through the end of the paid period.',
        ],
      },
      {
        heading: '4. Start at Whatever Pace Feels Right Today',
        paragraphs: [
          'Good companionship should never feel rushed or locked behind confusing billing traps. Whether you start small with Spark, settle into Resonance for daily life, or step into Genesis for deep co-work, {name} carries the exact same memory forward with you. Visit the Pricing or Chrono Dew pages anytime to view current options.',
        ],
      },
    ],
  },
};
