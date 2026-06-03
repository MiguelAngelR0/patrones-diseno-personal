/**
 * ! Patrón Flyweight
 * Es un patrón de diseño estructural que nos permite usar objetos compartidos
 * para soportar eficientemente grandes cantidades de objetos.
 *
 * * Es útil cuando necesitamos una gran cantidad de objetos y queremos reducir
 * * la cantidad de memoria que utilizan.
 *
 * https://refactoring.guru/es/design-patterns/flyweight
 */

import { COLORS } from "../helpers/colors.ts";

interface Location {
    display(coordinates:{x: number, y: number}): void;

}

// Flyweight

class LocationIcon implements Location {

    private type: string; //escuela, hospital, parque
    private iconImage: string //imagen del marcador

    constructor(type: string,iconImage:string ){
        this.type = type;
        this.iconImage = iconImage;
    }

    display(coordinates: { x: number; y: number; }): void {
      console.log(`Coords: ${this.type} en ${ coordinates.x}, ${coordinates.y} con icono %c[${this.iconImage}]`,COLORS.cyan);
    }   
}

//Fabrica de flyweight
//Ejemplo de Record
// {
//     escuela: assets/escuela.png,
//     hospital: assets/hospital.png
// }

//Contiene todos los elemenstos que estan en memoria una unica vez
class LocationFactory {
    //Este record nos permite reutilizar las instancias de locationIcon
    //en lugar de tener todos los objetos por separado, tenemos un grupo de marcadores que comparten el icono de la location
    private icons: Record<string, LocationIcon>= {};

    getLocationIcon(type: string):LocationIcon{
        if(!this.icons[type]){
            console.log(`%cNueva Instancia del icono de ${type}`, COLORS.red);
            const iconImage = `imagen_de_${type.toLocaleLowerCase()}.png`;
            this.icons[type] = new LocationIcon(type, iconImage)
        }

        return this.icons[type];
    }
}

class MapLocation {

    private coordinates: { x: number, y: number};
    private icon: LocationIcon;

    constructor(x:number,y: number, icon: LocationIcon){
        this.coordinates = {x, y};
        this.icon = icon;
    }
    
    display(){
        this.icon.display(this.coordinates);
    }
}

function main(){
    const factory = new LocationFactory();
    //por mucho que yo cree distintas instancias de MapLocation solo se crea una instancia de getLocationIcon
    //En nuestros objetos solo tenemos lo que los hace unicos
    const locations = [
        new MapLocation(10, 20, factory.getLocationIcon('hospital')),
        new MapLocation(10, 40, factory.getLocationIcon('hospital')),
        new MapLocation(15, 44, factory.getLocationIcon('parque')),
    ]

    locations.forEach( locations => locations.display());
}


main();

