---
title: Quiz Quest, an Android trivia game
summary: A fast, colourful trivia game built with Godot 4. Ten questions a round, a countdown on each one, and a bonus for answering quickly.
domain: Games
stack: [Godot 4, GDScript, Android]
order: 4
links:
  demo: https://razwanabdullah.github.io/quiz-quest/
  repo: https://github.com/razwanabdullah/quiz-quest
image:
  src: /projects/quiz-quest-screens.jpg
  alt: Three Quiz Quest screens - the menu, a geography question with a countdown bar, and the correct answer highlighted in green
  caption: Menu, a question on the clock, and a correct answer worth 250 points (100 plus a 150 speed bonus).
metrics:
  - { value: '15 s', label: 'per question, on a countdown bar' }
  - { value: '+10', label: 'bonus points per second left' }
  - { value: '32', label: 'questions across 6 categories' }
snippet:
  file: scripts/rules.gd
  code: |
    # Shuffle the options and remember where the right one ended up.
    var order := range(question["options"].size())
    _shuffle(order, rng)
    var options := []
    for i in order:
        options.append(question["options"][i])
    return {"options": options, "correct": order.find(int(question["answer"]))}
architecture:
  - { name: 'Question bank', detail: '32 questions, 6 categories' }
  - { name: 'Round', detail: '10 random questions' }
  - { name: 'Timer', detail: '15 seconds each' }
  - { name: 'Scoring', detail: '100 points plus speed bonus' }
  - { name: 'Save file', detail: 'Best score kept on the device' }
---

## How it plays

Each round picks 10 random questions from a bank of 32, covering science, geography, history, the arts, maths and sports. You get 15 seconds per question. A correct answer is worth 100 points plus 10 for every second left, so speed pays. The game keeps your best score on the phone, and the Android back button takes you to the menu.

## How it's built

The whole game is one Godot scene. The screens (menu, question, results) are built in code in `main.gd`, the scoring and shuffling rules sit in `rules.gd`, and the questions live in their own file, so anyone can add new ones with a single line each.

Scoring rewards quick, correct answers:

```gdscript
static func points_for(is_correct: bool, time_left: float) -> int:
    if not is_correct:
        return 0
    var seconds_left := int(ceil(clampf(time_left, 0.0, TIME_PER_QUESTION)))
    return POINTS_CORRECT + seconds_left * POINTS_PER_SECOND_LEFT
```

## Decisions I made

- **Shuffle the answers every time.** The options are reordered for each question, so you can't memorise where the right answer sits.
- **Show the answer, then move on.** After a pick, the correct answer turns green, and a wrong pick turns red. The next question follows after a short pause.
- **Guard against stale rounds.** Each round has an id. If you leave mid-round, the delayed "next question" step sees the id has changed and quietly stops, instead of jumping into the old game.
- **Built for phones.** Portrait 720×1280, using Godot's mobile renderer.

## What's next

Sound effects and button animations, a category picker, a bigger question bank loaded from a file, and a Google Play release.
