// Function to create hearts dynamically for full screen coverage
function createHearts() {
    const heartsContainer = document.getElementById('hearts-container');
    const numHearts = 50; // Adjust number for density

    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = ['❤️', '💖', '💕', '💗', '💓'][Math.floor(Math.random() * 5)]; // Random heart emoji
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's'; // Random delay for natural flow
        heart.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem'; // Vary sizes
        heartsContainer.appendChild(heart);
    }
}

// Call the function when the page loads
window.onload = createHearts;

document.getElementById('yes').addEventListener('click', function() {
    document.getElementById('success').classList.remove('hidden');
    // Trigger romantic confetti effect
    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#e91e63', '#ff9a9e']
    });
});

document.getElementById('no').addEventListener('click', function() {
    // Move the "No" button to a random position
    const button = document.getElementById('no');
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();

    // Random position within the viewport, but keep it on screen
    const randomX = Math.random() * (window.innerWidth - 100); // Avoid edges
    const randomY = Math.random() * (window.innerHeight - 50);

    button.style.left = randomX + 'px';
    button.style.top = randomY + 'px';
    button.style.position = 'fixed'; // Allows movement across the screen
});

// Add scroll event to show "bye" message
window.addEventListener('scroll', function() {
    const byeMessage = document.getElementById('bye-message');
    if (window.scrollY > 100) { // Show after scrolling down a bit
        byeMessage.classList.remove('hidden');
    } else {
        byeMessage.classList.add('hidden');
    }
});