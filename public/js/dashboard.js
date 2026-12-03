const MOCKADO = false;

const selSetor = document.getElementById("sel_setor")
const LIMITE = 10

let setoresUsuario = JSON.parse(sessionStorage.getItem("SETORES"));
if (MOCKADO) {
    setoresUsuario = setoresUsuarioMock
}

let setorId
let slPorSetor = []
let ultimosSl = []
let alertas = []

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
            }
        ]
    },
    options: {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
            legend: {
                display: false
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { autoSkip: false, minRotation: 0, maxRotation: 0 }
            },
            y: {
                beginAtZero: true,
                max: 15,
                ticks: {
                    callback: function (value) {
                        return value + '%';
                    },
                    maxRotation: 0,
                    minRotation: 0,
                    maxTicksLimit: 12
                }
            }
        }
    },
    plugins: [
        {
            id: 'fundoZonas',

            // fundo colorido (desenhado antes do gráfico)
            beforeDraw(chart) {
                const { ctx, chartArea, scales } = chart;
                const yLimite = scales.y.getPixelForValue(10);
                const largura = chartArea.right - chartArea.left;

                ctx.save();
                ctx.fillStyle = '#fff4cf';
                ctx.fillRect(chartArea.left, chartArea.top, largura, yLimite - chartArea.top);
                ctx.fillStyle = '#eeefff';
                ctx.fillRect(chartArea.left, yLimite, largura, chartArea.bottom - yLimite);
                ctx.restore();
            },

            // linha do limite (desenhada depois, por cima do fundo e da curva)
            afterDatasetsDraw(chart) {
                const { ctx, chartArea, scales } = chart;
                const yLimite = scales.y.getPixelForValue(10);

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(chartArea.left, yLimite);
                ctx.lineTo(chartArea.right, yLimite);
                ctx.lineWidth = 2;
                ctx.strokeStyle = '#f59e0b';
                ctx.setLineDash([6, 4]); // tracejada; remova esta linha para sólida
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.fillStyle = '#b45309';
                ctx.font = '12px Poppins, sans-serif';
                ctx.textAlign = 'right';
                ctx.fillText('Limpeza urgente', chartArea.right - 6, yLimite - 50);
                ctx.restore();
            }
        }
    ]
});

const grafultimosSl = new Chart(graf_ultimo_sl_por_setor.getContext('2d'), {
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
                barThickness: 80
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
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
    },
    plugins: [
        {
            id: 'fundoZonas',

            // fundo colorido (desenhado antes do gráfico)
            beforeDraw(chart) {
                const { ctx, chartArea, scales } = chart;
                const yLimite = scales.y.getPixelForValue(10);
                const largura = chartArea.right - chartArea.left;

                ctx.save();
                ctx.fillStyle = '#fff4cf';
                ctx.fillRect(chartArea.left, chartArea.top, largura, yLimite - chartArea.top);
                ctx.fillStyle = '#eeefff';
                ctx.fillRect(chartArea.left, yLimite, largura, chartArea.bottom - yLimite);
                ctx.restore();
            },

            // linha do limite (desenhada depois, por cima do fundo e da curva)
            afterDatasetsDraw(chart) {
                const { ctx, chartArea, scales } = chart;
                const yLimite = scales.y.getPixelForValue(10);

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(chartArea.left, yLimite);
                ctx.lineTo(chartArea.right, yLimite);
                ctx.lineWidth = 2;
                ctx.strokeStyle = '#f59e0b';
                ctx.setLineDash([6, 4]); // tracejada; remova esta linha para sólida
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.fillStyle = '#b45309';
                ctx.font = '12px Poppins, sans-serif';
                ctx.textAlign = 'right';
                ctx.fillText('Limpeza urgente', chartArea.right - 6, yLimite - 50);
                ctx.restore();
            }
        }
    ]
});

function buscarSetores() {
    for (let i = 0; i < setoresUsuario.length; i++) {
        const setor = setoresUsuario[i];
        selSetor.innerHTML += `<option value="${setor.id}">Setor ${setor.nome}</option>`;
    }

    setorId = selSetor.value
}

function obterDados() {
    if (MOCKADO) {
        atualizarSlPorSetorMock()
        atualizarultimosSlMock()
    } else {
        listarSlPorSetor()
        listarUltimosSl()
        listarAlertas()
    }
}

function buscarSlPorSetor() {
    const kpiSoilingAtual = document.getElementById("kpi_soiling_atual");
    const kpiSoilingPassado = document.getElementById("kpi_soiling_passado");

    fetch(`/dashboard/kpi-bloqueamento/${setorId}`)
        .then((res) => {
            if (res.ok) {
                return res.json().then((json) => {
                    const soilingAtual = json[0][0].sl_atual;
                    const soilingPassado = json[0][0].sl_passado;

                    if (soilingPassado === null || soilingPassado === 0) {
                        kpiSoilingPassado.innerHTML = "--";
                    }
                    if (soilingAtual === null || soilingAtual === 0) {
                        kpiSoilingAtual.innerHTML = "--";
                    }
                    kpiSoilingPassado.innerHTML = `${soilingPassado}%`;
                    kpiSoilingAtual.innerHTML = `${soilingAtual}%`;
                });
            } else {
                return res.json().then((json) => {
                    console.log(json);
                });
            }
        })
        .catch((error) => {
            console.log(error);
        });
}

function buscarPotenciaDesperdicada() {
    const PR = 0.8

    fetch(`/dashboard/kpi-potencia/${setorId}`)
        .then((res) => {
            if (res.ok) {
                res.json().then((resultado) => {
                    let irrControle = 0;
                    let irrSujeira = 0;

                    for (let i = 0; i < resultado.length; i++) {
                        if (resultado[i].tipo_sensor == "controle") {
                            irrControle = resultado[i].irradiancia;
                        } else if (resultado[i].tipo_sensor == "sujeira") {
                            irrSujeira = resultado[i].irradiancia;
                        }
                    }

                    const potenciaPlaca = resultado[0].potencia_placa;

                    const esperada = (irrControle / 1000) * potenciaPlaca * PR;
                    const real = (irrSujeira / 1000) * potenciaPlaca * PR;
                    const diferencaPotencia = esperada - real
                    const percentual = ((esperada - real) / esperada) * 100;

                    potencia_esperada.innerHTML = `${esperada.toFixed(0)} W`;
                    potencia_real.innerHTML = `${real.toFixed(0)} W`;
                    diferenca_potencia.innerHTML = `${diferencaPotencia.toFixed(0)} W`
                    texto_percentual.innerHTML = `${percentual.toFixed(0)}%`;
                });
            }
        })
        .catch((erro) => {
            console.log(erro);
        });
}

function buscarDiasLimpeza() {
    fetch(`/dashboard/kpi-dias-limpeza/${setorId}`)
        .then(res => {
            if (res.ok) {
                res.json().then(resultado => {
                    console.log("Dados recebidos:", resultado);

                    const todosSl = resultado
                    
                    let dthrLimpeza = ""
                    const variacoesSl = []
                    for (let i = 0; i < todosSl.length; i++) {
                        if (i == 0) {
                            continue
                        }

                        const variacaoAtual = Number((todosSl[i - 1].sl - todosSl[i].sl).toFixed(2))
                        console.log(variacaoAtual)

                        if (variacaoAtual >= 0) {
                            variacoesSl.push(variacaoAtual)
                        } else {
                            dthrLimpeza = todosSl[i - 1].dthr_registro
                            break
                        }
                    }
                    if(dthrLimpeza == ""){
                        dthrLimpeza = todosSl[todosSl.length - 1].dthr_registro
                    }

                    const diasPassados = variacoesSl.length

                    if (diasPassados < 1) {
                        dias_limpeza.innerHTML = "--"
                        return
                    }

                    let taxaPorDia = 0
                    for (let i = 0; i < diasPassados; i++) {
                        taxaPorDia += variacoesSl[i] / diasPassados
                    }

                    let diasRestantes = (LIMITE - todosSl[0].sl) / taxaPorDia
                    if (diasRestantes < 0) {
                        diasRestantes = 0
                    }

                    const partesDataLimpeza = dthrLimpeza.substring(0, 10).split("-")
                    const dataLimpeza = partesDataLimpeza[2] + "/" + partesDataLimpeza[1] + "/" + partesDataLimpeza[0]
                    dias_limpeza.innerHTML = Math.round(diasRestantes) + " dias"
                    texto_ultima_limpeza.innerHTML = `Calculada desde a última limpeza (${dataLimpeza})`
                })
            }
        })
        .catch(erro => console.log(erro))
}

function listarSlPorSetor() {
    fetch(`/dashboard/listaSlPorSetor/${setorId}`)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro ao buscar slPorSetor: " + resposta.status);
            }
            return resposta.json();
        })
        .then(resposta => {
            slPorSetor = resposta[0] // Procedure, que retorna um vetor de vetores
            plotarSlPorSetor()
        })
        .catch(erro => {
            console.error(erro.message);
        });
}

function listarUltimosSl() {
    fetch(`/dashboard/listaUltimosSl`)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro ao buscar ultimosSl: " + resposta.status);
            }
            return resposta.json();
        })
        .then(resposta => {
            ultimosSl = resposta
        })
        .catch(erro => {
            console.error(erro.message);
        });
}

function listarAlertas() {
    fetch(`/dashboard/listaAlertas`)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro ao buscar alertas: " + resposta.status);
            }
            return resposta.json();
        })
        .then(resposta => {
            alertas = resposta
            console.log("resposta:" + resposta)
        })
        .catch(erro => {
            console.error(erro.message);
        });
}

function plotarSlPorSetor() {
    const labels = [];
    const slData = [];

    for (let i = slPorSetor.length - 1; i >= 0; i--) {
        const soilingLoss = slPorSetor[i];

        labels.push(labelMesData(new Date(soilingLoss.dthr_registro)));
        slData.push(soilingLoss.valor);
    }

    grafSlPorSetor.data.labels = labels
    grafSlPorSetor.data.datasets[0].data = slData

    grafSlPorSetor.update()
}

function plotarultimosSl() {
    const labels = [];
    const data = [];
    const backgroundColor = [];

    for (let i = 0; i < ultimosSl.length; i++) {
        const soilingLoss = ultimosSl[i];

        labels.push(soilingLoss.setor_nome);
        data.push(soilingLoss.valor);

        if (soilingLoss.valor > 10) {
            backgroundColor.push('#f59e0b');
        } else {
            backgroundColor.push('#365ad7');
        }
    }

    grafultimosSl.data.labels = labels
    grafultimosSl.data.datasets[0].data = data
    grafultimosSl.data.datasets[0].backgroundColor = backgroundColor

    grafultimosSl.update();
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
    for (let i = 0; i < alertas.length; i++) {
        const alertaPorSl = alertas[i]
        const tipoAlerta = alertas[i].tipo
        const alerta = tiposAlerta[tipoAlerta]

        divAlerta = `
            <div class="alerta ${alerta.classe}">
                <img src="${alerta.imagem}" alt="${tipoAlerta}">
                <div>
                    <strong>${tipoAlerta.toUpperCase()}</strong> ${alertaPorSl.dthr_registro}<br>
                    ${alerta.mensagem} <strong>${alertaPorSl.setor_nome}</strong> (${alertaPorSl.soiling_loss}%).
                </div>
            </div>` + divAlerta;
    }

    div_alertas.innerHTML = divAlerta || "<p>Nenhum alerta no momento.</p>";
}

function atualizarDashboard() {
    setorId = selSetor.value

    obterDados()
    buscarSlPorSetor()
    buscarPotenciaDesperdicada()
    buscarDiasLimpeza()
    plotarSlPorSetor()
    plotarultimosSl()
    plotarAlertasPorSetor()

    setTimeout(() => atualizarDashboard(), 4000)
}

// FLUXO

selSetor.addEventListener("change", atualizarDashboard);
buscarSetores()
atualizarDashboard()