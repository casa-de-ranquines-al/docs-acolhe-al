---
sidebar_position: 3
title: "Perfis e permissões"
description: "O que a Recepção, o Profissional de saúde e o Administrador podem fazer no sistema."
---

Todo usuário do Acolhe.AL tem **um perfil**, definido pelo Administrador quando cria o usuário. O perfil decide quais telas e botões aparecem para você. Se um botão citado neste guia não aparece na sua tela, a causa mais comum é o perfil.

## Os três perfis

| Perfil | Quem é | O que mais faz |
| --- | --- | --- |
| **Recepção** | Equipe da porta de entrada da unidade | Registra entradas, saídas e retornos, faz atendimentos de recepção e exporta a planilha de acolhidos |
| **Profissional de saúde** | Equipe técnica das áreas Social, Psicológico ou Enfermagem (definida pela **Área** do usuário) | Consulta prontuários, registra atendimentos da própria área, preenche formulários, acompanha frequência e pernoite |
| **Administrador** | Coordenação e gestão | Tudo o que os outros perfis fazem, em qualquer instituição, mais a **Administração** (Usuários, Instituições, Tipos de questionário, Operação) |

:::info[Cada um na sua unidade]
A Recepção e o Profissional de saúde sempre trabalham **dentro da própria instituição**, cujo nome aparece no topo da barra lateral. Eles só veem e só alteram acolhimentos dessa unidade. O Administrador é o único perfil global: ele troca de unidade pelo seletor no topo da barra lateral. Veja [Conhecendo a tela](./conhecendo-a-tela.md).
:::

## O que cada perfil pode fazer

| Ação | Recepção | Profissional de saúde | Administrador |
| --- | --- | --- | --- |
| Ver lista de acolhidos e prontuário | ✓ só quem já passou pela própria instituição | ✓ só quem já passou pela própria instituição | ✓ todos |
| **Nova entrada**, **Editar cadastro**, foto | ✓ | — | ✓ |
| **Exportar planilha** de acolhidos | ✓ | — | ✓ |
| Registrar saída e retorno | ✓ | ✓ | ✓ |
| Permitir/remover pernoite | ✓ | ✓ | ✓ |
| **Encerrar acolhimento** | ✓ | ✓ | ✓ |
| Configurar saídas recorrentes | ✓ | ✓ | ✓ |
| **Novo atendimento** | só tipo Recepção | só da própria área | qualquer tipo |
| Abrir um atendimento | só de Recepção | só da própria área | ✓ todos |
| Alterar um atendimento | só os que registrou | só os que registrou | ✓ |
| Ver conteúdo de formulário **sensível** | só os que respondeu | só os que respondeu | ✓ |
| Criar/editar/excluir formulários | de Recepção e gerais | da própria área e gerais | ✓ |
| **Consultas** | ✓ própria instituição | ✓ própria instituição | ✓ todas |
| **Administração** | — | — | ✓ |
| Excluir acolhido, acolhimento ou atendimento | — | — | — (ninguém) |

Legenda: ✓ = pode; — = não pode.

:::note[Saída, retorno, pernoite e encerramento]
Para a Recepção e o Profissional de saúde, essas ações valem só para acolhimentos **ativos** da própria instituição. Se a pessoa está acolhida em outra unidade, você consegue abrir o prontuário (caso ela já tenha passado pela sua), mas os botões ficam desabilitados.
:::

:::warning[Nada é excluído]
O sistema **não exclui** acolhidos, acolhimentos nem atendimentos, nem mesmo pelo Administrador. Isso protege o histórico das pessoas atendidas. Se algo foi registrado errado, corrija o que a tela permite (por exemplo, [Editar o cadastro e a foto](../acolhidos/editar-cadastro-e-foto.md)) e, se não for possível, veja [Quando acionar o suporte](../ajuda/quando-acionar-o-suporte.md).
:::

### Como saber o meu perfil

Observe a barra lateral: se aparece **Administração**, você é Administrador. Se aparece o botão **Nova entrada** na tela **Acolhidos**, você é da Recepção (ou Administrador). Na dúvida, pergunte ao Administrador, que vê o perfil de todos na tela de usuários.

### Preciso de outro perfil

Só o Administrador muda o perfil, a área ou a instituição de um usuário. Veja [Usuários](../administracao/usuarios.md).

## Veja também

[Conhecendo a tela](./conhecendo-a-tela.md)
[Registrar um atendimento](../atendimentos/registrar-atendimento.md)
[Formulários sensíveis](../atendimentos/formularios-sensiveis.md)
[Gerenciar usuários](../administracao/usuarios.md)
[Glossário](../ajuda/glossario.md)
