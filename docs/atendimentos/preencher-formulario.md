---
sidebar_position: 2
title: "Preencher um formulário"
description: "Como salvar o rascunho, finalizar e exportar em PDF os formulários de um atendimento."
---

> **Quem pode:** quem registrou o atendimento e o Administrador. Os demais membros da equipe com acesso ao atendimento podem ler as respostas, mas não alterar.

Os **formulários** são as fichas que a equipe preenche durante um atendimento: anamnese social, triagem de enfermagem, avaliação psicológica e outras que a instituição tiver criado. Alguns formulários contam como **requisito para o pernoite**: o pernoite só pode ser liberado quando eles estiverem finalizados. Use esta página para saber como responder, salvar e exportar essas fichas.

## Antes de começar

- O atendimento precisa estar registrado. Veja [Registrar um atendimento](registrar-atendimento.md).
- O acolhimento precisa estar **ativo** para salvar respostas.
- Os formulários que aparecem no atendimento são os **ativos** da instituição cujo tipo de questionário (também ativo) é do mesmo tipo do atendimento ou é **geral** (vale para qualquer tipo de atendimento). Formulários que já tinham resposta continuam aparecendo, mesmo que tenham sido desativados depois.
- Cada formulário aparece **uma vez** por atendimento. Para aplicar o mesmo formulário de novo, registre um novo atendimento.

## Passo a passo

1. Abra o atendimento (pelo botão **Abrir** na aba **Atendimentos e formulários** do prontuário, ou logo depois de clicar em **Criar atendimento**).
2. Na barra de abas, clique no nome do formulário. Cada aba mostra o status da ficha:
   - **Pendente**: ainda não tem resposta salva;
   - **Rascunho**: tem respostas salvas, mas não foi finalizada;
   - **Finalizado**: foi concluída com todas as perguntas obrigatórias respondidas.
3. Confira os selos no topo da ficha: o status, **Conta para pernoite** (quando o formulário é requisito para o pernoite) e **Sensível** (quando o conteúdo é sigiloso; veja [Formulários sensíveis](formularios-sensiveis.md)).
4. Responda às perguntas. Cada pergunta mostra o tipo de resposta esperado (**Texto livre**, **Seleção única**, **Múltipla escolha**, **Número**, **Data** ou **Sim/Não**). As perguntas obrigatórias têm um asterisco vermelho.
5. Escolha como salvar:
   - **Salvar rascunho**: guarda o que já foi respondido, mesmo com perguntas obrigatórias em branco. Use quando o atendimento foi interrompido ou você vai completar depois.
   - **Finalizar formulário**: confere se todas as perguntas obrigatórias foram respondidas e conclui a ficha.

![Página do atendimento com a aba da Ficha de atendimento social aberta, o status Pendente, o selo Conta para pernoite e os botões Salvar rascunho e Finalizar formulário](/img/atendimentos/preencher-formulario.png)

:::tip[Alterações não salvas]
Se você responder perguntas e mudar de aba sem salvar, o nome do formulário ganha um ponto amarelo (**Alterações não salvas**). As respostas digitadas continuam lá enquanto você não sair da página, mas só ficam guardadas depois de **Salvar rascunho** ou **Finalizar formulário**.
:::

### Exportar o formulário em PDF

Depois que a ficha tiver respostas salvas, o botão **Exportar PDF** aparece no topo do formulário. Ele abre, em uma nova aba, um PDF com as respostas da última versão salva. Se houver alterações não salvas, o botão fica desabilitado até você salvar.

:::danger[O PDF contém dados pessoais]
O PDF exportado traz o nome e o CPF do acolhido e as respostas do formulário. Guarde-o em local seguro, não envie por aplicativos de mensagem ou e-mail pessoal e apague as cópias que não forem mais necessárias. Esses cuidados fazem parte da proteção de dados pessoais exigida pela LGPD.
:::

## O que acontece depois

- Aparece a mensagem "Rascunho salvo com sucesso." ou "Formulário finalizado com sucesso.".
- O status da aba muda para **Rascunho** ou **Finalizado**, e a ficha mostra "Última atualização em …" com a data e o nome de quem salvou.
- A coluna **Formulários** da lista de atendimentos mostra quantas fichas foram finalizadas em relação às respondidas (por exemplo, `1/2`).
- Se o formulário **conta para pernoite**, finalizá-lo conclui o requisito correspondente. Quando todos os requisitos estiverem concluídos, a pessoa aparece como **Pronto para liberar** no [Fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md).

:::info[Rascunho não conta para o pernoite]
Só formulários **finalizados** concluem um requisito. Um rascunho, mesmo com todas as respostas, não libera o pernoite.
:::

:::warning[Voltar uma ficha finalizada para rascunho]
Uma ficha finalizada pode ser salva de novo como rascunho. Se ela contava para o pernoite e a pessoa já estava com o pernoite liberado, o requisito deixa de valer e o **pernoite é removido automaticamente**.
:::

:::info[As respostas guardam a versão do formulário]
Ao salvar, o sistema guarda junto com as respostas o texto das perguntas e das opções daquele momento. Assim, o que foi respondido continua legível do jeito que foi aplicado, mesmo que o formulário mude no futuro.
:::

## Dúvidas comuns

- **Apareceu "Esta pergunta é obrigatória para finalizar o formulário."** Há pergunta obrigatória sem resposta. A tela rola até a primeira delas. Responda e clique de novo em **Finalizar formulário**, ou use **Salvar rascunho** para terminar depois.
- **Apareceu "Só é possível responder formulários em acolhimentos ativos."** O acolhimento foi encerrado. As respostas já salvas continuam disponíveis para leitura, mas não podem ser alteradas.
- **O atendimento diz "Nenhum formulário aplicável". O que faço?** Não há formulário ativo para esse tipo de atendimento na instituição. Peça a quem cuida dos formulários para criar um. Veja [Criar e editar formulários](criar-e-editar-formularios.md).
- **Os campos estão bloqueados.** Só quem registrou o atendimento e o Administrador podem preencher as fichas dele. Se precisar registrar algo, crie o seu próprio atendimento.
- **Preciso aplicar o formulário em papel.** Baixe o PDF em branco na tela **Formulários** e depois transcreva as respostas para o sistema. Veja [Criar e editar formulários](criar-e-editar-formularios.md).

## Veja também

[Registrar um atendimento](registrar-atendimento.md)
[Formulários sensíveis](formularios-sensiveis.md)
[Liberar o pernoite](../acolhidos/pernoite.md)
[Acompanhar o fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md)
