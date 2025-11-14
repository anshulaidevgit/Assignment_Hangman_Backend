const alphabetButtons = document.getElementById('alphabet-buttons');
const wordDisplay = document.getElementById('word-display');
const livesDisplay = document.getElementById('lives-display');
const categoryDisplay = document.getElementById('category-display');
const messageDisplay = document.getElementById('message');
const hintButton = document.getElementById('hint-button');

let questions = [];
let chosenQuestion = {};
let chosenAnswer = '';
let displayWord = [];
let lives = 10;

// User Story 1: Design UI to include All Letter from A-Z
function createAlphabetButtons() {
    for (let i = 0; i < 26; i++) {
        const letter = String.fromCharCode(97 + i);
        const button = document.createElement('button');
        button.textContent = letter;
        button.addEventListener('click', () => handleGuess(letter, button));
        alphabetButtons.appendChild(button);
    }
}

// User Story 2: Hit the api and fetch the questions
async function fetchQuestions() {
    try {
        const response = await fetch('http://codeapi.net.cws18.my-hosting-panel.com/hangman.php');
        questions = await response.json();
        startGame();
    } catch (error) {
        console.error('Error fetching questions:', error);
        messageDisplay.textContent = 'Failed to load game. Please try again later.';
    }
}

// User Story 3: Display a Random Generated Question and display _ in for the corresponding answer
function startGame() {
    lives = 10;
    livesDisplay.textContent = lives;
    messageDisplay.textContent = '';
    hintButton.disabled = false;

    const randomIndex = Math.floor(Math.random() * questions.length);
    chosenQuestion = questions[randomIndex];
    chosenAnswer = chosenQuestion.Answer.toLowerCase();
    categoryDisplay.textContent = 'Cities'; // Assuming category is always Cities for now

    displayWord = Array(chosenAnswer.length).fill('_');
    wordDisplay.textContent = displayWord.join(' ');

    // Enable all alphabet buttons
    Array.from(alphabetButtons.children).forEach(button => {
        button.disabled = false;
    });
}

// User Story 4: when a letter is clicked the corresponding letter if available in the response must be replace with _
// User Story 5: Once pressed disable the letter
// User Story 6: At the bottom we must display the lifes to play the game, whenever user clicks on any wrong letter life will be reduced and with 0 life game will be close
// User Story 7: Once all the letters in the answer the complete, you can give a message of you have won.
function handleGuess(letter, button) {
    button.disabled = true;

    let found = false;
    for (let i = 0; i < chosenAnswer.length; i++) {
        if (chosenAnswer[i] === letter) {
            displayWord[i] = letter;
            found = true;
        }
    }
    wordDisplay.textContent = displayWord.join(' ');

    if (found) {
        if (!displayWord.includes('_')) {
            messageDisplay.textContent = 'You have won!';
            disableAllButtons();
        }
    } else {
        lives--;
        livesDisplay.textContent = lives;
        if (lives === 0) {
            messageDisplay.textContent = `You lost! The answer was ${chosenAnswer.toUpperCase()}.`;
            disableAllButtons();
        }
    }
}

function disableAllButtons() {
    Array.from(alphabetButtons.children).forEach(button => {
        button.disabled = true;
    });
    hintButton.disabled = true;
}

hintButton.addEventListener('click', () => {
    // Implement hint logic here if needed, for now it's just a placeholder.
    // A simple hint could be revealing one unguessed letter.
    messageDisplay.textContent = chosenQuestion.Question;
});

createAlphabetButtons();
fetchQuestions();
