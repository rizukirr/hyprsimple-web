---
id: agents
title: "AI agents"
sidebar_position: 11
---

Hyprsimple comes with a skill for AI coding agents such as Claude Code, Codex and OpenCode. A skill is a set of instructions the agent reads when a task calls for it. This one tells the agent where things are in Hyprsimple, what it must not touch, and which checks to run before it says a task is done.

## Install it

You need Node.js for `npx`. On Arch that is `sudo pacman -S nodejs npm`.

```bash
npx skills add rizukirr/hyprsimple -g
```

The [`skills`](https://github.com/vercel-labs/skills) installer asks which of your agents should get it. `-g` installs it for your user, so it works from any directory.

## Use it

Describe what you want in your own words. The agent picks the skill up when the task is about Hyprsimple. If it does not, name it: "use the hyprsimple skill".

- "SUPER + M opens two programs, fix it."
- "Move the laptop screen to the left of my monitor."
- "Make a plugin that shows how many package updates are waiting."
- "Fix this in Hyprsimple itself and prepare a pull request."

The skill tells the agent to look for the smallest change that does the job: your own config first, then a [plugin](./plugins), and Hyprsimple itself only for something every user should have.

## What it may do

The skill tells the agent to ask before it uses `sudo`, installs a package, ends your session, or sends anything off your machine, including a debug report or a pull request. It also tells it never to edit `~/.local/share/hyprsimple` or `~/.local/bin`, which updates replace.

These are instructions, not a lock. What an agent can do is set by the permissions you give it, so keep its confirmation prompts on, and read a change before you accept it.

## Update or remove it

`hyprsimple-update` does not update the skill. Do that with the installer:

```bash
npx skills update hyprsimple -g
npx skills remove hyprsimple -g
```

An old copy keeps working for most things, because the skill sends the agent to the files of the version you have installed.
