---
sidebar_position: 3
title: "Registrar a entrada de um acolhido"
description: "Como registrar uma nova entrada, conferir possíveis correspondências e tratar reentradas."
---

> **Quem pode:** Recepção, Administrador

A **nova entrada** registra a chegada de uma pessoa à unidade. Numa única tela você cadastra (ou reaproveita) os dados da pessoa e o sistema abre automaticamente o **acolhimento**. Enquanto você digita, o sistema procura cadastros parecidos em **todas as unidades** para evitar que a mesma pessoa seja cadastrada duas vezes.

## Antes de começar

- **A pessoa não pode ter acolhimento ativo** em nenhuma unidade. Se tiver, o sistema avisa e não deixa registrar a entrada até que o acolhimento atual seja encerrado. Veja [Encerrar um acolhimento](./desligamento.md).
- Só o **Nome completo** é obrigatório. Mesmo assim, peça o **CPF** sempre que a pessoa tiver: é a forma mais segura de encontrar um cadastro anterior.
- **Administrador:** escolha a unidade antes, no seletor do topo da barra lateral, ou preencha o campo **Instituição de entrada**, que é obrigatório para você. A Recepção não vê esse campo: a entrada é sempre registrada na própria unidade.

:::note[Profissional de saúde]
O Profissional de saúde não registra entradas. Se você abrir o endereço da nova entrada, verá a tela **Acesso negado**.
:::

## Passo a passo

### 1. Abrir a nova entrada

Clique em **Acolhidos** na barra lateral e depois em **Nova entrada**. Outro caminho é o botão **Novo acolhido**, no **Painel**.

A tela tem o formulário **Cadastro base** à esquerda e o painel **Possíveis correspondências** à direita.

![Tela Nova entrada com o formulário Cadastro base à esquerda, o painel Possíveis correspondências vazio à direita e o aviso "Revise os campos destacados antes de registrar a entrada." no canto inferior](/img/acolhidos/nova-entrada.png)

### 2. Começar pela identificação

No bloco **Identificação**, preencha primeiro o **Nome completo** (nome civil ou de registro) e, logo em seguida, um dado de apoio: **CPF**, **Telefone**, **Data de nascimento**, **Apelido** ou **Nome social**. Com isso o sistema já começa a procurar correspondências.

Os campos do bloco são:

- **Nome completo** (obrigatório), **Apelido** (como a pessoa costuma ser chamada) e **Nome social** (se houver; ele passa a ser o nome exibido em todo o sistema).
- **Data de nascimento** e **Sexo**: **Masculino**, **Feminino**, **Outro** ou **Não informado**.
- **CPF** (somente se a pessoa tiver) e **Telefone** (da pessoa ou de uma referência).

:::info[Quando a busca começa]
O painel **Possíveis correspondências** só faz a busca quando você informa o **CPF completo** ou o **Nome completo junto com outro dado** (apelido, nome social, data de nascimento, nome da mãe ou telefone). Até lá, ele mostra "Informe CPF ou combine nome completo com outro dado de apoio para o sistema sugerir cadastros já existentes."
:::

### 3. Conferir as possíveis correspondências

Leia o painel à direita **antes de continuar**. Cada cartão é um cadastro que já existe no sistema, com CPF, nascimento, telefone, **Score de compatibilidade** (quanto maior, mais parecido com o que você digitou) e o **Histórico resumido** das passagens da pessoa (situação, unidade, datas de entrada e saída e motivo de saída).

Os selos ajudam a decidir:

- **CPF encontrado:** o CPF digitado já pertence a esse cadastro.
- **Já passou nesta instituição:** a pessoa já teve acolhimento na unidade da entrada.
- **Histórico em outra unidade:** a pessoa já passou por outra unidade.

![Painel Possíveis correspondências mostrando o cadastro de Eric com o selo Já passou nesta instituição, Score de compatibilidade 70, o botão Usar este cadastro, o Alerta de reentrada durante a carência e o Histórico resumido com a última passagem desligada](/img/acolhidos/possiveis-correspondencias.png)

Conforme o que aparecer, siga um destes caminhos:

| O que o painel mostra | O que significa | O que fazer |
| --- | --- | --- |
| Nenhum cartão | Não há cadastro parecido | Continue preenchendo: será criado um cadastro novo. |
| Cartão com **CPF encontrado**, já marcado como **Selecionado**, e o aviso **Reaproveitamento obrigatório** | O CPF já existe no sistema | Nada a escolher: o sistema vai usar esse cadastro e abrir um novo acolhimento para ele. |
| Cartões com **Usar este cadastro** | Cadastros parecidos, sem CPF igual | Compare os dados e o histórico. Se for a mesma pessoa, clique em **Usar este cadastro**. Se não for, ignore e continue. |
| Aviso **Acolhimento ativo em aberto**: "Esta pessoa já está com acolhimento ativo em …" | A pessoa ainda está acolhida, nesta ou em outra unidade | Não é possível registrar a entrada. Veja abaixo. |
| **Alerta de reentrada durante a carência** | A pessoa foi desligada desta unidade há pouco tempo | Leia o alerta e decida com a equipe. Ele **não impede** a entrada. |

:::info[Por que o CPF obriga a usar o cadastro existente]
Cada pessoa tem um cadastro só em todo o sistema, e o CPF é único. Se o CPF já existe, criar outro cadastro dividiria o histórico da pessoa em dois. Por isso o sistema reaproveita o cadastro automaticamente e não oferece a opção **Limpar**.
:::

### 4. Se você usou um cadastro existente

Ao escolher **Usar este cadastro** (ou quando o CPF foi encontrado), o cartão passa a mostrar **Selecionado** e aparece, abaixo do formulário, o bloco **Reaproveitamento de cadastro**, com o aviso **Cadastro existente selecionado**.

![Bloco Reaproveitamento de cadastro com o aviso Cadastro existente selecionado, o Alerta de reentrada durante a carência, a opção Atualizar cadastro com as informações digitadas e o botão Registrar reacolhimento](/img/acolhidos/reaproveitamento-de-cadastro.png)

- Marque **Atualizar cadastro com as informações digitadas** se os dados que você digitou estão mais atuais do que os do cadastro existente (por exemplo, um telefone novo). Se não marcar, o cadastro antigo fica como está.
- O botão do fim da tela muda para **Registrar reacolhimento**.
- Escolheu o cadastro errado? Clique em **Limpar** no cartão para desfazer a escolha (só para sugestões sem CPF igual).

### 5. Completar o cadastro

Preencha o que a pessoa souber informar. Nenhum destes campos é obrigatório:

- **Foto do acolhido:** clique em **Selecionar arquivo** (JPG, PNG ou WEBP, até 5 MB) ou em **Usar webcam**. Veja [Editar o cadastro e a foto](./editar-cadastro-e-foto.md).
- **Família e referência social:** **Nome da mãe**, **Nome do pai**, **Estado civil** (**Solteiro**, **Casado**, **União estável**, **Separado**, **Divorciado**, **Viúvo** ou **Não informado**), **Escolaridade** (de **Sem escolaridade** a **Superior completo**, ou **Não informado**), **Profissão** e **Observação**.
- **Referência territorial:** **País** (já vem **Brasil**), **Estado** e **Cidade**. A cidade só pode ser escolhida depois do estado. Preencha mesmo quando a pessoa não tiver endereço fixo: é a referência de origem dela.

:::tip[Dados incompletos]
Se a pessoa não souber ou não quiser informar algum dado, deixe o campo em branco ou use **Não informado**. É melhor um cadastro incompleto do que um dado inventado, que atrapalha a busca de correspondências no futuro.
:::

### 6. Registrar

Clique em **Registrar entrada** (ou **Registrar reacolhimento**, se você usou um cadastro existente). Para desistir, clique em **Cancelar**.

## O que acontece depois

- Aparece o aviso "Entrada registrada com sucesso." (ou "Reacolhimento registrado com sucesso.") e o sistema abre o [prontuário](./prontuario.md) da pessoa.
- O acolhimento começa como **Ativo** na unidade, e a entrada vira o primeiro item do **Histórico de status** e da **Linha do tempo unificada**.
- A pessoa passa a ocupar uma vaga e aparece no [Painel](../rotina-diaria/painel.md), no [Fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md) e na [Frequência](../rotina-diaria/frequencia.md).
- O **pernoite começa desligado**. Ele só pode ser liberado depois que os formulários obrigatórios da unidade forem finalizados neste acolhimento. Veja [Liberar o pernoite](./pernoite.md).

## Dúvidas comuns

- **Apareceu "Revise os campos destacados antes de registrar a entrada."** Falta algum dado obrigatório (o **Nome completo** ou, para o Administrador, a **Instituição de entrada**) ou há um campo inválido. O campo com problema fica destacado, com a explicação embaixo.
- **O botão Registrar reacolhimento está desabilitado e aparece "Entrada bloqueada".** A pessoa ainda tem acolhimento ativo ("A pessoa já possui acolhimento ativo em … É necessário encerrar esse episódio antes de registrar uma nova entrada."). Uma pessoa só pode estar acolhida em um lugar por vez. Se ela está mesmo na sua porta, confirme com a unidade indicada e peça que o acolhimento de lá seja encerrado; se for na sua unidade, [encerre o acolhimento](./desligamento.md) antes.
- **O que é a carência?** É o prazo, definido por cada instituição, que a equipe recomenda esperar antes de acolher de novo alguém que foi desligado. O alerta mostra o **Último desligamento**, o **Tipo**, até quando vai a carência sugerida ("Carência sugerida até …") e o **Motivo registrado**. A decisão de acolher ou não é da equipe; o sistema só informa. O alerta só aparece para volta à **mesma unidade** e quando a instituição tem carência configurada para aquele tipo de desligamento (a **Expulsão** usa os dias do **Involuntário**). Veja [Encerrar um acolhimento](./desligamento.md).
- **O alerta de reentrada não apareceu para o Administrador.** O alerta considera a unidade da entrada. Se você está vendo **Todas as instituições** e ainda não escolheu a **Instituição de entrada**, o sistema não tem como comparar. Escolha a unidade primeiro.
- **Não tenho certeza se a sugestão é a mesma pessoa.** Compare nascimento, nome da mãe e histórico, e converse com a pessoa. Na dúvida, não use o cadastro sugerido: corrigir um cadastro misturado é muito mais difícil.
- **Cadastrei a pessoa em duplicidade.** Não há tela para juntar dois cadastros. Avise o Administrador e veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).

## Veja também

[O ciclo do acolhimento](./ciclo-do-acolhimento.md)
[Buscar e listar acolhidos](./buscar-e-listar.md)
[Consultar o prontuário](./prontuario.md)
[Mensagens e bloqueios](../ajuda/mensagens-e-bloqueios.md)
[Glossário](../ajuda/glossario.md)
