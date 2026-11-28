---
sidebar_position: 3
title: "Formulários sensíveis"
description: "Quem pode ver o conteúdo de um formulário sensível e como cuidar do sigilo."
---

> **Quem pode marcar um formulário como sensível:** quem cria e edita formulários (Recepção, Profissional de saúde e Administrador, cada um nos tipos de questionário da própria área). **Quem vê o conteúdo:** quem respondeu e o Administrador.

## O que é um formulário sensível

Alguns registros tratam de assuntos que não devem circular nem dentro da própria equipe: histórico de violência, saúde mental, uso de substâncias, situação judicial. Para esses casos, o formulário pode ser marcado como **sensível**. Assim, o fato de o formulário ter sido preenchido continua visível para a equipe, mas as **respostas** ficam protegidas.

A marcação é feita na configuração do formulário, na chave **Formulário sensível** ("Restringe a leitura do conteúdo para autor e admin."). Veja [Criar e editar formulários](criar-e-editar-formularios.md).

## Quem vê o conteúdo

O conteúdo das respostas de um formulário sensível só aparece para:

- **quem respondeu** o formulário (na prática, quem registrou o atendimento, já que só essa pessoa e o Administrador podem preencher as fichas dele);
- o **Administrador**.

Para todos os outros, mesmo da mesma área e da mesma instituição:

| Onde | O que continua visível | O que fica protegido |
| --- | --- | --- |
| **Página do atendimento** | O atendimento, a aba do formulário com o nome, a descrição, os selos (**Sensível**, **Conta para pernoite**, status **Rascunho** ou **Finalizado**) e a linha "Última atualização em … por …". | As perguntas e respostas. No lugar delas aparece o aviso **Conteúdo restrito**: "Este formulário é sensível e o conteúdo das respostas só fica disponível para o autor do atendimento ou para administradores." O botão **Exportar PDF** e os botões de salvar não aparecem. |
| **[Consultas](consultas.md)** | A linha do atendimento, com o selo **Sensível** na coluna **Formulários**. | Ao clicar em **Abrir**, vale a mesma regra da página do atendimento. |
| **Linha do tempo do prontuário** | O evento do atendimento. | A descrição troca a contagem de formulários por "Atendimento com conteúdo sensível protegido.". |
| **PDF** | — | O PDF preenchido não pode ser exportado por quem não vê o conteúdo. |

:::info[O status continua visível de propósito]
Mesmo sem ler as respostas, a equipe precisa saber se um requisito do pernoite foi cumprido. Por isso o status (**Rascunho** ou **Finalizado**) e o selo **Conta para pernoite** continuam aparecendo para todos que abrem o atendimento.
:::

:::note[Sigilo por área vem antes]
Independentemente do sigilo, cada equipe só abre os atendimentos do próprio tipo: Recepção abre atendimentos de Recepção, e cada Profissional de saúde abre os da própria área. O formulário sensível acrescenta uma proteção **dentro** da área: entre colegas da mesma equipe, só quem respondeu lê o conteúdo.
:::

## Como identificar

- Na tela **Formulários**, a coluna **Sigilo** mostra **Sensível** ou **Padrão**.
- Na página do atendimento, o formulário sensível tem o selo **Sensível** no topo da ficha.
- Em [Consultas](consultas.md), atendimentos com algum formulário sensível respondido têm o selo **Sensível** na coluna **Formulários**.

## Cuidados com o sigilo

:::danger[Não copie conteúdo sensível para campos comuns]
O sigilo vale só para as respostas do formulário sensível. O campo **Observações** do atendimento e as respostas de formulários **padrão** são vistos por toda a equipe da área. Nunca repita ali o que foi registrado no formulário sensível.
:::

:::danger[PDF de formulário sensível]
Quem pode ver o conteúdo também pode exportar o PDF. Esse arquivo leva o nome, o CPF e as respostas sigilosas do acolhido para fora do sistema. Exporte só quando for indispensável, guarde em local protegido e apague as cópias que não forem mais necessárias.
:::

- **Marque como sensível desde o início.** A chave **Formulário sensível** pode ser ligada ou desligada mesmo depois que o formulário tem respostas, e a mudança vale para todas as respostas já registradas. Desligar o sigilo expõe para a equipe respostas que foram dadas em confiança: só faça isso com uma decisão clara da coordenação.
- **Converse com a pessoa acolhida.** Explique que o registro existe e quem terá acesso a ele.
- **Na dúvida, pergunte ao Administrador** antes de registrar uma informação delicada em um formulário padrão.

## Veja também

[Criar e editar formulários](criar-e-editar-formularios.md)
[Preencher um formulário](preencher-formulario.md)
[Consultar atendimentos](consultas.md)
[Perfis e permissões](../comecando/perfis-e-permissoes.md)
