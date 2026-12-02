---
sidebar_position: 4
title: "Quando acionar o suporte"
description: "O que só a equipe técnica resolve e como pedir ajuda sem expor dados pessoais."
---

A maior parte das dúvidas se resolve com este guia, com a coordenação da unidade ou com o Administrador do sistema. Esta página diz o que **só a equipe técnica** consegue resolver e como fazer o pedido sem expor dados pessoais dos acolhidos.

:::tip[Antes de acionar o suporte]
Procure a mensagem em [Mensagens e bloqueios](mensagens-e-bloqueios.md) e a dúvida em [Perguntas frequentes](perguntas-frequentes.md). Questões de acesso (senha, convite, perfil, unidade) são resolvidas pelo **Administrador** do sistema, não pelo suporte.
:::

## O que só a equipe técnica resolve

| Situação | Por que precisa do suporte | Onde aparece |
| --- | --- | --- |
| **Restaurar um backup** (recuperar dados apagados ou voltar o sistema a um dia anterior) | A restauração não é feita pela tela; exige acesso ao servidor. | [Acompanhar backups](../administracao/backup-e-saude-do-sistema.md) |
| **Google não configurado**, com o texto "Defina GOOGLE_DRIVE_CLIENT_ID…" | A ligação com o Google Drive precisa ser preparada no servidor. Sem ela, não há backup. | Administração > Operação |
| **Scheduler** com **Sem sinal**, ou com a hora parada | As rotinas automáticas (backup diário, ausência crítica) pararam. | Administração > Operação |
| Backups que continuam com **Falhou** mesmo depois de vincular a conta Google de novo | Pode ser falta de espaço, problema no servidor ou na conta. | Histórico de execuções |
| **Sistema fora do ar**: a página não abre, ou aparece **Sistema em manutenção** por mais de uma hora | Só a equipe técnica tem acesso ao servidor. | Qualquer tela |
| **Erro inesperado que se repete**: **Erro no sistema**, **Erro ao exibir a página** ou "Não foi possível … Tente novamente em instantes." várias vezes seguidas | Indica um defeito que precisa ser investigado. | Qualquer tela |
| **Unificar cadastros duplicados** da mesma pessoa | Não existe tela para juntar dois cadastros. | [Perguntas frequentes](perguntas-frequentes.md) |
| **Desfazer um desligamento** feito por engano | O desligamento não pode ser desfeito pela tela. | [Desligamento](../acolhidos/desligamento.md) |

:::info[O que o sistema não faz pela tela]
O Acolhe.AL não exclui acolhidos, acolhimentos nem atendimentos, e não restaura backups pela interface. Esses pedidos sempre passam pela equipe técnica, com autorização da coordenação.
:::

## O que enviar

Para o suporte resolver rápido, informe:

1. **Quem é você**: nome, perfil (Recepção, Profissional de saúde ou Administrador) e unidade.
2. **Onde**: o nome da tela (por exemplo, "Frequência") e o **endereço da página**, copiado da barra do navegador. O endereço identifica o registro por um número (por exemplo, o prontuário nº 15), sem precisar do nome da pessoa.
3. **Quando**: dia e hora aproximada em que o problema aconteceu.
4. **O que você fez**: os passos, na ordem, até o problema aparecer.
5. **A mensagem exata**: copie o texto do aviso, entre aspas.
6. **Uma captura de tela**, se ajudar, **sem dados pessoais**.

:::danger[Não envie dados pessoais dos acolhidos]
Nunca coloque na mensagem, nem na captura de tela, nome, CPF, foto, endereço, telefone ou respostas de formulários de um acolhido. Antes de enviar uma captura, recorte só a área da mensagem ou cubra os dados com uma tarja. Para indicar o registro, use o **número** que aparece no endereço da página.
:::

## Modelo de mensagem

Copie o modelo abaixo, troque o que está entre colchetes e envie pelo canal combinado com a equipe técnica.

```text title="mensagem-para-o-suporte.txt"
Assunto: [Acolhe.AL] [resumo do problema em poucas palavras]

Nome: [seu nome]
Perfil: [Recepção / Profissional de saúde / Administrador]
Unidade: [nome da instituição]

Tela: [nome da tela, por exemplo Frequência]
Endereço da página: [copie da barra do navegador, por exemplo .../acolhidos/15]
Data e hora: [dd/mm/aaaa, por volta de hh:mm]

O que eu estava fazendo:
1. [primeiro passo]
2. [segundo passo]
3. [o que aconteceu]

Mensagem que apareceu (copiada da tela):
"[texto exato da mensagem]"

Já tentei: [por exemplo, recarreguei a página e tentei de novo]

Captura de tela em anexo: [sim/não] (sem dados pessoais)
```

## Veja também

[Mensagens e bloqueios](mensagens-e-bloqueios.md)
[Perguntas frequentes](perguntas-frequentes.md)
[Acompanhar backups e a saúde do sistema](../administracao/backup-e-saude-do-sistema.md)
[Gerenciar usuários](../administracao/usuarios.md)
