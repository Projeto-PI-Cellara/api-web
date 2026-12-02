const MOCKADO = true;

const grafSlPorSetor = new Chart(graf_sl_por_setor.getContext('2d'), {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            {
                label: 'Soiling Loss (%)',
                data: [],
                fill: false,
                borderColor: 'rgba(30, 58, 138, 1)',
                tension: 0.1,
                pointRadius: 0
            },
            {
                label: "Limite 10%",
                data: [],
                borderColor: '#f59e0b',
                borderWidth: 2,
                pointRadius: 0
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                ticks: {
                    autoSkip: false
                }
            },
            y: {
                beginAtZero: true,
                max: 15,
                ticks: {
                    callback: function (value) {
                        return value + '%';
                    }
                }
            }
        }
    }
});

const grafUltimoSlPorSetor = new Chart(graf_ultimo_sl_por_setor.getContext('2d'), {
    type: 'bar',
    data: {
        labels: [],
        datasets: [
            {
                type: 'bar',
                label: 'Bloqueamento Atual (%)',
                data: [],
                backgroundColor: '#365ad7',
                borderRadius: 4,
                barThickness: 45
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 15,
                ticks: {
                    callback: function (value) {
                        return value + '%';
                    }
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

let slPorSetor = []
let ultimoSlPorSetor = []
let alertasPorSl = []

function obterDados() {
    if (MOCKADO) {
        buscarSlPorSetorMock()
        buscarUltimoSlPorSetorMock()

        return
    }

    fetch(`/dashboard/slPorSetor/${idEmpresa}`)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro ao buscar slPorSetor: " + resposta.status);
            }
            return resposta.json();
        })
        .then(resposta => {
            slPorSetor = resposta
        })
        .catch(erro => {
            console.error(erro.message);
            cont.innerHTML = "<p>Não foi possível carregar o slPorSetor.</p>";
        });

    fetch(`/dashboard/ultimoSlPorSetor/${idEmpresa}`)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro ao buscar ultimoSlPorSetor: " + resposta.status);
            }
            return resposta.json();
        })
        .then(resposta => {
            ultimoSlPorSetor = resposta
        })
        .catch(erro => {
            console.error(erro.message);
            cont.innerHTML = "<p>Não foi possível carregar o ultimoSlPorSetor.</p>";
        });

    fetch(`/dashboard/alertasPorSl/${idEmpresa}`)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro ao buscar alertasPorSl: " + resposta.status);
            }
            return resposta.json();
        })
        .then(resposta => {
            alertasPorSl = resposta
        })
        .catch(erro => {
            console.error(erro.message);
            cont.innerHTML = "<p>Não foi possível carregar o alertasPorSl.</p>";
        });
}

function buscarSlPorSetorMock() {
    if (slPorSetor.length == 0) {
        slPorSetor = slPorSetorMock
        return
    }

    const ultimo = slPorSetorMock[0];

    const proximaData = new Date(ultimo.dthr_registro);
    proximaData.setUTCDate(proximaData.getUTCDate() + 1);

    let proximoValor = Number((ultimo.valor + 0.52).toFixed(2))
    if (proximoValor > 12.12) proximoValor = 1.2;

    slPorSetorMock.unshift({
        dthr_registro: proximaData.toISOString(),
        valor: proximoValor
    });
    slPorSetorMock.pop();
}

function plotarSlPorSetor() {
    const labels = [];
    const slData = [];
    const limiteData = [];

    for (let i = slPorSetor.length - 1; i >= 0; i--) {
        const soilingLoss = slPorSetorMock[i];

        labels.push(labelMesData(new Date(soilingLoss.dthr_registro)));
        slData.push(soilingLoss.valor);
        limiteData.push(10)
    }

    grafSlPorSetor.data.labels = labels
    grafSlPorSetor.data.datasets[0].data = slData
    grafSlPorSetor.data.datasets[1].data = limiteData

    grafSlPorSetor.update()
}

function buscarUltimoSlPorSetorMock() {
    if (ultimoSlPorSetor.length == 0) {
        ultimoSlPorSetor = ultimoSlPorSetorMock
        alertasPorSl = alertasPorSlMock
        return
    }

    for (let i = 0; i < ultimoSlPorSetorMock.length; i++) {
        const slPorSetor = ultimoSlPorSetorMock[i];

        let proximoValor = Number((slPorSetor.valor + 0.1 + Math.random() * 0.3).toFixed(2));

        let tipoAlerta
        if (proximoValor >= 10) {
            tipoAlerta = "crítico"
        } else if (proximoValor >= 5) {
            tipoAlerta = "atenção"
        }

        if (tipoAlerta) {
            alertasPorSl.push({
                setor_id: slPorSetor.setor_id,
                setor_nome: slPorSetor.setor_nome,
                tipo: tipoAlerta,
                soiling_loss: slPorSetor.valor
            })
        }

        if (proximoValor > 14.8) proximoValor = 1.2;

        slPorSetor.valor = proximoValor;
    }
}

function plotarUltimoSlPorSetor() {
    const labels = [];
    const data = [];
    const backgroundColor = [];

    for (let i = 0; i < ultimoSlPorSetor.length; i++) {
        const soilingLoss = ultimoSlPorSetor[i];

        labels.push(soilingLoss.setor_nome);
        data.push(soilingLoss.valor);

        if (soilingLoss.valor > 10) {
            backgroundColor.push('#f59e0b');
        } else {
            backgroundColor.push('#365ad7');
        }
    }

    grafUltimoSlPorSetor.data.labels = labels
    grafUltimoSlPorSetor.data.datasets[0].data = data
    grafUltimoSlPorSetor.data.datasets[0].backgroundColor = backgroundColor

    grafUltimoSlPorSetor.update();
}

function plotarAlertasPorSetor() {
    const tiposAlerta = {
        "crítico": {
            classe: "alerta_critico",
            imagem: "assets/icons/error.png",
            mensagem: "Limpeza urgente no setor"
        },
        "atenção": {
            classe: "alerta_atencao",
            imagem: "assets/icons/warning.png",
            mensagem: "Sujeira acumulada no setor"
        }
    };

    let divAlerta = "";
    for (let i = 0; i < alertasPorSl.length; i++) {
        const setor = alertasPorSl[i].setor_nome
        const soiling_loss = alertasPorSl[i].soiling_loss
        const tipoAlerta = alertasPorSl[i].tipo
        const alerta = tiposAlerta[tipoAlerta]

        divAlerta = `
            <div class="alerta ${alerta.classe}">
                <img src="${alerta.imagem}" alt="${tipoAlerta}">
                <div>
                    <strong>${tipoAlerta.toUpperCase()}</strong><br>
                    ${alerta.mensagem} <strong>${setor}</strong> (${soiling_loss}%).
                </div>
            </div>` + divAlerta;
    }

    alertas.innerHTML = divAlerta || "<p>Nenhum alerta no momento.</p>";
}



function atualizarDashboard() {
    obterDados()
    plotarSlPorSetor()
    plotarUltimoSlPorSetor()
    plotarAlertasPorSetor()

    setTimeout(() => atualizarDashboard(), 2000)
}

atualizarDashboard()