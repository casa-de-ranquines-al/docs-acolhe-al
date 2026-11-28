---
sidebar_position: 4
title: "Consultar o prontuário"
description: "O que aparece em cada aba do prontuário e como ler a linha do tempo unificada."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador

O **prontuário** é a ficha completa de um acolhido: dados de cadastro, situação atual, todas as passagens pelas unidades, saídas e retornos, pernoite, atendimentos e formulários. É dele que saem quase todas as ações do dia a dia com a pessoa.

:::note[Quem vê o quê]
A Recepção e o Profissional de saúde abrem o prontuário de quem **já passou pela própria instituição**; o Administrador abre qualquer um. Dentro do prontuário, cada pessoa vê só os atendimentos que o seu perfil pode abrir. Veja [Perfis e permissões](../comecando/perfis-e-permissoes.md).
:::

## Como abrir o prontuário

- Em **Acolhidos**, clique no botão de menu da linha (**Abrir menu**) e escolha **Ver detalhe**. Veja [Buscar e listar acolhidos](./buscar-e-listar.md).
- Logo depois de [registrar uma entrada](./registrar-entrada.md), o sistema já abre o prontuário da pessoa.
- No [Painel](../rotina-diaria/painel.md), os atalhos dos alertas (como **Abrir prontuário**) também levam até ele.

![Prontuário de Maria Santos aberto na aba Permanência e histórico, com o cabeçalho à esquerda e os cartões Permanência atual e Frequência diária à direita](/img/acolhidos/prontuario.png)

## Cabeçalho

A coluna da esquerda identifica a pessoa e fica visível em todas as abas:

- **Foto** ou, se não houver foto, as iniciais do nome, com a situação do acolhimento mais recente (por exemplo, **ATIVO**).
- **Nome** em destaque. Quando a pessoa tem nome social, ele aparece em destaque e o nome de registro aparece como **Nome civil**. O **Apelido** aparece logo abaixo, quando houver.
- **Acolhido desde** (data de entrada do acolhimento ativo; sem acolhimento ativo, aparece "Sem acolhimento ativo no momento.") e o número de passagens (**N episódio(s)**).
- Botão **Editar cadastro** (só Recepção e Administrador). Veja [Editar o cadastro e a foto](./editar-cadastro-e-foto.md).
- Botão **Permanência e histórico**, atalho para a aba de mesmo nome.
- **Informações rápidas:** **Telefone**, **Referência** (cidade, estado e país) e **Nascimento**.

## Visão geral

A primeira aba resume o cadastro em cartões:

- **Documentação e identidade:** CPF, nascimento, sexo e estado civil.
- **Situação atual:** situação e unidade do acolhimento mais recente, data de entrada, **Total de episódios** e **Instituições registradas** (por quantas unidades a pessoa já passou).
- **Dados pessoais e sociais:** nome completo, nome social, apelido, telefone, escolaridade, profissão e observação.
- **Rede familiar e referência:** nome da mãe, nome do pai e cidade, estado e país de referência.
- **Cadastro e auditoria:** quem criou e quem fez a última alteração no cadastro, e quando.
- **Histórico institucional:** selos **Reacolhido** e **Histórico em outra instituição** (ou **Sem observações adicionais**) e a **Última passagem registrada**.

## Permanência e histórico

A segunda aba concentra a gestão do acolhimento ativo e todo o histórico. De cima para baixo:

- **Permanência atual:** situação, pernoite, unidade, **Entrada**, **Saída** e **Tipo de desligamento** do episódio mais recente.
- **Frequência diária:** se a pessoa está presente ou fora, a **Última movimentação**, a **Previsão de retorno**, a saída recorrente do dia (se houver) e os botões **Registrar saída** e **Registrar retorno**. Veja [Frequência](../rotina-diaria/frequencia.md).
- **Pernoite:** a chave **Permitir pernoite** e a **Elegibilidade de pernoite**. Veja [Liberar o pernoite](./pernoite.md).
- **Desligamento:** o botão **Encerrar acolhimento**. Veja [Encerrar um acolhimento](./desligamento.md).
- **Histórico de status:** cada mudança de situação do acolhimento, com data e quem alterou.
- **Histórico de acolhimentos:** um bloco por episódio (**Episódio 1**, **Episódio 2**…), com unidade, **Entrada**, **Saída**, **Tipo de desligamento** e **Motivo de saída**.
- **Linha do tempo unificada:** veja abaixo.

:::info[Ações só no acolhimento ativo]
Registrar saída e retorno, mudar o pernoite e encerrar só funcionam enquanto o acolhimento está **ativo** e pertence à sua unidade. Se o episódio já foi encerrado, o cartão mostra, por exemplo, "O episódio já foi encerrado. O pernoite não pode mais ser alterado." e "Este acolhimento já foi encerrado.".
:::

### Linha do tempo unificada

Reúne, em ordem do mais recente para o mais antigo, tudo o que aconteceu com a pessoa, em todos os episódios:

| Item | Quando aparece |
| --- | --- |
| **Entrada registrada** | Início de cada acolhimento |
| **Acolhimento encerrado** | Desligamento, com tipo e motivo |
| **Saída registrada** / **Retorno registrado** | Movimentações da frequência, com a previsão de retorno |
| **Status atualizado** | Mudanças de situação do acolhimento |
| **Pernoite habilitado** / **Pernoite desabilitado** | Cada mudança na chave de pernoite |
| **Atendimento de** Recepção, Social, Psicológico ou Enfermagem | Cada atendimento, com a quantidade de formulários vinculados |

Cada item mostra data e hora, unidade e, quando houver, quem registrou. Nos atendimentos que você pode abrir, o botão **Abrir registro** leva ao atendimento.

:::note[Atendimentos de outras áreas]
Na linha do tempo aparecem também os atendimentos das áreas que você não pode abrir, para que a equipe saiba que eles existiram. Nesses itens aparece "Detalhes restritos à equipe de …" e não há **Abrir registro**. Atendimentos com formulário sensível que você não respondeu aparecem como "Atendimento com conteúdo sensível protegido.". Veja [Formulários sensíveis](../atendimentos/formularios-sensiveis.md).
:::

## Atendimentos e formulários

A terceira aba lista os atendimentos do acolhimento com as colunas **Data**, **Tipo**, **Responsável** e **Formulários** (finalizados / respondidos, por exemplo 1/1), e o botão **Abrir** em cada linha. O botão **Novo atendimento** registra um atendimento novo.

Veja [Registrar um atendimento](../atendimentos/registrar-atendimento.md) e [Preencher um formulário](../atendimentos/preencher-formulario.md).

## Saídas recorrentes

A quarta aba configura a rotina semanal de saídas autorizadas da pessoa (por exemplo, trabalho ou tratamento em dias fixos), com os dias, os horários de saída e de retorno e a motivação de cada dia. Veja [Saídas recorrentes](../rotina-diaria/saidas-recorrentes.md).

## Veja também

[O ciclo do acolhimento](./ciclo-do-acolhimento.md)
[Liberar o pernoite](./pernoite.md)
[Encerrar um acolhimento](./desligamento.md)
[Registrar saídas e retornos](../rotina-diaria/frequencia.md)
[Glossário](../ajuda/glossario.md)
