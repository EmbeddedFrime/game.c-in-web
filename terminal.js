export class XTerminal {
    //  Private:
    #fitAddon;
    #term;
    #game = null;                        
    #encoder = new TextEncoder(); 
    
    #setupAddons(container) {
        this.#fitAddon = new FitAddon.FitAddon();
        this.#term.loadAddon(this.#fitAddon);
        this.#term.loadAddon(new Unicode11Addon.Unicode11Addon());
        this.#term.unicode.activeVersion = '11';
        this.#term.open(container);
        this.#term.loadAddon(new WebglAddon.WebglAddon()); // WebGL : toujours après open()
        
        this.resize()
    }

    #setupResize(container) {
        new ResizeObserver(() => this.resize()).observe(container);
    }

    /**
     * Event handler for keyboard interaction
     */
    #setupKeyboard() {
        this.#term.onData((data) => {
            if (!this.#game) return; // no game is atatched

            for (let byte of this.#encoder.encode(data)) {
                if (byte === 3) // Ctrl+C
                { 
                    this.#game?.stop?.(); // Abort the game / trigger onExit
                    return;
                }
                if (byte === 13) byte = 10; // xterm into POSIX term (\r for Enter)

                this.#game?.sendKey(byte);  // send key to the game

            }
        });
    }

    //  Public:
    constructor(container) {
        this.#term = new Terminal({
            allowProposedApi: true,                 // nécessaire pour Unicode 11 (emojis)
            fontSize: 20,
            fontFamily: 'Fira Code, monospace',
            convertEol: true,                       // \n -> \r\n
            cursorBlink: true,
            cursorStyle: 'bar',
            lineHeight: 1.25,
            rows: 17,
            cols: 80,
            theme: {
                foreground: '#e0def4', background: '#232136', cursor: '#56526e',
                cursorAccent: '#e0def4',selectionBackground: '#44415a',selectionForeground: '#e0def4',

                black: '#393552', red: '#eb6f92', green: '#3e8fb0', yellow: '#f6c177',
                blue: '#9ccfd8', magenta: '#c4a7e7', cyan: '#ea9a97', white: '#e0def4',

                brightBlack: '#6e6a86', brightRed: '#eb6f92', brightGreen: '#3e8fb0',
                brightYellow: '#f6c177',brightBlue: '#9ccfd8',brightMagenta: '#c4a7e7',
                brightCyan: '#ea9a97', brightWhite: '#e0def4',
            },
        });
        
        this.#setupAddons(container);
        this.#setupKeyboard();
        this.#setupResize(container);
        this.#term.focus();
    }


    /**
     * Sets the active game receiving keyboard input (`null` to detach).
     * @param {*} game 
     */
    setGame(game) {
        this.#game = game;
    }
    /**
     * @returns game
     */
    getGame(){
        return this.#game;
    }

    resize() {
        this.#term.options.fontSize = window.innerWidth < 768 ? 13 : 20;
        this.#term.refresh(0, this.#term.rows - 1);
        this.#fitAddon.fit();
        const rough = Math.round(0.0206 * window.innerHeight - 2.2448);
        this.#term.resize(this.#term.cols - 1, rough);
        //console.log(' -- Cols:', term.cols, 'Rows:', term.rows, 'heigh', windowHeight, 'Calculated Tows', rough);
    }

    write(str) {
        this.#term.write(str);
        this.#term.scrollToBottom();
    }
}