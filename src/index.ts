#!/usr/bin/env node

import chalk from "chalk";
import ora from "ora";
import figlet from "figlet";
import boxen from "boxen";
import cliProgress from "cli-progress";

interface Config {
  work: number;
  break: number;
  rounds: number;
}

function parseArgs(): Config {
  const args = process.argv.slice(2);
  const config: Config = { work: 25, break: 5, rounds: 4 };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--work" && args[i + 1]) {
      config.work = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--break" && args[i + 1]) {
      config.break = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--rounds" && args[i + 1]) {
      config.rounds = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--help" || args[i] === "-h") {
      console.log(
        boxen(
          chalk.cyan.bold("Usage:\n\n") +
            chalk.white("  pomodoro [options]\n\n") +
            chalk.cyan.bold("Options:\n\n") +
            chalk.white("  --work <min>     Work duration (default: 25)\n") +
            chalk.white("  --break <min>    Break duration (default: 5)\n") +
            chalk.white("  --rounds <n>     Number of rounds (default: 4)\n") +
            chalk.white("  --help, -h       Show this help"),
          { padding: 1, borderStyle: "round", borderColor: "cyan" }
        )
      );
      process.exit(0);
    }
  }

  return config;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

async function countdown(
  durationMinutes: number,
  label: string,
  colorFn: (s: string) => string
): Promise<void> {
  const totalSeconds = durationMinutes * 60;

  const bar = new cliProgress.SingleBar(
    {
      format:
        colorFn("  {bar}") +
        chalk.gray(" | ") +
        colorFn("{timeLeft}") +
        chalk.gray(" | ") +
        chalk.white.bold("{label}"),
      barCompleteChar: "\u2588",
      barIncompleteChar: "\u2591",
      hideCursor: true,
      clearOnComplete: false,
      barsize: 35,
    },
    cliProgress.Presets.shades_classic
  );

  bar.start(totalSeconds, 0, { timeLeft: formatTime(totalSeconds), label });

  for (let elapsed = 0; elapsed < totalSeconds; elapsed++) {
    await sleep(1000);
    const remaining = totalSeconds - elapsed - 1;
    bar.update(elapsed + 1, { timeLeft: formatTime(remaining), label });
  }

  bar.stop();
  process.stdout.write("\x07");
}

async function transition(message: string, durationMs: number = 2000): Promise<void> {
  const spinner = ora({
    text: message,
    color: "yellow",
    spinner: "dots12",
  }).start();

  await sleep(durationMs);
  spinner.succeed(message);
}

function showTitle(): void {
  const title = figlet.textSync("Pomodoro", {
    font: "ANSI Shadow",
    horizontalLayout: "default",
  });

  console.log("");
  console.log(chalk.red.bold(title));
  console.log(
    chalk.gray(
      "  ─────────────────────────────────────────────────────────────"
    )
  );
  console.log("");
}

function showConfig(config: Config): void {
  console.log(
    boxen(
      chalk.white.bold("Session Configuration\n\n") +
        chalk.red("  ● ") +
        chalk.white(`Work:   ${config.work} min\n`) +
        chalk.green("  ● ") +
        chalk.white(`Break:  ${config.break} min\n`) +
        chalk.yellow("  ● ") +
        chalk.white(`Rounds: ${config.rounds}`),
      {
        padding: 1,
        margin: { top: 0, bottom: 1, left: 2, right: 2 },
        borderStyle: "round",
        borderColor: "yellow",
      }
    )
  );
}

function showSummary(config: Config, totalWorkMinutes: number): void {
  const hours = Math.floor(totalWorkMinutes / 60);
  const mins = totalWorkMinutes % 60;
  const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

  const summary =
    chalk.green.bold("  Session Complete!\n\n") +
    chalk.white(`  Total focus time:  ${chalk.cyan.bold(timeStr)}\n`) +
    chalk.white(
      `  Rounds completed:  ${chalk.cyan.bold(String(config.rounds))}\n`
    ) +
    chalk.white(
      `  Work per round:    ${chalk.cyan.bold(config.work + " min")}\n`
    ) +
    chalk.white(
      `  Break per round:   ${chalk.cyan.bold(config.break + " min")}\n\n`
    ) +
    chalk.gray.italic("  Great work! Time for a longer break.");

  console.log("");
  console.log(
    boxen(summary, {
      padding: 1,
      margin: { top: 0, bottom: 1, left: 2, right: 2 },
      borderStyle: "double",
      borderColor: "green",
    })
  );
}

async function main(): Promise<void> {
  const config = parseArgs();

  console.clear();
  showTitle();
  showConfig(config);

  for (let round = 1; round <= config.rounds; round++) {
    await transition(
      chalk.red.bold(`  Starting Round ${round} of ${config.rounds} — Focus Time!`),
      1500
    );
    console.log("");
    await countdown(
      config.work,
      `Round ${round}/${config.rounds} — Focus`,
      chalk.red
    );
    console.log("");

    if (round < config.rounds) {
      await transition(
        chalk.green.bold("  Time for a break! Relax and recharge."),
        1500
      );
      console.log("");
      await countdown(
        config.break,
        `Round ${round}/${config.rounds} — Break`,
        chalk.green
      );
      console.log("");
    }
  }

  process.stdout.write("\x07");
  const totalWorkMinutes = config.work * config.rounds;
  showSummary(config, totalWorkMinutes);
}

main().catch((err) => {
  console.error(chalk.red("Error:"), err);
  process.exit(1);
});
