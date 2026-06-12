const API = "http://localhost:3000";

let quartos = [];
let reservas = [];

const reservasContainer = document.getElementById("reservasContainer");

const formQuarto = document.getElementById("formQuarto");
const formCad = document.getElementById("formCad");


formQuarto.addEventListener("submit", (e) => {
    e.preventDefault();

    const numero = document.getElementById("numeroQuarto").value;
    const tipo = document.getElementById("tipoQuarto").value;

    const quarto = {
        id: Date.now(),
        numero,
        tipo,
    };

    quartos.push(quarto);

    atualizarSelects();

    alert("Quarto cadastrado com sucesso!");

    formQuarto.reset();
    cadastroQuarto.classList.add("oculto");
});

function atualizarSelects() {

    const selectCadastro = document.getElementById("quartoId");
    const selectEdicao = document.getElementById("quartoIdEdit");

    selectCadastro.innerHTML = "";
    selectEdicao.innerHTML = "";

    quartos.forEach(quarto => {

        const option1 = document.createElement("option");
        option1.value = quarto.id;
        option1.textContent = `Quarto ${quarto.numero} - ${quarto.tipo}`;

        const option2 = option1.cloneNode(true);

        selectCadastro.appendChild(option1);
        selectEdicao.appendChild(option2);
    });
}

formCad.addEventListener("submit", (e) => {

    e.preventDefault();

    const hospede = document.getElementById("hospede").value;
    const dataEntrada = document.getElementById("dataEntrada").value;
    const dataSaida = document.getElementById("dataSaida").value;
    const quartoId = document.getElementById("quartoId").value;

    const quarto = quartos.find(q => q.id == quartoId);

    const reserva = {
        id: Date.now(),
        hospede,
        dataEntrada,
        dataSaida,
        quarto
    };

    reservas.push(reserva);

    renderizarReservas();

    alert("Reserva cadastrada com sucesso!");

    formCad.reset();
    cadastro.classList.add("oculto");
});

function renderizarReservas() {

    reservasContainer.innerHTML = "";

    reservas.forEach(reserva => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${reserva.hospede}</h3>

            <p><b>Entrada:</b> ${reserva.dataEntrada}</p>

            <p><b>Saída:</b> ${reserva.dataSaida}</p>

            <p><b>Quarto:</b> ${reserva.quarto.numero}</p>

            <p><b>Tipo:</b> ${reserva.quarto.tipo}</p>

            <button onclick="excluirReserva(${reserva.id})">
                🗑️ Excluir
            </button>
        `;

        reservasContainer.appendChild(card);
    });
}

function salvarEdicao() {
    alert("Função de edição ainda não implementada.");
}

function excluirReserva(id) {

    const confirmar = confirm("Deseja excluir esta reserva?");

    if (!confirmar) {
        return;
    }

    reservas = reservas.filter(reserva => reserva.id !== id);

    renderizarReservas();

    alert("Reserva excluída com sucesso!");
}
