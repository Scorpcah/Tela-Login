const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const messageContainer = document.getElementById('login-message');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        exibirMensagem('Faltam credenciais para entrar nas sombras.', 'error');
        return; 
    }

    exibirMensagem(`Acesso concedido. Bem-vindo(a), ${email}.`, 'success');
    
    emailInput.value = '';
    passwordInput.value = '';
});

function exibirMensagem(texto, tipo) {
    messageContainer.textContent = texto;
    messageContainer.className = `message-container ${tipo}`;
}