/*
* auth.js
* Gerenciamento simples de autenticação - Help Desk Escolar
*/

const CHAVE_SESSAO = "usuario_logado";

// Usuário padrão para validação do projeto
const USUARIO_PADRAO = {
    email: "admin@escola.com",
    senha: "1234",
    nome: "Suporte Técnico"
};

// Lógica do formulário de login (quando estiver na tela login.html)
const formLogin = document.getElementById("form-login");

if (formLogin) {
    formLogin.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const emailDigitado = document.getElementById("email").value.trim();
        const senhaDigitada = document.getElementById("senha").value.trim();
        const msgErro = document.getElementById("erro-login");

        if (emailDigitado === USUARIO_PADRAO.email && senhaDigitada === USUARIO_PADRAO.senha) {
            localStorage.setItem(CHAVE_SESSAO, JSON.stringify({
                email: USUARIO_PADRAO.email,
                nome: USUARIO_PADRAO.nome
            }));
            window.location.href = "index.html";
        } else {
            msgErro.textContent = "E-mail ou senha incorretos.";
            msgErro.hidden = false;
        }
    });
}

// Função para verificar se está logado (usada nas outras páginas)
function verificarAutenticacao() {
    const sessao = localStorage.getItem(CHAVE_SESSAO);
    if (!sessao) {
        window.location.href = "login.html";
    }
}

// Função para sair da conta (Logout)
function fazerLogout() {
    localStorage.removeItem(CHAVE_SESSAO);
    window.location.href = "login.html";
}