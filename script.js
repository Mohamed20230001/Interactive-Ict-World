// Data for AI Facts
const aiFacts = [
    "The term 'Artificial Intelligence' was coined in 1956.",
    "AI can identify diseases in medical imaging with higher accuracy than human doctors.",
    "Self-driving cars use AI to process data from cameras, radar, and lidar.",
    "Deep Blue was the first AI to defeat a world chess champion in 1997.",
    "AI is used in finance to detect fraudulent transactions in real-time.",
    "Generative AI can create realistic images, music, and text from scratch."
];

// Navigation Logic
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('flex', 'block'); // Remove display classes
    });

    // Show the selected section
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        if (sectionId === 'home') {
            activeSection.classList.remove('hidden');
            activeSection.classList.add('flex'); // Home uses flex for centering
        } else {
            activeSection.classList.remove('hidden');
            activeSection.classList.add('block');
        }
        
        // Re-trigger animations by removing and adding the class
        // This is a simple trick to restart CSS animations
        const animatedElements = activeSection.querySelectorAll('[class*="animate-"]');
        animatedElements.forEach(el => {
            const animationClass = Array.from(el.classList).find(c => c.startsWith('animate-'));
            el.classList.remove(animationClass);
            void el.offsetWidth; // Trigger reflow
            el.classList.add(animationClass);
        });
    }

    // Update Navigation Active State
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        // Simple check: if the button's onclick contains the sectionId
        if (link.getAttribute('onclick').includes(sectionId)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Scroll to top
    window.scrollTo(0, 0);
}

// Networking Simulation
function simulateNetwork() {
    const packet = document.getElementById('packet');
    const log = document.getElementById('network-log');
    
    if (packet.classList.contains('sending')) return; // Prevent double click
    
    // Reset packet
    packet.style.left = '3.5rem'; // Start position (left-14 approx)
    packet.style.opacity = '1';
    packet.classList.add('sending');
    
    addLog("Initiating handshake...");
    
    setTimeout(() => {
        addLog("Sending packet [DATA: 101010]...");
        // Move packet
        packet.style.left = 'calc(100% - 3.5rem)'; // End position
    }, 500);

    setTimeout(() => {
        addLog("Packet received at Server.");
        packet.style.opacity = '0';
    }, 1500);

    setTimeout(() => {
        addLog("Acknowledgement sent (ACK).");
        // Reset for next time
        packet.classList.remove('sending');
        packet.style.left = '3.5rem';
    }, 2500);
}

function addLog(message) {
    const log = document.getElementById('network-log');
    const entry = document.createElement('div');
    entry.innerHTML = `> ${message}`;
    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
}

// AI Fact Generator
function generateAIFact() {
    const display = document.getElementById('ai-fact-display');
    const p = display.querySelector('p');
    
    // Fade out
    p.style.opacity = '0';
    p.style.transition = 'opacity 0.3s';
    
    setTimeout(() => {
        const randomFact = aiFacts[Math.floor(Math.random() * aiFacts.length)];
        p.textContent = randomFact;
        // Fade in
        p.style.opacity = '1';
    }, 300);
}

// Front-End Style Changer
function changeStyle(styleType) {
    const box = document.getElementById('style-preview');
    const text = box.querySelector('span');
    
    // Reset base classes
    box.className = 'h-40 w-full rounded-xl flex items-center justify-center transition-all duration-500 mb-8 border-2';
    text.className = 'text-xl font-bold transition-colors duration-300';

    switch(styleType) {
        case 'neon':
            box.classList.add('bg-slate-900', 'border-cyan-400', 'shadow-[0_0_20px_#22d3ee]');
            text.classList.add('text-cyan-400');
            text.textContent = "Neon Glow";
            break;
        case 'minimal':
            box.classList.add('bg-white', 'border-gray-200');
            text.classList.add('text-gray-800');
            text.textContent = "Minimalist";
            break;
        case 'gradient':
            box.classList.add('bg-gradient-to-r', 'from-purple-500', 'to-pink-500', 'border-transparent');
            text.classList.add('text-white');
            text.textContent = "Gradient";
            break;
        case 'reset':
        default:
            box.classList.add('bg-slate-800', 'border-transparent');
            text.classList.add('text-slate-500');
            text.textContent = "Preview Box";
            break;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set Home as active by default
    showSection('home');
});
