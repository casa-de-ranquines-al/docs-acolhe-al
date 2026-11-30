---
sidebar_position: 7
title: "Encerrar um acolhimento"
description: "Como registrar o desligamento, os tipos de desligamento e a carência de reacolhimento."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador

**Encerrar o acolhimento** (ou registrar o desligamento) é dizer ao sistema que a passagem da pessoa pela unidade terminou: ela foi embora, foi encaminhada, foi desligada pela equipe ou expulsa. O encerramento libera a vaga, guarda o motivo no histórico e define a carência para uma possível volta.

## Antes de começar

- O acolhimento precisa estar **ativo** e ser da **sua unidade** (o Administrador pode em qualquer unidade).
- Tenha em mãos a data e a hora em que a pessoa saiu e o motivo, descrito de forma objetiva.

:::note[Saída do dia não é desligamento]
Se a pessoa só vai sair e voltar (trabalho, consulta, rua), **não encerre o acolhimento**: registre uma saída na [Frequência](../rotina-diaria/frequencia.md). O encerramento é para o fim da passagem.
:::

## Passo a passo

1. Abra o [prontuário](./prontuario.md) da pessoa e clique na aba **Permanência e histórico**.
2. No cartão **Desligamento**, clique em **Encerrar acolhimento**.
3. Na janela **Encerrar acolhimento**, preencha os três campos, todos obrigatórios:
   - **Tipo de desligamento:** **Voluntário**, **Involuntário** ou **Expulsão**. Já vem marcado **Voluntário**; troque se for o caso.
   - **Data e hora da saída:** já vem com o momento atual; corrija se a pessoa saiu antes.
   - **Motivo da saída:** descreva o contexto do desligamento de forma objetiva.
4. Confira tudo e clique em **Encerrar acolhimento**. Para desistir, clique em **Cancelar**.

![Janela Encerrar acolhimento com os campos Tipo de desligamento, Data e hora da saída e Motivo da saída e os botões Cancelar e Encerrar acolhimento](/img/acolhidos/encerrar-acolhimento.png)

Siga os critérios combinados na sua instituição para escolher o tipo. Em geral:

| Tipo | Quando usar |
| --- | --- |
| **Voluntário** | A pessoa decidiu sair (retorno à família, mudança de cidade, encaminhamento aceito etc.). |
| **Involuntário** | A saída não partiu da pessoa e não é punição. O desligamento automático por ausência crítica também é registrado como **Involuntário**. |
| **Expulsão** | Desligamento por descumprimento grave das regras da casa. |

:::warning[Não dá para desfazer pela tela]
Depois de confirmado, o encerramento não pode ser desfeito no sistema. Se a pessoa voltar, será preciso registrar uma [nova entrada](./registrar-entrada.md), que abre um novo acolhimento com o mesmo cadastro. Se você encerrou o acolhimento errado, veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).
:::

## O que acontece depois

- Aparece o aviso "Acolhimento encerrado com sucesso.".
- O acolhimento deixa de ser ativo e a **vaga é liberada** na ocupação da unidade.
- A mudança entra no **Histórico de status**, no **Histórico de acolhimentos** (com **Saída**, **Tipo de desligamento** e **Motivo de saída**) e na **Linha do tempo unificada** como **Acolhimento encerrado**.
- No prontuário, o cartão **Desligamento** passa a mostrar "Este acolhimento já foi encerrado." e a data da saída. Saídas, retornos e pernoite não podem mais ser alterados nesse episódio.
- Começa a contar a **carência de reacolhimento** (veja abaixo).

### Carência de reacolhimento

A carência é o prazo que a instituição recomenda esperar antes de acolher de novo alguém que foi desligado. Cada instituição define, em [Instituições](../administracao/instituicoes.md), quantos dias de carência valem para desligamento **Voluntário** e para **Involuntário** (por exemplo, 30 e 90 dias).

:::info[Como a carência funciona]
- A **Expulsão** usa a mesma quantidade de dias configurada para **Involuntário**.
- Se a pessoa voltar **à mesma unidade** antes do fim da carência, a tela de nova entrada mostra o **Alerta de reentrada durante a carência**, com o último desligamento, o tipo, a data "Carência sugerida até …" e o motivo registrado.
- O alerta **não bloqueia** a entrada: a decisão de acolher é da equipe.
- Se a instituição deixou a carência **vazia ou com zero dias** para aquele tipo, não há alerta.
- Uma volta a **outra unidade** não gera alerta de carência, mas o histórico da pessoa aparece nas **Possíveis correspondências**.
:::

### Desligamento automático por ausência

Quando a pessoa sai e não volta dentro do limite da instituição, ela entra em **ausência crítica**. Se a instituição estiver configurada para isso, o sistema encerra o acolhimento sozinho. Veja [Ausência crítica](../rotina-diaria/ausencia-critica.md).

## Dúvidas comuns

- **Apareceu "A data de saída deve ser igual ou posterior à entrada do acolhimento."** A data e hora informadas são anteriores à entrada da pessoa. Confira a data de entrada em **Permanência atual** e corrija.
- **Apareceu "Somente acolhimentos ativos podem ser encerrados."** O acolhimento já tinha sido encerrado, talvez por outro colega ou pelo desligamento automático por ausência. Recarregue o prontuário.
- **O botão Encerrar acolhimento está desabilitado.** O acolhimento não é da sua unidade. Só a equipe da unidade (ou o Administrador) pode encerrá-lo.
- **Posso apagar um acolhimento registrado por engano?** Não. O sistema não exclui acolhimentos. Veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).

## Veja também

[O ciclo do acolhimento](./ciclo-do-acolhimento.md)
[Registrar a entrada de um acolhido](./registrar-entrada.md)
[Ausência crítica](../rotina-diaria/ausencia-critica.md)
[Configurar instituições](../administracao/instituicoes.md)
[Mensagens e bloqueios](../ajuda/mensagens-e-bloqueios.md)
