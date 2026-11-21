/** =========================================================
 * @file   script.js (game/motorGame/)
 * @brief  Affichage du jeu moteur dans le terminal.
 *         Les méthodes sont appelées par le C (via EM_JS).
 * =========================================================== */
import { Game } from '../Game.js';

const CLEAR = '\x1b[H\x1b[J';

export default class Motor extends Game {

    // --- Function ---
    /**
     * 
     * @returns 
     */
    callbacks() {
    return {
        onGame:     this.#afficherGame.bind(this),
        onDebutJeu: this.#afficherDebut.bind(this),
        onDecompte: this.#afficherDecompte.bind(this),
        onFinJeu:   this.#afficherFin.bind(this),
        onMotor:    this.#afficherMoteur.bind(this),
    };
}
    /**
     * @brief 
     * 
     * @param {*} erreur 
     * @param {*} marge 
     * @param {*} vitesse 
     * @param {*} niveau 
     * @param {*} score 
     * @param {*} vies 
     */
    #afficherGame(erreur, marge, vitesse, niveau, score, vies) {
        const error      = erreur ? '❌' : '✅';
        const errorTexte = erreur ? 'Fail' : 'Pass';

        let s = CLEAR;
        s += '\n\x1b[1;36m┌────────────────────────────────────────┐\n';
        s += ` \x1b[0m  Speed    : \x1b[1;33m${String(vitesse).padEnd(5)}  \x1b[0mLevel    : \x1b[1;33m${String(niveau).padEnd(5)}\n`;
        s += ` \x1b[0m  Score    : \x1b[1;33m${String(score).padEnd(5)}  \x1b[0mLives    : \x1b[1;33m`;
        s += '♡ '.repeat(vies);
        s += `\n \x1b[0m  ${errorTexte}     : \x1b[1;33m${error}     \x1b[0m Marge    : \x1b[1;33m${String(marge).padEnd(5)}\n`;
        s += '\x1b[1;36m└─────────Continue?(Press ENTER)─────────┘\x1b[0m\n';
        this.writeTerm(s);
    }

    // texte_debut_jeu
    #afficherDebut() {
        this.writeTerm(
            '\x1b[1;37m┌──────────────────────────┐\n' +
            '\x1b[1;37m│  🎮  Start a new game?   │\n' +
            '\x1b[1;37m│      (Press ENTER)       │\n' +
            '\x1b[1;37m└──────────────────────────┘\x1b[0m\n'
        );
    }

    // décompte 3 2 1
    #afficherDecompte(i) {
        this.writeTerm(`\x1b[1;36m ${i}...\x1b[0m\n`);
    }

    // texte_fin_jeu
    #afficherFin(vies, score) {
        let s = '\x1b[1;37m┌──────────────────────────┐\n';
        if (vies === 0) {
            s += '\x1b[1;37m│     💀 \x1b[1;31mGAME OVER! 💀     \x1b[1;37m│\n';
        } else {
            s += '\x1b[1;37m│      🎉 \x1b[1;32mVICTORY! 🎉      \x1b[1;37m│\n';
        }
        s += `\x1b[1;37m│     \x1b[1;31mFinal Score : \x1b[1;33m${String(score).padStart(3)}    \x1b[1;37m│\n`;
        s += '\x1b[1;37m└──────────────────────────┘\x1b[0m\n';
        this.writeTerm(s);
    }

    // display_motor
    #afficherMoteur(actuelle, cible) {
        this.writeTerm(
            CLEAR +
            '\n\x1b[1;36m┌───────────────────────────────┐\n' +
            ` \x1b[0m    Current position : \x1b[1;33m${actuelle}\n` +
            ` \x1b[0m    Target position  : \x1b[1;33m${cible}\n` +
            '\x1b[1;36m└─────────(Press SPACE)─────────┘\x1b[0m\n'
        );
    }
}


// /* ================= Module Emscripten ================= */
// // DOIT exister AVANT le chargement de main.js
// var Module = {
//     onMotor: onMotor,
//     onGame: onGame,
//     onDebutJeu: onDebutJeu,
//     onFinJeu: onFinJeu,
//     onDecompte: onDecompte
// };


// // ---- 2. ENTRÉE : xterm -> C ----
// term.onData((data) => {
//     if (shellMode) return shellInput(data);                 // faux shell
//     if (typeof Module._push_key !== 'function') return;     // wasm pas encore prêt
//     for (const byte of encoder.encode(data)) {
//         Module._push_key(byte === 13 ? 10 : byte);
//     }
// });

// term.focus();

