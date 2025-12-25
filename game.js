// VARIÁVEIS DE ESTADO
let musicBox = 100;
let battery = 100;
let currentHour = 0;
let currentCam = 11;
let isMaskOn = false;
let foxyFlashCount = 0;
let gameActive = false;

// POSIÇÕES DOS ANIMATRÔNICOS
let positions = { toyFreddy: "cam01", toyBonnie: "cam02", foxy: "cam04" };

// INICIAR JOGO
function startGame(night) {
    document.getElementById('menu-screen').classList.add('hidden');
    document.getElementById('game-container').classList.remove('hidden');
    gameActive = true;
    
    // Loop de 1 minuto = 1 hora
    setInterval(() => {
        if(gameActive) {
            currentHour++;
            document.getElementById('hour-val').innerText = currentHour === 0 ? "12" : currentHour;
            if(currentHour === 6) victory();
        }
    }, 60000);

    // Loop de Mecânicas (Dificuldade baseada na noite)
    setInterval(gameLoop, 1000 - (night * 100));
}

function gameLoop() {
    if(!gameActive) return;

    // Diminuir Caixa de Música
    musicBox -= 0.8;
    document.getElementById('music-val').innerText = Math.floor(musicBox);
    if(musicBox <= 0) gameOver("PUPPET TE PEGOU!");

    // Movimentação Aleatória
    if(Math.random() > 0.9) {
        if(positions.toyBonnie === "cam02") positions.toyBonnie = "duct-left";
        if(positions.toyFreddy === "cam01") positions.toyFreddy = "corridor";
    }
}

// LANTERNA E FOXY
document.getElementById('flash-btn').addEventListener('click', () => {
    if(battery <= 0 || isMaskOn) return;
    battery -= 1;
    document.getElementById('bat-val').innerText = Math.floor(battery);

    if(positions.foxy === "corridor") {
        foxyFlashCount++;
        alert("FOXY DETECTADO NO CORREDOR!");
        if(foxyFlashCount >= 2) {
            alert("FOXY FUGIU!");
            positions.foxy = "cam04";
            foxyFlashCount = 0;
        }
    }
});

// DUTOS E CORREDOR (VERIFICAÇÃO)
document.getElementById('corridor').addEventListener('click', () => {
    if(positions.toyFreddy === "corridor") alert("TOY FREDDY ESTÁ AQUI!");
});

document.getElementById('duct-left').addEventListener('click', () => {
    if(positions.toyBonnie === "duct-left") {
        alert("TOY BONNIE NO DUTO!");
        if(!isMaskOn) gameOver("TOY BONNIE TE PEGOU!");
    }
});

// CÂMERAS E ÁUDIO
function changeCam(num) {
    currentCam = num;
    document.getElementById('cam-label').innerText = "CAM " + (num < 10 ? "0"+num : num);
}

document.getElementById('audio-btn').addEventListener('click', () => {
    if(currentCam === 1 && positions.toyFreddy === "corridor") {
        positions.toyFreddy = "cam01";
        alert("Áudio atraiu o animatrônico de volta!");
    }
});

document.getElementById('rewind-btn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    if(currentCam === 11 && musicBox < 100) musicBox += 4;
});

// MÁSCARA
document.getElementById('mask-toggle').addEventListener('click', () => {
    isMaskOn = !isMaskOn;
    document.getElementById('office').classList.toggle('mask-active');
});

// ALTERNAR TELA DE CÂMERA
document.getElementById('cam-toggle').addEventListener('click', () => {
    if(isMaskOn) return;
    document.getElementById('camera-screen').classList.toggle('hidden');
    document.getElementById('cam-menu').classList.toggle('hidden');
});

function gameOver(reason) {
    gameActive = false;
    alert("FIM DE JOGO: " + reason);
    location.reload();
}

function victory() {
    gameActive = false;
    alert("6 AM - VOCÊ SOBREVIVEU!");
    location.reload();
}
