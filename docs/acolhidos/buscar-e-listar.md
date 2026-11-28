---
sidebar_position: 2
title: "Buscar e listar acolhidos"
description: "Como encontrar acolhidos com filtros e exportar a planilha da lista."
---

> **Quem pode:** Recepção, Profissional de saúde, Administrador (exportar a planilha: só Recepção e Administrador)

A tela **Acolhidos** reúne o cadastro das pessoas e a situação de cada uma. Use-a para saber se alguém já passou pela casa, abrir o prontuário, corrigir um cadastro ou tirar uma planilha da lista.

## Antes de começar

- A Recepção e o Profissional de saúde veem **só as pessoas que já passaram pela própria instituição** (em qualquer época). O Administrador vê todas.
- Se a pessoa que você procura nunca passou pela sua unidade, ela não aparece aqui. Para conferir se ela tem cadastro em outra unidade, comece uma [nova entrada](./registrar-entrada.md): o painel **Possíveis correspondências** procura em todo o sistema.

## Passo a passo

### Encontrar uma pessoa

1. Clique em **Acolhidos** na barra lateral.
2. Digite no campo **Buscar por nome, CPF ou telefone...**. A lista é filtrada enquanto você digita.
3. Se quiser, refine com os filtros. Eles são aplicados na hora ("Filtros aplicados em tempo real."):
   - **Situação:** **Todas**, **Com acolhimento ativo** ou **Sem acolhimento ativo**.
   - **Histórico:** **Todos** ou **Com histórico anterior** (pessoas com duas passagens ou mais).
   - **Instituição** (só Administrador): **Todas** ou uma unidade.
4. Para ver mais linhas, use **Linhas por página** e os botões de página no rodapé da lista.

![Tela Acolhidos com os botões Exportar planilha e Nova entrada, os filtros Situação e Histórico, o campo de busca e a lista de pessoas](/img/acolhidos/lista-de-acolhidos.png)

### Entender as colunas

| Coluna | O que mostra |
| --- | --- |
| **Nome** | O nome pelo qual a pessoa é tratada. Quando ela tem nome social, ele aparece em destaque e o nome civil aparece embaixo como "Registro civil". |
| **CPF** | CPF, quando informado. Um traço (-) indica que não foi informado. |
| **Telefone** | Telefone da pessoa ou de referência. |
| **Nascimento** | Data de nascimento. |
| **Cadastro** | Quando o cadastro foi criado e alterado pela última vez. |
| **Situação** | **Ativo** e o nome da unidade onde a pessoa está, ou **Sem acolhimento ativo**. |
| **Histórico** | Quantidade de passagens (**N episódio(s)**; para a Recepção e o Profissional de saúde, conta só as passagens pela própria unidade) e os selos **Reacolhido** (mais de uma passagem) e **Outra instituição** (já passou por mais de uma unidade). |

### Abrir o prontuário ou editar o cadastro

No fim da linha, clique no botão de menu (**Abrir menu**, os três pontinhos) e escolha:

- **Ver detalhe:** abre o [prontuário](./prontuario.md).
- **Editar cadastro:** abre a edição dos dados da pessoa (só Recepção e Administrador). Veja [Editar o cadastro e a foto](./editar-cadastro-e-foto.md).

### Exportar planilha

1. Aplique os filtros e a busca que quiser. A planilha sai **com os mesmos filtros** da tela.
2. Clique em **Exportar planilha**.
3. O navegador baixa um arquivo `.csv` (por exemplo, `acolhidos-casa-de-passagem-modelo-2026-12-02.csv`), que abre no Excel ou no LibreOffice.

A planilha traz os dados de cadastro (nome, nome social, apelido, nascimento, sexo, CPF, filiação, telefone, estado civil, referência territorial e outros), a unidade, a situação do acolhimento, a data de saída e o total de passagens de cada pessoa.

:::danger[A planilha leva dados pessoais para fora do sistema]
O arquivo exportado contém CPF, filiação, telefone e outros dados sensíveis. Fora do sistema, ele não tem controle de acesso. Salve-o só em local seguro da instituição, não envie por aplicativos de mensagem nem e-mail pessoal e apague as cópias quando não precisar mais.
:::

## O que acontece depois

- Ao abrir **Ver detalhe**, você vai para o prontuário da pessoa, com todas as passagens dela.
- Exportar não altera nada no sistema.

## Dúvidas comuns

- **Não encontro uma pessoa que sei que tem cadastro.** Se você é da Recepção ou Profissional de saúde, ela pode nunca ter passado pela sua unidade. Tente também pelo nome social, pelo apelido, pelo CPF ou pelo telefone.
- **Não vejo o botão Exportar planilha nem Nova entrada.** Esses botões só aparecem para a Recepção e o Administrador. Veja [Perfis e permissões](../comecando/perfis-e-permissoes.md).
- **Encontrei a mesma pessoa cadastrada duas vezes.** Não há tela para juntar cadastros. Não crie um terceiro: avise o Administrador e veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).
- **Posso excluir um acolhido?** Não. O sistema não exclui cadastros, para preservar o histórico.

## Veja também

[Registrar a entrada de um acolhido](./registrar-entrada.md)
[Consultar o prontuário](./prontuario.md)
[Editar o cadastro e a foto](./editar-cadastro-e-foto.md)
[Glossário](../ajuda/glossario.md)
