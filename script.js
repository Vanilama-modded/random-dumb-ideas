import { dumbIdeas } from './ideas.js';

const ideaDisplay = document.getElementById('ideaDisplay');
const generateBtn = document.getElementById('generateBtn');
const counterText = document.getElementById('counterText');
const historySection = document.getElementById('historySection');
const historyList = document.getElementById('historyList');

let counter = 0;
let lastIndex = -1;
let generatedIdeas = [];

// Initialize Lucide icons
lucide.createIcons();

function getRandomIdea() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * dumbIdeas.length);
    } while (randomIndex === lastIndex && dumbIdeas.length > 1);
    
    lastIndex = randomIndex;
    return dumbIdeas[randomIndex];
}

function displayIdea(idea) {
    ideaDisplay.classList.add('revealing');
    ideaDisplay.innerHTML = `<p class="idea-text">${idea}</p>`;
    
    setTimeout(() => {
        ideaDisplay.classList.remove('revealing');
    }, 600);
}

function updateCounter() {
    counter++;
    counterText.textContent = `${counter} idea${counter !== 1 ? 's' : ''} generated`;
}

function addToHistory(idea) {
    generatedIdeas.unshift(idea); // Add to beginning of array
    
    // Show history section if it's the first idea
    if (generatedIdeas.length === 1) {
        historySection.style.display = 'block';
    }
    
    // Create history item
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.textContent = idea;
    
    // Add click event to display this idea in the main display
    historyItem.addEventListener('click', () => {
        displayIdea(idea);
    });
    
    // Add to top of history list
    historyList.insertBefore(historyItem, historyList.firstChild);
    
    // Optional: limit history to last 50 items to prevent performance issues
    if (generatedIdeas.length > 50) {
        generatedIdeas.pop();
        historyList.removeChild(historyList.lastChild);
    }
}

generateBtn.addEventListener('click', () => {
    const idea = getRandomIdea();
    displayIdea(idea);
    updateCounter();
    addToHistory(idea);
});