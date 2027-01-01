# ChatGPT submission-guidance conversation

**Source:** Uploaded on the remote branch in commit `9c85d96` as `ai-chats/Submission Checklist.md`.
**Messages in source file:** 3 user and 3 ChatGPT message blocks.
**Completeness:** Message content is preserved as uploaded; completeness of the original ChatGPT session cannot be independently confirmed.

---

**You:**

# Send your work

We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

**Live page**

The working page, open to anyone. Not a file and not localhost

**GitHub repository**

It must be public. We read your code from here, so push all of it

**Your AI chats**

Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

0 of 10 links

**Video**

YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

**Anything we should know?&#x20;**_optional_

0 of 600 characters

I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script

My video shows my screen, face and voice, and every link opens without signing in

**Send my project**

* * *

**ChatGPT:**

This is the **final submission stage of your FileSure CIN Checker take-home assignment**. You need to submit all four things, and each link must be publicly accessible without signing in.

Since they allow only **one submission**, let's make sure everything is ready before you click **Send my project**.

## Your submission checklist

| Requirement | What you need to submit |
| --- | --- |
| 1. Live page | Public website URL (not localhost) |
| 2. GitHub | Public repository URL containing all project files |
| 3. AI chats | Public shared chat links, plus `.md` exports inside an `ai-chats` folder in GitHub |
| 4. Video | Public YouTube Unlisted, Loom or Google Drive video (5–10 minutes) |

## 1. How to prepare your video

They specifically don't want a memorised AI-written script. So use these as reminders while speaking naturally.

**Suggested 5-minute walkthrough** · (5 minutes)

1. **Introduction – 30 seconds**
  Introduce yourself and explain why you built the CIN Checker.
2. **Show the working website – 1 minute**
  Enter a valid CIN, an invalid CIN and an LLPIN. Show the results.
3. **Explain how it works – 1 minute**
  Explain how the input is validated, decoded and displayed to the user.
4. **Your technical decisions – 1 minute**
  Explain your frontend, validation logic, deployment and why you chose them.
5. **AI mistakes and corrections – 1 minute**
  Show an actual example of something AI suggested incorrectly, how you identified it and how you corrected it.
6. **Conclusion – 30 seconds**
  Mention what you learned and what you would improve next.

Remember:

- Keep your camera on.
- Share your actual working website.
- Show your face, screen and voice.
- Speak in your own simple English.
- Don't read a prepared script.

## 2. Prepare your GitHub repository

Your repository should contain something like:

```text
cin-checker/
│
├── src/
├── public/
├── ai-chats/
│   ├── chat-1.md
│   ├── chat-2.md
│   └── chat-3.md
│
├── package.json
├── README.md
└── other project files
```

Make sure the repository is public and the AI chat exports are actually uploaded.

## 3. Let's check your submission before you send it

I can help verify the links and identify anything missing before your one-time submission.

**Share your current submission details**

1. Live website URL

2. Public GitHub repository

3. AI chat share links

4. Video link

What is your current progress?

- [ ] Not everything is ready yet

- [ ] Almost everything is ready

- [ ] All four are ready

Review my submission

**Important:** Don't click the final submission button until we've checked everything. You only get one attempt.

> Interactive content unavailable: MemoryCite

* * *

**You:**

from where can we copy the the 1st link

* * *

**ChatGPT:**

The **1st link is your Live Page URL** — the link to your deployed CIN Checker website.

You need to copy it from your website hosting platform, not from VS Code.

### Where to get it

If you deployed using:

- **Vercel:** Open [Vercel Dashboard](https://vercel.com/dashboard?utm_source=chatgpt.com) → Select your CIN Checker project → Copy the production domain.
- **Netlify:** Open [Netlify Dashboard](https://app.netlify.com/?utm_source=chatgpt.com) → Select your project → Copy the site URL.
- **GitHub Pages:** Open your repository → Settings → Pages → Copy the published website URL.

![在 Vercel 上部署 Express.js + TypeScript](https://images.openai.com/static-rsc-4/ws2x-uqRSxp8qI1vFL8YgI2_gAbsPfQPsyu0eqELxvbw6aXMqNOfEqXzQK8HVLRWSIqCVBYaIfsxuH9YAJaGKn8DHFc01mJX9K0ImwxxYWOTUijvlRMurTa5Xa2nR4jP99WfU34lBcr6Betamtt6xIKuMRZg1UFwNlpb4cNpo5w?purpose=inline)

**Important:** Your link should look something like:

`https://cin-checker.vercel.app`

It should open your working website directly, without requiring anyone to log in.

**One question:** Where did you deploy your CIN Checker project — Vercel, Netlify, or somewhere else? I'll guide you to the exact place to copy the link.

* * *

**You:**

give me my link

* * *

**ChatGPT:**

I don't have your deployed website URL yet, and I don't want to give you a fake link.

**Tell me one thing:** Did you deploy your CIN Checker on Vercel or Netlify?

I'll help you find and copy your exact live website link.