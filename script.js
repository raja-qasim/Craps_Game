// Lucky Roll - Craps (Pass Line) game logic

// Image file for each die value (index 1 to 6)
var blankImage = "Blank_image.jpg";

var diceImages = [
  "",
  "dice_one.png",
  "dice_two.png",
  "dice_three.png",
  "dice_four.png",
  "dice_five.png",
  "dice_six.png"
];

// Get the page elements we need
var die1 = document.getElementById("die1");
var die2 = document.getElementById("die2");
var diceArea = document.getElementById("diceArea");
var pointText = document.getElementById("point");
var lastTotalText = document.getElementById("lastTotal");
var rollCountText = document.getElementById("rollCount");
var statusText = document.getElementById("status");
var messageText = document.getElementById("message");
var playBtn = document.getElementById("playBtn");
var rollBtn = document.getElementById("rollBtn");
var rollSound = document.getElementById("rollSound");

// Game variables
var point = null;        // the point number (null until one is set)
var rollCount = 0;       // how many times the dice were rolled
var gameActive = false;  // true while a game is in progress
var isRolling = false;   // stops the player rolling twice at once

// Show a message. type can be "win", "lose" or "" (normal)
function showMessage(text, type) {
  messageText.textContent = text;
  messageText.className = "message " + type;
}

// Start a new game
function startGame() {
  if (isRolling) {
    return;
  }

  point = null;
  rollCount = 0;
  gameActive = true;

  pointText.textContent = "-";
  lastTotalText.textContent = "-";
  rollCountText.textContent = "0";
  statusText.textContent = "Come-out roll";
  playBtn.textContent = "New Game";
  rollBtn.disabled = false;

  // Both dice stay blank until the player rolls
  die1.src = blankImage;
  die2.src = blankImage;
  die1.alt = "First die (blank)";
  die2.alt = "Second die (blank)";

  showMessage("Game started! Click Roll Dice for your come-out roll.", "");
}

// Roll the two dice
function rollDice() {
  // Do nothing if the game is over or the dice are already rolling
  if (!gameActive || isRolling) {
    return;
  }

  isRolling = true;
  rollBtn.disabled = true;
  playBtn.disabled = true;
  diceArea.classList.add("rolling");
  showMessage("Rolling...", "");

  // Play the sound (catch stops an error if the browser blocks it)
  rollSound.currentTime = 0;
  rollSound.play().catch(function () {
    console.log("The roll sound could not be played.");
  });

  // Wait for the shake animation to finish, then show the result
  setTimeout(function () {
    var value1 = Math.floor(Math.random() * 6) + 1;
    var value2 = Math.floor(Math.random() * 6) + 1;
    var total = value1 + value2;

    die1.src = diceImages[value1];
    die2.src = diceImages[value2];
    die1.alt = "First die shows " + value1;
    die2.alt = "Second die shows " + value2;

    rollCount++;
    rollCountText.textContent = rollCount;
    lastTotalText.textContent = total;

    diceArea.classList.remove("rolling");
    isRolling = false;
    playBtn.disabled = false;

    checkResult(total);
  }, 600);
}

// Work out what the total means
function checkResult(total) {
  if (point === null) {
    // This was the come-out roll
    if (total === 7 || total === 11) {
      endGame("You win! You rolled " + total + " on the come-out roll.", "win");
    } else if (total === 2 || total === 3 || total === 12) {
      endGame("You lose. " + total + " on the come-out roll is craps.", "lose");
    } else {
      // 4, 5, 6, 8, 9 or 10 becomes the point
      point = total;
      pointText.textContent = point;
      statusText.textContent = "Point set";
      rollBtn.disabled = false;
      showMessage("The point is " + point + ". Roll " + point + " again before you roll a 7.", "");
    }
  } else {
    // The point is already set
    if (total === point) {
      endGame("You win! You rolled the point (" + point + ") again.", "win");
    } else if (total === 7) {
      endGame("You lose. You rolled a 7 before the point (" + point + ").", "lose");
    } else {
      rollBtn.disabled = false;
      showMessage("You rolled " + total + ". Keep going, the point is still " + point + ".", "");
    }
  }
}

// End the game and lock the Roll button
function endGame(text, type) {
  gameActive = false;
  rollBtn.disabled = true;
  statusText.textContent = (type === "win") ? "You won" : "You lost";
  showMessage(text + " Click New Game to play again.", type);
}

// Button clicks
playBtn.addEventListener("click", startGame);
rollBtn.addEventListener("click", rollDice);