---
title: Jarvis, a voice AI assistant for Windows
summary: Say "Hey Jarvis" and it can see your screen, control your PC, run your morning briefing and write your documents, all from a sci-fi HUD.
domain: AI tools
stack: [Python, Claude API, Tool use, Vision, pywebview, openWakeWord, edge-tts, PyAutoGUI, Gmail API]
order: 1
links:
  demo: https://razwanabdullah.github.io/jarvis/
  repo: https://github.com/razwanabdullah/jarvis
image:
  src: /projects/jarvis-screen.jpg
  alt: The Jarvis HUD showing system stats, weather, an activity log and an approval card for a PowerShell command
  caption: The HUD. Jarvis has proposed a command to clean the Downloads folder and is waiting for an Allow or Deny.
metrics:
  - { value: '32', label: 'tools Claude can call' }
  - { value: 'Offline', label: '"Hey Jarvis" wake word' }
  - { value: '~1,800', label: 'lines of Python' }
snippet:
  file: jarvis/brain.py
  code: |
    for _ in range(25):  # safety limit on tool rounds
        response = self.client.messages.create(
            model=config.MODEL, system=system,
            tools=TOOLS, messages=self.history)
        if response.stop_reason != "tool_use":
            return final_reply(response)
        results = [run(block) for block in tool_calls(response)]
        self.history.append({"role": "user", "content": results})
architecture:
  - { name: 'Microphone', detail: 'Offline wake word (openWakeWord)' }
  - { name: 'Speech to text', detail: 'SpeechRecognition' }
  - { name: 'Claude', detail: 'Tool use and vision' }
  - { name: '32 tools', detail: 'Apps, windows, files, PowerShell, screen, Gmail' }
  - { name: 'Voice + HUD', detail: 'edge-tts neural voice, pywebview UI' }
---

## The idea

I'm a huge Tony Stark and Iron Man fan, and I've always wanted my own J.A.R.V.I.S. So I built one. This is a fan project: an assistant that does things on my PC, not one that only chats, complete with a sci-fi HUD in the spirit of Tony's workshop. You say "Hey Jarvis", or click the core, or type, and ask for something like "open Excel", "what's this error on my screen?" or "good morning". It answers out loud in a natural British voice.

## What it can do

| Area | Examples |
| --- | --- |
| Control the PC | Open and switch apps, type an email, press shortcuts, scroll, close windows |
| See the screen | Read an error, find and click a button, then check that it worked |
| Files | Find a report, back up a CV, make folders |
| Daily briefing | Weather, unread Gmail, to-dos and top news in one short summary |
| Work helper | Summarise a PDF, draft an office note as a Word file, quiz me on a topic |
| Memory | "Remember that my notice period is 30 days", kept across sessions |

## How it works

The core is a loop in `brain.py`. Each request goes to Claude with descriptions of 32 tools. Claude picks the tools, Jarvis runs them on the PC, and the results go back to Claude until the task is done.

Each tool is an ordinary Python function. A small decorator registers it and generates the description Claude sees, so adding a new ability takes a few lines:

```python
def tool(description, **params):
    """Register a function as a tool Claude can call."""
    def wrap(fn):
        TOOLS.append({"name": fn.__name__, "description": description,
                      "input_schema": schema_from(params)})
        _FUNCTIONS[fn.__name__] = fn
        return fn
    return wrap
```

## Decisions I made

- **Ask before anything risky.** Running a command, deleting, force-quitting, closing windows and shutting down all show an Allow / Deny card first. Deleted files go to the Recycle Bin, and slamming the mouse into a screen corner stops any mouse or keyboard action at once.
- **Keep costs down.** Screenshots are only sent when Claude needs to look. Once a task is answered they're swapped for a short text note, and older history is trimmed, so long sessions stay cheap.
- **Never leave a half-done task.** If a step fails partway, that turn is removed from the history, so the next request starts clean.
- **A hard limit of 25 tool rounds.** Jarvis can't get stuck in a loop.
- **Private by default.** The wake word runs offline, Gmail access is read-only, and personal background lives in a local file that is never committed.

## Built with

Python, the Anthropic Claude API (tool use and vision), pywebview, SpeechRecognition, edge-tts, openWakeWord, PyAutoGUI, the Gmail API and Open-Meteo.

*A fan-made personal project, not affiliated with Marvel.*
