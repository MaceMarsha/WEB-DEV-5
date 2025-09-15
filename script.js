// Function to trigger animation on an element
function triggerAnimation(element, animationClass, duration) {
  // local variable for timeout ID
  let timeoutId;
  element.classList.add(animationClass);
  // remove class after duration to allow re-trigger
  timeoutId = setTimeout(() => {
    element.classList.remove(animationClass);
  }, duration);
  return timeoutId; // return so we can cancel if needed
}

// Function to calculate stagger delay (demonstrates return values)
function calculateDelay(index, baseDelay) {
  return index * baseDelay;
}

// Animate the box when button clicked
const animateBtn = document.getElementById('animateBtn');
const box = document.getElementById('box');

animateBtn.addEventListener('click', () => {
  triggerAnimation(box, 'animate', 2000);
});

// Flip cards on click (demonstrates parameter use)
const cards = document.querySelectorAll('.card');
cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    // Example: use calculateDelay to delay flip if desired
    const delay = calculateDelay(index, 100);
    setTimeout(() => {
      card.classList.toggle('flip');
    }, delay);
  });
});