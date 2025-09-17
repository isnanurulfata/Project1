// Demo JavaScript for Interactive Website
console.log("🚀 JavaScript Demo loaded successfully!");

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    console.log("📄 DOM fully loaded and parsed");
    
    // Initialize all demo features
    initButtonDemo();
    initFormValidation();
    initTableInteraction();
    initImageGallery();
    initCounterDemo();
    initColorChanger();
    initRandomQuote();
});

// 1. Button Interaction Demo
function initButtonDemo() {
    const button = document.querySelector('button');
    let clickCount = 0;
    
    button.addEventListener('click', function() {
        clickCount++;
        button.textContent = `Clicked ${clickCount} times!`;
        
        // Add visual feedback
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        // Show alert after 5 clicks
        if (clickCount === 5) {
            alert('🎉 You clicked the button 5 times! Great job!');
            clickCount = 0;
            button.textContent = 'Click me';
        }
    });
}

// 2. Form Validation Demo
function initFormValidation() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        // Real-time validation
        input.addEventListener('input', function() {
            validateInput(this);
        });
        
        // Focus effects
        input.addEventListener('focus', function() {
            this.style.borderColor = '#ffd700';
            this.style.boxShadow = '0 0 15px rgba(255, 215, 0, 0.5)';
        });
        
        input.addEventListener('blur', function() {
            validateInput(this);
        });
    });
}

function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    
    // Remove previous validation classes
    input.classList.remove('valid', 'invalid');
    
    if (value === '') {
        input.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        return;
    }
    
    let isValid = true;
    
    switch (type) {
        case 'email':
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            break;
        case 'password':
            isValid = value.length >= 6;
            break;
        case 'number':
            isValid = !isNaN(value) && value > 0;
            break;
        case 'date':
            isValid = new Date(value) <= new Date();
            break;
    }
    
    if (isValid) {
        input.style.borderColor = '#4CAF50';
        input.classList.add('valid');
    } else {
        input.style.borderColor = '#f44336';
        input.classList.add('invalid');
    }
}

// 3. Table Interaction Demo
function initTableInteraction() {
    const table = document.querySelector('table');
    const rows = table.querySelectorAll('tr');
    
    // Add click functionality to table rows
    rows.forEach((row, index) => {
        if (index > 0) { // Skip header row
            row.addEventListener('click', function() {
                // Remove previous selection
                rows.forEach(r => r.classList.remove('selected'));
                
                // Add selection to clicked row
                this.classList.add('selected');
                
                // Get row data
                const cells = this.querySelectorAll('td');
                const name = cells[0].textContent;
                const age = cells[1].textContent;
                const city = cells[2].textContent;
                
                // Show selected info
                showNotification(`Selected: ${name}, Age: ${age}, City: ${city}`);
            });
        }
    });
}

// 4. Image Gallery Demo
function initImageGallery() {
    const img = document.querySelector('img');
    
    img.addEventListener('click', function() {
        // Create modal overlay
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            cursor: pointer;
        `;
        
        const modalImg = document.createElement('img');
        modalImg.src = this.src;
        modalImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        `;
        
        modal.appendChild(modalImg);
        document.body.appendChild(modal);
        
        // Close modal on click
        modal.addEventListener('click', function() {
            document.body.removeChild(modal);
        });
    });
}

// 5. Counter Demo
function initCounterDemo() {
    // Add counter display
    const counterDiv = document.createElement('div');
    counterDiv.innerHTML = `
        <h3>Interactive Counter Demo</h3>
        <div style="display: flex; align-items: center; gap: 1rem; margin: 1rem 0;">
            <button id="decrease">-</button>
            <span id="counter" style="font-size: 2rem; color: #ffd700; min-width: 50px; text-align: center;">0</span>
            <button id="increase">+</button>
            <button id="reset" style="margin-left: 1rem;">Reset</button>
        </div>
    `;
    
    // Insert after the first paragraph
    const firstP = document.querySelector('p');
    firstP.parentNode.insertBefore(counterDiv, firstP.nextSibling);
    
    let count = 0;
    const counterDisplay = document.getElementById('counter');
    
    document.getElementById('decrease').addEventListener('click', () => {
        count--;
        updateCounter();
    });
    
    document.getElementById('increase').addEventListener('click', () => {
        count++;
        updateCounter();
    });
    
    document.getElementById('reset').addEventListener('click', () => {
        count = 0;
        updateCounter();
    });
    
    function updateCounter() {
        counterDisplay.textContent = count;
        counterDisplay.style.color = count > 0 ? '#4CAF50' : count < 0 ? '#f44336' : '#ffd700';
    }
}

// 6. Color Changer Demo
function initColorChanger() {
    const colorButton = document.createElement('button');
    colorButton.textContent = 'Change Background Color';
    colorButton.style.cssText = `
        background: linear-gradient(45deg, #9b59b6, #e74c3c);
        margin: 1rem 0;
    `;
    
    // Insert after the counter demo
    const counterDiv = document.getElementById('counter').parentNode.parentNode;
    counterDiv.parentNode.insertBefore(colorButton, counterDiv.nextSibling);
    
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    ];
    
    let colorIndex = 0;
    
    colorButton.addEventListener('click', function() {
        colorIndex = (colorIndex + 1) % colors.length;
        document.body.style.background = colors[colorIndex];
        showNotification(`Background changed to color ${colorIndex + 1}!`);
    });
}

// 7. Random Quote Generator
function initRandomQuote() {
    const quotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Innovation distinguishes between a leader and a follower. - Steve Jobs",
        "Life is what happens to you while you're busy making other plans. - John Lennon",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
        "It is during our darkest moments that we must focus to see the light. - Aristotle",
        "The way to get started is to quit talking and begin doing. - Walt Disney"
    ];
    
    const quoteButton = document.createElement('button');
    quoteButton.textContent = 'Get Random Quote';
    quoteButton.style.cssText = `
        background: linear-gradient(45deg, #ff9a9e, #fecfef);
        margin: 1rem 0;
    `;
    
    // Insert after color changer
    const colorButton = document.querySelector('button[style*="background: linear-gradient(45deg, #9b59b6, #e74c3c)"]');
    colorButton.parentNode.insertBefore(quoteButton, colorButton.nextSibling);
    
    quoteButton.addEventListener('click', function() {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        showNotification(randomQuote);
    });
}

// 8. Notification System
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1001;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 3000);
}

// 9. Keyboard Shortcuts
document.addEventListener('keydown', function(event) {
    // Press 'C' to change background color
    if (event.key.toLowerCase() === 'c' && event.ctrlKey) {
        event.preventDefault();
        const colorButton = document.querySelector('button[style*="background: linear-gradient(45deg, #9b59b6, #e74c3c)"]');
        if (colorButton) {
            colorButton.click();
        }
    }
    
    // Press 'Q' to get random quote
    if (event.key.toLowerCase() === 'q' && event.ctrlKey) {
        event.preventDefault();
        const quoteButton = document.querySelector('button[style*="background: linear-gradient(45deg, #ff9a9e, #fecfef)"]');
        if (quoteButton) {
            quoteButton.click();
        }
    }
    
    // Press 'R' to reset counter
    if (event.key.toLowerCase() === 'r' && event.ctrlKey) {
        event.preventDefault();
        const resetButton = document.getElementById('reset');
        if (resetButton) {
            resetButton.click();
        }
    }
});

// 10. Console Welcome Message
console.log(`
🎉 Welcome to the JavaScript Demo!
📝 Available keyboard shortcuts:
   Ctrl + C: Change background color
   Ctrl + Q: Get random quote
   Ctrl + R: Reset counter
🔧 All interactive features are now loaded!
`);

// Add CSS for validation states
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .valid {
        border-color: #4CAF50 !important;
        box-shadow: 0 0 10px rgba(76, 175, 80, 0.3) !important;
    }
    
    .invalid {
        border-color: #f44336 !important;
        box-shadow: 0 0 10px rgba(244, 67, 54, 0.3) !important;
    }
    
    .selected {
        background: rgba(255, 215, 0, 0.2) !important;
        transform: scale(1.02);
        transition: all 0.3s ease;
    }
    
    .notification {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        font-size: 0.9rem;
        line-height: 1.4;
    }
`;
document.head.appendChild(additionalStyles);