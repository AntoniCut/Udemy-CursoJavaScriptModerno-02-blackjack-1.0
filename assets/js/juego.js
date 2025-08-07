/*
    --------------------------------------------------------------------------------
    ----------  /udemy.antonydev.tech/  --------------------------------------------
    ----------  /curso-javascript-moderno-guia-para-dominar-el-lenguaje/  ----------
    ----------  /02-blackjack/  ----------------------------------------------------
    ----------  /assets/  ----------------------------------------------------------
    ----------  /js/  --------------------------------------------------------------
    ----------  /juego.js  ---------------------------------------------------------
    --------------------------------------------------------------------------------
*/


/*
    2C = Two of Clubs (Treboles)
    2D = Two of Diamonds (Diamantes)
    2H = Two of Hearts (Corazones)
    2S = Two of Spades (Picas)
    A = As
    J = Jack (Sota)
    Q = Queen (Reina)
    K = King (Rey)
    C = Clubs (Treboles)
    D = Diamonds (Diamantes)
    H = Hearts (Corazones)
    S = Spades (Picas)
    Tipos: ['C', 'D', 'H', 'S']
    Especiales: ['A', 'J', 'Q', 'K']
    Baraja: ['2C', '2D', '2H', '2S', ..., 'AC', 'AD', 'AH', 'AS', 'JC', 'JD', 'JH', 'JS', 'QC', 'QD', 'QH', 'QS', 'KC', 'KD', 'KH', 'KS']
    Baraja Completa: ['2C', '2D', '2H', '2S', '3C', '3D', '3H', '3S', ..., '10C', '10D', '10H', '10S', 'AC', 'AD', 'AH', 'AS', 'JC', 'JD', 'JH', 'JS', 'QC', 'QD', 'QH', 'QS', 'KC', 'KD', 'KH', 'KS']
    Baraja Completa con Baraja: ['2C', '2D', '2H', '2S', '3C', '3D', '3H', '3S', ..., '10C', '10D', '10H', '10S', 'AC', 'AD', 'AH', 'AS', 'JC', 'JD', 'JH', 'JS', 'QC', 'QD', 'QH', 'QS', 'KC', 'KD', 'KH', 'KS']
    Baraja Completa con Baraja y Baraja: ['2C', '2D', '2H', '2S', '3C', '3D', '3H', '3S', ..., '10C', '10D', '10H', '10S', 'AC', 'AD', 'AH', 'AS', 'JC', 'JD', 'JH', 'JS', 'QC', 'QD', 'QH', 'QS', 'KC', 'KD', 'KH', 'KS']
*/



document.addEventListener('DOMContentLoaded', () => {

    'use strict';

    //  --------------------------------
    //  -----  Variables Globales  -----
    //  --------------------------------

    /**   
    --------------------------------------------------
        @description Array that contains the deck of cards  
        @type {Array<string>} deck
    -----------------------------------------------------
    */

    let deck = [];
    const tipos = ['C', 'D', 'H', 'S'];
    const especiales = ['A', 'J', 'Q', 'K'];


    /**  
    ---------------------------------
        @type {number}
        @description Points of the player
    -----------------------------------
     */
    
    let puntosJuagdor = 0;
    let puntosComputadora = 0;


    //  ---------------------------------
    //  -----  Referencias al HTML  -----
    //  ---------------------------------

    /**  
    -----------------------------------------------
        @description References to the HTML elements
        @type {{
            btnNuevo: HTMLButtonElement,
            btnPedir: HTMLButtonElement,
            btnDetener: HTMLButtonElement,
            puntosHTML: NodeListOf<HTMLElement>,
            divCartasJugador: HTMLDivElement,
            divCartasComputadora: HTMLDivElement
        }}
    -----------------------------------------------
    */

    const btnNuevo = document.querySelector('#btnNuevo');
    const btnPedir = document.querySelector('#btnPedir');
    const btnDetener = document.querySelector('#btnDetener');
    const puntosHTML = document.querySelectorAll('small');
    const divCartasJugador = document.querySelector('#cartasJugador');
    const divCartasComputadora = document.querySelector('#cartasComputadora');

    btnNuevo.disabled = true;
    btnDetener.disabled = true;


    /**  
     --------------------------------------
        @description Creates a new deck of cards
        @function createDeck
        @type {Array<string>}
        @returns {Array} deck
    ------------------------------------------
    */

    const createDeck = () => {

        for (let i = 2; i <= 10; i++) {

            for (let tipo of tipos) {
                deck.push(i + tipo);
            }
        }

        for (let tipo of tipos) {

            for (let especial of especiales) {
                deck.push(especial + tipo);
            }
        }

        //console.log('deck', deck);

        deck = _.shuffle(deck);
        //console.log('\n\n', deck);

        return deck;

    }



    /**  
    ----------------------------------------------------
        @description Function to request a card from the deck
        @returns {string} carta
        @throws {string} 'No hay cartas en el deck'
    --------------------------------------------------------
    */

    const pedirCarta = () => {

        if (deck.length === 0) {
            alert('No hay cartas en el deck');
            throw 'No hay cartas en el deck';
        }

        const carta = deck.pop();
        //console.log('carta', carta);

        return carta;
    }



    /** 
    -----------------------------------------------
        @function valorCarta
        @description Function to get the value of a card
        @param {string} carta
        @returns {number}
    ---------------------------------------------------
    */

    const valorCarta = (carta) => {

        const valor = carta.substring(0, carta.length - 1);

        return isNaN(valor) ?
            (valor === 'A') ? 11 : 10
            : parseInt(valor);
    }



    /**  
     ---------------------------------------------------
        @function turnoComputadora
        @description Function for the computer's turn
        @param {number} puntosMinimos
        @returns {void}
    ---------------------------------------------------
    */

    const turnoComputadora = (puntosMinimos) => {

        do {

            const carta = pedirCarta();
            puntosComputadora = puntosComputadora + valorCarta(carta);
            puntosHTML[1].innerText = puntosComputadora;

            //  -----  Renderizado de la carta de la computadora en el HTML -----
            const imgCarta = document.createElement('img');
            imgCarta.src = `assets/cartas/${carta}.png`;
            imgCarta.classList.add('carta');
            imgCarta.alt = carta;
            divCartasComputadora.append(imgCarta);

            if (puntosMinimos > 21) {
                break;
            }

        } while ((puntosComputadora < puntosMinimos) && (puntosMinimos <= 21));

        
        setTimeout(() => {

            //  -----  Verificación de puntos de la computadora  -----
            if (puntosComputadora === puntosMinimos) {
                alert('¡Empate!, Nadie Gana');
                //alert('La computadora se ha pasado de 21, ¡has ganado!');
            } else if (puntosMinimos > 21) {
                alert('Te has pasado de 21, perdiste!');
                
            } else if (puntosComputadora > 21) {
                alert('¡Has ganado! Felicidades.');
            }
            else if (puntosComputadora > puntosMinimos) {
                alert('La computadora ha ganado, ¡mejor suerte la próxima vez!');
            } else {
                alert('¡Has ganado! Felicidades.');
            }   

        }, 100)

    }



    //  --------------------------------
    //  ----------  Listener  ----------
    //  --------------------------------


    btnNuevo.addEventListener('click', () => {  //  -----  Reiniciar el juego  -----

        console.clear();

        deck = [];
        deck = createDeck();

        btnNuevo.disabled = true;
        btnPedir.disabled = false;

        puntosJuagdor = 0;
        puntosComputadora = 0;
        
        puntosHTML[0].innerText = 0;
        puntosHTML[1].innerText = 0;
        
        divCartasJugador.innerHTML = '';
        divCartasComputadora.innerHTML = '';

    });



   
    btnPedir.addEventListener('click', () => {


        btnDetener.disabled = false;


        const carta = pedirCarta();

        puntosJuagdor = puntosJuagdor + valorCarta(carta);
        puntosHTML[0].innerText = puntosJuagdor;

        //  -----  Renderizado de la carta del jugador 1 en el HTML -----
        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');
        imgCarta.alt = carta;
        divCartasJugador.append(imgCarta);

        //  -----  Verificación de puntos del jugador 1  -----
        if (puntosJuagdor > 21) {

            console.warn('Te has pasado de 21, perdiste!');
            btnNuevo.disabled = false;
            btnPedir.disabled = true;
            btnDetener.disabled = true;
            turnoComputadora(puntosJuagdor);

        }

        else if (puntosJuagdor === 21) {

            console.warn('¡21! ¡Felicidades, has ganado!');
            btnNuevo.disabled = false;
            btnPedir.disabled = true;
            btnDetener.disabled = true;
            turnoComputadora(puntosJuagdor);

        }

    });

   

    btnDetener.addEventListener('click', () => {

        btnNuevo.disabled = false;
        btnPedir.disabled = true;
        btnDetener.disabled = true;

        turnoComputadora(puntosJuagdor);

    });



    //  -----  Inicio de la aplicación  -----
    createDeck();


});
