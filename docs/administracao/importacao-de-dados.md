---
sidebar_position: 4
title: "Importar dados de uma planilha"
description: "Como usar a importação assistida para trazer acolhidos de uma planilha CSV."
---

> **Quem pode:** Administrador

A **Importação assistida** traz para o Acolhe.AL, de uma vez, as pessoas que já estão acolhidas numa unidade e que hoje estão registradas em papel ou numa planilha. Ela é usada principalmente quando uma unidade começa a usar o sistema. Para cada linha da planilha, o sistema cria o cadastro do acolhido e o **acolhimento atual** dele na unidade escolhida.

:::note[Disponível apenas para Administrador]
A importação fica em **Administração > Operação**, que só o Administrador vê.
:::

## Antes de começar

- Use o **modelo** do próprio sistema (botão **Baixar template**). Os nomes das colunas da primeira linha não podem ser mudados.
- Importe só quem está **acolhido agora**. A importação não traz histórico de passagens antigas, atendimentos nem formulários.
- Escolha a unidade de destino no seletor do topo da barra lateral. Se estiver em **Todas as instituições**, o sistema vai perguntar a unidade antes de analisar o arquivo.

### Como preencher o modelo

O modelo é um arquivo CSV, que abre no Excel. Cada linha, a partir da segunda, é uma pessoa. Só **nome_completo** é obrigatório; deixe vazias as colunas que você não souber.

```text title="modelo-importacao.csv" {2}
nome_completo;nome_social;apelido;data_nascimento;sexo;cpf;nome_mae;nome_pai;telefone;estado_civil;cidade_referencia;estado_referencia;pais_referencia;escolaridade;profissao;observacao;entrada_em
Joana Exemplo da Silva;Jô;Joaninha;15/02/1990;Feminino;123.456.789-09;Maria Exemplo da Silva;;(82) 99999-0000;Solteiro;Maceió;Alagoas;Brasil;Médio completo;Cozinheira;Chegou encaminhada pelo CREAS;01/11/2026 14:30
Carlos Fictício Santos;;;;Masculino;;;;;;Arapiraca;Alagoas;Brasil;;;;
```

A linha destacada é um exemplo completo. A última mostra que basta o nome para a linha ser válida. Os dados são fictícios.

| Coluna | O que colocar |
| --- | --- |
| `nome_completo` | Nome civil completo. **Obrigatório.** |
| `nome_social`, `apelido` | Se houver. |
| `data_nascimento` | Data no formato dd/mm/aaaa. Não pode ser futura. |
| `sexo` | **Masculino**, **Feminino**, **Outro** ou **Não informado**. |
| `cpf` | Com ou sem pontos e traço. O sistema confere se o CPF é válido. |
| `nome_mae`, `nome_pai` | Se houver. |
| `telefone` | Com ou sem parênteses e traço (de 8 a 15 números). |
| `estado_civil` | **Solteiro**, **Casado**, **União estável**, **Separado**, **Divorciado**, **Viúvo** ou **Não informado**. |
| `cidade_referencia`, `estado_referencia`, `pais_referencia` | Referência territorial da pessoa, mesmo sem endereço fixo. |
| `escolaridade` | **Sem escolaridade**, **Fundamental incompleto**, **Fundamental completo**, **Médio incompleto**, **Médio completo**, **Superior incompleto**, **Superior completo** ou **Não informado**. |
| `profissao`, `observacao` | Texto livre. |
| `entrada_em` | Data e hora da entrada na unidade, no formato dd/mm/aaaa hh:mm. Não pode ser futura. Se ficar vazia, vale o momento da importação. |

:::tip[Salvar no Excel]
No Excel, use **Salvar como** e escolha **CSV (separado por vírgulas)** ou **CSV UTF-8**. O sistema aceita separador `;` ou `,`, acentos e datas no padrão brasileiro. Nas colunas de lista, pode escrever o nome como aparece na tela (por exemplo, "Médio completo").
:::

## Passo a passo

1. Clique em **Administração** e depois na aba **Operação**. Use o quadro **Importação assistida**.

   ![Quadro Importação assistida com os botões Baixar template, Abrir lista do lote, o campo Arquivo CSV e o botão Analisar lote](/img/administracao/importacao-assistida.png)

2. Clique em **Baixar template** e preencha o arquivo no Excel, como explicado acima.
3. Em **Arquivo CSV**, clique em **Escolher arquivo** e selecione a planilha.
4. Clique em **Analisar lote**. Se você estiver em **Todas as instituições**, aparece o diálogo **Instituição do lote**: escolha a unidade e clique em **Analisar lote** de novo.

   ![Diálogo Instituição do lote pedindo para escolher em qual unidade os acolhidos serão registrados](/img/administracao/importacao-instituicao-do-lote.png)

5. O sistema confere o arquivo, mas **ainda não grava nada**. Abre a **Revisão do lote**, com os totais **Linhas totais**, **Válidas**, **Inválidas** e **Importadas** e, para cada linha da planilha, o **Status** (**Válida** ou **Inválida**) e os **Erros** encontrados.

   ![Revisão do lote com uma linha válida e duas inválidas, mostrando os erros de data, CPF e nome obrigatório](/img/administracao/importacao-revisao-do-lote.png)

6. Se houver linhas **Inválidas**, corrija a planilha e envie de novo (passos 3 e 4). Um novo lote é criado; o anterior pode ser ignorado.
7. Quando estiver tudo certo, clique em **Importar lote**. Aparece "Importação enfileirada com sucesso.".

:::warning[Importar lote grava na hora]
O botão **Importar lote** não pede confirmação e não dá para desfazer: os acolhimentos criados não podem ser excluídos pela tela. Linhas **Inválidas** são deixadas de fora; só as **Válidas** entram. Revise a lista antes de clicar.
:::

## O que acontece depois

- A importação roda em segundo plano. Acompanhe em **Lotes recentes**, na mesma tela: o lote passa de **Revisão pronta** para **Importando** e, ao terminar, para **Concluído** ou **Falhou**. Se o status não mudar, atualize a página. Clique no lote (**Ver lista de linhas**) para ver o resultado de cada linha (**Importada**, **Inválida**).
- Cada linha importada vira um acolhido com **acolhimento ativo** na unidade, com a data de `entrada_em`. A partir daí, ele aparece em **Acolhidos**, no Painel, na Frequência e no Fluxo de acolhimento, como qualquer entrada feita pela tela.
- Se o **CPF** já existe no sistema, o cadastro existente é reaproveitado (os dados dele não são alterados) e só o novo acolhimento é criado.
- Se a pessoa já tem acolhimento ativo em alguma unidade, a linha fica **Inválida** com a mensagem "Já existe um acolhimento ativo para esta pessoa em …".

:::info[Sem CPF, o sistema não reconhece duplicados]
Na importação, a única forma de reconhecer uma pessoa já cadastrada é o **CPF**. Uma linha sem CPF sempre cria um cadastro novo, mesmo que já exista alguém com o mesmo nome. Confira a lista de [Acolhidos](../acolhidos/buscar-e-listar.md) antes de importar.
:::

:::danger[A planilha contém dados pessoais]
O arquivo de importação tem nome, CPF, filiação e outras informações sensíveis. Não envie a planilha por e-mail ou aplicativo de mensagens e apague as cópias do computador depois da importação.
:::

## Dúvidas comuns

- **O que quer dizer "O campo data de nascimento não corresponde ao formato Y-m-d."?** A data da linha está escrita de um jeito que o sistema não entende ou não existe (por exemplo, 31/02/1990). Escreva no formato dd/mm/aaaa com uma data real.
- **E "O cpf informado não é um CPF válido."?** Os números do CPF não batem com os dígitos verificadores. Confira o documento ou deixe a coluna vazia.
- **Aparece "Selecione um arquivo CSV para continuar.".** Você clicou em **Analisar lote** sem escolher o arquivo.
- **Aparece "Este lote não possui linhas válidas para importação.".** Todas as linhas estão inválidas. Corrija a planilha e envie de novo.
- **O lote terminou como Falhou, com "Nenhuma linha válida foi importada.".** Nenhuma linha conseguiu ser gravada (por exemplo, todas as pessoas já tinham acolhimento ativo). Abra a lista do lote para ver o erro de cada linha.
- **Posso importar atendimentos ou formulários antigos?** Não. A importação traz apenas o cadastro e o acolhimento atual.

## Veja também

[Registrar a entrada de um acolhido](../acolhidos/registrar-entrada.md)
[Buscar e listar acolhidos](../acolhidos/buscar-e-listar.md)
[Acompanhar backups e a saúde do sistema](backup-e-saude-do-sistema.md)
[Mensagens e bloqueios](../ajuda/mensagens-e-bloqueios.md)
