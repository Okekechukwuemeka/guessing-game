// DOM elements 
let secretNumber = Math.floor(Math.random() * 20)
let guessInput = document.querySelector("#guessInput")
let guessBtn = document.querySelector("#guessBtn")
let resetBtn = document.querySelector("#resetBtn")
let hint = document.querySelector("#hint")
let nAttempts = document.querySelector("#numOfAttempts")
let gameOver = false 
let attempts = 0 

// Takes focus to the edit box after loading 
window.onload = () => guessInput.focus()

guessBtn.addEventListener("click", guess) 

function guess(){ 
    if (gameOver) return 
    let guessNumber = Number(guessInput.value)
    
if (guessNumber < 1 || guessNumber > 20) {
    hintMessage("Sorry! the number is invalid. Type only numbers between 1 & 20.")

 return 
 }

 attempts++
nAttempts.textContent = "Number of attempts is  " + attempts + "out of 3 "
 if(guessNumber === secretNumber) {
    hintMessage("Congratulations! You are very correct. ")
    gameOverFn()

 } else if(attempts >= 3) {
hintMessage("You are unfortunate to end this game without winning!")
gameOverFn()
 }else if(guessNumber < secretNumber) {
    hintMessage("The number is too small! Guess again")

 }else{
    hintMessage("The number is too big! Guess again")

 }
 
}

function hintMessage(message) {
hint.innerHTML = "Hint" + ""
    let p = document.createElement("p")
    p.textContent = message
    hint.appendChild(p) 
 }

 resetBtn.addEventListener("click", resetGame)

 function resetGame() {
  gameOver = false;
  guessInput.disabled = false; 
  guessInput.value = ""; 
  guessBtn.disabled=false
secretNumber = Math.floor(Math.random() * 20);   
  hint.textContent = "Hint" + ""; 
attempts = 0;
nAttempts.innerHTML = "";

 }

 function gameOverFn() {
  guessInput.disabled = true;
  gameOver = true;
  attempts = 0;
  guessBtn.disabled = true;
  guessInput.disabled = true; 

 }