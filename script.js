let gastos = [];

const inputs = document.querySelectorAll("input");
const lista = document.getElementById("total-gastos");
const totalTexto = document.getElementById("total");

function acessar() {
    const descricao = inputs[0].value;
    const valor = parseFloat(inputs[1].value);
    const categoria = inputs[2].value;

    if (!descricao || !valor || !categoria) {
        alert("Preencha todos os campos!");
        return;
    }

    gastos.push({ descricao, valor, categoria });

    limparCampos();
    renderizar();
}

function limparCampos() {
    inputs[0].value = "";
    inputs[1].value = "";
    inputs[2].value = "";
}

function renderizar() {
    lista.innerHTML = "";

    gastos.forEach((gasto, index) => {
        const li = document.createElement("li");

        const classe = gasto.valor > 100 ? "alto" : "";

        li.innerHTML = `
            <span onclick="editar(${index})">
                ${gasto.descricao} (${gasto.categoria}) - 
                <span class="${classe}">R$ ${gasto.valor.toFixed(2)}</span>
            </span>
            <button class="remover" onclick="remover(${index})">X</button>
        `;

        lista.appendChild(li);
    });

    atualizarTotal();
}

function atualizarTotal() {
    const total = gastos.reduce((acc, g) => acc + g.valor, 0);
    totalTexto.textContent = `Total: R$ ${total.toFixed(2)}`;
}

function remover(index) {
    gastos.splice(index, 1);
    renderizar();
}

function editar(index) {
    const novoValor = prompt("Novo valor:", gastos[index].valor);
    if (novoValor !== null) {
        gastos[index].valor = parseFloat(novoValor);
        renderizar();
    }
}