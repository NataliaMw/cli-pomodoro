# cli-pomodoro

A beautiful CLI pomodoro timer with ASCII art, progress bars, and color-coded sessions.

![A two round session: title, configuration, focus and break bars, summary](./docs/screenshot.png)

The screenshot is a real run (`pomodoro --work 0.1 --break 0.1 --rounds 2`) captured from a pseudo terminal and rendered to PNG.

## Install

Needs Node 22 or newer.

```bash
git clone https://github.com/NataliaMw/cli-pomodoro.git
cd cli-pomodoro
npm install
npm link
```

`npm install` also builds it. Without `npm link`, run `node dist/index.js` instead of `pomodoro`.

## Usage

```bash
pomodoro
```

| Flag       | Description                                  | Default |
|------------|----------------------------------------------|---------|
| `--work`   | Work duration in minutes (decimals are fine) | 25      |
| `--break`  | Break duration in minutes (decimals are fine)| 5       |
| `--rounds` | Number of rounds (whole number)              | 4       |

```bash
pomodoro                                   # classic 25/5
pomodoro --work 50 --break 10 --rounds 3   # long deep work blocks
pomodoro --work 0.1 --break 0.1 --rounds 2 # a few seconds, to see it work
```

A bad value (`--work abc`, `--rounds 0`) stops with a message instead of a timer that never ends.

## Features

- ASCII art title screen
- Color-coded countdown timers (red for work, green for breaks)
- Animated progress bars
- Spinner transitions between sessions
- System bell when a timer ends
- Summary box with total focus time at the end

## Develop

```bash
npm test
npm run build
```

## What I would do next

Pause and resume with the space bar, and a longer break after every fourth round, which the summary already promises.

## License

MIT
