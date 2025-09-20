import chalk from "chalk";

export const logger = (name: string) => {
  let lastProgress = false;
  const log = (
    level: "info" | "warning" | "error" | "success" | "progress",
    name: string,
    newline: boolean = true,
    ...messages: any[]
  ) => {
    const func =
      level === "info"
        ? chalk.blue
        : level === "warning"
          ? chalk.yellow
          : level === "success"
            ? chalk.greenBright
            : level === "progress"
              ? chalk.magenta
              : chalk.red;
    if (newline) {
      console.log(`${lastProgress ? "\n" : ""}${func(`[${name}]`)}`, ...messages);
      lastProgress = false;
    } else {
      process.stdout.write(
        `${lastProgress ? "\r" : ""}${func(`[${name}]`)} ${messages.map((m) => (typeof m === "string" ? m : JSON.stringify(m))).join(" ")}`
      );
      lastProgress = true;
    }
  };

  return {
    log: (...messages: any[]) => log("info", name, true, ...messages),
    warn: (...messages: any[]) => log("warning", name, true, ...messages),
    error: (...messages: any[]) => log("error", name, true, ...messages),
    success: (...messages: any[]) => log("success", name, true, ...messages),
    info: (...messages: any[]) => log("info", name, true, ...messages),
    progress: (message: string, progress: number) => {
      const fullLength = Math.max(
        0,
        process.stdout.columns - 2 - name.length - 3 - message.length - 1
      );

      log(
        "progress",
        name,
        false,
        `${message}${process.stdout.columns ? " [" + "=".repeat(Math.round(progress * fullLength)) + " ".repeat(Math.max(0, fullLength - Math.round(progress * fullLength))) + "]" : `... ${Math.floor(progress * 100)}%`}`
      );
    },
  };
};
