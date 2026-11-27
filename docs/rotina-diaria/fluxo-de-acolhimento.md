---
sidebar_position: 2
title: "Acompanhar o fluxo de acolhimento"
description: "Como usar o quadro Fila de espera, Em atendimento e Liberados para pernoite."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador

O **Fluxo de acolhimento** é um quadro com todos os acolhimentos ativos, organizados pela etapa em que cada pessoa está no caminho até o pernoite. Use-o para ver de relance quem ainda não começou os requisitos obrigatórios, quem está no meio do caminho e quem já pode dormir na casa, e para liberar ou remover o pernoite sem abrir cada prontuário.

## Antes de começar

- Só aparecem no quadro os acolhimentos **ativos**. Pessoas desligadas não aparecem.
- Os **requisitos obrigatórios** são os tipos de questionário marcados como obrigatórios para o pernoite na instituição. Um requisito é concluído quando um formulário daquele tipo é **finalizado** em algum atendimento. Veja [Configurar tipos de questionário](../administracao/tipos-de-questionario.md) e [Preencher um formulário](../atendimentos/preencher-formulario.md).
- Recepção e Profissional de saúde veem só a própria instituição. O Administrador vê todas e pode filtrar por unidade.

## Passo a passo

1. No menu lateral, clique em **Fluxo de acolhimento**.
2. Para achar alguém rápido, digite em **Busca rápida** o nome social, o nome civil ou o apelido da pessoa.
3. Se você for **Administrador** e estiver com a visão **Todas as instituições**, use o filtro **Instituição** para ver só uma unidade.
4. Confira os três totais no topo e as três colunas do quadro:
   - **Fila de espera**: acolhidos que ainda não concluíram nenhum requisito obrigatório.
   - **Em atendimento**: acolhidos com parte dos requisitos concluída (ou cuja instituição não exige requisitos) e que ainda não têm o pernoite liberado.
   - **Liberados para pernoite**: acolhidos com o pernoite liberado.
5. Em cada cartão, observe:
   - o selo de situação: **Em preparo** (ainda há requisitos pendentes), **Pronto para liberar** (todos os requisitos concluídos, pernoite ainda não liberado) ou **Pernoite ativo** (pernoite liberado);
   - a barra **Requisitos concluídos**, com a contagem `x/y`, e logo abaixo um selo para cada tipo de questionário obrigatório (verde quando concluído, amarelo quando pendente).
6. Use os botões do cartão:
   - **Abrir prontuário**: abre o prontuário da pessoa.
   - **Liberar pernoite**: só fica habilitado quando o selo é **Pronto para liberar**.
   - **Remover pernoite**: aparece nos cartões com **Pernoite ativo**.
7. Se preferir, **arraste o cartão** pela alça ⠿ (no canto superior direito do cartão) até a coluna de destino. Veja abaixo quais movimentos são permitidos.

![Quadro de Fluxo de acolhimento com as colunas Fila de espera, Em atendimento e Liberados para pernoite; o cartão liberado mostra a alça de arrastar](/img/rotina-diaria/fluxo-de-acolhimento.png)

### Quais movimentos o arrastar permite

Arrastar um cartão é só outro jeito de **liberar** ou **remover** o pernoite. Por isso, apenas dois movimentos são aceitos:

| De onde | Para onde | O que acontece |
| --- | --- | --- |
| Cartão com selo **Pronto para liberar** (fica em **Em atendimento**) | **Liberados para pernoite** | Libera o pernoite. Mesmo efeito do botão **Liberar pernoite**. |
| Cartão em **Liberados para pernoite** | **Em atendimento** | Remove o pernoite. Mesmo efeito do botão **Remover pernoite**. |

Qualquer outro movimento é ignorado:

- A alça ⠿ só aparece nos cartões que podem ser movidos. Cartões **Em preparo** (com requisitos pendentes) não têm alça e não podem ser arrastados.
- A coluna **Fila de espera** nunca aceita cartões soltos. Ninguém "volta para a fila" arrastando: a coluna depende apenas dos requisitos concluídos.
- Enquanto você arrasta, só a coluna permitida fica destacada. Se você soltar o cartão em outro lugar, nada muda.

:::info[As colunas Fila de espera e Em atendimento são calculadas pelo sistema]
A pessoa passa da **Fila de espera** para **Em atendimento** sozinha, assim que o primeiro formulário obrigatório é finalizado em um atendimento. Você não move cartões entre essas duas colunas: o que move é o preenchimento dos formulários.
:::

## O que acontece depois

- Ao liberar, aparece a mensagem "Pernoite liberado com sucesso." e o cartão vai para **Liberados para pernoite** com o selo **Pernoite ativo**.
- Ao remover, aparece a mensagem "Pernoite removido com sucesso." e o cartão sai de **Liberados para pernoite**. Ele vai para **Em atendimento** ou, se nenhum requisito obrigatório estiver concluído, para **Fila de espera**.
- Se algo der errado, aparece "Não foi possível atualizar o pernoite." e o cartão volta para onde estava.
- Toda liberação ou remoção fica registrada no histórico de pernoite do prontuário, com data, hora e quem fez a mudança.
- A coluna **Pernoite** da [Frequência](frequencia.md) e o prontuário passam a mostrar a nova situação.

:::warning[O pernoite pode ser removido automaticamente]
Se um formulário obrigatório que já estava finalizado for salvo de novo como rascunho, o requisito deixa de contar. Nesse caso, o sistema remove o pernoite sozinho e o cartão sai de **Liberados para pernoite**.
:::

## Dúvidas comuns

- **Por que o botão Liberar pernoite está desabilitado?** Porque ainda há requisitos obrigatórios pendentes (os selos amarelos no cartão). Finalize os formulários que faltam e o botão será habilitado. Veja [Liberar o pernoite](../acolhidos/pernoite.md).
- **Por que não consigo arrastar um cartão?** Só é possível arrastar cartões **Pronto para liberar** ou **Pernoite ativo**. Os demais não mostram a alça ⠿.
- **Alguém está em Liberados para pernoite com requisitos pendentes. Isso é erro?** Não necessariamente. O pernoite pode ter sido liberado antes de a instituição passar a exigir um novo requisito. Se quiser, remova o pernoite e libere de novo quando os requisitos estiverem concluídos.
- **O quadro atualiza sozinho?** Ele é atualizado quando você abre a tela, faz uma busca ou muda o pernoite. Para ver mudanças feitas por colegas, recarregue a página.

## Veja também

[Liberar o pernoite](../acolhidos/pernoite.md)
[Preencher um formulário](../atendimentos/preencher-formulario.md)
[Configurar tipos de questionário](../administracao/tipos-de-questionario.md)
[Acompanhar o painel](painel.md)
[Glossário](../ajuda/glossario.md)
