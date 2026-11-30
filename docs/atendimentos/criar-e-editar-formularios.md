---
sidebar_position: 5
title: "Criar e editar formulários"
description: "Como montar formulários, escolher os tipos de pergunta e baixar o PDF em branco."
---

> **Quem pode:** Recepção (formulários de tipos de questionário de Recepção), Profissional de saúde (da própria área), Administrador (todos). Tipos de questionário gerais, que valem para qualquer atendimento, podem ser usados por todos esses perfis.

Os **formulários** são os modelos de ficha que a equipe preenche nos atendimentos. Cada formulário pertence a uma instituição e a um **tipo de questionário** (por exemplo, "Anamnese Social" ou "Triagem de Enfermagem"), que define em quais atendimentos ele aparece e se conta como requisito para o pernoite. Use esta página para criar um formulário novo, ajustar um existente ou baixar a versão em papel.

## Antes de começar

- O **tipo de questionário** precisa existir e estar ativo. Quem cria tipos de questionário é o Administrador. Veja [Configurar tipos de questionário](../administracao/tipos-de-questionario.md).
- Planeje as perguntas antes. Depois que o formulário receber a primeira resposta, **as perguntas não podem mais ser alteradas** (veja [Editar um formulário](#editar-um-formulário)).

## Passo a passo

### Conhecer a tela Formulários

1. No menu lateral, clique em **Formulários**.
2. Confira os indicadores do topo:
   - **Resultados**: quantos formulários correspondem aos filtros.
   - **Nesta página**: quantos formulários **ativos** estão na página atual da lista.
   - **Sem respostas**: quantos formulários da página atual ainda não têm respostas e, por isso, ainda podem ter as perguntas alteradas.
3. Use os filtros **Instituição** (só para o Administrador) e **Tipo de questionário**, ou a busca por nome.
4. A lista mostra **Nome**, **Tipo de questionário**, **Instituição**, **Perguntas** (quantidade), **Respostas** (quantidade), **Sigilo** (**Padrão** ou **Sensível**) e **Status** (**Ativo** ou **Inativo**).
5. No menu da linha (botão de três pontos), estão as opções:
   - **Baixar PDF em branco**: abre o formulário vazio em PDF, para imprimir e aplicar no papel quando não houver computador por perto;
   - **Editar**: abre a tela de edição;
   - **Excluir**: só aparece quando o formulário ainda **não tem respostas**.

![Tela Formulários com os indicadores Resultados, Nesta página e Sem respostas, os filtros e a lista de formulários](/img/atendimentos/formularios.png)

### Criar um formulário

1. Na tela **Formulários**, clique em **Novo formulário**.
2. Em **Configuração básica**, preencha:
   - **Instituição** (só para o Administrador; os demais perfis criam sempre na própria instituição);
   - **Tipo de questionário**: só aparecem os tipos da instituição que o seu perfil pode usar;
   - **Nome**: o nome que a equipe verá no atendimento;
   - **Descrição**: opcional, um resumo de quando usar o formulário.
3. Em **Contexto e disponibilidade**, confira o tipo de questionário escolhido e ajuste as chaves:
   - **Formulário sensível**: restringe a leitura das respostas a quem respondeu e ao Administrador. Veja [Formulários sensíveis](formularios-sensiveis.md).
   - **Formulário ativo**: vem ligada. Formulários inativos não aparecem em novos atendimentos.
4. Em **Perguntas**, monte a ficha. A primeira pergunta já vem aberta; para incluir outras, clique em **Nova pergunta**. Para cada pergunta:
   - escreva o **Texto da pergunta**;
   - escolha o **Tipo de resposta** (veja a tabela abaixo);
   - marque **Pergunta obrigatória** se ela tiver de ser respondida para finalizar o formulário;
   - nas perguntas de seleção, clique em **Nova opção** em **Opções** e escreva cada alternativa;
   - use as setas para mudar a ordem e o botão de lixeira para remover a pergunta.
5. Clique em **Criar formulário**.

![Tela Novo formulário com a Configuração básica, as chaves Formulário sensível e Formulário ativo e uma pergunta de Múltipla escolha com a área de Opções](/img/atendimentos/criar-formulario.png)

| Tipo de resposta | Quando usar | Como aparece no atendimento |
| --- | --- | --- |
| **Texto livre** | Relatos, observações, descrições. | Caixa de texto com várias linhas. |
| **Seleção única** | Escolher **uma** alternativa de uma lista (por exemplo, escolaridade). | Lista para escolher uma opção. Exige opções. |
| **Múltipla escolha** | Marcar **várias** alternativas (por exemplo, demandas identificadas). | Caixas de marcar. Exige opções. |
| **Número** | Quantidades e medidas (idade, número de filhos, peso). | Campo numérico. |
| **Data** | Datas (data de nascimento de um filho, data de uma consulta). | Campo de data. |
| **Sim/Não** | Perguntas de resposta direta. | Lista com **Sim**, **Não** e **Não informado**. |

### Editar um formulário

1. Na tela **Formulários**, abra o menu da linha e clique em **Editar**.
2. Altere o que precisar e clique em **Salvar alterações**.

Se o formulário já tiver respostas, aparece o aviso **Estrutura bloqueada**. Nesse caso, você ainda pode mudar o **Nome**, a **Descrição**, o **Formulário sensível** e o **Formulário ativo**, mas as perguntas e opções ficam travadas.

![Aviso Estrutura bloqueada: o formulário já possui respostas e só nome, descrição, sigilo e status podem ser ajustados](/img/atendimentos/estrutura-bloqueada.png)

:::info[Por que as perguntas ficam travadas]
As respostas já registradas dependem das perguntas como foram aplicadas. Mudar a estrutura misturaria versões e tornaria o histórico confuso. Para uma versão diferente, crie um **novo formulário** e desative o antigo (desligue **Formulário ativo**): ele deixa de aparecer em novos atendimentos, e as respostas antigas continuam guardadas.
:::

### Excluir um formulário

1. No menu da linha, clique em **Excluir**. A opção só aparece para formulários sem respostas.
2. Confirme no diálogo **Excluir formulário**.

:::danger[Exclusão é definitiva]
Excluir um formulário não pode ser desfeito. Se o formulário já foi usado, a exclusão é bloqueada; nesse caso, desative-o em vez de excluir.
:::

## O que acontece depois

- Aparece a mensagem "Formulário criado com sucesso.", "Formulário atualizado com sucesso." ou "Formulário excluído com sucesso.".
- Um formulário **ativo** passa a aparecer nos atendimentos do tipo correspondente da instituição, inclusive nos que já existem e ainda não o responderam. Veja [Preencher um formulário](preencher-formulario.md).
- Se o tipo de questionário for **obrigatório para o pernoite**, finalizar esse formulário passa a contar como requisito no [Fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md).
- Desativar um formulário o tira dos novos atendimentos, mas ele continua aparecendo nos atendimentos em que já foi respondido.

## Dúvidas comuns

- **Apareceu "Perguntas de seleção precisam de pelo menos uma opção."** Uma pergunta de **Seleção única** ou **Múltipla escolha** está sem opções. Clique em **Nova opção** e preencha.
- **Apareceu "Não é possível excluir um formulário que já possui respostas vinculadas."** O formulário já foi usado. Desative-o em vez de excluir.
- **Apareceu "O perfil atual não pode configurar formulários para este tipo de questionário."** O tipo de questionário escolhido é de outra área. Escolha um tipo da sua área ou peça a alguém da área correta (ou ao Administrador).
- **Apareceu "Não é possível alterar a estrutura de perguntas de um formulário que já possui respostas."** Crie um novo formulário para a nova versão.
- **Não vejo um formulário que outra equipe criou.** Cada perfil vê só os formulários dos tipos de questionário da própria área (e os gerais). O Administrador vê todos.
- **Para que serve o PDF em branco?** Para aplicar o formulário no papel (em uma visita externa ou se o sistema estiver fora do ar). Depois, registre um atendimento e transcreva as respostas.

## Veja também

[Configurar tipos de questionário](../administracao/tipos-de-questionario.md)
[Preencher um formulário](preencher-formulario.md)
[Formulários sensíveis](formularios-sensiveis.md)
[Liberar o pernoite](../acolhidos/pernoite.md)
