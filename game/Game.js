export class Game {
    //  Private:
    #instance = null;

    //  Protected:
    _cleanup() {
        if (!this.#instance) return;
        this.#instance = null;
        this.onExit?.();
    }

    //  Public:
    constructor(xterm, onExit, wasmMain) {
        // if (new.target === Game) throw new Error('Game is virtual');
        this.writeTerm = (str) => xterm.write(str);;
        this.onExit = onExit;
        this.wasmMain = wasmMain;
    }

    callbacks() { return {}; }                       // à redéfinir dans chaque jeu

    async start() {
        this.#instance = await this.wasmMain({
            ...this.callbacks(),            // handle callback
            onExit: () => this._cleanup(),  // handle crash or exit
        });
    }

    /**
     * Forward the key directly to the naive C game
     * @param {*} byte 
     */
    sendKey(byte) {
        this.#instance?._push_key(byte);
    }


    /**
     * quitte, et appelle onExit
     */
    stop() {
        try {
            this.#instance?._push_key(3);   
        } catch (e) {
            if (e?.name !== 'ExitStatus') throw e
        }
        this._cleanup();           
    }
}
