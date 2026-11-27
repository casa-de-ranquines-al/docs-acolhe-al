---
sidebar_position: 1
title: "Acompanhar o painel"
description: "O que significa cada indicador, alerta e atalho do painel."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador

O **Painel** é a primeira tela depois do login. Ele resume, em um só lugar, quantas vagas estão ocupadas, quem saiu e ainda não voltou, quem está com pendências para o pernoite e quais situações pedem atenção imediata da equipe. Use-o no começo de cada turno para saber por onde começar.

![Painel com a data de referência, o quadro de ocupação, a visão rápida e os cartões de saídas, retornos e alertas](/img/rotina-diaria/painel.png)

## Filtros

- **Data de referência**: escolha o dia que você quer analisar. Por padrão é o dia de hoje. A data muda as contagens do dia (entradas, saídas e retornos) e a situação de frequência de cada acolhido naquele dia.
- **Instituição**: aparece só para o **Administrador** quando ele está com a visão **Todas as instituições**. Escolha uma unidade para ver só os números dela ou deixe **Todas** para somar todas as unidades.

:::note[Recepção e Profissional de saúde]
Quem não é Administrador vê sempre os números da própria instituição. Por isso o filtro **Instituição** não aparece para esses perfis.
:::

## Indicadores

O quadro azul no topo mostra a ocupação da casa:

| Indicador | O que significa |
| --- | --- |
| **Ocupação atual** | Quantas vagas estão **ocupadas** (acolhimentos ativos) e, logo abaixo, quantas **vagas disponíveis** ainda restam. |
| **Ocupação** | Percentual de ocupação: acolhimentos ativos divididos pela capacidade total. A barra mostra o mesmo número de forma visual. |
| **Entradas hoje** | Quantas entradas foram registradas na data de referência. |
| **Retornos pendentes** | Quantos acolhidos saíram e ainda não tiveram o retorno registrado (inclui os atrasados e os em ausência crítica). |
| **Pendências de pernoite** | Quantos acolhidos ainda não têm o pernoite liberado e têm pelo menos um requisito obrigatório pendente. |

O botão **Novo acolhido** abre a tela de registro de entrada. Ele aparece apenas para **Recepção** e **Administrador**. Veja [Registrar a entrada de um acolhido](../acolhidos/registrar-entrada.md).

## Visão rápida

O bloco **Visão rápida**, à direita do quadro de ocupação, traz três números de apoio:

- **Capacidade total**: soma das vagas configuradas para a instituição (ou para todas, na visão global).
- **Ausências críticas**: acolhidos com saída sem retorno há mais tempo do que o limite da instituição. Veja [Ausência crítica](ausencia-critica.md).
- **Saídas de hoje**: saídas registradas na data de referência.

Logo abaixo ficam três cartões coloridos:

- **Saídas registradas**: saídas registradas na data de referência (o mesmo número de **Saídas de hoje**).
- **Retornos registrados**: retornos registrados na data de referência.
- **Alertas importantes**: total de alertas ativos. A lista **Alertas** mostra os cinco mais importantes.

## Acolhidos

A tabela **Acolhidos** mostra os cinco acolhimentos ativos com a movimentação mais recente (entrada, saída, retorno, atendimento ou mudança de pernoite). As colunas são:

- **Nome**: nome social (ou nome civil, se não houver nome social).
- **Status**: **Ativo** quando a pessoa está na casa; **Saiu**, **Atrasado** ou **Ausência crítica** quando há uma saída sem retorno. Veja os detalhes em [Registrar saídas e retornos](frequencia.md).
- **Etapa**: em que ponto do caminho para o pernoite a pessoa está: **Pernoite pendente** (nenhum requisito concluído), **Em atendimento** (requisitos em andamento) ou **Completo** (pernoite liberado). É a mesma lógica das colunas do [Fluxo de acolhimento](fluxo-de-acolhimento.md).
- **Dias**: há quantos dias o acolhimento começou.
- **Ver**: abre o prontuário do acolhido.

## Alertas

A lista **Alertas** reúne o que precisa de ação imediata, do mais grave para o menos grave:

| Alerta | Quando aparece | O que fazer |
| --- | --- | --- |
| **Ausência crítica** | A pessoa saiu e não voltou dentro do limite de dias da instituição. | Abra o prontuário, verifique a situação e, se for o caso, encerre o acolhimento. |
| **Retorno em atraso** | Passou do horário informado em **Previsão de retorno** e o retorno ainda não foi registrado. | Confirme se a pessoa voltou e registre o retorno na [Frequência](frequencia.md). |
| **Pernoite pronto para liberação** | Todos os requisitos obrigatórios foram concluídos, mas o pernoite ainda não foi liberado. | Libere o pernoite no [Fluxo de acolhimento](fluxo-de-acolhimento.md) ou no prontuário. |

Cada alerta tem o botão **Abrir prontuário**, que leva direto ao prontuário da pessoa.

:::info[Alertas são calculados na hora]
Os alertas não precisam ser "fechados". Assim que você registra o retorno ou libera o pernoite, o alerta some sozinho na próxima atualização do painel.
:::

## Veja também

[Acompanhar o fluxo de acolhimento](fluxo-de-acolhimento.md)
[Registrar saídas e retornos](frequencia.md)
[Ausência crítica](ausencia-critica.md)
[Consultar o prontuário](../acolhidos/prontuario.md)
