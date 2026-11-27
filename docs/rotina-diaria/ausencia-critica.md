---
sidebar_position: 5
title: "Ausência crítica"
description: "Quando uma saída sem retorno vira ausência crítica e o que o sistema faz nesse caso."
---

> **Quem pode ver:** Recepção, Profissional de saúde, Administrador. **Quem configura o limite:** Administrador.

## O que é ausência crítica

**Ausência crítica** é quando um acolhido saiu da casa, a saída foi registrada e o retorno não aconteceu dentro do prazo que a instituição considera aceitável. Esse prazo é o campo **Dias para ausência crítica**, configurado pelo Administrador em cada instituição. Se nenhum valor tiver sido definido, o sistema usa **3 dias**.

A contagem começa no horário da saída. Exemplo: com limite de 3 dias, uma saída registrada na segunda às 10:00 vira ausência crítica na quinta às 10:00, se até lá nenhum retorno for registrado.

:::info[Ausência crítica tem prioridade sobre atraso]
Uma pessoa pode estar **Atrasado** (passou da previsão de retorno) e, com o passar dos dias, virar **Ausência crítica**. A partir daí, a tela mostra só **Ausência crítica**, que é a situação mais grave.
:::

## Como o sistema verifica

- Nas telas, a situação é calculada na hora em que você abre a página: se o prazo já passou, o status aparece como **Ausência crítica**, mesmo antes da verificação diária.
- Além disso, o sistema faz uma **verificação automática todos os dias, por volta das 23:00 (horário de Brasília)**. Ela percorre todos os acolhimentos ativos e identifica quem está em ausência crítica. É nessa verificação que acontece o desligamento automático, quando ele está ligado na instituição.

## Onde aparece

- **[Painel](painel.md)**: no número **Ausências críticas** da **Visão rápida** e na lista **Alertas**, com o alerta **Ausência crítica** e o botão **Abrir prontuário**.
- **[Frequência](frequencia.md)**: no indicador **Ausências críticas** do topo, no status **Ausência crítica** da coluna **Frequência** e no filtro **Status**.
- **Prontuário**: na aba **Permanência e histórico**, junto do último evento de movimentação.

## Desligamento automático por ausência

Cada instituição decide se quer que o sistema encerre sozinho os acolhimentos em ausência crítica. Isso é feito pelo Administrador, na configuração da instituição, ligando a opção **Desligamento automático por ausência**. Veja [Configurar instituições](../administracao/instituicoes.md).

- **Com a opção desligada** (padrão): o sistema só avisa. A pessoa continua com o acolhimento ativo e ocupando a vaga até a equipe decidir o que fazer.
- **Com a opção ligada**: na verificação diária, o acolhimento em ausência crítica é **encerrado automaticamente** com o tipo de desligamento **Involuntário** e o motivo "Desligamento automático por ausência crítica. Última saída registrada em …", seguido da data e hora da última saída. A vaga é liberada.

:::warning[O desligamento automático não pode ser desfeito]
Um acolhimento encerrado não pode ser reaberto. Se a pessoa voltar depois do desligamento automático, será preciso registrar uma **nova entrada**, e as regras de reentrada (como a carência configurada para desligamentos involuntários) se aplicam. Antes de ligar essa opção, combine com a equipe se o limite de dias está adequado à realidade da casa. Veja [Encerrar um acolhimento](../acolhidos/desligamento.md).
:::

## Dúvidas comuns

- **A pessoa voltou, mas continua aparecendo em ausência crítica.** O retorno ainda não foi registrado. Registre o retorno na [Frequência](frequencia.md); o status volta para **Presente** na hora.
- **Quero tratar o caso antes do desligamento automático. O que faço?** Fique atento aos alertas **Retorno em atraso** e **Ausência crítica** no Painel. Se decidir encerrar o acolhimento, faça isso pelo prontuário, escolhendo o tipo de desligamento e o motivo adequados.
- **Posso mudar o número de dias?** Sim, o Administrador pode alterar **Dias para ausência crítica** na configuração da instituição. O novo limite vale para todas as saídas em aberto a partir da mudança.
- **Quem aparece como responsável pelo desligamento automático?** Nenhum usuário: o registro é feito pelo próprio sistema, e o motivo deixa claro que foi automático.

## Veja também

[Registrar saídas e retornos](frequencia.md)
[Encerrar um acolhimento](../acolhidos/desligamento.md)
[Configurar instituições](../administracao/instituicoes.md)
[Acompanhar o painel](painel.md)
