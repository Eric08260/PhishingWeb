// Countdown Timer
function updateCountdown() {
    const hours = document.getElementById('hours');
    const minutes = document.getElementById('minutes');
    const seconds = document.getElementById('seconds');
    
    let h = parseInt(hours.textContent);
    let m = parseInt(minutes.textContent);
    let s = parseInt(seconds.textContent);
    
    s--;
    if (s < 0) {
        s = 59;
        m--;
        if (m < 0) {
            m = 59;
            h--;
            if (h < 0) {
                h = 23;
            }
        }
    }
    
    hours.textContent = h.toString().padStart(2, '0');
    minutes.textContent = m.toString().padStart(2, '0');
    seconds.textContent = s.toString().padStart(2, '0');
}

// Start countdown
setInterval(updateCountdown, 1000);

// Modal functionality
function showModal(title, text) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-text').textContent = text;
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Main secret reveal
function showSecret() {
    const messages = [
        "🎉 Congratulations! You've discovered the secret: This is just a clickbait demo website!",
        "The real secret is to always be skeptical of sensational headlines and 'too good to be true' offers.",
        "Critical thinking and media literacy are your best defenses against misleading content!",
        "Remember: If something seems too amazing to be true, it probably is!"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showModal("🔍 The Secret Revealed!", randomMessage);
    
    // Add some visual feedback
    confetti();
}

// Individual clickbait article reveals
function showClickbait(articleNumber) {
    const revelations = {
        1: {
            title: "🎭 Celebrity 3AM Mystery Solved!",
            text: "Plot twist: The celebrity was actually just getting a glass of water from their kitchen! This is a perfect example of how clickbait headlines create mystery where none exists. Always question sensational claims!"
        },
        2: {
            title: "🧬 The 'Weird Trick' Exposed!",
            text: "The 'weird trick' is usually just basic health advice you already know (like eating vegetables and exercising), packaged in a sensational way. Real medical advice should come from qualified healthcare professionals, not clickbait articles!"
        },
        3: {
            title: "💰 Side Hustle Reality Check!",
            text: "Most 'make money fast' schemes are either scams, require significant upfront investment, or involve skills that take time to develop. Legitimate income requires effort and often education. Be wary of get-rich-quick promises!"
        },
        4: {
            title: "🤯 Reality Check Complete!",
            text: "The only reality being questioned should be the reliability of clickbait content! This demonstrates how vague, dramatic headlines prey on curiosity. Always look for credible sources and concrete information."
        }
    };
    
    const revelation = revelations[articleNumber];
    showModal(revelation.title, revelation.text);
}

// Final CTA reveal
function showFinalMessage() {
    showModal(
        "🎓 Educational Mission Complete!",
        "You've just experienced a full clickbait website journey! This demo shows common techniques used to grab attention and drive engagement. In real scenarios, these sites often lead to ads, data collection, or scams. Always approach sensational content with healthy skepticism!"
    );
    
    // Change button text after click
    event.target.textContent = "✅ LESSON LEARNED!";
    event.target.style.background = "linear-gradient(45deg, #28a745, #20c997)";
}

// Simple confetti effect
function confetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f7b733', '#5f27cd'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confettiPiece = document.createElement('div');
            confettiPiece.style.position = 'fixed';
            confettiPiece.style.width = '10px';
            confettiPiece.style.height = '10px';
            confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confettiPiece.style.left = Math.random() * window.innerWidth + 'px';
            confettiPiece.style.top = '-10px';
            confettiPiece.style.zIndex = '9999';
            confettiPiece.style.borderRadius = '50%';
            confettiPiece.style.pointerEvents = 'none';
            
            document.body.appendChild(confettiPiece);
            
            let pos = -10;
            const fall = setInterval(() => {
                pos += 5;
                confettiPiece.style.top = pos + 'px';
                confettiPiece.style.transform = `rotate(${pos * 2}deg)`;
                
                if (pos > window.innerHeight) {
                    clearInterval(fall);
                    document.body.removeChild(confettiPiece);
                }
            }, 20);
        }, i * 100);
    }
}

// Add some interactive effects on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    
    if (scrolled > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
});

// Add some random view counts that update
function updateViewCounts() {
    const engagementElements = document.querySelectorAll('.engagement');
    engagementElements.forEach(element => {
        const text = element.textContent;
        const viewMatch = text.match(/(\d+\.?\d*)M views/);
        if (viewMatch) {
            const currentViews = parseFloat(viewMatch[1]);
            const newViews = (currentViews + Math.random() * 0.1).toFixed(1);
            element.textContent = text.replace(/\d+\.?\d*M views/, `${newViews}M views`);
        }
    });
}

// Update view counts every 10 seconds for realism
setInterval(updateViewCounts, 10000);

// Add some entrance animations
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.clickbait-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

console.log("🎭 Clickbait Demo Site Loaded!");
console.log("📚 This is an educational demonstration of clickbait techniques.");
console.log("🔍 Always be critical of sensational headlines and promises that seem too good to be true!");
