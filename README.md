<p>
  <img src="public/assets/svg/logo_light.svg" alt="Logo Cellara" width="180"/>
</p>


**Sistema de Monitoramento de Perda por Sujeira (Soiling Loss) com Sensor LDR e Arduino**

Monitoramento de luminosidade em painéis solares.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Curso](https://img.shields.io/badge/curso-Ci%C3%AAncia%20da%20Computa%C3%A7%C3%A3o-blue)
![Hardware](https://img.shields.io/badge/hardware-Arduino%20Uno%20%2B%20LDR-informational)


##  Sobre o projeto

A geração de energia em painéis fotovoltaicos é impactada por fatores como irradiância, temperatura e, principalmente, acúmulo de sujeira, que pode reduzir significativamente a potência gerada em relação à nominal. O problema não é a falta de tecnologia, mas a ausência de dados de referência sobre a incidência de luz.

A Cellara propõe um sistema de baixo custo que compara dois sensores LDR em cada setor da usina:
- Sensor de referência: mantido continuamente limpo;
- Sensor exposto: limpo apenas junto com as placas.

Como ambos recebem a mesma luz, as variações de clima e horário os afetam igualmente, e a diferença entre as leituras indica quanta luz está sendo bloqueada pela sujeira.

**Com esse dado e a potência nominal das placas, o sistema estima a potência desperdiçada e apoia o planejamento das limpezas.**

## Funcionalidades previstas
 
- Captura da luminosidade pelos sensores de referência e exposto;
- Cálculo do *Soiling Loss* a partir da razão entre as medições;
- Histórico de acúmulo de sujeira por setor;
- Estimativa da potência desperdiçada a partir da potência nominal das placas;
- Recomendação do número de dias até a próxima limpeza, com base na taxa de acúmulo;

## Tecnologias
 
**Hardware**
 
![Arduino](https://img.shields.io/badge/Arduino_Uno-00878F?style=flat-square&logo=arduino&logoColor=white)
![C++](https://img.shields.io/badge/C%2B%2B-00599C?style=flat-square&logo=cplusplus&logoColor=white)
 
**Aplicação e coleta**
 
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)
 
**Dados e infraestrutura**
 
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Lubuntu](https://img.shields.io/badge/Lubuntu-0068C8?style=flat-square&logo=lubuntu&logoColor=white)
 
**Gestão e suporte**
 
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![Trello](https://img.shields.io/badge/Trello-0052CC?style=flat-square&logo=trello&logoColor=white)
![Jira](https://img.shields.io/badge/Jira-0052CC?style=flat-square&logo=jira&logoColor=white)
- Alertas de sujeira acumulada ou de limpeza urgente;
- Dashboard com gráficos e tabelas, comparando períodos e setores da usina.




