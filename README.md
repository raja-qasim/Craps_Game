# 🎲 Lucky Roll - Craps Dice Game

Lucky Roll is a two-dice Craps game that runs in your browser. It is built with plain HTML, CSS and JavaScript, with no libraries or frameworks.

**Play it here:** https://raja-qasim.github.io/Craps_Game/

## Why I Made This

I made this project for my university course, **Web Technologies**. I wanted to practice the basics of HTML, CSS and JavaScript on a real project instead of only studying them in theory. A dice game was a good choice because it uses all three together:

- **HTML** builds the pages, the dice, the buttons and the information boxes.
- **CSS** controls the colors, the layout, the dice animation and how the game looks on different screens.
- **JavaScript** runs the game: it picks random numbers, follows the Craps rules and updates the page after every roll.

While building it for the course, I practiced writing clean code, using comments, fixing bugs and making a page that works on both phones and computers.

## Features

- Two dice that start blank and show the correct dice picture after each roll
- Dice shake animation and a rolling sound
- Live game information: the point, last roll total, number of rolls and game status
- Messages that tell you if you won, lost or should keep rolling
- Roll Dice button stays disabled until a game starts and locks again when the game ends
- Dice cannot be rolled twice at the same time
- A separate How to Play page
- Responsive layout for phones, tablets, laptops and large screens
- Footer and a dice icon in the browser tab
- ## Game Features

- Interactive Craps dice game.
- Random dice rolling.
- Simple and user-friendly interface.
- Score tracking.

## How to Play

1. Click **Play Game** to start.
2. Click **Roll Dice** for your first roll. This is called the come-out roll.
3. Look at the total of the two dice:

| First roll total | What happens |
| --- | --- |
| 7 or 11 | You win |
| 2, 3 or 12 | You lose |
| 4, 5, 6, 8, 9 or 10 | This number becomes your point |

4. If a point is set, keep rolling:
   - Roll the point number again and you **win**.
   - Roll a 7 before the point and you **lose**.
   - Roll any other number and you **roll again**.
5. When the game ends, click **New Game** to play again.

The same rules are explained on the How to Play page inside the game.

## Project Files

| File | What it does |
| --- | --- |
| `index.html` | The main game page |
| `about.html` | The How to Play page |
| `style.css` | The design for both pages |
| `script.js` | The game rules and logic |
| `dice_one.png` to `dice_six.png` | The dice pictures |
| `Blank_image.jpg` | The blank dice shown before the first roll |
| `sound/dice-roll.mp3` | The dice rolling sound |

## How to Run It on Your Computer

1. Click the green **Code** button on this page, choose **Download ZIP**, and unzip it.
2. Open the folder.
3. Double-click `index.html` to open the game in your browser.

You can also open the folder in VS Code and use the **Live Server** extension. Keep all the files and the `sound` folder together, otherwise the images and sound will not load.

## What I Learned

- How to structure a web page with HTML
- How to use flexbox, grid and media queries in CSS to make a layout responsive
- How to use variables, functions, if/else statements and random numbers in JavaScript
- How to connect buttons to code with event listeners
- How to change what is shown on the page while the game runs
- How to upload a project to GitHub and publish it with GitHub Pages

## Built With

- HTML5
- CSS3
- JavaScript (vanilla, no libraries)

## Author

Made by **Raja Qasim Javed**.

&copy; 2026 Lucky Roll. All Rights Reserved.
