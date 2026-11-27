---
sidebar_position: 3
title: "Registrar saídas e retornos"
description: "Como acompanhar a presença dos acolhidos e registrar saídas e retornos."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador

A tela **Frequência** mostra quem está na casa, quem saiu e quem já deveria ter voltado. É nela que a equipe registra as **saídas temporárias** (ir ao trabalho, a uma consulta, resolver documentos) e os **retornos**. Registrar essas movimentações mantém a ocupação correta e permite ao sistema avisar quando alguém está atrasado ou em ausência crítica.

## Antes de começar

- O acolhido precisa ter um acolhimento **ativo**. Pessoas desligadas não aparecem na Frequência.
- As movimentações seguem sempre a ordem **saída → retorno → saída → retorno**. Não é possível registrar duas saídas seguidas nem um retorno sem uma saída antes.
- Se a pessoa tiver uma rotina combinada (por exemplo, trabalho de segunda a sexta), configure antes as [saídas recorrentes](saidas-recorrentes.md): assim a previsão de retorno é sugerida automaticamente.

## Passo a passo

### Conferir a situação de cada acolhido

1. No menu lateral, clique em **Frequência**.
2. Confira os indicadores do topo:
   - **Acolhimentos ativos**: quantas pessoas estão acolhidas agora (dentro dos filtros).
   - **Vagas disponíveis**: capacidade da instituição menos os acolhimentos ativos.
   - **Ausências críticas**: saídas sem retorno além do limite da instituição.
3. Se quiser, use os filtros:
   - **Status**: **Todos**, **Presente**, **Saiu**, **Atrasado** ou **Ausência crítica**.
   - **Instituição**: aparece só para o **Administrador** na visão **Todas as instituições**.
   - A caixa de busca procura pelo nome do acolhido ou da instituição.
4. Leia as colunas da tabela:
   - **Acolhido**: nome social, nome civil (quando diferente) e instituição.
   - **Frequência**: a situação atual (veja a tabela abaixo). Se a pessoa tem saída recorrente no dia, aparece também o horário combinado, por exemplo `Hoje: 08:00 -> 18:00`.
   - **Movimentação**: a última movimentação registrada (**ENTRADA**, **SAIDA** ou **RETORNO**), com data e hora. Quando a última é uma saída com previsão, aparece também **Retorno esperado**.
   - **Pernoite**: **Liberado** ou **Pendente**.
   - **Ações**: **Saída**, **Retorno** e **Prontuário**.

![Tela Frequência com os indicadores de acolhimentos ativos, vagas e ausências críticas, o filtro de status e a tabela de acolhidos](/img/rotina-diaria/frequencia.png)

| Status | Quando aparece |
| --- | --- |
| **Presente** | A última movimentação é uma entrada ou um retorno: a pessoa está na casa. |
| **Saiu** | Há uma saída sem retorno e ainda não passou da previsão de retorno (ou não foi informada previsão). |
| **Atrasado** | Há uma saída sem retorno, foi informada uma **Previsão de retorno** e esse horário já passou. |
| **Ausência crítica** | A saída sem retorno já dura o número de **Dias para ausência crítica** da instituição (3 dias, se não houver outro valor). Esse status tem prioridade sobre **Atrasado**. Veja [Ausência crítica](ausencia-critica.md). |

:::info[Sem previsão, não há atraso]
O status **Atrasado** depende da **Previsão de retorno**. Se a saída foi registrada sem previsão (e a pessoa não tem saída recorrente no dia), ela aparece como **Saiu** até voltar ou até virar **Ausência crítica**.
:::

### Registrar uma saída

1. Na linha do acolhido, clique em **Saída**. (No prontuário, o mesmo diálogo abre pela aba **Permanência e histórico**, no botão **Registrar saída**.)
2. No diálogo **Registrar saída**, preencha:
   - **Data e hora**: quando a pessoa saiu. Já vem com o horário atual; ajuste se estiver registrando depois. Não pode ser uma data futura.
   - **Previsão de retorno**: quando a pessoa deve voltar. É opcional, mas é ela que permite ao sistema avisar sobre atrasos. Se a pessoa tem saída recorrente no dia, o campo já vem preenchido com o horário de retorno combinado, e o diálogo mostra o quadro **Saída recorrente prevista para hoje** com o dia, os horários e a motivação.
   - **Observação**: opcional. Use para um contexto rápido (por exemplo, "consulta no posto de saúde").
3. Clique em **Registrar saída**.

![Diálogo Registrar saída com data e hora, previsão de retorno sugerida pela saída recorrente do dia e campo de observação](/img/rotina-diaria/registrar-saida.png)

:::tip[Previsão automática]
Se você deixar **Previsão de retorno** em branco e a pessoa tiver saída recorrente naquele dia da semana, o sistema usa o **Horário de retorno** da rotina como previsão.
:::

### Registrar um retorno

1. Na linha do acolhido, clique em **Retorno**. O botão só fica habilitado quando há uma saída em aberto.
2. Confira a **Data e hora** do retorno e, se quiser, escreva uma **Observação**.
3. Clique em **Registrar retorno**.

## O que acontece depois

- Aparece a mensagem "Saída registrada com sucesso." ou "Retorno registrado com sucesso.".
- O status na coluna **Frequência** muda na hora (**Saiu** depois da saída, **Presente** depois do retorno).
- A movimentação entra no histórico do acolhimento, na aba **Permanência e histórico** do prontuário.
- Os números do [Painel](painel.md) (**Saídas registradas**, **Retornos registrados**, **Retornos pendentes** e alertas) são atualizados.
- Enquanto há saída em aberto, o botão **Saída** fica desabilitado; depois do retorno, é o botão **Retorno** que fica desabilitado.

:::note[Saída temporária não é desligamento]
Registrar uma saída não encerra o acolhimento nem libera a vaga. Para desligar alguém, abra o **Prontuário** e use **Encerrar acolhimento**. A Frequência não faz desligamentos. Veja [Encerrar um acolhimento](../acolhidos/desligamento.md).
:::

## Dúvidas comuns

- **Apareceu "Não é possível registrar uma nova saída antes do retorno."** A pessoa já tem uma saída em aberto. Registre primeiro o retorno.
- **Apareceu "Só é possível registrar retorno após uma saída em aberto."** Não há saída pendente para essa pessoa. Confira a coluna **Movimentação**: talvez o retorno já tenha sido registrado por um colega.
- **Apareceu "A saída não pode ser anterior à última movimentação registrada."** A data e hora informadas são anteriores ao último registro (entrada ou retorno). Corrija o horário.
- **Apareceu "O retorno não pode ser anterior à saída registrada."** O horário do retorno está antes do horário da saída. Corrija o horário.
- **Errei o horário de uma saída. Como corrijo?** Não há como editar ou apagar uma movimentação pela tela. Registre a próxima movimentação com o horário correto e use a **Observação** para explicar o ocorrido. Nem o Administrador edita movimentações; se for indispensável corrigir o histórico, veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).
- **Por que aparece SAIDA sem acento?** É assim que a tela mostra o tipo da movimentação. Significa "saída".

## Veja também

[Configurar saídas recorrentes](saidas-recorrentes.md)
[Ausência crítica](ausencia-critica.md)
[Encerrar um acolhimento](../acolhidos/desligamento.md)
[Consultar o prontuário](../acolhidos/prontuario.md)
[Mensagens e bloqueios](../ajuda/mensagens-e-bloqueios.md)
