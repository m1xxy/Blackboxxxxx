// Create floating white flowers in the background
function createFloatingFlowers() {
    const container = document.querySelector('.flowers-container');
    const flowerCount = 30;

    for (let i = 0; i < flowerCount; i++) {
        const flowerBg = document.createElement('div');
        flowerBg.className = 'flower-bg';

        // Random position
        flowerBg.style.left = Math.random() * 100 + '%';
        flowerBg.style.top = Math.random() * 100 + '%';

        // Random size
        const size = 0.5 + Math.random() * 1;
        flowerBg.style.transform = `scale(${size})`;

        // Random animation delay
        flowerBg.style.animationDelay = Math.random() * 5 + 's';

        // Create petals
        for (let j = 0; j < 5; j++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            flowerBg.appendChild(petal);
        }

        // Create center
        const center = document.createElement('div');
        center.className = 'center';
        flowerBg.appendChild(center);

        container.appendChild(flowerBg);
    }
}

// Handle button click
document.getElementById('yesButton').addEventListener('click', function() {
    const flowerGift = document.getElementById('flowerGift');
    const messageContainer = document.querySelector('.message-container');
    const celebration = document.getElementById('celebration');

    // Animate flower flying
    flowerGift.style.transition = 'all 1.5s ease-out';
    flowerGift.style.transform = 'translateY(-300px) scale(0.5)';
    flowerGift.style.opacity = '0';

    // Hide message
    messageContainer.style.transition = 'opacity 0.5s ease-out';
    messageContainer.style.opacity = '0';

    // Show celebration after animation
    setTimeout(() => {
        messageContainer.style.display = 'none';
        celebration.classList.add('show');

        // Create heart confetti
        createConfetti();
    }, 1500);
});

// Create confetti effect
function createConfetti() {
    const colors = ['#ffffff', '#ffe6e6', '#ffcccc', '#ffd9d9'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            confetti.style.boxShadow = '0 0 5px rgba(255, 255, 255, 0.8)';

            document.body.appendChild(confetti);

            const fallDuration = 3 + Math.random() * 2;
            const sway = -50 + Math.random() * 100;

            confetti.animate([
                {
                    transform: 'translateY(0px) translateX(0px) rotate(0deg)',
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 20}px) translateX(${sway}px) rotate(${360 * Math.random()}deg)`,
                    opacity: 0
                }
            ], {
                duration: fallDuration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            setTimeout(() => confetti.remove(), fallDuration * 1000);
        }, i * 50);
    }
}

// Prompt for friend's name on load
window.addEventListener('load', function() {
    const nameElement = document.getElementById('friendName');
    const friendName = prompt("Enter your friend's name:");

    if (friendName && friendName.trim()) {
        nameElement.textContent = friendName.trim();
    } else {
        nameElement.textContent = "My Dearest Friend";
    }

    createFloatingFlowers();
});
