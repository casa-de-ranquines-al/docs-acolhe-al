---
sidebar_position: 6
title: "Liberar o pernoite"
description: "Quando a pessoa pode dormir na casa e como liberar ou remover o pernoite."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador

O **pernoite** é a autorização para a pessoa acolhida **dormir na casa**. Ele não é automático: só pode ser liberado depois que a equipe concluiu os atendimentos obrigatórios da instituição naquele acolhimento. Assim a casa garante que toda pessoa que dorme ali passou pela avaliação mínima combinada.

## Antes de começar

- O acolhimento precisa estar **ativo** e ser da **sua unidade** (o Administrador pode em qualquer unidade).
- Todos os **tipos de questionário obrigatórios para pernoite** da instituição precisam ter um formulário **finalizado** neste acolhimento. No atendimento, esses formulários têm o selo **Conta para pernoite**. Veja [Preencher um formulário](../atendimentos/preencher-formulario.md).

:::info[Como o sistema calcula a elegibilidade]
O Administrador define, em [Tipos de questionário](../administracao/tipos-de-questionario.md), quais tipos são obrigatórios para pernoite em cada instituição (por exemplo, Anamnese Social e Avaliação Psicológica). Para cada tipo obrigatório, o sistema procura um formulário **finalizado** em algum atendimento do **acolhimento atual**. Rascunhos não contam, e formulários de passagens anteriores também não: a cada nova entrada, os requisitos começam do zero.
:::

## Passo a passo

### Conferir a elegibilidade

1. Abra o [prontuário](./prontuario.md) da pessoa e clique na aba **Permanência e histórico**.
2. No cartão **Pernoite**, veja a **Elegibilidade de pernoite**:
   - o contador mostra quantos requisitos foram cumpridos do total (por exemplo, **0/2**);
   - cada tipo obrigatório aparece como uma etiqueta: verde com sinal de confirmação quando concluído, amarela com círculo tracejado quando pendente;
   - a frase resume a situação: "Ainda existem tipos obrigatórios pendentes." ou "Todos os requisitos obrigatórios foram cumpridos.".

![Cartão Pernoite com a chave Permitir pernoite desligada e bloqueada e a Elegibilidade de pernoite em 0/2, com as etiquetas pendentes Anamnese Social e Avaliação Psicológica](/img/acolhidos/pernoite.png)

Enquanto houver pendência, a chave **Permitir pernoite** fica bloqueada ("Só pode ser ativado quando todos os requisitos obrigatórios estiverem concluídos."). Para liberar, registre os atendimentos que faltam e finalize os formulários. Veja [Registrar um atendimento](../atendimentos/registrar-atendimento.md).

### Liberar o pernoite

Pelo prontuário:

1. Na aba **Permanência e histórico**, cartão **Pernoite**, ligue a chave **Permitir pernoite**.
2. Aparece o aviso "Permissão de pernoite atualizada com sucesso.".

Pelo quadro de fluxo:

1. Abra **Fluxo de acolhimento** na barra lateral.
2. No cartão da pessoa, clique em **Liberar pernoite**.

As regras de cada coluna do quadro estão em [Fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md).

### Remover o pernoite

Desligue a chave **Permitir pernoite** no prontuário ou clique em **Remover pernoite** no cartão da pessoa no **Fluxo de acolhimento**. Remover é sempre possível enquanto o acolhimento está ativo, mesmo que haja requisitos pendentes.

## O que acontece depois

- Toda mudança no pernoite entra na **Linha do tempo unificada** do prontuário como **Pernoite habilitado** ou **Pernoite desabilitado**, com data e unidade.
- O **Permanência atual** mostra o selo **Pernoite habilitado** enquanto a autorização valer.
- O [Painel](../rotina-diaria/painel.md) avisa quando alguém está pronto para ter o pernoite liberado.

:::warning[O pernoite pode ser removido sozinho]
Toda vez que alguém salva um formulário do acolhimento, o sistema confere os requisitos de novo. Se algum requisito obrigatório estiver pendente nesse momento, ele **remove o pernoite automaticamente**. Isso acontece, por exemplo, quando um formulário obrigatório que estava finalizado é salvo de novo como rascunho, ou quando a instituição passou a exigir um novo tipo de questionário que ainda não foi preenchido. Depois de mexer num formulário obrigatório, confira o cartão **Pernoite** e avise a equipe da noite se a pessoa perdeu a autorização.
:::

## Dúvidas comuns

- **A chave Permitir pernoite não liga.** Ainda há requisito pendente (veja as etiquetas amarelas), o acolhimento não é da sua unidade ou já foi encerrado. Se você tentar liberar com pendências, o sistema responde "Ainda existem requisitos obrigatórios pendentes para liberar o pernoite.".
- **Apareceu "Apenas acolhimentos ativos podem ter o pernoite alterado."** O acolhimento foi encerrado. No prontuário, o cartão mostra "O episódio já foi encerrado. O pernoite não pode mais ser alterado.".
- **Finalizei o formulário e o requisito continua pendente.** Confira se o formulário foi **finalizado** (não só salvo como rascunho), se ele é do **tipo obrigatório** certo (selo **Conta para pernoite**) e se o atendimento é do **acolhimento atual**.
- **Aparece "Nenhum requisito obrigatório foi configurado para esta instituição."** A instituição não tem tipos obrigatórios para pernoite. Nesse caso a elegibilidade mostra **0/0** e o pernoite pode ser liberado sem pré-requisitos. Se isso não estiver certo, fale com o Administrador.
- **A pessoa estava com pernoite liberado e agora não está.** Veja o aviso acima sobre a remoção automática e a **Linha do tempo unificada** do prontuário.

## Veja também

[Consultar o prontuário](./prontuario.md)
[Acompanhar o fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md)
[Preencher um formulário](../atendimentos/preencher-formulario.md)
[Configurar tipos de questionário](../administracao/tipos-de-questionario.md)
[Glossário](../ajuda/glossario.md)
