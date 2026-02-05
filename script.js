const messages = [
  "Are you sure?",
  "Really sure??",
  "Think again 😢",
  "Last chance!",
  "You’re breaking my heart 💔"
];

let messageIndex = 0;

// Get buttons
const yesButton = document.getElementById('yesBtn');
const noButton = document.getElementById('noBtn');

noButton.addEventListener('click', handleNoClick);
yesButton.addEventListener('click', handleYesClick);

function handleNoClick() {
  // Change No button text
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  // Grow Yes button
  let currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = (currentSize * 2.5) + "px"; // increase 20% each click
}

function handleYesClick() {
  const container = document.querySelector('.container');
  container.innerHTML = "<h1>Yayyy!! ❤️😍</h1>";
}
