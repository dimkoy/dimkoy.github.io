---
title: Privacy Policy — Luvo AI
description: How Luvo AI handles information on iPhone — your voice and the conversation, what Luvo remembers, the camera for the 3D effect, subscriptions and analytics.
updated: "2026-12-08"
---

## Introduction

This Privacy Policy describes how information is handled when you use Luvo AI, an iPhone app for voice conversations with a 3D character (the "Service"), developed by Dmitrii Cherviakov (the "Company," "we," "us," or "our"), based in Spain.

The short version: **Luvo AI has no account and no advertising.** The app has no server of its own: to hold a conversation, it sends your voice to OpenAI, and Luvo's replies to ElevenLabs to be spoken. What Luvo remembers about you is stored on your device and is sent to OpenAI at the start of each conversation. The app uses Firebase for analytics, crash reports and notifications, and RevenueCat for subscriptions.

## Your Voice and the Conversation

- **Voice.** While a conversation is on and the microphone is not muted, the app streams the sound from your microphone directly to **OpenAI** (the OpenAI Realtime API), which recognizes and understands your speech and writes Luvo's reply. When the microphone is muted, no sound is sent. A conversation ends by itself after 60 seconds of silence.
- **Instructions.** At the start of each conversation, the app sends OpenAI the character's instructions. They include the facts Luvo remembers about you, your name and questionnaire answers if you gave them in an earlier version of the app, the language of your phone, and the manner you chose.
- **Luvo's voice.** The text of Luvo's replies, together with the voice you chose, is sent to **ElevenLabs**, which returns it as speech. When you open the settings, the app loads the list of voices from ElevenLabs.
- The app does not save recordings, transcripts or the history of your conversations on your device.

OpenAI and ElevenLabs process this data under their own terms and privacy policies, which also say how long they keep it: https://openai.com/policies/privacy-policy/ and https://elevenlabs.io/privacy-policy

## What Luvo Remembers

During a conversation, Luvo can remember facts you share about yourself (up to 40 short facts) and forget them when you ask. The facts are kept in a file on your device and are sent to OpenAI as part of the instructions at the start of each conversation, so that Luvo can use them. Like other app data, the file is included in your device backups (iCloud or computer).

You can see every fact in the settings and delete them one by one or all at once with "Forget everything". Deleting the app also deletes them from your device.

## Camera and Motion (3D Effect)

The 3D effect changes the perspective of the scene as you move. If you allow camera access, the app uses the front camera on your device only to find the position and turn of your head; the camera image is not shown, saved or sent anywhere. Otherwise the effect follows the motion of your phone, and with AirPods it can follow the turn of your head (with the system "Motion" permission). Head position and motion data are used only on your device. You can switch the effect in Settings → 3D effect, or deny camera access in the iOS settings.

## Subscriptions

Luvo Premium is sold as an auto-renewing subscription through the App Store. Payments are processed by Apple; the Company never receives your payment details. Subscriptions are managed with **RevenueCat**, which receives an anonymous RevenueCat customer identifier and your App Store purchases and subscriptions in this app. See https://www.revenuecat.com/privacy

## Analytics, Crash Reports and Notifications

The app uses **Google Firebase**:

- **Analytics** records a few events — a conversation started, a conversation ended by silence, the reply limit reached — and screen views, together with what Firebase collects on its own, such as an identifier of the app installation, the device model, the iOS version and the country.
- **Crashlytics** and **Performance Monitoring** collect crash reports and performance data, such as app start time and the timing of network requests.
- **Cloud Messaging** receives a push token for your device if you allow notifications.
- **App Check** confirms to Firebase that requests come from the genuine app.
- **Remote Config** delivers the app's settings.

The app does not show ads, does not ask for permission to track you and has no access to the advertising identifier (IDFA). See https://firebase.google.com/support/privacy

## Data Stored on Your Device

Besides what Luvo remembers, the app keeps your settings (voice, manner, 3D effect), the number of replies used without a subscription and your subscription status on your device. Deleting the app deletes this data.

## Children

The Service is not directed to children under 13.

## Data Sharing

The Company does not sell your data. Data leaves your device only for the services named above — OpenAI, ElevenLabs, Google Firebase, RevenueCat and Apple — for the purposes described. These services may process it on servers outside your country, under their own safeguards.

## Your Rights

Depending on where you live (including under the GDPR in the European Economic Area), you may have the right to access, correct or delete your personal data and to object to its processing. You can delete what Luvo remembers in the app at any time. For anything else, contact us and we will help with your request, including data held by the services above where they allow it.

## Changes to This Privacy Policy

We may update this Privacy Policy from time to time. Updates will be posted on this page with a revised "Last Updated" date.

## Contact Us

If you have any questions about this Privacy Policy, you can contact us:

- By email: dimkoy01@gmail.com
