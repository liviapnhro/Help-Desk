/*
* chamados.js
* Camada de interface - tela de listagem (chamados.html)
*/

const containerLista = document.getElementById("lista-chamados");
const mensagemVazia = document.getElementById("mensagem-vazia");
const filtroStatus = document.getElementById("filtro-status");

const STATUS_DISPONIVEIS = ["Aberto", "Em andamento", "Resolvido"];

document.addEventListener("DOMContentLoaded", renderizarLista);
filtroStatus.addEventListener("change", renderizarLista);

function renderizarLista() {
    const statusSelecionado = filtroStatus.value;
    const chamados = filtrarPorStatus(statusSelecionado);

    containerLista.innerHTML = "";

    if (chamados.length === 0) {
        mensagemVazia.hidden = false;
        mensagemVazia.textContent = "Nenhum chamado encontrado.";
        return;
    }
    mensagemVazia.hidden = true;

    const chamadosOrdenados = [...chamados].reverse();

    chamadosOrdenados.forEach((chamado) => {
        containerLista.appendChild(criarCartaoChamado(chamado));
    });
}

function criarCartaoChamado(chamado) {
    const cartao = document.createElement("article");
    cartao.className = "cartao-chamado";

    const dataFormatada = formatarData(chamado.dataCriacao);
    const classePrioridade = "prioridade " + chamado.prioridade.toLowerCase();

    cartao.innerHTML = `
        <div class="cartao-chamado-topo">
            <span class="numero-chamado">#${chamado.id}</span>
            <span class="badge-prioridade ${classePrioridade}">${chamado.prioridade}</span>
        </div>

        <h2 class="titulo-chamado">${chamado.categoria}</h2>
        <p class="descricao-chamado">${chamado.descricao}</p>

        <div class="detalhes-chamado">
            <span><strong>Solicitante:</strong> ${chamado.nome}</span>
            <span><strong>Setor:</strong> ${chamado.setor}</span>
            <span><strong>Aberto em:</strong> ${dataFormatada}</span>
        </div>
    
        <div class="acoes-chamado">
            <div class="grupo-botoes-acao">
                <button class="botao-editar" data-id="${chamado.id}">Editar</button>
                <button class="botao-excluir" data-id="${chamado.id}">Excluir</button>
            </div>
            
            <div style="display: flex; align-items: center; gap: 8px;">
                <label class="rotulo-status" for="status-${chamado.id}" style="margin: 0; font-size: 13px;">Status:</label>
                <select class="select-status" id="status-${chamado.id}" data-id="${chamado.id}">
                    ${STATUS_DISPONIVEIS.map(
                        (status) => `<option value="${status}" ${status.toLowerCase() === chamado.status.toLowerCase() ? "selected" : ""}>${status}</option>`
                    ).join("")} 
                </select>
            </div>
        </div>
    `;

    // Evento de mudar status
    const seletorStatus = cartao.querySelector(".select-status");
    seletorStatus.addEventListener("change", aoMudarStatus);

    // Evento do botão excluir (Abre caixa inline de confirmação)
    const botaoExcluir = cartao.querySelector(".botao-excluir");
    botaoExcluir.addEventListener("click", () => mostrarConfirmacaoExclusao(cartao, chamado));

    // Evento do botão editar (Abre formulário inline no próprio cartão)
    const botaoEditar = cartao.querySelector(".botao-editar");
    botaoEditar.addEventListener("click", () => iniciarEdicaoInline(cartao, chamado));

    return cartao;
}

function mostrarConfirmacaoExclusao(cartao, chamado) {
    // Evita duplicar se já estiver aberto
    if (cartao.querySelector(".confirmacao-exclusao")) return;

    const divConfirmacao = document.createElement("div");
    divConfirmacao.className = "confirmacao-exclusao";
    divConfirmacao.innerHTML = `
        <span>Excluir chamado #${chamado.id}?</span>
        <div class="grupo-botoes-confirma">
            <button class="botao-sim-excluir">Sim, excluir</button>
            <button class="botao-nao-excluir">Cancelar</button>
        </div>
    `;

    divConfirmacao.querySelector(".botao-sim-excluir").addEventListener("click", () => {
        const sucesso = removerChamado(chamado.id);
        if (sucesso) {
            renderizarLista();
        } else {
            alert("Não foi possível excluir o chamado.");
        }
    });

    divConfirmacao.querySelector(".botao-nao-excluir").addEventListener("click", () => {
        divConfirmacao.remove();
    });

    cartao.appendChild(divConfirmacao);
}

function iniciarEdicaoInline(cartao, chamado) {
    cartao.classList.add("modo-edicao");

    cartao.innerHTML = `
        <div class="cartao-chamado-topo">
            <span class="numero-chamado">Editando #${chamado.id}</span>
        </div>

        <div class="campo" style="margin-bottom: 12px;">
            <label>Editar Descrição</label>
            <textarea id="input-edit-desc-${chamado.id}" rows="3">${chamado.descricao}</textarea>
        </div>

        <div class="campo" style="margin-bottom: 16px;">
            <label>Editar Prioridade</label>
            <select id="input-edit-prio-${chamado.id}">
                <option value="Baixa" ${chamado.prioridade === "Baixa" ? "selected" : ""}>Baixa</option>
                <option value="Média" ${chamado.prioridade === "Média" ? "selected" : ""}>Média</option>
                <option value="Alta" ${chamado.prioridade === "Alta" ? "selected" : ""}>Alta</option>
            </select>
        </div>

        <div style="display: flex; gap: 8px; justify-content: flex-end;">
            <button class="botao-nao-excluir" id="btn-canc-edicao-${chamado.id}">Cancelar</button>
            <button class="botao-principal" id="btn-salv-edicao-${chamado.id}" style="width: auto; padding: 6px 16px; margin: 0;">Salvar Alterações</button>
        </div>
    `;

    document.getElementById(`btn-canc-edicao-${chamado.id}`).addEventListener("click", () => {
        renderizarLista();
    });

    document.getElementById(`btn-salv-edicao-${chamado.id}`).addEventListener("click", () => {
        const novaDescricao = document.getElementById(`input-edit-desc-${chamado.id}`).value.trim();
        const novaPrioridade = document.getElementById(`input-edit-prio-${chamado.id}`).value;

        if (!novaDescricao) {
            alert("A descrição não pode ficar vazia.");
            return;
        }

        const sucesso = atualizarChamado(chamado.id, novaDescricao, novaPrioridade);
        if (sucesso) {
            renderizarLista();
        } else {
            alert("Não foi possível atualizar o chamado.");
        }
    });
}

function aoMudarStatus(evento) {
    const id = Number(evento.target.dataset.id);
    const novoStatus = evento.target.value;

    const sucesso = atualizarStatus(id, novoStatus);
    if (!sucesso) {
        alert("Não foi possível atualizar o status desse chamado.");
        return;
    }
    renderizarLista();
}

function formatarData(dataIso) {
    if (!dataIso) return "--/--/---- --:--";
    const data = new Date(dataIso);
    const dia = String(data.getDate()).padStart(2, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const ano = data.getFullYear();
    const horas = String(data.getHours()).padStart(2, "0");
    const minutos = String(data.getMinutes()).padStart(2, "0");
    return `${dia}/${mes}/${ano} ${horas}:${minutos}`;
}