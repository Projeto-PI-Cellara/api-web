<p>
  <img src="public/assets/svg/logo_light.svg" alt="Logo Cellara" width="180"/>
</p>


**Sistema de Monitoramento de Luminosidade em Painéis Fotovoltaicos com Sensor LDR e Arduino**

Monitoramento de luminosidade em painéis solares.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Curso](https://img.shields.io/badge/curso-Ci%C3%AAncia%20da%20Computa%C3%A7%C3%A3o-blue)
![Hardware](https://img.shields.io/badge/hardware-Arduino%20Uno%20%2B%20LDR-informational)


##  Sobre o projeto

A geração de energia em painéis fotovoltaicos é impactada por fatores como irradiância, temperatura e, principalmente, acúmulo de sujeira, que pode reduzir significativamente a potência gerada em relação à nominal. O problema não é a falta de tecnologia, mas a ausência de dados de referência sobre a incidência de luz.

A Cellara propõe um sistema de baixo custo que compara dois sensores LDR em cada setor da usina:

Sensor de referência: mantido continuamente limpo;
Sensor exposto: limpo apenas junto com as placas.

Como ambos recebem a mesma luz, as variações de clima e horário os afetam igualmente, e a diferença entre as leituras indica quanta luz está sendo bloqueada pela sujeira.

Com esse dado e a potência nominal das placas, o sistema estima a potência desperdiçada e apoia o planejamento das limpezas.

## Funcionalidades previstas
 
- Captura da luminosidade pelos sensores de referência e exposto;
- Cálculo do *Soiling Loss* a partir da razão entre as medições;
- Histórico de acúmulo de sujeira por setor;
- Estimativa da potência desperdiçada a partir da potência nominal das placas;
- Recomendação do número de dias até a próxima limpeza, com base na taxa de acúmulo;
- Alertas de sujeira acumulada ou de limpeza urgente;
- Dashboard com gráficos e tabelas, comparando períodos e setores da usina.




