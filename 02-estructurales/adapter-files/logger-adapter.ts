import { Logger } from 'jsr:@deno-library/logger';
import { COLORS } from "../../helpers/colors.ts";

// TODO: Implementar el LoggerAdapter

interface ILoggerAdapter {
    file:string;

    writeLog: (msg:string) => void;
    writeError: (msg: string) => void;
    writeWarning: (msg:string) => void;
}

export class DenoLoggerAdapter implements ILoggerAdapter {
  public file: string;
  //Loger externo de Deno
  private logger = new Logger();

  constructor(file: string) {
    this.file = file;
  }

  writeLog(msg: string): void {
    this.logger.info(`[${this.file} Log] ${msg} `);
  }

    writeWarning(msg: string): void {
    this.logger.warn(`%c[${this.file} WARNING] ${msg} `, COLORS.orange);
  }

    writeError(msg: string): void {
    this.logger.error(`%c[${this.file} Error] ${msg} `, COLORS.red);
  }
}

//si necesitamos cambiar la manera en la que hacesmo los logs de toda la app, necesitariamos remplezar todo paso a paso
//con el patrin adaptador, podemos simplificar mucho este proceso si cambia el dia de mañana
// const logger = new Logger();

// logger.info('')
// logger.warn('')
// logger.error('')
