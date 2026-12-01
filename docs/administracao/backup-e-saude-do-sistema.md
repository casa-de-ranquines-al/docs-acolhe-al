---
sidebar_position: 5
title: "Acompanhar backups e a saúde do sistema"
description: "Como vincular o Google Drive para os backups diários e ler os indicadores de saúde do sistema."
---

> **Quem pode:** Administrador

A aba **Operação** da **Administração** mostra se as rotinas automáticas do sistema estão funcionando e cuida das **cópias de segurança** (backups). Vale olhar esta tela pelo menos uma vez por semana.

:::note[Disponível apenas para Administrador]
Só o Administrador vê a aba **Operação**.
:::

## Antes de começar

- Para os backups diários você precisa de uma **conta Google** da instituição (de preferência uma conta institucional, não pessoal), com espaço livre no Google Drive.
- A integração com o Google precisa ter sido preparada pela equipe técnica no servidor. Se a tela mostrar **Google não configurado**, veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).

## Passo a passo

### Ler os indicadores de saúde

1. Clique em **Administração** e depois na aba **Operação**. A tela tem os indicadores de saúde no topo, o quadro **Backups diários**, o quadro **Importação assistida** (veja [Importar dados de uma planilha](importacao-de-dados.md)) e, no fim, o aviso **Restore e operação**.

   ![Tela Operação completa, com os indicadores de saúde, os quadros Backups diários e Importação assistida e o aviso Restore e operação](/img/administracao/operacao.png)

2. Confira os três quadros do topo:

   ![Quadros Scheduler, Fila pendente e Último backup ok no topo da tela Operação](/img/administracao/operacao-saude.png)

| Quadro | O que significa | Está tudo bem quando… | Sinal de problema |
| --- | --- | --- | --- |
| **Scheduler** | São as **rotinas automáticas** do sistema: o backup diário, a verificação de ausência crítica e um sinal de vida enviado a cada 5 minutos. O quadro mostra a data e a hora do último sinal. | A hora é de poucos minutos atrás e aparece **ok**. | Aparece **Sem sinal** (com **unknown**) ou a hora está parada há mais de 10 minutos: as rotinas automáticas não estão rodando. |
| **Fila pendente** | Tarefas que o sistema faz em segundo plano, como a importação de planilhas e o backup. O selo mostra quantas **falhas** houve. | O número volta a 0 pouco depois de você pedir um backup ou importação, e aparece **0 falhas**. | O número só cresce, ou aparecem falhas. |
| **Último backup ok** | Data e hora do último backup concluído. | Mostra o dia de hoje ou de ontem e **Sem falhas recentes**. | **Ainda não houve**, uma data antiga ou **Há falhas recentes**. |

Qualquer sinal de problema que não se resolve sozinho em algumas horas deve ser levado ao [suporte](../ajuda/quando-acionar-o-suporte.md).

### Vincular a conta Google para os backups diários

1. No quadro **Backups diários**, clique em **Vincular conta**.
2. Você vai para a página do Google. Entre com a conta da instituição e autorize o acesso.
3. De volta ao Acolhe.AL, aparece "Conta Google vinculada com sucesso.". O quadro passa a mostrar **Conta vinculada**, o nome e o e-mail da conta e a **Pasta remota** (que é criada no primeiro envio).

![Quadro Backups diários com o aviso Google não configurado, os botões Executar agora e Vincular conta e o Histórico de execuções](/img/administracao/backups-diarios.png)

### Fazer um backup agora

1. No quadro **Backups diários**, clique em **Executar agora**. O botão só funciona com uma conta Google vinculada.
2. Aparece "Backup enfileirado com sucesso.". Acompanhe o andamento no **Histórico de execuções**.

### Ler o Histórico de execuções

A tabela mostra os últimos backups:

- **Status**: **Pendente**, **Em execução**, **Concluído** ou **Falhou**. Quando falha, o motivo aparece logo abaixo.
- **Início**: data e hora em que o backup começou.
- **Artefato**: nome e tamanho do arquivo de backup gerado.
- **Origem**: **manual** (você clicou em **Executar agora**) ou **scheduled** (backup automático do dia).

## O que acontece depois

- Com a conta vinculada, o sistema faz **um backup por dia**, automaticamente, por volta da meia-noite (horário de Brasília). Cada backup leva o banco de dados e os arquivos guardados no sistema (como as fotos dos acolhidos) e é enviado para uma pasta no Google Drive da conta vinculada.
- O botão **Desconectar** desfaz o vínculo. A partir daí, não há mais backups automáticos.

:::danger[Sem conta Google vinculada não há backup automático]
Se nenhuma conta Google estiver vinculada, o sistema **não faz backup nenhum**, nem no próprio servidor. Vincule uma conta assim que o sistema entrar em uso e confira o **Último backup ok** com frequência.
:::

:::danger[O backup contém todos os dados pessoais]
O arquivo de backup tem os dados de todos os acolhidos, inclusive formulários sensíveis e fotos. Use uma conta Google da instituição, com senha forte e verificação em duas etapas, e não compartilhe a pasta de backups com ninguém.
:::

:::info[A restauração não é feita pela tela]
O quadro **Restore e operação** lembra que **restaurar** um backup (voltar o sistema a uma cópia anterior) não é feito pela interface. Só a equipe técnica faz isso. Veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).
:::

## Dúvidas comuns

- **A tela mostra "Google não configurado" e um texto com GOOGLE_DRIVE_CLIENT_ID…** Isso quer dizer que a integração com o Google ainda não foi preparada no servidor. Você não consegue resolver pela tela: [acione o suporte](../ajuda/quando-acionar-o-suporte.md).
- **O botão Executar agora está apagado.** Não há conta Google vinculada. Vincule uma conta primeiro.
- **Um backup ficou com Falhou.** Leia o motivo abaixo do status. Se for sobre acesso ao Google Drive (por exemplo, "Não foi possível renovar o acesso ao Google Drive."), clique em **Desconectar** e vincule a conta de novo. Se continuar falhando, acione o suporte.
- **Apareceu um backup que eu não pedi.** É o backup automático do dia (Origem **scheduled**).
- **Preciso recuperar dados apagados ou voltar o sistema a um dia anterior.** Isso é uma restauração de backup: só o suporte faz.

## Veja também

[Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md)
[Importar dados de uma planilha](importacao-de-dados.md)
[Ausência crítica](../rotina-diaria/ausencia-critica.md)
[Glossário](../ajuda/glossario.md)
