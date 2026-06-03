/**
 * ! Patrón Facade
 * Este patrón proporciona una interfaz unificada para un conjunto de interfaces
 * en un subsistema.
 *
 * Facade define una interfaz de nivel más alto que hace que el subsistema
 * sea más fácil de usar.
 *
 * * Es útil cuando un subsistema es complejo o difícil de entender para
 * * proporcionar una interfaz simplificada para el cliente.
 *
 * https://refactoring.guru/es/design-patterns/facade
 */

import { COLORS } from "../helpers/colors.ts";

class Projector {
  turnOn() {
    console.log("encendido");
  }

  turnOff() {
    console.log("proyector apagado");
  }
}

class SoundSystem {
  on() {
    console.log("sistema encendido");
  }

  off() {
    console.log("sistema apagado");
  }
}

class VideoPlayer {
  on() {
    console.log("video player encendido");
  }

  play(movie: string) {
    console.log(`Reproduciendo ${movie}`);
  }

  stop() {
    console.log("Pelicula detenida");
  }

  off() {
    console.log("video player apagado");
  }
}

class PopCornMaker {
  popingPopcorn() {
    console.log("Haciendo palomitas!!!");
  }

  stipPopingPopcorn() {
    console.log("Palomitas apagadas");
  }
}

//Tenemos que crear un tipo de clase para encender todas nuestras clases

interface HomeTheaterFacadeOptions {
  projector: Projector;
  soundSystem: SoundSystem;
  videoPlayer: VideoPlayer;
  popCornMaker: PopCornMaker;
}

class HomeTheaterFacade {
  private projector: Projector;
  private soundSystem: SoundSystem;
  private videoPlayer: VideoPlayer;
  private popCornMaker: PopCornMaker;

  constructor({
    projector,
    soundSystem,
    videoPlayer,
    popCornMaker,
  }: HomeTheaterFacadeOptions) {
    this.projector= projector
    this.soundSystem= soundSystem
    this.videoPlayer= videoPlayer
    this.popCornMaker= popCornMaker
  }

  watchMovie(movie: string){
    console.log('%c Preparando para ver la pelicula', COLORS.blue);
    
    this.projector.turnOn()
    this.soundSystem.on()
    this.popCornMaker.popingPopcorn()
    this.videoPlayer.on()
    this.videoPlayer.play(movie)

    console.log('Disfruta la pelicula')
  }  

  endWatchingMovie():void {
    console.log('%c Preparando para detener la pelicula', COLORS.blue);
    
    this.projector.turnOff()
    this.soundSystem.off()
    this.popCornMaker.stipPopingPopcorn()
    this.videoPlayer.off()
    this.videoPlayer.stop()

    console.log('se apago el sistema')
  }

  
}

function main(){
const projector = new Projector();
const soundSystem = new SoundSystem();
const popCornMaker = new PopCornMaker();
const videoPlayer = new VideoPlayer();


  const peliEnCasa = new HomeTheaterFacade({projector,soundSystem,popCornMaker,videoPlayer});
  
  peliEnCasa.watchMovie("los avengel");
  peliEnCasa.endWatchingMovie();
}

main();