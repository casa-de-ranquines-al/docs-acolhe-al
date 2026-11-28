---
sidebar_position: 1
title: "Registrar um atendimento"
description: "Como registrar um atendimento no prontuário e quais tipos cada perfil pode usar."
---

> **Quem pode:** Recepção (atendimentos de Recepção), Profissional de saúde (atendimentos da própria área), Administrador (todos os tipos)

Um **atendimento** é o registro de um contato da equipe com o acolhido: a acolhida na recepção, uma escuta social, uma consulta de enfermagem, uma sessão com a psicologia. Cada atendimento guarda o tipo, a data e hora, as observações e os formulários preenchidos naquele momento. Registre um atendimento sempre que houver um contato que precise ficar documentado no prontuário.

## Antes de começar

- O acolhido precisa ter um acolhimento **ativo**. Em acolhimentos encerrados, o botão **Novo atendimento** fica desabilitado.
- O **tipo** de atendimento depende do seu perfil:

| Perfil | Tipos que pode registrar |
| --- | --- |
| **Recepção** | **Recepção** |
| **Profissional de saúde** | Só o da própria **Área**: **Social**, **Psicológico** ou **Enfermagem** |
| **Administrador** | **Recepção**, **Social**, **Psicológico** e **Enfermagem** |

:::note[Profissional sem área definida]
Se o seu usuário de Profissional de saúde não tiver **Área** definida, você não consegue registrar atendimentos. Peça ao Administrador para completar o seu cadastro. Veja [Perfis e permissões](../comecando/perfis-e-permissoes.md).
:::

## Passo a passo

1. Abra o prontuário do acolhido.
2. Clique na aba **Atendimentos e formulários**.
3. Clique em **Novo atendimento**.
4. No diálogo, preencha:
   - **Tipo**: já vem com o tipo do seu perfil. Só o Administrador tem mais de uma opção.
   - **Data e hora**: já vem com o horário atual. Ajuste se estiver registrando um atendimento que aconteceu mais cedo.
   - **Observações**: opcional. Um resumo do contexto do atendimento.
5. Clique em **Criar atendimento**.

![Diálogo Novo atendimento com os campos Tipo, Data e hora e Observações](/img/atendimentos/novo-atendimento.png)

:::danger[Observações não são sigilosas]
O campo **Observações** é visto por todos que podem abrir o atendimento. Não escreva ali informações sensíveis (saúde, violência, uso de substâncias, situação judicial). Registre esse conteúdo em um **formulário sensível**. Veja [Formulários sensíveis](formularios-sensiveis.md).
:::

## O que acontece depois

- O sistema abre a página do atendimento. Nela aparecem a aba **Dados do atendimento** e uma aba para cada formulário que se aplica a esse tipo de atendimento. Veja [Preencher um formulário](preencher-formulario.md).
- O atendimento passa a aparecer na lista da aba **Atendimentos e formulários** do prontuário (colunas **Data**, **Tipo**, **Responsável** e **Formulários**, com o botão **Abrir**), na linha do tempo do prontuário e na tela [Consultas](consultas.md).
- Quem registrou o atendimento fica como **Responsável** por ele.

### Corrigir os dados do atendimento

Na página do atendimento, a aba **Dados do atendimento** permite ajustar **Tipo**, **Data e hora** e **Observações**. Depois de alterar, clique em **Salvar atendimento**. Para voltar ao prontuário, use o botão **Voltar ao prontuário**.

![Aba Dados do atendimento com os campos Tipo, Data e hora, Observações e o botão Salvar atendimento](/img/atendimentos/dados-do-atendimento.png)

:::note[Quem pode alterar]
Só quem registrou o atendimento e o Administrador podem alterar os dados. Para os demais, os campos aparecem bloqueados e o botão **Salvar atendimento** não aparece.
:::

## Dúvidas comuns

- **Apareceu "Só é possível registrar atendimento em acolhimentos ativos."** O acolhimento da pessoa foi encerrado. Se ela voltou à casa, registre primeiro uma nova entrada. Veja [Registrar a entrada de um acolhido](../acolhidos/registrar-entrada.md).
- **Apareceu "O perfil atual não pode registrar este tipo de atendimento."** O tipo escolhido não corresponde ao seu perfil ou à sua área. Escolha o tipo permitido ou peça a um colega da área correta.
- **Apareceu "Você não pode alterar este atendimento."** Você não é quem registrou o atendimento nem Administrador.
- **Não encontro um atendimento de outra área no prontuário.** Cada equipe abre só os atendimentos do próprio tipo. Na linha do tempo, os atendimentos de outras áreas aparecem com a mensagem "Detalhes restritos à equipe de …", sem link.
- **Como apago um atendimento registrado por engano?** O sistema não exclui atendimentos. Corrija os dados pela aba **Dados do atendimento** e explique o ocorrido em **Observações**. Nem o Administrador exclui atendimentos; se o registro não puder ficar como está, veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).

## Veja também

[Preencher um formulário](preencher-formulario.md)
[Formulários sensíveis](formularios-sensiveis.md)
[Consultar atendimentos](consultas.md)
[Consultar o prontuário](../acolhidos/prontuario.md)
