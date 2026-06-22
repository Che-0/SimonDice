function song(sonido) {

    if (sonido === 'gato') {
        var audio = new Audio('gato.mp3');
        audio.play();
    }

    else if (sonido === 'dog') {
        var audio = new Audio('dog.mp3');
        audio.play();
    }

    else if (sonido === 'gaspi') {
        var audio = new Audio('gaspi.mp3');
        audio.play();
    }

    else if (sonido === 'oliver') {
        var audio = new Audio('oliver.mp3');
        audio.play();
    }
}

const expectedCombination = ['gato', 'dog', 'gaspi', 'oliver'];
let userCombination = [];
let isListeningForCombination = false;
let combinationListenersReady = false;

function resetCombinationCheck() {
    userCombination = [];
    isListeningForCombination = false;
}

function enableCombinationCheck() {
    userCombination = [];
    isListeningForCombination = true;
}

function handleCombinationInput(sonido) {
    song(sonido);

    if (!isListeningForCombination) {
        return;
    }

    userCombination.push(sonido);
    console.log('User combination:', userCombination);
    const currentIndex = userCombination.length - 1;

    if (sonido !== expectedCombination[currentIndex]) {
        alert('Secuencia incorrecta');
        resetCombinationCheck();
        return;
    }

    if (userCombination.length === expectedCombination.length) {
        //alert('Secuencia correcta');
        $('#win').append('<img src="./gato-bailando.gif" alt="win" class="img-fluid">');
        $('#winer').prepend('<H1>¡WIIIIIIIIIIIIIIINNNNNNNNNNNNN!</H1>');
        resetCombinationCheck();
    }
}

function setupCombinationListeners() {
    if (combinationListenersReady) {
        return;
    }

    document.querySelectorAll('[data-sound]').forEach((button) => {
        button.addEventListener('click', () => {
            handleCombinationInput(button.dataset.sound);
        });
    });

    combinationListenersReady = true;
}

function combination(valor) {
    resetCombinationCheck();

    if (valor === 1) {
        song('gato');
        setTimeout(() => {
            song('dog');
        }, 1000);
        setTimeout(() => {
            song('gaspi');
        }, 2000);
        setTimeout(() => {
            song('oliver');
        }, 3000);

        setTimeout(() => {
            enableCombinationCheck();
        }, 3500);
    }

    else if (valor === 'repeat') {
        combination(1);
    }
}



//const combinacion1 = [song('gato'), song('dog'), song('gaspi'), song('oliver')];



function startCombination() {
    
    setupCombinationListeners();
    combination(1);
}

