export interface Config {
  work: number;
  break: number;
  rounds: number;
}

export type ParsedArgs =
  | { kind: "run"; config: Config }
  | { kind: "help" }
  | { kind: "error"; message: string };

const FLAGS = {
  "--work": "work",
  "--break": "break",
  "--rounds": "rounds",
} as const;

export function parseArgs(args: string[]): ParsedArgs {
  const config: Config = { work: 25, break: 5, rounds: 4 };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === "--help" || arg === "-h") return { kind: "help" };

    if (!(arg in FLAGS)) {
      return { kind: "error", message: `Unknown option ${arg}` };
    }

    const key = FLAGS[arg as keyof typeof FLAGS];
    const raw = args[i + 1];
    const value = Number(raw);
    if (raw === undefined || !Number.isFinite(value) || value <= 0) {
      return { kind: "error", message: `${arg} needs a number greater than 0` };
    }
    if (key === "rounds" && !Number.isInteger(value)) {
      return { kind: "error", message: "--rounds needs a whole number" };
    }

    config[key] = value;
    i++;
  }

  return { kind: "run", config };
}
