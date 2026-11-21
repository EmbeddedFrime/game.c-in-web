/* =====================================================================
 * @file   app.js
 * @brief  Terminal xterm : affiche le nom du serveur et lance le jeu
 * ===================================================================== */
import { XTerminal} from './terminal.js';

const xterm = new XTerminal(document.getElementById('terminal'));

/* ---------------- Chargement du jeu ---------------- */
async function launchGame(gameDir) {
    try {
        // --- import script.js and main.js of game ---
        const [{ default: Game }, { default: wasmMain }] = await Promise.all([
            import(`${gameDir}/script.js`),
            import(`${gameDir}/main.js`),
        ]); 

        xterm.setGame(new Game(xterm, onGameExit, wasmMain));  
        await xterm.getGame().start();     

    } catch (err) {
        console.error(err);
        xterm.write(`\x1b[31mErreur : ${err.message}\x1b[0m\n`);
    }
}

/* ---------------- event handler ---------------- */
function onGameExit() {
    xterm.setGame(null);
    activeGame = null;
    xterm.write('\x1b[0m\n\x1b[90m[Session terminée : recharge la page (F5) pour rejouer]\x1b[0m\n');
}

window.addEventListener('resize', () => xterm.resize());


/* ---------------- Démarrage ---------------- */
await document.fonts.ready;                                // attend la police avant d'écrire

xterm.write('\x1b[1;36muser@Omega /game\x1b[0m\n\n');
launchGame('./game/motor');







