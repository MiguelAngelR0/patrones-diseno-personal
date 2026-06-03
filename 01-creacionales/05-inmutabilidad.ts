/**
 * ! Inmutabilidad con copia
 * Aunque la inmutabilidad es una buena práctica, no siempre es posible.
 * En estos casos, se puede hacer una copia del objeto y modificar la copia.
 *
 *  * Es útil para mantener un historial de estados en aplicaciones interactivas.
 *
 */
//Permite mantener estados del mismo
class CodeEditorState {
    readonly content: string;
    readonly cursorPosition: number;
    readonly unSaveChanges: boolean;

    constructor(content: string, cursorPosition: number, unSaveChanges: boolean) {
        this.content = content;
        this.cursorPosition = cursorPosition;
        this.unSaveChanges = unSaveChanges;
    }

    displayState() {
        console.log(`Estado del editor:`);
        console.log(`Contenido: ${this.content}`); 
        console.log(`Posición del cursor: ${this.cursorPosition}`);
        console.log(`Cambios no guardados: ${this.unSaveChanges}`);
    }
    //Partial hace las propiedades sean opcionales
    copyWith({content, cursorPosition, unSaveChanges}: Partial<CodeEditorState>): CodeEditorState {
        return new CodeEditorState(
            content ?? this.content,
            cursorPosition ?? this.cursorPosition,
            unSaveChanges ?? this.unSaveChanges
        );
    }
}

class CodeEditorHistory{

    private history: CodeEditorState[] = [];
    private currentIndex: number = -1;

    save(state: CodeEditorState) {
        // Si el usuario guarda un nuevo estado después de haber navegado hacia atrás, se descarta el historial futuro
        if (this.currentIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.currentIndex + 1);
        }

        this.history.push(state);
        this.currentIndex++;
    }

    undo(): CodeEditorState | null {
        //Si es mayor a cero significa que hay una posiciona a la cual moverse
        if (this.currentIndex > 0) {
            this.currentIndex--;
            return this.history[this.currentIndex];
        }

        return null;
    }

    redo(): CodeEditorState | null {
        if (this.currentIndex < this.history.length - 1) {
            this.currentIndex++;
            return this.history[this.currentIndex];
        }

        return null; // No hay mas estados para rehacer
    }
}

function main(){
    const history = new CodeEditorHistory();
    let editorState = new CodeEditorState("console.log('Hello, World!');", 2, false);

    history.save(editorState);

    console.log("Estado inicial:");
    editorState.displayState();

    editorState = editorState.copyWith({content: "console.log('Hello, TypeScript!'); \nNuevo Cambio", cursorPosition: 3, unSaveChanges: true});
    history.save(editorState);

    console.log("\nEstado Modificado:");
    editorState.displayState();

    console.log("\n Despues de mover le cursor:");
    editorState = editorState.copyWith({cursorPosition: 5});
    history.save(editorState);
    editorState.displayState();

    console.log("\n Despues de Undo");
    editorState = history.undo()!;
    editorState.displayState();

    console.log("\n Despues de Undo");
    editorState = history.redo()!;
    editorState.displayState();
}


main()