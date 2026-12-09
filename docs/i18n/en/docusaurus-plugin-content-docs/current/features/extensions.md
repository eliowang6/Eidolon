---
sidebar_position: 6
slug: /features/extensions
title: Extensions & Developer SDK
description: "Learn about Sholarel Official Extensions, Community CSS & Sandboxed JS Extensions (@sholarel/extension-sdk v1), Desktop Local MCP, External Body Protocol (SBP v1), official submission review, and Core Sovereignty boundaries."
---

# Extensions & Developer SDK

Sholarel provides a layered extension model: curated **Official Extensions** work out of the box, **Community CSS & Sandboxed JS Extensions (SDK v1)** let developers beautify the UI and add lightweight reminders inside a strict sandbox, and **Desktop Local stdio MCP** plus **Sholarel Body Protocol (SBP v1)** open deeper local tool and external desktop pet workflows.

---

## Core Sovereignty Boundaries (Enforced by Architecture)

Every extension must respect five hard technical boundaries designed to protect Sholarel's cognitive core and user safety:

1. **Cognitive Core Remains Built-In**: LLM routing, inference, persona orchestration, and chat pipelines are exclusively powered by Sholarel. The SDK never exposes hooks to replace inference or hijack core chat APIs.
2. **Internal Memory Always On & No Export API**: `MemResonance` internal memory stays enabled at all times and cannot be disabled or replaced by any extension. Memory/history export APIs are not exposed. (Desktop MCP tools may supplement retrieval, never replace internal memory.)
3. **No External API Replacement**: Community JS executes inside a browser-enforced `CSP: connect-src 'none'` opaque-origin sandbox with `fetch`, `XMLHttpRequest`, and `WebSocket` blocked statically and at runtime.
4. **Authentication Cannot Be Bypassed**: Community extensions load only after sign-in inside the authenticated workspace, and the CSS auditor rejects any rule targeting login, subscription gates, or security warning dialogs.
5. **Callback & Timer Isolation Only**: Community JS cannot access host DOM or main-app modules directly—it can only register read-only event callbacks and bounded timers through `SholarelSDK`, with automatic fault circuit-breaking and one-click Safe Mode.

> **Legal Enforcement**: These core-integrity prohibitions are legally binding under [Section 6 of the Sholarel Terms of Service](https://sholarel.instarmony.com/en/terms.html#sec-6). To protect user data security, trade secrets, and brand reputation, violations may result in feature revocation, permanent account ban, account deletion without refund, and referral to judicial or law enforcement authorities for civil or criminal remedies.

---

## Installing Your Own Community Extension (SDK v1)

TypeScript definitions (`index.d.ts`), manifest JSON Schema (`manifest.schema.json`), and a runnable example live in `packages/sholarel-extension-sdk/`.

1. Open **Settings → Extensions & Skills → Community CSS / JS**.
2. Click **Import bundle…** to load a single `.json` bundle or select `manifest.json` + `style.css` + `main.js` together (or click **Load SDK example** to test the built-in reading polish bundle).
3. Review the static sovereignty audit result and confirm permissions in the native security warning dialog to activate in sandbox.

---

## External Body / Desktop Pet SDK (`@sholarel/extension-sdk/body-bridge`)

To connect open-source desktop pets, overlays, or hardware shells to a locally running Sholarel desktop app without API keys, use `@sholarel/extension-sdk/body-bridge` (SBP v1 loopback client with built-in `assertLoopbackHost` protection—inference, MemResonance memory, voices, and billing stay 100% inside Sholarel).

The official MIT-licensed **`cortico-bridge-sholarel`** plugin for Coopanion is built directly on `@sholarel/extension-sdk/body-bridge` and serves as the open-source reference implementation for community developers.

---

## Submitting for Official Catalog Review

1. Host auditable source code at a public `https://` repository complying with all Core Sovereignty boundaries.
2. Open **Settings → Extensions & Skills → Local MCP & Submit**, complete the **Submit an extension for official review** form, and attest sovereignty compliance.
3. Track review progress (`Pending` / `Reviewing` / `Approved` / `Rejected`) using your `EXT-` submission ID right on the same page.
