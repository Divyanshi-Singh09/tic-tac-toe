console.log("Welcome to Tic Tac Toe")
let music = new Audio("music.mp3")
let audioTurn = new Audio("ting.mp3")
let gameover = new Audio("gameover.mp3")
let turn = "X"
let isgameover = false
let activeWin = null // Keep track of winning path for resizing

// Setup music loop
music.loop = true
let isMusicPlaying = false

// Music toggle listener
const musicToggle = document.getElementById("musicToggle")
if (musicToggle) {
    musicToggle.addEventListener("click", () => {
        if (isMusicPlaying) {
            music.pause()
            musicToggle.classList.remove("playing")
            musicToggle.querySelector(".music-text").innerText = "Play Music"
        } else {
            music.play().catch(err => console.log("Audio play blocked by browser:", err))
            musicToggle.classList.add("playing")
            musicToggle.querySelector(".music-text").innerText = "Mute Music"
        }
        isMusicPlaying = !isMusicPlaying
    })
}

// Function to change the turn
const changeTurn = ()=>{
    return turn === "X"? "0": "X"
}

// Function to draw the winning line responsively
const drawWinningLine = (e) => {
    let box = document.querySelector('.box')
    let line = document.querySelector(".line")
    let boxtext = document.getElementsByClassName('boxtext')
    
    if (!box || !line) return

    let cellSize = box.offsetWidth
    
    // Scale coordinates based on cell size (which are index values 5, 15, 25, -5 in original array)
    let tx = e[3] * (cellSize / 10)
    let ty = e[4] * (cellSize / 10)
    
    // For diagonals, make the line longer to span corner-to-corner
    let lineWidth = (e[5] === 45 || e[5] === 135) ? (cellSize * 2.82) : (cellSize * 2)
    
    line.style.transform = `translate(${tx}px, ${ty}px) rotate(${e[5]}deg)`
    line.style.width = `${lineWidth}px`
    
    // Color code the line according to who won
    line.classList.remove("line-x", "line-o")
    if (boxtext[e[0]].innerText === "X") {
        line.classList.add("line-x")
    } else {
        line.classList.add("line-o")
    }
}

// Function to trigger confetti victory celebration
const triggerCelebration = () => {
    let duration = 3 * 1000;
    let end = Date.now() + duration;

    (function frame() {
        // Launch confetti from left edge
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.75 }
        });
        // Launch confetti from right edge
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.75 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

// Function to check for a win
const checkWin = ()=>{
    let boxtext = document.getElementsByClassName('boxtext');
    let wins = [
        [0, 1, 2, 5, 5, 0],
        [3, 4, 5, 5, 15, 0],
        [6, 7, 8, 5, 25, 0],
        [0, 3, 6, -5, 15, 90],
        [1, 4, 7, 5, 15, 90],
        [2, 5, 8, 15, 15, 90],
        [0, 4, 8, 5, 15, 45],
        [2, 4, 6, 5, 15, 135],
    ]
    wins.forEach(e =>{
        if((boxtext[e[0]].innerText === boxtext[e[1]].innerText) && (boxtext[e[2]].innerText === boxtext[e[1]].innerText) && (boxtext[e[0]].innerText !== "") ){
            document.querySelector('.info').innerText = boxtext[e[0]].innerText + " Won"
            isgameover = true
            activeWin = e
            
            // Draw responsive winning line
            drawWinningLine(e)
            
            // Show winner image/gif
            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "200px";
            
            // Play victory sound
            gameover.play().catch(err => console.log("Sound play blocked:", err))
            
            // Start confetti
            triggerCelebration()
        }
    })
}

// Game Logic
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element =>{
    let boxtext = element.querySelector('.boxtext');
    element.addEventListener('click', ()=>{
        if(boxtext.innerText === '' && !isgameover){
            boxtext.innerText = turn;
            
            // Add styling class for neon colors
            boxtext.classList.remove("x-text", "o-text")
            boxtext.classList.add(turn === "X" ? "x-text" : "o-text")
            
            turn = changeTurn();
            audioTurn.play().catch(err => console.log("Turn sound blocked:", err));
            checkWin();
            if (!isgameover){
                document.getElementsByClassName("info")[0].innerText  = "Turn for " + turn;
            } 
        }
    })
})

// Add onclick listener to reset button
reset.addEventListener('click', ()=>{
    let boxtexts = document.querySelectorAll('.boxtext');
    Array.from(boxtexts).forEach(element => {
        element.innerText = ""
        element.classList.remove("x-text", "o-text")
    });
    turn = "X"; 
    isgameover = false
    activeWin = null
    
    // Reset winning line
    let line = document.querySelector(".line")
    line.style.width = "0px"
    line.classList.remove("line-x", "line-o")
    
    document.getElementsByClassName("info")[0].innerText  = "Turn for " + turn;
    document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "0px"
})

// Handle screen resize to keep winning line aligned
window.addEventListener("resize", () => {
    if (isgameover && activeWin) {
        drawWinningLine(activeWin)
    }
})