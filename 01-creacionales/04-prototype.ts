/**
 * ! Patrón Prototype:

 * Es un patrón de diseño creacional que nos permite copiar objetos existentes sin hacer
 * que el código dependa de sus clases.
 * 
 * * Es útil cuando queremos duplicar el contenido, 
 * * el título y el autor de un documento, por ejemplo o cualquier objeto complejo.
 * 
 * https://refactoring.guru/es/design-patterns/prototype
 */

class Document {
    public title: string;
    private content: string;
    public author: string;

    constructor(title: string, content: string, author: string) {
        this.title = title;
        this.content = content;
        this.author = author;
    }

    displayInfo(): void {
        console.log(`Título: ${this.title}`);
        console.log(`Contenido: ${this.content}`);
        console.log(`Autor: ${this.author}`);
    }
    // Yo mismmo le paso los valores respectivos para poder crear un clon de el objeto
    // Como el metodo clone esta dentro de la propia clase, no importa si las propiedades son privadas o publicas, ya que el metodo tiene acceso a todas las propiedades de la clase
    clone():Document {
        return new Document(this.title, this.content, this.author);
    }
       
}

function main() {

    const document1 = new  Document("Patrón Prototype", "Este es un documento deberia ser privado", "Juan Pérez");

    console.log({document1});
    document1.displayInfo();
    //da igual si lo clono con el structuredClone o con el operador de propagación (spread), no copia el type Document del objeto
    // const document2 = structuredClone(document1);
    // document2.title = "Documento Clonado";
    const document2 = document1.clone();
    document2.title = "Documento Clonado";

    console.log({document2});
    document2.displayInfo();
}

main();