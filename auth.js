const CHAVE_SESSAO = "usuario_logado";
const USUARIO_PADRAO = {
    email: "admin@escola.com",
    senha: "1234",
    nome: "Gestão Escolar",
};

const formLogin = document.getElementById("form-login");
if (formLogin) {
    formLogin.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const emailDigitado = document.getElementById("email").value.trim();
        const senhaDigitada = document.getElementById("senha").value.trim();
        const msgErro = document.getElementById("erro-login");

        if (emailDigitado === USUARIO_PADRAO.email && senhaDigitada === USUARIO_PADRAO.senha) {
            localStorage.setItem(CHAVE_SESSAO, JSON.stringify(USUARIO_PADRAO));
            window.location.href = "index.html";
        } else {
            msgErro.textContent = "E-mail ou senha incorretos.";
            msgErro.hidden = false;
        }
    });
}

function verificarAutenticacao() {
    if (!localStorage.getItem(CHAVE_SESSAO)) {
        window.location.href = "login.html";
    }
}

function fazerLogout() {
    localStorage.removeItem(CHAVE_SESSAO);
    window.location.href = "login.html";
}

// Registo do Service Worker para permitir instalar o app em qualquer tela
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}