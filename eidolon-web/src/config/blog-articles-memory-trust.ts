import type { ArticleData } from '../components/pages/BlogArticlePage.astro';
import { SITE } from './site';

/**
 * Official Bilingual Editorial Column (2026-12-19)
 * Source: Approved Team #93 (ZH) and Team #175 (EN) editorial texts.
 * Focus: Cross-device personal digital life built on inspectable, editable memory
 * and turning conversational plans into trackable to-dos.
 */

export const ARTICLES_MEMORY_TRUST_ZH: Record<string, ArticleData> = {
  'editable-memory-and-trackable-plans': {
    slug: 'editable-memory-and-trackable-plans',
    category: 'guide',
    categoryLabel: '日常指南',
    title: '从对话框到跨端个人数字生命：可查改记忆如何重塑桌面 AI 信任度',
    description:
      '当个人 AI 从单次问答迈向日常协同，长对话遗忘、黑盒记忆与多设备割裂正消耗用户信任。以 Sholarel 为代表的跨端个人数字生命形态，正以“三端常驻、记忆可查改、聊天计划转待办”的取舍重塑桌面 AI 的信任基础。',
    date: '2026-12-19',
    readTime: '5',
    summary:
      '当个人 AI 从单次问答迈向日常协同，长对话遗忘、黑盒记忆与多设备割裂正消耗用户信任。以 Sholarel 为代表的跨端个人数字生命形态，正以“三端常驻、记忆可查改、聊天计划转待办”的取舍重塑桌面 AI 的信任基础。',
    takeaways: [
      '三端常驻衔接上下文：覆盖电脑桌面、手机与浏览器网页端，让同一份记忆脉络跨设备延续，减少重复交代背景。',
      '记忆看得见、改得了：不把长期记忆藏进后台黑盒，偏好、作息习惯与阶段目标均可随时查看、修订或清理。',
      '聊天计划沉淀为待办：用户主动告知的时间节点与计划可直接整理为可追踪待办，跨端核对与改期保持同步。',
      '清晰边界与明码订阅：明确标明 AI 身份，不制造缺席愧疚，不将私密对话用于广告或未经授权的模型训练，采用明码订阅制。',
    ],
    sections: [
      {
        heading: '一、对话式 AI 的三重信任损耗：遗忘、黑盒与割裂',
        paragraphs: [
          '多数人对人工智能的既有印象仍停留在按次触发的“对话框”中：需要时打开提问，用完即关。这种形态适合单次检索，但进入跨天、跨周的日常协同后，三类短板便会显现。',
          '首先是长对话遗忘，随着会话拉长或新开窗口，用户不得不反复重述偏好与前情。其次是“黑盒记忆”带来的边界焦虑，系统自动记录的内容藏在后台，用户看不见、改不了，一旦出现偏差便会放大不信任。最后是多设备割裂，工作与生活天然分散在电脑、手机与浏览器之间，上下文无法延续，AI 便难以承接连贯的日常节奏。',
        ],
      },
      {
        heading: '二、透明可查改记忆：把记忆控制权交还给用户',
        paragraphs: [
          '效率工具能否获得长期托付，前提从来不是系统“全权代管”，而是信息透明、随时可控。Instarmony AI Lab 推出的个人数字生命产品 Sholarel，在记忆机制上做出了清晰取舍：不将长期记忆藏进后台黑盒，而是允许用户随时查看与修改记忆条目。',
          '当对话中沉淀出个人偏好、作息习惯或阶段目标时，用户可直接审阅核对，不必靠猜测验证 AI 是否记准；一旦现实安排调整，也能手动修订或清理过期信息。同时，产品清晰标明 AI 身份，不制造缺席愧疚，也不将私密对话用于广告或未经授权的模型训练，使跨日延续的记忆建立在明确边界之上。',
        ],
      },
      {
        heading: '三、跨端常驻与待办沉淀：让聊天计划落到日常',
        paragraphs: [
          '仅有透明记忆仍不够，桌面 AI 能否融入工作流，还取决于能否打通“随口提及”与“日常执行”的断点。传统对话框中，用户谈及的截止日期与计划很快会被新消息淹没，事后仍需手动抄录至清单软件。',
          'Sholarel 将跨端常驻与计划沉淀结合：一方面覆盖电脑桌面、手机与浏览器网页端，让同一份记忆脉络跨设备延续，降低重新交代背景的摩擦；另一方面，用户主动告知的聊天计划会被整理沉淀为待办事项，让自然交流直接转化为可追踪的日常清单。',
        ],
        example: {
          label: '情景示例',
          text: '上午在电脑端整理资料时，用户主动告知 Sholarel：“周四下午三点核对方案定稿，周五中午前发给客户，这周晚上九点后尽量不喝咖啡。”系统随即将两个时间节点整理为待办，并将作息意向记入可查改记忆。午后外出时，用户在手机或浏览器端无需回翻长对话即可核对待办进度；若周四会议临时改期，既可在对话中说明，也能直接修改记忆与待办条目，使三端安排保持同步。',
        },
      },
      {
        heading: '四、回归长期主义：桌面 AI 的务实演进路径',
        paragraphs: [
          '随着个人 AI 走出尝鲜期，用户评判标准正从“单轮回复是否惊艳”，转向“跨端是否连贯、记忆是否可控、约定能否落地”。在服务可持续性上，Sholarel 采用明码订阅制，已跑通人民币付费、续费与升档链路。从随用随关的对话框演进为常驻电脑、手机与浏览器的个人数字生命，真正重塑桌面 AI 信任度的并非黑盒承诺，而是让每一条记忆看得见、改得了，让每一份主动告知的计划落到实处。',
        ],
      },
    ],
    docLinks: [
      {
        tag: '网页体验入口',
        title: '免安装打开 Sholarel Lite（浏览器直开，跨端同步）',
        href: SITE.webApp,
        external: true,
      },
      {
        tag: '帮助文档 · 记忆',
        title: '长期记忆使用说明：查看、搜索与更新已记内容',
        href: '/docs/features/memory/',
      },
      {
        tag: '帮助文档 · 待办',
        title: '待办管理指南：把聊天计划转为可核对清单',
        href: '/docs/features/todo/',
      },
      {
        tag: '帮助文档 · 上手',
        title: '快速开始：电脑、手机与浏览器端登录与入门',
        href: '/docs/quick-start/',
      },
    ],
    relatedSlugs: [
      'ai-companion-that-remembers-you',
      'web-ai-companion-ios-harmonyos-mac',
      'desktop-ai-agent-for-real-tasks',
    ],
  },
};

export const ARTICLES_MEMORY_TRUST_EN: Record<string, ArticleData> = {
  'editable-memory-and-trackable-plans': {
    slug: 'editable-memory-and-trackable-plans',
    category: 'guide',
    categoryLabel: 'Everyday Guide',
    title: 'Why Editable Memory and Trackable Plans Outlast Endless Chat Logs',
    description:
      'As daily work spans computer, phone, and browser, a personal digital life earns lasting trust by keeping memory inspectable and turning chat plans into clear to-dos.',
    date: '2026-12-19',
    readTime: '4',
    summary:
      'As daily work spans computer, phone, and browser, a personal digital life earns lasting trust by keeping memory inspectable and turning chat plans into clear to-dos.',
    takeaways: [
      'Steady cross-device continuity: Present across computer, phone, and browser so working context carries forward without endless thread hunting.',
      'Inspectable and editable memory: Review stored preferences and recurring schedules in plain language and edit them directly whenever plans change.',
      'Conversational plans turned into clear to-dos: Move concrete commitments out of fast-moving chat logs into trackable to-do items across devices.',
      'Practical control over hidden automation: Built around clear oversight, predictable utility, and reliable follow-through across daily work and living.',
    ],
    sections: [
      {
        heading: 'The Quiet Cost of Unmanaged Cross-Device Conversations',
        paragraphs: [
          'Personal software no longer operates inside a single device or an isolated session. People move steadily between a computer at a desk, a phone on the go, and a browser tab mid-task, expecting continuity to travel with them. Yet many conversational tools still treat interaction history as an ever-growing transcript. Useful details get buried beneath newer exchanges, and commitments mentioned in passing sink out of sight by the following morning.',
          'That structure introduces a quiet, recurring tax on everyday productivity. Rather than relying on a manageable record, people end up repeating standing preferences, scrolling back through lengthy threads to verify earlier decisions, or copying commitments by hand into separate checklists. Over time, message volume grows while practical clarity steadily declines.',
        ],
      },
      {
        heading: 'Making Long-Term Memory Transparent and Editable',
        paragraphs: [
          'Cross-device continuity carries little practical value if long-term memory functions as a closed box. When software carries forward outdated assumptions or small misunderstandings without giving people a direct way to inspect what is stored, minor errors compound across sessions and gradually weaken confidence. Durable continuity requires both visibility and clear agency.',
          'Sholarel approaches this as a personal digital life present across computer, phone, and browser, built around the straightforward principle that users should be able to view and edit stored memory whenever circumstances change. Instead of asking individuals to trust an opaque archive, it keeps remembered context legible and open to direct revision.',
        ],
        example: {
          label: 'Illustrative Example',
          text: 'A user reviews stored memory, sees an entry noting "Prepare weekly status notes every Monday morning," and edits it directly to "Prepare weekly status notes every Tuesday afternoon" after a recurring schedule changes.',
        },
        closingParagraphs: [
          'When memory can be inspected and adjusted in plain language, users maintain direct oversight of what persists across devices. Context stops feeling unpredictable and becomes an orderly reference that stays aligned with real life.',
        ],
      },
      {
        heading: 'Turning Conversational Plans Into Trackable To-Dos',
        paragraphs: [
          'Practical plans rarely originate inside a structured form. More often, they surface mid-thought: while reading reference material in a browser, sending a brief note on a phone between errands, or wrapping up a session on a computer. When those intentions remain plain lines of dialogue, follow-through depends entirely on remembering to hunt through yesterday\'s chat log.',
          'Sholarel bridges that gap by organizing plans mentioned in conversation into trackable to-do items. Dialogue remains natural and unhurried, while concrete commitments step cleanly out of the chat stream into a dedicated structure designed for follow-through across computer, phone, and browser.',
        ],
        example: {
          label: 'Illustrative Example',
          text: 'While reviewing documents in a browser, a user writes in chat, "I need to finalize the quarterly draft and share the summary by Thursday evening." That plan is recorded as a to-do item, keeping it easy to review and track later on a computer or phone.',
        },
        closingParagraphs: [
          'Separating actionable commitments from routine conversation ensures important obligations do not disappear beneath newer messages. Everyday exchanges become a dependable pathway from casual intention to completed work.',
        ],
      },
      {
        heading: 'Practical Control as the Foundation of Long-Term Trust',
        paragraphs: [
          'Sustainable personal digital life does not depend on novelty or emotional reliance. Over weeks and months of daily work and living, trust is built through predictable utility: steady presence across computer, phone, and browser, paired with direct authority over personal context and follow-through.',
          'By combining user-editable memory with a direct path from conversational plans to organized to-dos, Sholarel treats cross-device continuity as a transparent discipline rather than hidden automation. In a multi-screen environment where attention is constantly divided, clarity, oversight, and reliable follow-through remain the qualities that make personal digital life genuinely useful.',
        ],
      },
    ],
    docLinks: [
      {
        tag: 'Web Experience',
        title: 'Launch Sholarel Lite in your browser (cross-device sync)',
        href: SITE.webApp,
        external: true,
      },
      {
        tag: 'Help Docs · Memory',
        title: 'Long-Term Memory: Viewing, searching, and updating stored entries',
        href: '/docs/features/memory/',
      },
      {
        tag: 'Help Docs · To-Do',
        title: 'To-Do Management: Turning chat plans into trackable lists',
        href: '/docs/features/todo/',
      },
      {
        tag: 'Help Docs · Start',
        title: 'Quick Start: Getting set up across desktop, mobile, and browser',
        href: '/docs/quick-start/',
      },
    ],
    relatedSlugs: [
      'ai-companion-that-remembers-you',
      'web-ai-companion-ios-harmonyos-mac',
      'desktop-ai-agent-for-real-tasks',
    ],
  },
};
