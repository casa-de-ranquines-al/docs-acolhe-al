---
sidebar_position: 1
title: "O ciclo do acolhimento"
description: "A diferença entre acolhido e acolhimento e o caminho de uma pessoa da entrada ao desligamento."
---

Antes de registrar entradas e saídas, vale entender duas palavras que o sistema usa o tempo todo: **acolhido** e **acolhimento**. Elas parecem iguais, mas são coisas diferentes.

## Acolhido e acolhimento

- **Acolhido** é a **pessoa**. Ela tem **um único cadastro em todo o sistema**, com nome, documentos, família, referência territorial e foto, não importa por quantas unidades passe. O cadastro não pertence a nenhuma unidade.
- **Acolhimento** (também chamado de **episódio**) é **cada passagem** da pessoa por uma unidade. Ele começa com a entrada e termina com o desligamento. Uma mesma pessoa pode ter vários acolhimentos ao longo do tempo, na mesma unidade ou em unidades diferentes.

Exemplo: a Maria chegou à Casa de Passagem Modelo em março, saiu em abril e voltou em junho. Ela é **um acolhido** com **dois acolhimentos**. No prontuário, a equipe vê os dois episódios, com datas, unidade e motivo de saída.

:::info[Regras que valem sempre]
- Uma pessoa só pode ter **um acolhimento ativo por vez**, em qualquer unidade. Para registrar uma nova entrada, o acolhimento atual precisa ser encerrado antes.
- O **CPF** é opcional, mas, quando informado, é único: se ele já existe, o sistema obriga a usar o cadastro existente em vez de criar outro.
- Atendimentos, formulários, saídas, retornos e pernoite pertencem ao **acolhimento**, não à pessoa. Por isso, a cada nova entrada, os requisitos de pernoite começam do zero.
:::

## O ciclo do acolhimento

O diagrama mostra o caminho de uma pessoa dentro do sistema, da entrada até uma possível volta no futuro:

```mermaid
flowchart LR
  E[Nova entrada] --> A[Acolhimento ativo]
  A --> AT[Atendimentos e formulários]
  AT --> P{Requisitos de pernoite concluídos?}
  P -- sim --> L[Pernoite liberado]
  A --> F[Saídas e retornos]
  F --> AC[Ausência crítica]
  AC -- desligamento automático --> D
  A --> D[Encerrar acolhimento]
  D --> R[Reentrada futura]
```

1. **Nova entrada.** A Recepção (ou o Administrador) registra a chegada da pessoa. O sistema procura cadastros parecidos para evitar duplicidade e abre o acolhimento. Veja [Registrar a entrada de um acolhido](./registrar-entrada.md).
2. **Acolhimento ativo.** A pessoa aparece como **Ativo** na lista de acolhidos, ocupa uma vaga e passa a ser acompanhada no [prontuário](./prontuario.md) e no [Fluxo de acolhimento](../rotina-diaria/fluxo-de-acolhimento.md).
3. **Atendimentos e formulários.** As equipes de Recepção, Social, Psicológico e Enfermagem registram atendimentos e preenchem formulários. Veja [Registrar um atendimento](../atendimentos/registrar-atendimento.md).
4. **Pernoite.** Quando todos os formulários obrigatórios da instituição estão finalizados, a equipe pode liberar o pernoite. Veja [Liberar o pernoite](./pernoite.md).
5. **Saídas e retornos.** No dia a dia, a pessoa sai e volta; a equipe registra cada movimento na [Frequência](../rotina-diaria/frequencia.md).
6. **Ausência crítica.** Se a pessoa sai e não volta dentro do limite da instituição, o sistema gera um alerta e, se a instituição estiver configurada para isso, encerra o acolhimento automaticamente. Veja [Ausência crítica](../rotina-diaria/ausencia-critica.md).
7. **Encerrar acolhimento.** A equipe registra o desligamento com tipo, data e motivo. A vaga é liberada. Veja [Encerrar um acolhimento](./desligamento.md).
8. **Reentrada futura.** Se a pessoa voltar, a Recepção registra uma **nova entrada** usando o mesmo cadastro. Se ela voltar antes do fim da **carência** definida pela instituição, o sistema mostra um alerta para a equipe decidir, mas não impede a entrada.

## Veja também

[Registrar a entrada de um acolhido](./registrar-entrada.md)
[Consultar o prontuário](./prontuario.md)
[Encerrar um acolhimento](./desligamento.md)
[Glossário](../ajuda/glossario.md)
