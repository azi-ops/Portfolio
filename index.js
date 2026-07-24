// Enhanced JavaScript with all unique features

// Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Certificate Modal
const modal = document.getElementById("certificateModal");
const modalImage = document.getElementById("modalImage");
const modalClose = document.getElementById("modalClose");
const certificateCards = document.querySelectorAll(".certificate-card");

certificateCards.forEach(card => {
    card.addEventListener("click", () => {
        const img = card.querySelector("img");
        if (img) {
            modalImage.src = img.src;
            modal.classList.add("active");
        }
    });
});

modalClose.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
});

// Enhanced Skills with Progress Animation
function initSkillsProgress() {
    const skillItems = document.querySelectorAll('.skill-item');
    const skillProgress = {
        'skill-html': 90,
        'skill-css': 85,
        'skill-js': 80,
        'skill-react': 75,
        'skill-git': 70,
        'skill-github': 85
    };

    skillItems.forEach(item => {
        const skillClass = Array.from(item.classList).find(cls => cls.startsWith('skill-'));
        if (skillClass && skillProgress[skillClass]) {
            const progress = skillProgress[skillClass];
            const progressElement = document.createElement('div');
            progressElement.className = 'skill-progress';
            progressElement.style.setProperty('--progress', `${progress}%`);
            
            const percentageElement = document.createElement('div');
            percentageElement.className = 'skill-percentage';
            percentageElement.textContent = `${progress}%`;
            
            const skillCircle = item.querySelector('.skill-circle');
            skillCircle.appendChild(progressElement);
            item.appendChild(percentageElement);
        }
    });
}

// Interactive Project Previews
class InteractiveProject {
    constructor(element) {
        this.element = element;
        this.init();
    }
    
    init() {
        this.element.addEventListener('mouseenter', this.showDemo.bind(this));
        this.element.addEventListener('mouseleave', this.hideDemo.bind(this));
    }
    
    showDemo() {
        if (this.element.querySelector('.project-preview')) return;
        
        const projectLink = this.element.querySelector('a');
        if (!projectLink) return;
        
        const preview = document.createElement('div');
        preview.className = 'project-preview';
        preview.innerHTML = `
            <div style="color: white; text-align: center; padding: 2rem;">
                <h4>Live Preview</h4>
                <p>Hover to see project demo</p>
                <a href="${projectLink.href}" target="_blank" class="btn btn-sm" style="margin-top: 1rem;">
                    View Live Project
                </a>
            </div>
        `;
        this.element.appendChild(preview);
    }
    
    hideDemo() {
        const preview = this.element.querySelector('.project-preview');
        if (preview) {
            preview.remove();
        }
    }
}

// AI Assistant
class AIAssistant {
    constructor() {
        this.toggle = document.querySelector('.assistant-toggle');
        this.chat = document.querySelector('.assistant-chat');
        this.closeBtn = document.querySelector('.close-chat');
        this.input = document.querySelector('.chat-input input');
        this.sendBtn = document.querySelector('.chat-input button');
        this.messages = document.querySelector('.chat-messages');
        
        this.init();
    }
    
    init() {
        this.toggle.addEventListener('click', () => this.toggleChat());
        this.closeBtn.addEventListener('click', () => this.closeChat());
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        // Predefined responses
        this.responses = {
            'skill': "Azarya specializes in modern web technologies including HTML5, CSS3, JavaScript, React, Git, and GitHub. He creates responsive, user-friendly websites with excellent performance.",
            'project': "Azarya has worked on various projects including digital marketing websites, corporate sites, and business portfolios. Check out the Projects section to see his work!",
            'experience': "With multiple certifications in JavaScript, Frontend Development, and AI fundamentals, Azarya combines technical expertise with creative problem-solving.",
            'contact': "You can reach Azarya via email at Azisenx@gmail.com or phone at +251 965265260. He's based in Addis Ababa, Ethiopia.",
            'ethiopia': "As a developer based in Ethiopia, Azarya brings unique perspectives and understands the local market needs while working with global technologies.",
            'default': "I'm here to help you learn more about Azarya's skills and projects. Feel free to ask about his technical skills, previous work, or how to contact him!"
        };
    }
    
    toggleChat() {
        this.chat.classList.toggle('active');
    }
    
    closeChat() {
        this.chat.classList.remove('active');
    }
    
    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;
        
        this.addMessage(message, 'user');
        this.input.value = '';
        
        // Simulate AI thinking
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 1000);
    }
    
    addMessage(text, sender) {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${sender}`;
        messageElement.textContent = text;
        this.messages.appendChild(messageElement);
        this.messages.scrollTop = this.messages.scrollHeight;
    }
    
    generateResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const [keyword, response] of Object.entries(this.responses)) {
            if (lowerMessage.includes(keyword)) {
                return response;
            }
        }
        
        return this.responses.default;
    }
}

// Gyroscope Interactions for Mobile
function initGyroscope() {
    if (window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', (e) => {
            const tiltX = e.gamma / 45; // -1 to 1
            const tiltY = e.beta / 45;  // -1 to 1
            
            const profileCard = document.querySelector('.profile-card-3d');
            if (profileCard) {
                profileCard.style.transform = 
                    `perspective(1000px) rotateX(${tiltY * 5}deg) rotateY(${tiltX * 5}deg)`;
            }
        });
    }
}

// Feedback System (Keep your existing feedback code)
const feedbackBtn = document.getElementById('feedbackBtn');
const feedbackModal = document.getElementById('feedbackModal');
const feedbackClose = document.getElementById('feedbackClose');
const feedbackForm = document.getElementById('feedbackForm');
const feedbackThankyou = document.getElementById('feedbackThankyou');
const ratingStars = document.querySelectorAll('.rating-star');
const feedbackCardsContainer = document.getElementById('feedbackCards');

let currentRating = 0;
let feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];

function displayFeedbacks() {
    feedbackCardsContainer.innerHTML = '';
    
    if (feedbacks.length === 0) {
        feedbackCardsContainer.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1;">
                <p>No feedback yet. Be the first to share your thoughts!</p>
            </div>
        `;
        return;
    }
    
    feedbacks.forEach(feedback => {
        const stars = '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating);
        const name = feedback.name || 'Anonymous';
        const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
        
        const feedbackCard = document.createElement('div');
        feedbackCard.className = 'feedback-card';
        feedbackCard.innerHTML = `
            <div class="feedback-card-header">
                <div class="feedback-avatar">${initials}</div>
                <div class="feedback-name">${name}</div>
                <div class="feedback-date">${new Date(feedback.date).toLocaleDateString()}</div>
            </div>
            <div class="feedback-content">${feedback.text}</div>
            <div class="feedback-rating-stars">${stars}</div>
        `;
        
        feedbackCardsContainer.appendChild(feedbackCard);
    });
}

displayFeedbacks();

feedbackBtn.addEventListener('click', () => {
    feedbackModal.classList.toggle('active');
});

feedbackClose.addEventListener('click', () => {
    feedbackModal.classList.remove('active');
});

ratingStars.forEach(star => {
    star.addEventListener('click', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        currentRating = rating;
        
        ratingStars.forEach((s, index) => {
            if (index < rating) {
                s.textContent = '★';
                s.classList.add('active');
            } else {
                s.textContent = '☆';
                s.classList.remove('active');
            }
        });
    });
});

feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const feedbackText = feedbackForm.querySelector('textarea').value;
    const feedbackName = document.getElementById('feedbackName').value;
    
    if (!feedbackText) return;
    
    const newFeedback = {
        text: feedbackText,
        rating: currentRating || 5, 
        name: feedbackName,
        date: new Date().toISOString()
    };
    
    feedbacks.unshift(newFeedback);
    
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    
    displayFeedbacks();
    
    feedbackForm.style.display = 'none';
    feedbackThankyou.style.display = 'block';
    
    setTimeout(() => {
        feedbackForm.style.display = 'block';
        feedbackThankyou.style.display = 'none';
        feedbackForm.reset();
        
        ratingStars.forEach(star => {
            star.textContent = '☆';
            star.classList.remove('active');
        });
        
        currentRating = 0;
        
        feedbackModal.classList.remove('active');
    }, 2000);
});

document.addEventListener('click', (e) => {
    if (feedbackModal.classList.contains('active') && 
        !feedbackModal.contains(e.target) && 
        e.target !== feedbackBtn) {
        feedbackModal.classList.remove('active');
    }
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function() {
        // Form submission handling
    });
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', () => {
    initSkillsProgress();
    
    // Initialize interactive projects
    document.querySelectorAll('.card').forEach(card => {
        new InteractiveProject(card);
    });
    
    // Initialize AI Assistant
    new AIAssistant();
    
    // Initialize gyroscope
    initGyroscope();
    
    // Initialize admin features (keep your existing admin code)
    setTimeout(initAdminFeedbackManagement, 1000);
});

// Keep your existing admin feedback management code here
function initAdminFeedbackManagement() {
    // Your existing admin code...
}