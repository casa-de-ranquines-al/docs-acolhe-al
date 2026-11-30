---
sidebar_position: 1
title: "Gerenciar usuários"
description: "Como cadastrar usuários, reenviar convites, redefinir senhas e desativar acessos."
---

> **Quem pode:** Administrador

Na aba **Usuários** da **Administração** você cadastra as pessoas da equipe, escolhe o perfil de cada uma e controla quem pode entrar no sistema. Não existe cadastro aberto: toda pessoa que usa o Acolhe.AL foi criada por um Administrador.

:::note[Disponível apenas para Administrador]
O item **Administração** só aparece na barra lateral de quem tem o perfil **Administrador**. Recepção e Profissional de saúde não veem esta tela.
:::

## Antes de começar

- Tenha em mãos o **nome** e o **e-mail** da pessoa. O e-mail precisa ser válido, porque é por ele que chega o convite para criar a senha.
- Saiba qual será o **perfil** da pessoa (veja [Perfis e permissões](../comecando/perfis-e-permissoes.md)):
  - **Recepção**: precisa de uma **Instituição**.
  - **Profissional de saúde**: precisa de uma **Instituição** e de uma **Área de atuação** (**Social**, **Psicológico** ou **Enfermagem**).
  - **Administrador**: não fica preso a nenhuma instituição e enxerga todas.
- A instituição precisa estar cadastrada. Se for uma unidade nova, cadastre-a antes em [Configurar instituições](instituicoes.md).

## Passo a passo

### Encontrar um usuário

1. Na barra lateral, clique em **Administração**. A aba **Usuários** abre primeiro.
2. Use os filtros **Perfil**, **Status** (**Ativos** ou **Inativos**), **Área** e **Instituição**, ou digite no campo **Buscar por nome ou e-mail...**.
3. A tabela mostra **Nome**, **E-mail**, **Perfil**, **Instituição**, **Área**, **Status** e **Último acesso** (data e hora da última vez que a pessoa entrou; **—** se ela nunca entrou).

![Tela Usuários com os filtros Perfil, Status, Área e Instituição, o botão Novo usuário e a tabela de usuários](/img/administracao/usuarios-lista.png)

### Cadastrar um novo usuário

1. Clique em **Novo usuário**.
2. Preencha **Nome** e **E-mail**.
3. Escolha o **Perfil**. Os campos seguintes mudam conforme o perfil:
   - **Recepção**: escolha a **Instituição**;
   - **Profissional de saúde**: escolha a **Instituição** e a **Área de atuação**;
   - **Administrador**: não há mais nada a escolher.
4. Clique em **Salvar**. Aparece o aviso "Usuário criado e convite enviado com sucesso.".

![Diálogo Novo usuário com os campos Nome, E-mail, Perfil, Instituição e Área de atuação](/img/administracao/usuarios-novo.png)

### Usar o menu da linha

Clique nos três pontinhos (**Abrir menu**) no fim da linha do usuário:

![Menu da linha do usuário com as opções Editar, Reenviar convite, Redefinir senha e Desativar](/img/administracao/usuarios-menu-linha.png)

- **Editar**: muda nome, e-mail, perfil, instituição ou área. Se você trocar o **e-mail**, a pessoa terá de confirmar o novo endereço no próximo acesso.
- **Reenviar convite**: manda de novo o e-mail para a pessoa criar a senha. Só aparece para usuários ativos.
- **Redefinir senha**: você define uma senha nova para a pessoa. Preencha **Nova senha** e **Confirmar nova senha** (mínimo de 8 caracteres) e, em **Sua senha**, a **sua** senha de Administrador, para confirmar que é você. Clique em **Redefinir senha**. A pessoa é desconectada de todos os aparelhos; entregue a nova senha a ela pessoalmente.
- **Desativar** / **Ativar**: corta ou devolve o acesso. Confirme no diálogo **Desativar usuário** (ou **Ativar usuário**).

![Diálogo Redefinir senha com os campos Nova senha, Confirmar nova senha e Sua senha](/img/administracao/usuarios-redefinir-senha.png)

![Diálogo Desativar usuário pedindo confirmação, com os botões Cancelar e Desativar](/img/administracao/usuarios-desativar.png)

:::note[Você não altera o próprio acesso por aqui]
Na sua própria linha não aparecem **Redefinir senha** nem **Desativar**. Para trocar a sua senha, use [Minha conta](../comecando/minha-conta.md). Para desativar um Administrador, outro Administrador precisa fazer isso.
:::

## O que acontece depois

- **Convite**: a pessoa recebe um e-mail com o assunto **"Notificação de redefinição de senha"**. Esse é o convite: ao clicar no link e definir a senha, ela já pode entrar e o e-mail fica confirmado. O link vale **60 minutos**.
- **Desativar** não apaga nada: os registros, atendimentos e formulários feitos pela pessoa continuam no sistema com o nome dela. Se ela estiver com o sistema aberto, é desconectada na próxima ação que fizer e, ao tentar entrar de novo, vê a mensagem "Sua conta esta inativa. Entre em contato com a administracao.".
- **Ativar** devolve o acesso com a mesma senha de antes.
- Mudar a **Instituição** de alguém muda na hora o que a pessoa enxerga: ela passa a ver os acolhidos e atendimentos da nova unidade.

:::info[O sistema não apaga usuários]
Não existe opção para excluir um usuário na Administração. Quando alguém sai da equipe, use **Desativar**.
:::

:::warning[Excluir conta em Configurações]
A tela **Configurações > Perfil** de cada pessoa mostra a opção **Excluir conta**, que apaga o próprio usuário de vez. Oriente a equipe a **não** usar essa opção e a pedir a desativação ao Administrador. Veja [Minha conta](../comecando/minha-conta.md).
:::

## Dúvidas comuns

- **A pessoa diz que não recebeu o convite.** Peça para ela procurar, inclusive no spam, um e-mail "Notificação de redefinição de senha". Se não achar, ou se já passou mais de uma hora, use **Reenviar convite**. Se aparecer "Aguarde antes de tentar novamente.", espere um minuto e tente outra vez.
- **O link do convite expirou.** Use **Reenviar convite**, ou peça para a pessoa clicar em **Esqueci a senha** na tela de login e informar o e-mail dela. O resultado é o mesmo.
- **Aparece "O campo e-mail já está sendo utilizado.".** Já existe um usuário com esse e-mail. Procure-o pela busca (com o filtro **Status** em **Inativos**, se preciso) e reative-o em vez de criar outro.
- **Um colega saiu da equipe. Como tiro o acesso?** Abra o menu da linha dele e clique em **Desativar**.
- **Uma profissional mudou de unidade.** Use **Editar** e troque a **Instituição**. Não crie um usuário novo.

## Veja também

[Perfis e permissões](../comecando/perfis-e-permissoes.md)
[Acessar o sistema](../comecando/acesso-ao-sistema.mdx)
[Configurar instituições](instituicoes.md)
[Mensagens e bloqueios](../ajuda/mensagens-e-bloqueios.md)
