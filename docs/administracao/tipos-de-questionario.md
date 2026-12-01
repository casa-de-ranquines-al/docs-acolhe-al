---
sidebar_position: 3
title: "Configurar tipos de questionário"
description: "Como criar tipos de questionário e definir quais são obrigatórios para o pernoite."
---

> **Quem pode:** Administrador

Os **tipos de questionário** organizam os formulários de cada unidade (por exemplo, "Anamnese Social" ou "Triagem de Enfermagem") e definem os **requisitos do pernoite**: um acolhido só pode ter o pernoite liberado quando todos os tipos marcados como **Obrigatório para pernoite** tiverem um formulário finalizado no acolhimento atual.

:::note[Disponível apenas para Administrador]
Só o Administrador cria, altera e exclui tipos de questionário. Os profissionais usam os tipos ao [criar formulários](../atendimentos/criar-e-editar-formularios.md).
:::

## Antes de começar

- A [instituição](instituicoes.md) precisa estar cadastrada: cada tipo pertence a uma única unidade.
- Decida com a equipe técnica da unidade quais avaliações são exigidas antes do pernoite.

## Passo a passo

1. Clique em **Administração** e depois na aba **Tipos de questionário**.
2. Use o filtro **Instituição** ou a busca **Buscar por nome...** para encontrar um tipo. A tabela mostra **Nome**, **Ícone**, **Instituição**, **Área profissional**, **Pernoite** (**Obrigatório** ou **—**) e **Status**.

   ![Aba Tipos de questionário com o filtro Instituição e a tabela de tipos, dois deles marcados como Obrigatório para pernoite](/img/administracao/tipos-de-questionario-lista.png)

3. Clique em **Novo tipo** (ou, no menu da linha, em **Editar**).
4. Preencha:
   - **Instituição**: a unidade dona do tipo.
   - **Nome**: por exemplo, "Avaliação Psicológica".
   - **Descrição** (opcional).
   - **Ícone do fluxo**: **Prontuário**, **Triagem**, **Social**, **Psicologia**, **Enfermagem**, **Pernoite**, **Cuidado** ou **Acolhimento**. O ícone aparece no quadro do [Fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md) e no prontuário, para a equipe reconhecer o requisito de relance.
   - **Área profissional**: **Geral** (vale para qualquer atendimento) ou uma área (**Recepção**, **Social**, **Psicológico**, **Enfermagem**). Os formulários deste tipo só aparecem em atendimentos da mesma área, ou em todos, se for **Geral**.
   - **Obrigatório para pernoite**: ligue para exigir um formulário deste tipo finalizado antes de liberar o pernoite.
   - **Ativo**: tipos inativos não aparecem para novos formulários e deixam de contar como requisito de pernoite.
5. Clique em **Salvar**. Aparece "Tipo de questionário criado com sucesso." ou "Tipo de questionário atualizado com sucesso.".

![Diálogo Novo tipo de questionário com Instituição, Nome, Descrição, Ícone do fluxo, Área profissional e as chaves Obrigatório para pernoite e Ativo](/img/administracao/tipos-de-questionario-novo.png)

## O que acontece depois

- Os profissionais passam a poder criar formulários deste tipo na tela **Formulários**.
- Se o tipo for **Obrigatório para pernoite**, ele entra na barra **Requisitos concluídos** dos cartões do Fluxo de acolhimento e na **Elegibilidade de pernoite** do prontuário. Os atendimentos com formulário deste tipo mostram o selo **Conta para pernoite**.

:::warning[Mudar o obrigatório muda a elegibilidade na hora]
Marcar ou desmarcar **Obrigatório para pernoite** (ou desativar um tipo obrigatório) muda imediatamente a elegibilidade de **todos os acolhidos ativos** da unidade. Quem estava pronto para liberar pode voltar a ter requisito pendente, e o contrário também acontece. Quem já está com o pernoite liberado continua liberado, mas, se algum formulário desse acolhimento for salvo enquanto ainda faltar requisito, o sistema remove o pernoite sozinho. Avise a equipe antes de mudar.
:::

### Excluir um tipo

No menu da linha, clique em **Excluir** e confirme. A exclusão não pode ser desfeita e só é aceita quando:

- o tipo **não** é obrigatório para pernoite. Caso contrário aparece: "Desmarque "obrigatório para pernoite" antes de excluir este tipo de questionário.". Edite o tipo, desligue a chave e tente de novo;
- o tipo **não** tem formulários. Caso contrário aparece: "Não é possível excluir um tipo de questionário que possui formulários vinculados.". Nesse caso, desligue **Ativo** em vez de excluir.

## Dúvidas comuns

- **A unidade não tem nenhum tipo obrigatório. O que acontece com o pernoite?** O prontuário mostra "Nenhum requisito obrigatório foi configurado para esta instituição." (no Fluxo de acolhimento, "Nenhum requisito obrigatório configurado.") e o pernoite pode ser liberado sem formulários. Veja [Pernoite](../acolhidos/pernoite.md).
- **Criei um tipo, mas o formulário não aparece no atendimento.** Confira a **Área profissional** do tipo, se ele está **Ativo** e se existe um formulário **ativo** desse tipo na mesma unidade. Veja [Preencher um formulário](../atendimentos/preencher-formulario.md).
- **Posso usar o mesmo tipo em duas unidades?** Não. Cada tipo pertence a uma instituição; crie um tipo igual na outra unidade.

## Veja também

[Liberar o pernoite](../acolhidos/pernoite.md)
[Criar e editar formulários](../atendimentos/criar-e-editar-formularios.md)
[Acompanhar o fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md)
[Glossário](../ajuda/glossario.md)
