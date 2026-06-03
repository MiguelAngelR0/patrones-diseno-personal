/**
 * ! Patrón Proxy
 * Este patrón se utiliza para controlar el acceso a un objeto, es decir,
 * se crea un objeto que actúa como intermediario entre el cliente y el objeto real.
 *
 * * Es útil cuando necesitamos controlar el acceso a un objeto,
 * * por ejemplo, para verificar si el cliente tiene permiso
 * * para acceder a ciertos métodos o propiedades.
 *
 * https://refactoring.guru/es/design-patterns/proxy
 *
 */

import { COLORS } from "../helpers/colors.ts";

class Player {
  name: string;
  level: number;

  constructor(name: string, level: number) {
    this.name = name;
    this.level = level;
  }
}

interface Room {
  enter(player: Player): void;
}

//Necesitamos controlar quien entra a la secret room, la misma clase secretRoom no lo va hacer, lo hara el proxy
class SecretRoom implements Room {
  enter(player: Player): void {
    console.log(`%cBienvenido a la sala secreta ${player.name}`, COLORS.blue);
    console.log(`%cUn gran enemigo se prepara ${player.name}`, COLORS.blue);
  }
}

//clase Proxy - Magic Portal
class MagicPortal implements Room {
  private secretRoom: Room;

  constructor(room: Room) {
    this.secretRoom = room;
  }

  enter(player: Player): void {
    if(player.level >= 10){
        this.secretRoom.enter(player);
        return
    }

    console.log(`Lo siento ${player.name}, no pasas por tu lvl ${player.level}`);
  }
}

function main(){
    const player1 = new Player('jaime',3);

    const player2 = new Player('pepe',20);

    
    const magicPortal = new MagicPortal(new SecretRoom());

    magicPortal.enter(player1);
    magicPortal.enter(player2);
}


main();