# 1. Visão geral do projeto

## Título

**PetGo: delivery de ração e produtos para animais domésticos**

## Equipe

| Nome | Matrícula | Papel no projeto |
|---|---|---|
| Pedro de Mello Camargo | _(preencher)_ | _(preencher)_ |
| Flavio de Lima e Silva Neto | _(preencher)_ | _(preencher)_ |
| Diego Oliveira Peixoto | _(preencher)_ | _(preencher)_ |

Professor: Will Ricardo dos Santos Machado.

Disciplina: Engenharia de Software Móvel, Ciência da Computação, PUC Minas Poços de Caldas, 2º semestre de 2026.

## Contexto e problema

Quem tem cachorro ou gato compra os mesmos itens o tempo todo: ração, areia, petiscos e remédios.
Hoje essa compra é feita de três jeitos, e nenhum resolve bem:

- **Ir ao pet shop:** carregar um saco de 15 kg é pesado, e a loja pode estar fechada ou sem o produto.
- **Apps de delivery genéricos:** têm poucos pet shops, não sabem nada sobre o animal e não ajudam a escolher o produto certo.
- **Grandes e-commerces:** entregam em dias, não em minutos. A ração acaba antes de chegar.

O problema mais comum é simples: **a ração acaba de surpresa**. O tutor só percebe quando o pote está vazio.

## Solução

O PetGo é um app de delivery, no estilo iFood, feito só para o mundo pet. Ele liga três pessoas:

| Perfil | O que faz no app |
|---|---|
| **Cliente (tutor)** | Cadastra os pets, encontra pet shops próximos no mapa, compra, acompanha a entrega em tempo real, assina recompra automática |
| **Loja (pet shop)** | Recebe e gerencia pedidos em tempo real, cadastra produtos com foto e estoque, conversa com clientes, cria cupons |
| **Entregador** | Aceita entregas, segue a rota no mapa, compartilha a localização ao vivo e confirma a entrega com um código |

O diferencial é que **o app conhece o pet**: espécie, porte, idade e peso. Com isso ele:

1. **Recomenda produtos que servem para cada pet**, por exemplo ração para cão adulto de porte grande.
2. **Calcula quando a ração vai acabar** e avisa antes, com uma notificação.
3. **Oferece assinatura de recompra automática**, com o intervalo sugerido pelo consumo do pet.

## Objetivos

**Objetivo geral:** desenvolver um aplicativo móvel multiplataforma que torne a compra de produtos pet rápida e previsível, ligando tutores, pet shops e entregadores numa só plataforma.

**Objetivos específicos:**

- Permitir que o tutor encontre pet shops próximos, compare produtos e faça pedidos em poucos toques.
- Dar ao pet shop um painel simples para receber pedidos, controlar estoque e falar com o cliente.
- Permitir o acompanhamento da entrega em tempo real, com a posição do entregador no mapa.
- Evitar que a ração acabe, com estimativa de consumo, lembrete e assinatura de recompra.
- Construir o app com uma arquitetura que permita trocar os dados locais por um backend real (Firebase) sem refazer as telas.

## Motivação

- **O mercado é grande e recorrente.** O Brasil tem cerca de 160 milhões de animais de estimação (Instituto Pet Brasil) e o setor pet movimenta mais de R$ 60 bilhões por ano (Abinpet). A alimentação é a maior fatia desse faturamento.
- **A compra se repete.** Um tutor compra ração todo mês. É um cliente que volta sempre, o que é ótimo para um app de delivery.
- **Os pet shops de bairro precisam de canal digital.** A maioria não tem app próprio nem estrutura de entrega.
- **Faltam soluções especializadas.** Os apps genéricos tratam ração como qualquer outro produto e não ajudam o tutor a escolher nem a lembrar.

## Público-alvo

| Público | Perfil | O que busca |
|---|---|---|
| **Tutores de cães e gatos** (principal) | 20 a 45 anos, moram em cidades médias e grandes, usam apps de delivery no dia a dia | Praticidade, entrega rápida, não ficar sem ração |
| **Pet shops de bairro** | Pequenas e médias lojas, sem app próprio | Vender mais, alcançar clientes novos, organizar pedidos |
| **Entregadores autônomos** | Motoboys, ciclistas e motoristas que já trabalham com apps | Renda extra com corridas curtas |

## Potencial de negócio

- **Recorrência alta:** ração é compra mensal. A assinatura de recompra transforma isso em receita previsível.
- **Ticket médio bom:** um saco de ração de 15 kg custa entre R$ 150 e R$ 250, acima de um pedido típico de comida.
- **Efeito de rede:** mais lojas atraem mais clientes, e mais clientes atraem mais lojas e entregadores.
- **Dados valiosos:** saber a espécie, o porte e o consumo de cada pet permite recomendações e promoções muito mais certeiras.
- **Expansão fácil:** espécies são dados, não código. Dá para incluir pássaros, peixes e roedores sem mudar o app, e depois serviços como banho e tosa ou veterinário.

## Modelo de monetização

| Fonte de receita | Como funciona |
|---|---|
| **Comissão por pedido** | Porcentagem sobre cada venda feita pela loja no app (modelo de marketplace, como o iFood) |
| **Taxa de entrega** | Paga pelo cliente. Parte vai para o entregador e parte fica com a plataforma |
| **Assinatura PetGo+** (cliente) | Mensalidade com entrega grátis e descontos nas assinaturas de recompra |
| **Destaque pago** (loja) | A loja paga para aparecer no topo das buscas e da tela inicial |
| **Anúncios de marcas** | Fabricantes de ração e acessórios patrocinam produtos recomendados para cada tipo de pet |

Os valores exatos de comissão e taxas seriam definidos numa fase de validação com lojas reais.

## Escopo desta versão

- **Feito:** todas as telas e fluxos dos três perfis, com dados de demonstração salvos no aparelho.
- **Pagamento:** simulado (Pix, cartão e dinheiro), sem cobrança real.
- **Próxima etapa:** ligar o Firebase (login, banco em tempo real, fotos e notificações push) para que cliente, loja e entregador usem aparelhos diferentes.
