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

    for (let i = slPorSetor.length - 1; i >= 0; i--) {
        const soilingLoss = slPorSetorMock[i];

        labels.push(labelMesData(new Date(soilingLoss.dthr_registro)));
        slData.push(soilingLoss.valor);
    }

    grafSlPorSetor.data.labels = labels
    grafSlPorSetor.data.datasets[0].data = slData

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
                soiling_loss: slPorSetor.valor,
                dthr_registro: new Date(Date.now() - Math.random() * 365 * 864e5).toISOString().slice(0, 10)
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
        const alertaPorSl = alertasPorSl[i]
        const tipoAlerta = alertasPorSl[i].tipo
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

const select = document.getElementById("sel_setor");
const setores = JSON.parse(sessionStorage.getItem("SETORES"));

for (let i = 0; i < setores.length; i++) {
  const setor = setores[i];
  select.innerHTML += `<option value="${setor.id}">Setor ${setor.nome}</option>`;
}

function buscarSlPorSetor(setorId) {
  const kpiSoilingAtual = document.getElementById("kpi_soiling_atual");
  const kpiSoilingPassado = document.getElementById("kpi_soiling_passado");

  fetch(`/dashboard/kpi-bloqueamento/${setorId}`)
    .then((res) => {
      if (res.ok) {
        return res.json().then((json) => {
          const soilingAtual = json[0][0].soiling_loss_atual;
          const soilingPassado = json[0][0].soiling_loss_passado;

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

function buscarPotenciaDesperdicada(setorId) {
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

const LIMITE = 10 // % de soiling loss em que a limpeza é recomendada

function buscarDiasLimpeza(setorId) {
  fetch(`/dashboard/kpi-dias-limpeza/${setorId}`)
    .then(res => {
      if (res.ok) {
        res.json().then(resultado => {
          if (resultado.length < 2) {
            dias_limpeza.innerHTML = "--"
            return
          }

          const primeira = resultado[0]
          const ultima = resultado[resultado.length - 1]

          const dataPrimeira = new Date(primeira.dthr_registro)
          const dataUltima = new Date(ultima.dthr_registro)
          const diasPassados = (dataUltima - dataPrimeira) / (1000 * 60 * 60 * 24)

          const aumento = ultima.soiling_loss - primeira.soiling_loss

          if (diasPassados < 1 || aumento <= 0) {
            dias_limpeza.innerHTML = "--"
            return
          }

          const taxaPorDia = aumento / diasPassados
          let diasRestantes = (LIMITE - ultima.soiling_loss) / taxaPorDia

          if (diasRestantes < 0) {
            diasRestantes = 0
          }

          // data da limpeza no formato dd/mm/aaaa, sem usar new Date
          const partes = primeira.dthr_ultima_limpeza.substring(0, 10).split("-")
          const dataLimpeza = partes[2] + "/" + partes[1] + "/" + partes[0]

          // troque pelos ids do seu HTML
          dias_limpeza.innerHTML = Math.round(diasRestantes) + " dias"
          texto_ultima_limpeza.innerHTML = `Calculada desde a última limpeza (${dataLimpeza})`
        })
      }
    })
    .catch(erro => console.log(erro))
}

function atualizarKpi() {
  buscarSlPorSetor(select.value);
  buscarPotenciaDesperdicada(select.value);
  buscarDiasLimpeza(select.value)
}

window.onload = () => {
  select.addEventListener("change", atualizarKpi);
  select.addEventListener("change", buscarPotenciaDesperdicada);
  select.addEventListener("change", buscarDiasLimpeza);
  atualizarKpi();
  buscarPotenciaDesperdicada()
  buscarDiasLimpeza()
};
