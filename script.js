document.addEventListener('DOMContentLoaded', () => {
    const output = document.getElementById('terminal-output');
    const input = document.getElementById('command-input');
    let leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');

    function updateOutput() {
        output.innerHTML = '';
        if (document.location.pathname === '/index.html' || document.location.pathname === '/') {
            output.innerHTML += '<div>Type your name and press Enter to register...</div>';
        } else if (document.location.pathname === '/leaderboard.html') {
            output.innerHTML += '<div>Leaderboard (First registered at top):</div>';
            leaderboard.forEach(entry => {
                output.innerHTML += `<div>${entry.token} (Registered: ${entry.username})</div>`;
            });
        }
        output.scrollTop = output.scrollHeight;
        localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
    }

    function generateToken(username) {
        return CryptoJS.SHA256(username).toString().substring(0, 16);
    }

    if (document.location.pathname === '/index.html' || document.location.pathname === '/') {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const username = input.value.trim();
                if (!username) {
                    output.innerHTML += '<div>Error: Name required.</div>';
                } else if (leaderboard.some(entry => entry.username === username)) {
                    output.innerHTML += '<div>Error: Name already registered.</div>';
                } else {
                    const token = generateToken(username);
                    leaderboard.unshift({ username, token }); // Add to top
                    updateOutput();
                    window.location.href = 'leaderboard.html';
                }
                input.value = '';
                output.scrollTop = output.scrollHeight;
            }
        });
    }

    updateOutput();
});