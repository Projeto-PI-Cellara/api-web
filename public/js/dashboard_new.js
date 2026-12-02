const USAR_MOCK = true;

// function obterDados() {
//     // Alertas
//     fetch("/setores")
//         .then(resposta => {
//             if (!resposta.ok) {
//                 throw new Error("Erro ao buscar setores: " + resposta.status);
//             }
//             return resposta.json();
//         })
//         .then(resposta => {
//             renderizarAlerta(resposta)
//         })
//         .catch(erro => {
//             console.error(erro.message);
//             cont.innerHTML = "<p>Não foi possível carregar os alertas.</p>";
//         });
// }

let grafSlPorSetor
function plotarSlPorSetor() {
    const labels = [];
    const data = [];

    for (let i = slPorSetorMock.length - 1; i >= 0; i--) {
        const soilingLoss = slPorSetorMock[i];

        const dthrRegistro = new Date(soilingLoss.dthr_registro)

        const label = labelMesData(dthrRegistro)

        labels.push(label);
        data.push(soilingLoss.valor);
    }

    grafSlPorSetor = new Chart(graf_sl_por_setor.getContext('2d'), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Soiling Loss (%)',
                    data: data,
                    fill: false,
                    borderColor: 'rgba(30, 58, 138, 1)',
                    tension: 0.1,
                    pointRadius: 0
                },
                {
                    label: "Limite 10%",
                    data: labels.map(() => 10),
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

    atualizarSlPorSetor(slPorSetorMock)
}

let graficoBarras
function plotarUltimoSlPorSetor() {
    const labels = [];
    const data = [];
    const backgroundColor = [];

    for (let i = 0; i < ultimoSlPorSetorMock.length; i++) {
        const soilingLoss = ultimoSlPorSetorMock[i];

        labels.push(soilingLoss.setor_nome);
        data.push(soilingLoss.valor);

        if (soilingLoss.valor > 10) {
            backgroundColor.push('rgba(239, 68, 68, 0.9)');
        } else {
            backgroundColor.push('rgba(54, 90, 215, 0.85)');
        }
    }

    graficoBarras = new Chart(graf_ultimo_sl_por_setor.getContext('2d'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    type: 'bar',
                    label: 'Bloqueamento Atual (%)',
                    data: data,
                    backgroundColor: backgroundColor,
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
}

function plotarAlertasPorSetor() {
    const classificacao = [
        {
            nivel: "crítico",
            limite: 10,
            classe: "critico",
            imagem: "./assets/icons/Ícone Circular de Cancelar Rosa.png",
            mensagem: "Limpeza urgente no"
        },
        {
            nivel: "atenção",
            limite: 5,
            classe: "atencao",
            imagem: "./assets/icons/icone-alerta.png",
            mensagem: "Sujeira acumulada no"
        }
    ];

    let divAlerta = "";
    for (let i = 0; i < alertaPorSl.length; i++) {
        const soilingLoss = alertaPorSl[i];
        const alerta = soilingLoss.alerta;

        let alertaClassificado
        for (let i = 0; i < classificacao.length; i++) {
            if (alerta == classificacao[i].nivel) {
                alertaClassificado = classificacao[i];
            }
        }

        divAlerta += `
                <div class="alerta ${alertaClassificado.classe}">
                    <img src="${alertaClassificado.imagem}" alt="${alertaClassificado.alerta}">
                    <div>
                        <strong>${alertaClassificado.nivel.toUpperCase()}</strong><br>
                        ${alertaClassificado.mensagem} <strong>setor ${soilingLoss.setor_nome}.</strong>
                    </div>
                </div>
                `;
    }

    alertas.innerHTML = divAlerta || "<p>Nenhum alerta no momento.</p>";
}

plotarSlPorSetor()
plotarUltimoSlPorSetor()
plotarAlertasPorSetor()

// Mocka o dat-acqu-ino <----------- remova depois da integração com o banco!
function gerarProximoRegistroMock() {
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

    return [...slPorSetorMock]
}

// Essa função praticamente já tem um fetch feito! Basta descomentar as linhas e remover a linha que mocka o fetch!
function atualizarSlPorSetor(slAntigos) {
    // fetch(`/soilingLoss/listar/slPorSetor`, { cache: 'no-store' }).then(function (response) {
    //     if (response.ok) {
    //         response.json().then(function (slNovos) {
    const slNovos = gerarProximoRegistroMock(); // Mocka o fetch <----------- remova depois da integração com o banco!

    const novoSl = slNovos[0];
    const ultimoSl = slAntigos[0];

    console.log(novoSl)
    console.log(ultimoSl)

    // Compara se o último dado do fetch é igual ao último registro do gráfico
    if (novoSl.dthr_registro != ultimoSl.dthr_registro) {
        const labels = grafSlPorSetor.data.labels;
        const data = grafSlPorSetor.data.datasets[0].data;

        const dthrRegistro = new Date(novoSl.dthr_registro)

        labels.shift();
        labels.push(labelMesData(dthrRegistro));

        data.shift();
        data.push(novoSl.valor);

        grafSlPorSetor.update();
    }
    //      });
    //     }

    setTimeout(() => atualizarSlPorSetor(slNovos), 2000);
    // })
    //     .catch(function (error) {
    //         console.error(`Erro na obtenção dos dados p/ gráfico: ${error.message}`);
    //     });
}