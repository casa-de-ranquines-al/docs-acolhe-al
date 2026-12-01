---
sidebar_position: 2
title: "Configurar instituições"
description: "Como cadastrar unidades e definir capacidade, carência e ausência crítica."
---

> **Quem pode:** Administrador

Cada casa de passagem é uma **instituição** (ou unidade) no Acolhe.AL. Na aba **Instituições** da **Administração** você cadastra as unidades e define as regras que o sistema usa no dia a dia: quantas vagas existem, quanto tempo de carência vale depois de um desligamento e depois de quantos dias uma ausência fica crítica.

:::note[Disponível apenas para Administrador]
Só o Administrador vê e altera as instituições. A Recepção e os profissionais trabalham sempre dentro da própria unidade.
:::

## Antes de começar

- Combine com a coordenação os números da unidade: capacidade, dias de carência e dias para ausência crítica.
- Lembre que as regras valem para a unidade inteira e mudam na hora para todos os acolhidos dela.

## Passo a passo

1. Clique em **Administração** e depois na aba **Instituições**.
2. A tabela mostra **Nome**, **CNPJ**, **Telefone**, **Capacidade**, **Carência vol.** e **Carência inv.** de cada unidade.

   ![Aba Instituições com o botão Nova instituição e a tabela de unidades cadastradas](/img/administracao/instituicoes-lista.png)

3. Para cadastrar, clique em **Nova instituição**. Para alterar, abra o menu da linha (**Abrir menu**) e clique em **Editar**.
4. Preencha os campos (veja a tabela abaixo) e clique em **Salvar**. Aparece "Instituição criada com sucesso." ou "Instituição atualizada com sucesso.".

![Diálogo Nova instituição com dados da unidade, capacidade, carência de reacolhimento e ausência crítica](/img/administracao/instituicoes-nova.png)

### Campos da instituição

| Campo | Obrigatório | Valor inicial | Para que serve |
| --- | --- | --- | --- |
| **Nome da instituição** | Sim | — | Nome que aparece no topo da barra lateral, nos filtros e nos prontuários. |
| **CNPJ** | Não | — | Apenas informativo. |
| **Telefone** | Não | — | Apenas informativo. |
| **Endereço** | Não | — | Apenas informativo. |
| **Capacidade máxima** | Não | vazio | Número de vagas. É a base das **vagas disponíveis** e da **ocupação** no [Painel](../rotina-diaria/painel.md) e na [Frequência](../rotina-diaria/frequencia.md) (vagas = capacidade − acolhimentos ativos). Mínimo 1. |
| **Voluntário (dias)** | Não | vazio (sugestão: 30) | Carência de reacolhimento depois de um desligamento **Voluntário**. |
| **Involuntário (dias)** | Não | vazio (sugestão: 90) | Carência de reacolhimento depois de um desligamento **Involuntário** ou **Expulsão**. |
| **Dias para ausência crítica** | Sim | 3 | Depois de quantos dias sem retorno uma saída vira [ausência crítica](../rotina-diaria/ausencia-critica.md). |
| **Desligamento automático por ausência** | Não | desligado | Quando ligado, o sistema encerra sozinho o acolhimento de quem entra em ausência crítica. |

:::info[Os números 30 e 90 são só sugestões]
Os campos de carência mostram 30 e 90 em cinza, mas vêm **vazios**. Se você salvar sem digitar nada, a unidade fica **sem carência** e o alerta de reentrada não aparece. Digite os dias que a unidade usa, mesmo que sejam 30 e 90.
:::

## O que acontece depois

- **Capacidade**: as vagas disponíveis são recalculadas na hora no Painel e na Frequência. Sem capacidade, a unidade conta como zero vagas.
- **Carência de reacolhimento**: quando alguém desligado desta unidade volta antes do fim da carência, a tela de [entrada](../acolhidos/registrar-entrada.md) mostra o **Alerta de reentrada durante a carência**. O alerta **não bloqueia** a entrada; a decisão é da equipe. A carência da **Expulsão** usa o mesmo número de dias do **Involuntário**.
- **Ausência crítica**: assim que o prazo passa, a pessoa aparece como **Ausência crítica** no Painel, na Frequência e nos Alertas.
- **Desligamento automático por ausência**: ligado, uma rotina automática que roda uma vez por dia, à noite (por volta das 23:00), encerra o acolhimento de quem está em ausência crítica como **Involuntário**, com o motivo "Desligamento automático por ausência crítica. Última saída registrada em …".

:::warning[Mudanças valem para todos os acolhidos da unidade]
Diminuir os **Dias para ausência crítica** ou ligar o **Desligamento automático por ausência** pode fazer o sistema encerrar, na próxima rotina da noite, acolhimentos de pessoas que já estão fora há algum tempo. Confira a [Frequência](../rotina-diaria/frequencia.md) antes de mudar.
:::

:::danger[Excluir uma instituição apaga tudo o que é dela]
O item **Excluir** do menu da linha só funciona para unidades **sem usuários** vinculados. Nesse caso, a exclusão é definitiva e leva junto os acolhimentos, atendimentos, movimentações, tipos de questionário e formulários da unidade. Use só para apagar uma unidade cadastrada por engano e ainda sem uso. Se a unidade tem usuários, aparece "Você não tem permissão para realizar esta ação.".
:::

## Dúvidas comuns

- **Uma unidade nova vai começar a funcionar. Qual a ordem?** Cadastre a instituição, depois os [tipos de questionário](tipos-de-questionario.md) e os [formulários](../atendimentos/criar-e-editar-formularios.md) dela e, por fim, os [usuários](usuarios.md).
- **Posso deixar a capacidade vazia?** Pode, mas o Painel e a Frequência vão mostrar zero vagas disponíveis.
- **Mudei a carência. Vale para desligamentos antigos?** Sim. O alerta de reentrada sempre usa os dias configurados no momento da nova entrada.

## Veja também

[Encerrar um acolhimento](../acolhidos/desligamento.md)
[Ausência crítica](../rotina-diaria/ausencia-critica.md)
[Configurar tipos de questionário](tipos-de-questionario.md)
[Glossário](../ajuda/glossario.md)
