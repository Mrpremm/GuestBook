document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('guestbook-form');
    const messagesContainer = document.getElementById('messages-container');

    // IMPORTANT: Development vs Production API URL
    const API_URL = 'http://localhost:3000/api'; // Local ke liye
    // const API_URL = '/api'; // AWS par deployment ke baad

    // Function to fetch and display messages
    async function fetchMessages() {
        try {
            const response = await fetch(`${API_URL}/messages`);
            const messages = await response.json();

            messagesContainer.innerHTML = ''; // Clear previous messages
            messages.forEach(msg => {
                const messageCard = document.createElement('div');
                messageCard.className = 'message-card';
                messageCard.innerHTML = `<h4>${msg.name}</h4><p>${msg.message}</p>`;
                messagesContainer.appendChild(messageCard);
            });
        } catch (error) {
            console.error('Failed to fetch messages:', error);
            messagesContainer.innerHTML = '<p>Could not load messages.</p>';
        }
    }

    // Function to handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const message = document.getElementById('message').value;

        try {
            await fetch(`${API_URL}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, message })
            });
            form.reset();
            fetchMessages(); // Refresh messages list
        } catch (error) {
            console.error('Failed to submit message:', error);
        }
    });

    // Initial load
    fetchMessages();
});