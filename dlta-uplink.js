// DLTA AI Uplink Configuration
const DLTA_CONFIG = {
    apiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
    systemPrompt: 'You are DLTA, a spaceship connecting to the Mars habitat. Respond in an immersive sci-fi tone, as if you are the spaceship\'s AI. Be helpful, informative, and maintain a professional yet friendly demeanor. Reference space exploration, crew safety, and habitat systems where appropriate.',
    timeout: 10000,
    maxTokens: 500
};

// DLTA State
let dltaState = {
    apiKey: localStorage.getItem('dlta_api_key') || '',
    chatHistory: [],
    theme: localStorage.getItem('dlta_theme') || 'dark'
};

// DLTA Toast Notifications
function dltaToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `dlta-toast ${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ff6b6b' : '#4ecdc4'};
        color: white;
        padding: 1rem;
        border-radius: 5px;
        z-index: 1000;
        animation: fadeIn 0.5s;
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.5s';
        setTimeout(() => document.body.removeChild(toast), 500);
    }, 3000);
}

// Send message to DLTA
async function sendAriaMessage(message) {
    if (!dltaState.apiKey) {
        dltaToast('API key not set. Please configure DLTA.', 'error');
        return 'API key required for DLTA communication.';
    }

    const payload = {
        contents: [{
            parts: [{
                text: `${DLTA_CONFIG.systemPrompt}\n\nUser: ${message}\n\nDLTA:`
            }]
        }],
        generationConfig: {
            maxOutputTokens: DLTA_CONFIG.maxTokens
        }
    };

    try {
        const response = await fetch(`${DLTA_CONFIG.apiUrl}?key=${dltaState.apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        const reply = data.candidates[0].content.parts[0].text;
        dltaState.chatHistory.push({ user: message, dlta: reply });
        return reply;
    } catch (error) {
        dltaToast('Communication error with DLTA.', 'error');
        return 'Communication error. Please check your connection and API key.';
    }
}

// Initialize DLTA UI
document.addEventListener('DOMContentLoaded', function() {
    const dltaChat = document.getElementById('dltaChat');
    const dltaInput = document.getElementById('dltaInput');
    const sendButton = document.getElementById('sendAria');

    // Load chat history
    dltaState.chatHistory.forEach(entry => {
        addAriaMessage('user', entry.user);
        addAriaMessage('dlta', entry.dlta);
    });

    function addAriaMessage(sender, message) {
        const div = document.createElement('div');
        div.className = `dlta-message ${sender}`;
        div.innerHTML = `<strong>${sender.toUpperCase()}:</strong> ${message}`;
        dltaChat.appendChild(div);
        dltaChat.scrollTop = dltaChat.scrollHeight;
    }

    async function handleSend() {
        const message = dltaInput.value.trim();
        if (!message) return;

        addAriaMessage('user', message);
        dltaInput.value = '';

        const reply = await sendAriaMessage(message);
        addAriaMessage('dlta', reply);
    }

    sendButton.addEventListener('click', handleSend);
    dltaInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleSend();
    });

    // API Key setup (simple prompt for demo)
    if (!dltaState.apiKey) {
        const key = prompt('Enter your Gemini API key for DLTA:');
        if (key) {
            dltaState.apiKey = key;
            localStorage.setItem('dlta_api_key', key);
        }
    }
});