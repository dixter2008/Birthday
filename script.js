function checkPassword() {
            const name = document.getElementById('name').value;
            const message = document.getElementById('message');
        
            const correctName = 'jake' || 'Jake';    
            if (name === correctName) {
                message.style.color = 'green';
                message.textContent = 'Login successful!';
                window.location.href = 'card.html';
            } else {
                message.style.color = 'red';
                message.textContent = 'Incorrect Name. Try again.';
            }
    } 

