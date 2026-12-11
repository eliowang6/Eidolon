export const SITE = {
  url: 'https://sholarel.instarmony.com',
  webApp: 'https://web.sholarel.instarmony.com',
  // Public beta since 2026-11-01 (see the changelog page).
  status: 'public-beta' as 'closed-beta' | 'waitlist' | 'public-beta',
  downloads: {
    // 主线路：storage 直链。中国大陆地区在前端自动切换至 ModelScope 国内优化线路。
    android: 'https://storage.instarmony.com/Sholarel_latest.apk',
    // Microsoft Store 官方商店通道（辅助渠道，Windows 仍优先推荐官方 EXE 安装包）。
    microsoftStore: 'https://apps.microsoft.com/detail/9NJD240KKLQ6',
  },
  // 备用线路：R2 直连域名，和主线路是同一个 bucket。主线路探测不通时自动切换。
  downloadsFallback: {
    android: 'https://storage.instarmony.com/Sholarel_latest.apk',
  },
  // 下载页版本号的唯一来源：应用服务端的 updater 端点。每次发版由发布管线写入
  // manifest，页面只读不写，所以发版不需要改文案、也不需要重新构建官网。
  // current_version 用 0.0.1：永远低于线上任何版本，端点才会返回最新清单本身；
  // 传真实版本且已是最新时会返回 204（空响应）。
  release: {
    windows: 'https://api.sholarel.instarmony.com/eidolon/api/updater/windows/x86_64/0.0.1',
    android: 'https://api.sholarel.instarmony.com/eidolon/api/updater/android/arm64-v8a/0.0.1',
    changelog: 'https://api.sholarel.instarmony.com/eidolon/api/updater/changelog',
  },
  // The documentation ships with the site, under /docs/. It used to live on
  // the lab host at /docs/build/, which made the two hosts compete for the
  // same documentation queries.
  docs: {
    home: '/docs/',
    quickStart: '/docs/quick-start/',
    agent: '/docs/features/agent/',
    faq: '/docs/faq/',
  },
  social: {
    // 小红书官方产品号（`Sholarel⭐`）。B 站 / 抖音 / X 暂不接入：现有账号为创始人个人号，
    // 与「去个人化、对外统一 Instarmony 团队口径」冲突，待品牌官号独立后再补。
    xiaohongshu: 'https://www.xiaohongshu.com/user/profile/62bb8465000000001b0268ac',
    bilibili: '',
    qqGroup: 'https://qm.qq.com/q/oUgx5EwyVa',
    discord: 'https://discord.gg/nKMe6vrkZD',
    // 微信公众号「星谐科技」的微信号（不是公众号名称）。填入后页脚会渲染成微信官方关注
    // 二维码链接 https://open.weixin.qq.com/qr/code?username=<微信号> —— 微信内打开直接进
    // 关注页，普通浏览器显示二维码可长按识别；留空则退回「在微信内搜索名称即可关注」。
    // 取值位置：公众号后台 → 设置与开发 → 公众号设置 → 微信号。
    wechatOfficialId: '' as string,
  },
  supportChat: {
    appId: 'mDi5xfAZQaukQpz2mFxfOALF26y3St',
    sdkUrl: 'https://chatbot.weixin.qq.com/mmspraiweb_node/dist/static/script/H5_SDK_ACCESS.js',
    robotNameZh: 'Sholarel 官方支持',
    robotNameEn: 'Sholarel Support',
    path: '/support.html',
  },
  contactEmail: 'support@instarmony.com',
  studio: 'https://instarmony.com/',
} as const;
