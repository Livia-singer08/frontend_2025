const statusFiltro = document.querySelector("#statusFiltro");
const busca = document.querySelector("#busca");
const btnFiltrar = document.querySelector("#btnBuscar");
const corpoTabela = document.querySelector("#corpoTabela");
const totaisDiv = document.querySelector("#totais"); 

const consultas = [
    {
        "id": 1,
        "paciente_nome": "Ana Costa",
        "telefone": "(11) 99999-1234",
        "medico_nome": "Dra. Camila",
        "especialidade": "Cardiologia",
        "data": "2024-09-25",
        "hora": "14:00",
        "status": "agendada"
    },
    {
        "id": 2,
        "paciente_nome": "Jose Silva",
        "telefone": "(11) 98888-5678",
        "medico_nome": "Dr. Rodrigo",
        "especialidade": "Clinico Geral",
        "data": "2024-09-26",
        "hora": "09:30",
        "status": "finalizada"
    },
    {
        "id": 3,
        "paciente_nome": "Maria Lima",
        "telefone": "(11) 97777-4321",
        "medico_nome": "Dra. Camila",
        "especialidade": "Cardiologia",
        "data": "2024-09-27",
        "hora": "10:15",
        "status": "em andamento"
    },
    {
        "id": 4,
        "paciente_nome": "Carlos Pereira",
        "telefone": "(11) 96666-1111",
        "medico_nome": "Dr. Rodrigo",
        "especialidade": "Clinico Geral",
        "data": "2024-09-28",
        "hora": "15:00",
        "status": "agendada"
    },
    {
        "id": 5,
        "paciente_nome": "Julia Souza",
        "telefone": "(11) 95555-8888",
        "medico_nome": "Dr. Bruno",
        "especialidade": "Ortopedia",
        "data": "2024-09-29",
        "hora": "13:45",
        "status": "agendada"
    }
];

function renderizarTabela(lista) {
    corpoTabela.innerHTML = "";
    lista.forEach(consulta => {
        const linha = document.createElement("tr");
        linha.innerHTML = `
            <td>${consulta.id}</td>
            <td>${consulta.paciente_nome}</td>
            <td>${consulta.telefone}</td>
            <td>${consulta.medico_nome}</td>
            <td>${consulta.especialidade}</td>
            <td>${consulta.data}</td>
            <td>${consulta.hora}</td>
            <td>${consulta.status}</td>
        `;
        corpoTabela.appendChild(linha);
    });

    renderizarTotais(lista);
}

function filtrarConsultas() {
    const statusSel = statusFiltro.value;
    const textoBusca = busca.value.toLowerCase();

    const filtradas = consultas.filter(consulta => {
        const matchStatus = (statusSel === "todos" || consulta.status === statusSel);
        const matchBusca = (
            consulta.paciente_nome.toLowerCase().includes(textoBusca) ||
            consulta.especialidade.toLowerCase().includes(textoBusca)
        );
        return matchStatus && matchBusca;
    });

    renderizarTabela(filtradas);
}

function renderizarTotais(lista) {
    const total = lista.length;

    const porStatus = {};
    const porEspecialidade = {};

    lista.forEach(c => {
        porStatus[c.status] = (porStatus[c.status] || 0) + 1;
        porEspecialidade[c.especialidade] = (porEspecialidade[c.especialidade] || 0) + 1;
    });

    totaisDiv.innerHTML = `
        <p><strong>Total de Consultas:</strong> <span>${total}</span></p>
        <p><strong>Por Status:</strong></p>
        ${Object.entries(porStatus).map(([status, qtd]) => `<p>${status}: <span>${qtd}</span></p>`).join("")}
        <p><strong>Por Especialidade:</strong></p>
        ${Object.entries(porEspecialidade).map(([esp, qtd]) => `<p>${esp}: <span>${qtd}</span></p>`).join("")}
    `;
}

renderizarTabela(consultas);

btnFiltrar.addEventListener("click", (event) => {
    event.preventDefault();
    filtrarConsultas();
});

busca.addEventListener("keyup", filtrarConsultas);
statusFiltro.addEventListener("change", filtrarConsultas);