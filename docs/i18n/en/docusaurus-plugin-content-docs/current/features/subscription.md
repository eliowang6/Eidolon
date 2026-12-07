---
sidebar_position: 1
slug: /features/subscription
title: Plans, Echo and the Emergency Lantern
description: "Complete guide to Sholarel's five 31-day subscription plans (Spark, Resonance, Genesis, Symbiosis, Fable), Echo allowances, Emergency Lantern, Pure Companionship mode, and non-expiring Chrono Dew."
---

# Plans, Echo and the Emergency Lantern

Paid Sholarel plans use a **31-day period**. A plan mainly determines the default companion model, the Echo allowance for the period, and which advanced capabilities are available.

## 4 things to know before you pay

1. **What you get**: A subscription covers 31 days of service, your plan’s default model and feature access, and a cycle Echo allowance (e.g. Spark = 4 Dew, Resonance = 32 Dew, Genesis = 164 Dew per cycle). Chrono Dew is a non-expiring top-up balance (4 Dew = 1× Echo) that adds allowance only — it does not raise tier access and requires an active subscription.
2. **How your cycle resets**: Cycle Echo starts with your subscription and refreshes to full every 31 days; unused cycle Echo does not roll over. When both cycle Echo and Dew hit zero, active paid plans light the Emergency Lantern (10 text-only turns/day, 5 in Pure Companionship; resets daily at 04:00). Journal, to-dos, memories, and history stay available.
3. **Subscription vs. Dew spend order**: Your subscription’s cycle Echo is always spent first. Chrono Dew is only deducted after cycle Echo runs out, and the Emergency Lantern activates only after both are spent. Unused Dew never expires (except on terminated accounts).
4. **Renewal, upgrades & refunds**: CNY plans renew manually every 31 days with no auto-charge; USD plans auto-renew and can be canceled anytime in the app. **Renewing the same plan extends expiry by 31 days only and does not reset or add current-cycle Echo.** When running low mid-cycle, upgrading (prorated for remaining days, expiry unchanged) is the best value, or top up with Dew. Spent Echo and Dew are non-refundable by default; refunds apply only for (1) first-time subscriptions within 7 days with core allowance unused (full), (2) duplicate system charges (full), or (3) our outage exceeding 72 hours (prorated). Email \support@instarmony.com\ with your account email and order ID (2 business days response; 5–10 business days refund).

## Five plans

| Plan | Default model | Echo per period | CNY regular | USD regular |
|---|---|---:|---:|---:|
| Spark | DeepSeek | 1× | ¥29.9 | $9.99 |
| Resonance | Gemini 3.8 Flash | 8× | ¥118 | $18.00 |
| Genesis | Gemini 4 Argon | 41× | ¥598 | $89.00 |
| Symbiosis | Claude Opus 5.5 | 420× | ¥5,998 | $899.00 |
| Fable | Claude Fable 5.2 | 1,450× | ¥19,998 | $2,899.00 |

Spark costs ¥9.9 for the first period in CNY, and Resonance costs ¥78. A first-period offer is available once per account. Genesis, Symbiosis and Fable use their regular price.

CNY plans renew manually and never charge automatically. USD plans renew automatically and can be cancelled in the app; benefits remain active until the end of the paid period.

## Echo allowance

Echo is the unified meter for chat, voice, images, video, tool calls and background companionship features. Different operations consume different amounts. The period allowance is spent first; purchased Chrono Dew is only used after it runs out.

### Typical consumption multipliers

The table below is estimated from the last 30 days of production data, with one ordinary text chat as 1x at the P50 median:

| Operation | Multiplier |
|---|---:|
| Regular text chat | 1x |
| Priority mode chat | 1.6x |
| Voice message | ~1.3x |
| Multi-image chat | ~2x |
| Single TTS clip | ~0.5x |
| Web research | ~12x |
| Video call | ~14.5x/min |
| Voice call | ~2.9x/min |

Background features such as immediate summaries, session notes and memory reflection count toward the total allowance as they occur: immediate summaries and session notes each use roughly 5% of total consumption, yesterday summaries ~0.6%, memory reflection ~2%.

<p style={{ color: 'var(--ifm-color-emphasis-600)', fontSize: '0.85em', marginTop: '-0.5rem' }}>Estimated from average user activity in the first two weeks after the 3.0 open beta, assuming the default tier-1 mind preset. Switching to a higher-tier model increases average consumption by roughly 2–3x compared to the current tier (with tier 1 to tier 2 jumping ~6–8x due to model architecture differences); other presets or advanced tuning may cause small deviations.</p>

Open **Settings → Subscription & allowance** to see usage. The interface shows a usage ratio and estimated remaining time, not underlying provider prices.

## Emergency Lantern

When an active paid plan has used both its period Echo and Chrono Dew, a clearly visible **Emergency Lantern** begins:

- 10 text-only light-chat turns per calendar day, refreshed at **04:00 Asia/Shanghai**
- 5 turns per day in Pure Companionship mode
- Images, voice, stickers, video, attachments, calls, tools and long-memory retrieval are unavailable
- Ordinary long-term memory lookup remains available, without model-heavy reflection or memory-maintenance sidecars
- At most one immediate summary and one yesterday summary, each counted as a lantern turn
- At most one proactive message, also counted as a lantern turn
- Proactive notifications and email delivery continue
- Inner monologue and director progress remain visibly locked instead of expanding
- Summaries cannot be published as moments or trigger AI comments

Lantern requests use one fixed two-hop lightweight text-model chain. If both hops fail, the turn does not quietly fall back to a normal model or fabricate a successful SAFE response.

An expired subscription, disabled account or account that never subscribed does not receive the lantern. Chrono Dew or a plan upgrade restores full access immediately.

## Pure Companionship mode

Users can enable **Pure Companionship mode (data-saving)** in Settings:

- Keeps ordinary text chat, long-memory lookup, immediate and yesterday summaries, proactive messages, notifications, email, weather and location awareness
- Disables the turn director, suggested replies, nonessential memory reflection, AI journaling, automatic web research and other invisible background jobs
- Disables voice, stickers, images, video, attachments and calls; the model does not receive historical multimedia
- Reduces the Emergency Lantern to 5 turns per day

Existing model and feature preferences are not overwritten. Leaving Pure Companionship mode restores the previous configuration.

## Chrono Dew

Chrono Dew is an extra Echo balance that never expires (**4 Dew = 1× Echo**). An active subscription is required to purchase and use it.

| Base quantity | Echo equivalent | China price | International price |
|---:|---:|---:|---:|
| 1 Dew | 0.25× | ¥9.9 | $1.99 |
| 4 Dew | 1× | ¥32 | $4.99 |
| 20 Dew | 5× | ¥128 | $19 |
| 80 Dew | 20× | ¥488 | $69 |
| 400 Dew | 100× | ¥2,198 | $319 |
| 1,000 Dew | 250× | ¥4,998 | $749 |

For the first purchase of each pack, the list price stays the same: the 1 and 4 Dew packs double, while the four larger packs add a flat 50%. Eligibility is shared across CNY and USD per account and pack. An unpaid expired order does not consume it.

### Why isn’t Dew priced by month or half-month?

Chrono Dew is a usage-based Echo balance rather than a fixed-day pass. Because default models differ across plans and consumption depends heavily on chat frequency, context length, voice/video calls, and web research, the same pack lasts very different lengths of time for different people.

The clearest way to estimate is against your **current subscription’s full-cycle Echo** (Spark = 4 Dew, Resonance = 32 Dew, Genesis = 164 Dew, Symbiosis = 1,680 Dew, Fable = 5,800 Dew per 31-day cycle). Both the in-app Dew panel and the website Dew page show estimated cycle percentages under your current or selected plan, and unused Dew never expires.

Dew does not raise the subscription tier and cannot unlock models or features above the current plan by itself.

## Switching and upgrading

Open **Settings → Subscription & Echo** to see the current plan, remaining days and available Echo. When upgrading, the unused portion of the current plan is credited by remaining days and only the difference is charged; the new tier and its Echo allowance take effect immediately while **your current expiry date stays unchanged**. Renewing the same plan extends expiry by 31 days without resetting or adding current-cycle Echo.

## FAQ

### What happens when Echo runs out?

An active paid plan retains the daily Emergency Lantern. Buying Chrono Dew or upgrading restores full companionship immediately; otherwise lantern turns refresh at 04:00 the next day.

### Will downgrading delete my data?

Features outside the current access level become unavailable, but not all historical data is deleted automatically. Different data types have different retention rules, so export or back up anything important before changing devices, uninstalling or leaving the service for a long period.

### Is there a welcome preview?

Yes — Sholarel offers a daily-limited **72-hour Welcome Preview** worldwide for new accounts (downloading the client is free). Verify a major email provider (Gmail, Outlook, iCloud, Yahoo, Proton, QQ, 163, Naver, etc.) or an accredited university email inside the app to activate it; the 72-hour countdown starts on your first message. It includes up to 36 turns total (18 turns per day, resetting at 04:00 UTC+8), a 6-turn Insight Mind opening gift, overnight exchange journal, persistent memory, and 3 system voice replies. Real-time voice/video calls, voice cloning, SubAgents, and manual model switching require a paid subscription. After the preview wraps up, your memories and journal are preserved for 14 days; the pricing page clearly shows both first-period and regular renewal prices.
