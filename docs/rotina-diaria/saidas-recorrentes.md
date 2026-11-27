---
sidebar_position: 4
title: "Configurar saídas recorrentes"
description: "Como cadastrar os dias e horários em que o acolhido sai e volta com regularidade."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador

Alguns acolhidos têm uma rotina fixa fora da casa: trabalho, escola, curso, tratamento de saúde, grupo de apoio. As **saídas recorrentes** registram essa rotina no prontuário, dia a dia da semana, com o horário de saída, o horário de retorno e a motivação. Com isso, a equipe sabe o que foi combinado e o sistema sugere a previsão de retorno sempre que uma saída é registrada naquele dia.

Exemplos de uso:

- **Trabalho**: segunda a sexta, saída às 07:00 e retorno às 18:00, motivação "Emprego formal na construção civil".
- **Escola**: terça e quinta, saída às 18:30 e retorno às 22:30, motivação "Educação de Jovens e Adultos (EJA)".
- **Tratamento**: quarta, saída às 08:00 e retorno às 12:00, motivação "Acompanhamento no CAPS".

## Antes de começar

- O acolhido precisa ter um acolhimento **ativo**. Em acolhimentos encerrados, a aba fica só para consulta.
- Combine a rotina com a pessoa e com a equipe técnica antes de cadastrar. A motivação fica registrada e é vista por toda a equipe.

## Passo a passo

1. Abra o prontuário do acolhido (pelo menu **Acolhidos** ou pelo botão **Prontuário** da [Frequência](frequencia.md)).
2. Clique na aba **Saídas recorrentes**.
3. Ligue a chave **Habilitar saídas recorrentes**.
4. Em **Dias configurados**, clique nos dias da semana da rotina (**Dom**, **Seg**, **Ter**, **Qua**, **Qui**, **Sex**, **Sáb**). Cada dia selecionado ganha um bloco próprio.
5. Em cada bloco de dia, preencha:
   - **Horário de saída**;
   - **Horário de retorno** (precisa ser depois do horário de saída, no mesmo dia);
   - **Motivação**: o motivo da rotina, em poucas palavras.
6. Para tirar um dia da rotina, clique em **Remover** no bloco do dia (ou clique de novo no botão do dia).
7. Clique em **Salvar saídas recorrentes**. O botão só fica habilitado quando há alguma alteração.

![Aba Saídas recorrentes com a chave Habilitar saídas recorrentes ligada, quarta e sexta selecionadas e os horários e motivações de cada dia](/img/rotina-diaria/saidas-recorrentes.png)

## O que acontece depois

- Aparece a mensagem "Saídas recorrentes atualizadas com sucesso.".
- Na [Frequência](frequencia.md), a coluna **Frequência** passa a mostrar o horário combinado nos dias da rotina, por exemplo `Hoje: 08:00 -> 18:00`.
- Ao registrar uma saída nesses dias, o diálogo **Registrar saída** mostra o quadro **Saída recorrente prevista para hoje** e já preenche a **Previsão de retorno** com o horário de retorno combinado.
- Se a pessoa não voltar até esse horário, ela aparece como **Atrasado** na Frequência e gera o alerta **Retorno em atraso** no [Painel](painel.md).

:::info[Saída recorrente não registra a saída sozinha]
A rotina é só um combinado. A saída e o retorno de cada dia continuam sendo registrados pela equipe na Frequência ou no prontuário.
:::

## Dúvidas comuns

- **Como suspendo a rotina por um tempo?** Desligue a chave **Habilitar saídas recorrentes** e salve. Os dias e horários cadastrados ficam guardados; quando a pessoa voltar à rotina, basta ligar a chave de novo.
- **Apareceu "Selecione pelo menos um dia para habilitar saídas recorrentes."** A chave está ligada, mas nenhum dia foi escolhido. Selecione um dia ou desligue a chave.
- **Apareceu "O horário de retorno deve ser posterior ao horário de saída."** O retorno está igual ou antes da saída. A rotina precisa começar e terminar no mesmo dia; para quem trabalha à noite, cadastre o horário que cabe no dia ou registre a previsão de retorno manualmente a cada saída.
- **Apareceu "Somente acolhimentos ativos podem configurar saídas recorrentes."** O acolhimento foi encerrado. Para uma nova rotina, é preciso um novo acolhimento.
- **Posso ter horários diferentes em cada dia?** Sim. Cada dia guarda os próprios horários e a própria motivação.

## Veja também

[Registrar saídas e retornos](frequencia.md)
[Ausência crítica](ausencia-critica.md)
[Consultar o prontuário](../acolhidos/prontuario.md)
