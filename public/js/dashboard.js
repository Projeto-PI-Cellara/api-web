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

function formatarData(data) {
    const partes = data.substring(0, 10).split("-")
    return partes[2] + "/" + partes[1] + "/" + partes[0]
}

function atualizarRelogio() {
    const agora = new Date()
    data_dashboard.innerHTML = agora.toLocaleDateString("pt-BR")
    hora_dashboard.innerHTML = agora.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    })
}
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

function buscarSlPorSetor() {
    const kpiSoilingAtual = document.getElementById("kpi_soiling_atual");
    const kpiSoilingPassado = document.getElementById("kpi_soiling_passado");

    fetch(`/dashboard/kpi-bloqueamento/${setorId}`)
        .then((res) => {
            if (res.ok) {
                return res.json().then((json) => {
                    const soilingAtual = json[0][0].sl_atual;
                    const soilingPassado = json[0][0].sl_passado;

                    kpiSoilingAtual.innerHTML = `${soilingAtual}%`;
                    if (soilingAtual === null || soilingAtual === 0) {
                        kpiSoilingAtual.innerHTML = "-";
                    }

                    kpiSoilingPassado.innerHTML = `${soilingPassado}%`;
                    if (soilingPassado === null || soilingPassado === 0) {
                        kpiSoilingPassado.innerHTML = "-";
                    }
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

                    let diferencaPotencia = esperada - real
                    if (diferencaPotencia < 0) {
                        diferencaPotencia = 0
                    }

                    const percentual = (diferencaPotencia / esperada) * 100;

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
                    if (dthrLimpeza == "") {
                        dthrLimpeza = todosSl[todosSl.length - 1].dthr_registro
                    }

                    const diasPassados = variacoesSl.length

                    if (diasPassados < 1) {
                        dias_limpeza.innerHTML = `Aguardando novos dados`
                        return
                    }

                    let taxaPorDia = 0.1
                    for (let i = 0; i < diasPassados; i++) {
                        taxaPorDia += variacoesSl[i] / diasPassados
                    }

                    let diasRestantes = (LIMITE - todosSl[0].sl) / taxaPorDia

                    const dataLimpeza = formatarData(dthrLimpeza)

                    dias_limpeza.innerHTML = Math.round(diasRestantes) + " dias"
                    if (diasRestantes <= 0) {
                        dias_limpeza.innerHTML = `Agora`
                    } else if (diasRestantes >= 9999) {
                        dias_limpeza.innerHTML = `Aguardando novos dados`
                    }
                    texto_ultima_limpeza.innerHTML = `Calculado desde a última limpeza (${dataLimpeza})`
                })
            }
        })
        .catch(erro => console.log(erro))
}

function registrarAlerta(tipoAlertaId, sl) {
    if (!MOCKADO) {
        fetch(`/dashboard/registrarAlerta/${sl.setor_id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                tipoAlertaId: tipoAlertaId
            }),
        })
            .then((resposta) => {
                if (!resposta.ok) {
                    return resposta.json().then((json) => alertMessage("error", json.mensagem));
                }
                listarAlertas();
            })
            .catch((error) => {
                console.log(error);
                alertMessage("error", error);
            });
    }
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
        .then(respostaUltimosSl => {
            if (!respostaUltimosSl.ok) {
                throw new Error("Erro ao buscar ultimosSl: " + respostaUltimosSl.status);
            }
            return respostaUltimosSl.json();
        })
        .then(respostaUltimosSl => {
            ultimosSl = respostaUltimosSl
            plotarUltimosSl()

            for (let i = 0; i < setoresUsuario.length; i++) {
                const sl = respostaUltimosSl[i]

                let idTipoAlerta = 0
                if (sl.valor >= 10) {
                    idTipoAlerta = 2
                } else if (sl.valor >= 5) {
                    idTipoAlerta = 1
                } else {
                    continue
                }

                console.log("---------------------------")
                console.log(idTipoAlerta + "; " + sl)
                registrarAlerta(idTipoAlerta, sl)
            }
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
            plotarAlertasPorSetor()
        })
        .catch(erro => {
            console.error(erro.message);
        });
}

function plotarSlPorSetor() {
    const labels = [];
    const slData = [];

    for (let i = slPorSetor.length - 1; i >= 0; i--) {
        const sl = slPorSetor[i];

        labels.push(labelMesData(new Date(sl.dthr_registro)));
        slData.push(sl.valor);
    }

    grafSlPorSetor.data.labels = labels
    grafSlPorSetor.data.datasets[0].data = slData

    grafSlPorSetor.update()
}

function plotarUltimosSl() {
    const labels = [];
    const data = [];
    const backgroundColor = [];

    for (let i = 0; i < ultimosSl.length; i++) {
        const sl = ultimosSl[i];

        labels.push(sl.setor_nome);
        data.push(sl.valor);

        if (sl.valor >= 10) {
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
        let tipoAlerta = alertas[i].tipo
        if (alertas[i].tipo == 1) {
            tipoAlerta = "atenção"
        } else if (alertas[i].tipo == 2) {
            tipoAlerta = "crítico"
        }
        const alerta = tiposAlerta[tipoAlerta]

        divAlerta += `
            <div class="alerta ${alerta.classe}">
                <img src="${alerta.imagem}" alt="${tipoAlerta}">
                <div>
                    <strong>${tipoAlerta.toUpperCase()}</strong> ${formatarData(alertaPorSl.dthr_registro)}<br>
                    ${alerta.mensagem} <strong>${alertaPorSl.setor_nome}</strong> (${alertaPorSl.sl}%).
                </div>
            </div>`;
    }

    div_alertas.innerHTML = divAlerta || "<p>Nenhum alerta no momento.</p>";
}

function atualizarDashboard() {
    setorId = selSetor.value

    if (MOCKADO) {
        atualizarSlPorSetorMock()
        atualizarUltimosSlMock()
    } else {
        listarSlPorSetor()
        listarUltimosSl()
        listarAlertas()

        buscarSlPorSetor()
        buscarPotenciaDesperdicada()
        buscarDiasLimpeza()
    }

    atualizarRelogio()
}

// FLUXO

selSetor.addEventListener("change", atualizarDashboard);
buscarSetores()
atualizarDashboard()
setInterval(atualizarDashboard, 4000)