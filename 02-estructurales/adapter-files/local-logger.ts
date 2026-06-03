import { COLORS } from "../../helpers/colors.ts";

// TODO: Implementar el LocalLogger Class

export class LocalLogger {
  constructor(private file: string) {}

  writeLog(msg: string): void {
    console.log(`[${this.file} Log] ${msg} `);
  }

  writeError(msg: string): void {
    console.log(`%c[${this.file} Error] ${msg} `, COLORS.red);
  }

  writeWarn(msg: string): void {
    console.log(`%c[${this.file} WARNING] ${msg} `, COLORS.orange);
  }
}
