# cli-pomodoro

A beautiful CLI pomodoro timer with ASCII art, progress bars, and color-coded sessions.

![Screenshot Placeholder](./screenshot.png)

## Installation

```bash
git clone https://github.com/NataliaMw/cli-pomodoro.git
cd cli-pomodoro
npm install
npm run build
```

To install globally:

```bash
npm link
```

## Usage

```bash
pomodoro
```

### Options

| Flag       | Description               | Default |
|------------|---------------------------|---------|
| `--work`   | Work duration in minutes  | 25      |
| `--break`  | Break duration in minutes | 5       |
| `--rounds` | Number of rounds          | 4       |

### Examples

```bash
# Classic 25/5 pomodoro
pomodoro

# Short sessions for testing
pomodoro --work 1 --break 1 --rounds 2

# Long deep work blocks
pomodoro --work 50 --break 10 --rounds 3
```

## Features

- ASCII art title screen
- Color-coded countdown timers (red for work, green for breaks)
- Animated progress bars
- Spinner transitions between sessions
- System bell notification when a timer ends
- Summary box with total focus time at the end

## License

MIT
