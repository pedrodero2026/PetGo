# Documentação da Solução

Entrega de artefatos de documentação do projeto **PetGo**, aplicativo de delivery de ração e produtos
para animais domésticos.

**Equipe:** Pedro de Mello Camargo, Flavio de Lima e Silva Neto e Diego Oliveira Peixoto  
**Professor:** Will Ricardo dos Santos Machado  
**Curso:** Ciência da Computação, PUC Minas Poços de Caldas, 2026/2

**Versão web:** https://pedrodero2026.github.io/PetGo/ · **Código completo:** https://github.com/pedrodero2026/PetGo

## Sumário

1. [Visão geral](#1-visão-geral-do-projeto)
2. [Requisitos](#2-requisitos)
3. [Histórias de usuário](#3-histórias-de-usuário)
4. [Arquitetura](#4-arquitetura)
5. [Plano e registro de testes](#5-plano-e-registro-de-testes)
6. [Manual de instalação e uso](#6-manual-de-instalação-e-uso)

## 1. Visão geral do projeto

### Título

**PetGo: delivery de ração e produtos para animais domésticos**

### Equipe

| Nome | Matrícula | Papel no projeto |
|---|---|---|
| Pedro de Mello Camargo | _(preencher)_ | _(preencher)_ |
| Flavio de Lima e Silva Neto | _(preencher)_ | _(preencher)_ |
| Diego Oliveira Peixoto | _(preencher)_ | _(preencher)_ |

Professor: Will Ricardo dos Santos Machado.

Disciplina: Engenharia de Software Móvel, Ciência da Computação, PUC Minas Poços de Caldas, 2º semestre de 2026.

### Contexto e problema

Quem tem cachorro ou gato compra os mesmos itens o tempo todo: ração, areia, petiscos e remédios.
Hoje essa compra é feita de três jeitos, e nenhum resolve bem:

- **Ir ao pet shop:** carregar um saco de 15 kg é pesado, e a loja pode estar fechada ou sem o produto.
- **Apps de delivery genéricos:** têm poucos pet shops, não sabem nada sobre o animal e não ajudam a escolher o produto certo.
- **Grandes e-commerces:** entregam em dias, não em minutos. A ração acaba antes de chegar.

O problema mais comum é simples: **a ração acaba de surpresa**. O tutor só percebe quando o pote está vazio.

### Solução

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

### Objetivos

**Objetivo geral:** desenvolver um aplicativo móvel multiplataforma que torne a compra de produtos pet rápida e previsível, ligando tutores, pet shops e entregadores numa só plataforma.

**Objetivos específicos:**

- Permitir que o tutor encontre pet shops próximos, compare produtos e faça pedidos em poucos toques.
- Dar ao pet shop um painel simples para receber pedidos, controlar estoque e falar com o cliente.
- Permitir o acompanhamento da entrega em tempo real, com a posição do entregador no mapa.
- Evitar que a ração acabe, com estimativa de consumo, lembrete e assinatura de recompra.
- Construir o app com uma arquitetura que permita trocar os dados locais por um backend real (Firebase) sem refazer as telas.

### Motivação

- **O mercado é grande e recorrente.** O Brasil tem cerca de 160 milhões de animais de estimação (Instituto Pet Brasil) e o setor pet movimenta mais de R$ 60 bilhões por ano (Abinpet). A alimentação é a maior fatia desse faturamento.
- **A compra se repete.** Um tutor compra ração todo mês. É um cliente que volta sempre, o que é ótimo para um app de delivery.
- **Os pet shops de bairro precisam de canal digital.** A maioria não tem app próprio nem estrutura de entrega.
- **Faltam soluções especializadas.** Os apps genéricos tratam ração como qualquer outro produto e não ajudam o tutor a escolher nem a lembrar.

### Público-alvo

| Público | Perfil | O que busca |
|---|---|---|
| **Tutores de cães e gatos** (principal) | 20 a 45 anos, moram em cidades médias e grandes, usam apps de delivery no dia a dia | Praticidade, entrega rápida, não ficar sem ração |
| **Pet shops de bairro** | Pequenas e médias lojas, sem app próprio | Vender mais, alcançar clientes novos, organizar pedidos |
| **Entregadores autônomos** | Motoboys, ciclistas e motoristas que já trabalham com apps | Renda extra com corridas curtas |

### Potencial de negócio

- **Recorrência alta:** ração é compra mensal. A assinatura de recompra transforma isso em receita previsível.
- **Ticket médio bom:** um saco de ração de 15 kg custa entre R$ 150 e R$ 250, acima de um pedido típico de comida.
- **Efeito de rede:** mais lojas atraem mais clientes, e mais clientes atraem mais lojas e entregadores.
- **Dados valiosos:** saber a espécie, o porte e o consumo de cada pet permite recomendações e promoções muito mais certeiras.
- **Expansão fácil:** espécies são dados, não código. Dá para incluir pássaros, peixes e roedores sem mudar o app, e depois serviços como banho e tosa ou veterinário.

### Modelo de monetização

| Fonte de receita | Como funciona |
|---|---|
| **Comissão por pedido** | Porcentagem sobre cada venda feita pela loja no app (modelo de marketplace, como o iFood) |
| **Taxa de entrega** | Paga pelo cliente. Parte vai para o entregador e parte fica com a plataforma |
| **Assinatura PetGo+** (cliente) | Mensalidade com entrega grátis e descontos nas assinaturas de recompra |
| **Destaque pago** (loja) | A loja paga para aparecer no topo das buscas e da tela inicial |
| **Anúncios de marcas** | Fabricantes de ração e acessórios patrocinam produtos recomendados para cada tipo de pet |

Os valores exatos de comissão e taxas seriam definidos numa fase de validação com lojas reais.

### Escopo desta versão

- **Feito:** todas as telas e fluxos dos três perfis, com dados de demonstração salvos no aparelho.
- **Pagamento:** simulado (Pix, cartão e dinheiro), sem cobrança real.
- **Próxima etapa:** ligar o Firebase (login, banco em tempo real, fotos e notificações push) para que cliente, loja e entregador usem aparelhos diferentes.

---

## 2. Requisitos

Prioridade: **Alta** = essencial para o app funcionar · **Média** = importante · **Baixa** = desejável.
Status: ✅ implementado · 🔜 planejado para a integração com o Firebase.

### 2.1 Requisitos funcionais

#### Acesso

| ID | Requisito | Prioridade | Status |
|---|---|---|---|
| RF01 | O usuário deve poder criar conta escolhendo o perfil: cliente, loja ou entregador | Alta | ✅ |
| RF02 | O usuário deve poder entrar com e-mail e senha e sair da conta | Alta | ✅ |
| RF03 | O app deve levar cada perfil para a sua área e impedir o acesso às áreas dos outros perfis | Alta | ✅ |

#### Cliente

| ID | Requisito | Prioridade | Status |
|---|---|---|---|
| RF04 | O cliente deve poder cadastrar, editar e remover pets (espécie, raça, porte, peso, nascimento, foto) | Alta | ✅ |
| RF05 | O cliente deve poder cadastrar endereços, buscar pelo CEP e escolher um endereço padrão | Alta | ✅ |
| RF06 | O app deve listar os pet shops próximos com distância, nota, taxa e tempo de entrega | Alta | ✅ |
| RF07 | O app deve mostrar as lojas num mapa | Média | ✅ |
| RF08 | O cliente deve poder buscar produtos por nome e filtrar por espécie, categoria, porte, idade, preço e peso do pacote | Alta | ✅ |
| RF09 | O app deve recomendar produtos adequados a cada pet (espécie, porte e fase da vida) | Média | ✅ |
| RF10 | O cliente deve poder ver a página do produto (fotos, preço, promoção, estoque, descrição, avaliações) | Alta | ✅ |
| RF11 | O cliente deve poder montar a sacola com itens de uma loja e alterar quantidades | Alta | ✅ |
| RF12 | O cliente deve poder finalizar o pedido escolhendo endereço e pagamento simulado (Pix, cartão, dinheiro com troco) | Alta | ✅ |
| RF13 | O cliente deve poder aplicar cupons de desconto (porcentagem, valor fixo ou frete grátis) | Média | ✅ |
| RF14 | O cliente deve acompanhar o status do pedido em tempo real | Alta | ✅ |
| RF15 | O cliente deve ver a posição do entregador no mapa e o código de entrega | Alta | ✅ |
| RF16 | O cliente deve ver o histórico de pedidos e repetir um pedido com um toque ("Pedir de novo") | Média | ✅ |
| RF17 | O cliente deve ver o motivo quando o pedido for recusado ou cancelado pela loja | Média | ✅ |
| RF18 | O cliente deve poder avaliar o pedido e os produtos (1 a 5 estrelas e comentário) | Média | ✅ |
| RF19 | O cliente deve poder favoritar lojas e produtos | Baixa | ✅ |
| RF20 | O cliente deve poder conversar com a loja por chat | Média | ✅ |
| RF21 | O cliente deve poder assinar a recompra automática de um produto, escolhendo o intervalo, e pausar ou cancelar | Média | ✅ |
| RF22 | O app deve estimar quando a ração de cada pet acaba e avisar com antecedência (aviso na tela e notificação) | Média | ✅ |

#### Loja

| ID | Requisito | Prioridade | Status |
|---|---|---|---|
| RF23 | A loja deve receber os pedidos novos em tempo real | Alta | ✅ |
| RF24 | A loja deve poder aceitar ou recusar o pedido e cancelá-lo até ficar pronto, sempre informando o motivo | Alta | ✅ |
| RF25 | A loja deve poder avançar o pedido: em preparo e pronto para entrega | Alta | ✅ |
| RF26 | A loja deve poder cadastrar, editar e desativar produtos, com foto, preço, promoção e estoque | Alta | ✅ |
| RF27 | A loja deve poder editar os seus dados e endereço e abrir ou fechar a loja | Alta | ✅ |
| RF28 | A loja deve poder responder às mensagens dos clientes | Média | ✅ |
| RF29 | A loja deve poder ver e responder às avaliações | Baixa | ✅ |
| RF30 | A loja deve poder criar e desativar cupons | Baixa | ✅ |

#### Entregador

| ID | Requisito | Prioridade | Status |
|---|---|---|---|
| RF31 | O entregador deve ver em tempo real os pedidos prontos para retirada | Alta | ✅ |
| RF32 | O entregador deve poder aceitar uma entrega e ver a rota até a loja e até o cliente | Alta | ✅ |
| RF33 | O entregador deve compartilhar a localização em tempo real (GPS do celular ou modo simulado) | Alta | ✅ |
| RF34 | O entregador deve confirmar a entrega com o código de 4 dígitos informado pelo cliente | Alta | ✅ |
| RF35 | O entregador deve ver os ganhos do dia, da semana e o histórico | Média | ✅ |

### 2.2 Requisitos não funcionais

| ID | Requisito | Categoria |
|---|---|---|
| RNF01 | O app deve rodar em Android e iOS a partir do mesmo código, e também no navegador | Portabilidade |
| RNF02 | O app deve ser desenvolvido em React Native com Expo e TypeScript | Tecnologia |
| RNF03 | As telas não devem acessar os dados diretamente: todo acesso passa pela camada de serviços, para permitir trocar a fonte de dados (local → Firebase) sem alterar as telas | Manutenibilidade |
| RNF04 | A atualização de pedidos e da posição do entregador deve chegar às outras telas em até poucos segundos, sem o usuário recarregar | Desempenho |
| RNF05 | A sacola deve continuar salva ao fechar e abrir o app | Usabilidade |
| RNF06 | O app deve pedir permissão antes de usar localização, câmera/galeria e notificações, explicando o motivo | Privacidade |
| RNF07 | Botões e áreas de toque devem ter no mínimo 44 pt, e o app deve seguir uma identidade visual única (laranja PetGo) | Usabilidade |
| RNF08 | As regras de negócio (transições de status, estoque, cupons) devem ser validadas no serviço, não só na tela | Confiabilidade |
| RNF09 | O app deve funcionar sem chave paga de mapas, usando um mapa simplificado quando o mapa nativo não estiver disponível | Disponibilidade |
| RNF10 | O código deve passar na verificação de tipos (TypeScript) e no lint (ESLint) antes de cada publicação | Qualidade |
| RNF11 | Novas espécies de animais devem poder ser incluídas apenas cadastrando dados, sem alterar o código | Extensibilidade |

### 2.3 Regras de negócio

| ID | Regra |
|---|---|
| RN01 | Um pedido contém produtos de uma única loja. Ao adicionar item de outra loja, o app pergunta se deve esvaziar a sacola |
| RN02 | O pedido segue o fluxo: aguardando → aceito → preparando → pronto → a caminho → entregue. A loja pode cancelar até "preparando", informando o motivo |
| RN03 | Ao criar o pedido, o estoque dos produtos é reduzido. Ao cancelar, o estoque é devolvido |
| RN04 | O pedido não pode ser feito se a loja estiver fechada, se o valor for menor que o pedido mínimo ou se faltar estoque |
| RN05 | O cupom é validado de novo no momento de criar o pedido (validade, valor mínimo e loja) |
| RN06 | A entrega só é concluída com o código de 4 dígitos correto |
| RN07 | Um pedido só pode ser aceito por um entregador |
| RN08 | O consumo diário de ração é estimado por 70 × peso^0,75 kcal × fator da fase da vida ÷ 3,6 kcal/g. O aviso aparece com 10 dias ou menos, e a notificação é agendada para 3 dias antes de acabar |
| RN09 | Um produto é recomendado para o pet quando bate a espécie, o porte e a fase da vida (filhote: menos de 1 ano; sênior: a partir de 7 anos para cães e 10 para gatos) |
| RN10 | Uma loja nova começa fechada e só aparece para os clientes depois de preencher o endereço |

---

## 3. Histórias de usuário

Formato: **Como** [perfil], **quero** [ação], **para** [benefício].
Cada história tem critérios de aceitação e os requisitos que atende (veja [2-requisitos](#2-requisitos)).

### Personas

| Persona | Quem é |
|---|---|
| **Ana, tutora** | 29 anos, mora em apartamento em São Paulo com o Thor (labrador, 30 kg) e a Mia (gata filhote). Trabalha o dia todo e pede quase tudo por app |
| **Carlos, dono de pet shop** | 45 anos, dono do Pet Shop Amigo Fiel. Vende bem no balcão, mas perde clientes para as grandes redes online |
| **Bruno, entregador** | 24 anos, faz entregas de moto por apps e quer mais corridas no fim do dia |

### Cliente

**HU01: Cadastrar meus pets** (RF04)
Como tutora, quero cadastrar meus pets com espécie, porte e peso, para receber recomendações certas para cada um.
- [x] Posso cadastrar mais de um pet, com ou sem foto.
- [x] Escolho a espécie e o porte em botões, sem digitar.
- [x] Posso editar e remover um pet.

**HU02: Encontrar lojas perto de mim** (RF06, RF07)
Como tutora, quero ver os pet shops próximos e em que horário estão abertos, para escolher onde comprar.
- [x] A lista mostra distância, nota, taxa e tempo de entrega.
- [x] Lojas fechadas aparecem marcadas e não aceitam pedido.
- [x] Posso ver as lojas num mapa e tocar num pino para abrir a loja.

**HU03: Buscar e filtrar produtos** (RF08, RF09)
Como tutora, quero buscar "ração" e filtrar por cachorro de porte grande, para achar rápido o que o Thor come.
- [x] A busca procura no nome, na marca e na descrição do produto.
- [x] Posso combinar filtros e ordenar por preço ou avaliação.
- [x] Atalhos "Para Thor" e "Para Mia" aplicam os filtros do pet.

**HU04: Comprar** (RF10–RF13)
Como tutora, quero adicionar produtos à sacola e pagar em poucos passos, para não perder tempo.
- [x] A sacola mostra subtotal, taxa de entrega e total.
- [x] Escolho o endereço e o pagamento (Pix, cartão ou dinheiro com troco).
- [x] Posso aplicar um cupom e ver o desconto antes de confirmar.
- [x] Se a loja fechar ou faltar estoque, o app avisa e não cria o pedido.

**HU05: Acompanhar a entrega** (RF14, RF15)
Como tutora, quero ver em que etapa está o pedido e onde está o entregador, para saber quando vai chegar.
- [x] A linha do tempo mostra cada etapa com o horário.
- [x] Quando o pedido sai, vejo o entregador se mexendo no mapa.
- [x] Vejo o código de 4 dígitos para informar ao entregador.

**HU06: Pedir de novo** (RF16)
Como tutora, quero repetir uma compra antiga com um toque, porque compro sempre a mesma ração.
- [x] No histórico, "Pedir de novo" coloca os mesmos itens na sacola.
- [x] Itens sem estoque ficam de fora e o app avisa.

**HU07: Não ficar sem ração** (RF21, RF22)
Como tutora, quero ser avisada antes de a ração acabar e poder assinar a recompra, para nunca ficar sem.
- [x] A tela inicial mostra quantos dias de ração restam para cada pet.
- [x] Recebo uma notificação 3 dias antes de acabar.
- [x] Posso assinar a entrega automática, com o intervalo sugerido pelo consumo do pet, e pausar ou cancelar.

**HU08: Falar com a loja e avaliar** (RF18, RF20)
Como tutora, quero tirar dúvidas com a loja e avaliar a compra, para comprar com confiança.
- [x] Abro um chat com a loja a partir da página dela ou do pedido.
- [x] Depois da entrega, avalio o pedido e os produtos com estrelas e comentário.
- [x] Vejo a resposta da loja à minha avaliação.

### Loja

**HU09: Receber pedidos na hora** (RF23–RF25)
Como dono de pet shop, quero ver os pedidos novos assim que chegam, para preparar rápido.
- [x] Pedidos novos aparecem sozinhos, sem recarregar, com um contador na aba.
- [x] Aceito ou recuso com motivo (sem estoque, loja fechando, fora da área...).
- [x] Avanço o pedido para "em preparo" e "pronto para entrega".

**HU10: Gerenciar meus produtos** (RF26)
Como dono de pet shop, quero cadastrar produtos com foto, preço e estoque, para manter o catálogo atualizado.
- [x] Escolho a foto da galeria do celular.
- [x] Defino preço, promoção, estoque, espécies, porte e peso do pacote.
- [x] Filtro rápido de produtos com estoque baixo.

**HU11: Controlar a loja** (RF27, RF29, RF30)
Como dono de pet shop, quero abrir e fechar a loja, responder avaliações e criar cupons, para atrair e manter clientes.
- [x] Um botão abre ou fecha a loja na hora.
- [x] Vejo a nota média e respondo cada avaliação.
- [x] Crio cupons de porcentagem, valor fixo ou frete grátis, com valor mínimo e validade.

### Entregador

**HU12: Pegar uma entrega** (RF31, RF32)
Como entregador, quero ver as entregas disponíveis e quanto vou ganhar, para escolher a corrida.
- [x] A lista atualiza sozinha quando uma loja marca um pedido como pronto.
- [x] Vejo a loja, o bairro do cliente, a distância e o valor.
- [x] Quando aceito, a entrega some da lista dos outros entregadores.

**HU13: Fazer a entrega** (RF33, RF34)
Como entregador, quero seguir a rota e confirmar a entrega com segurança, para receber pela corrida.
- [x] Vejo a rota até a loja e depois até o cliente, e posso abrir no app de mapas.
- [x] Minha localização é enviada ao cliente (GPS real ou simulado).
- [x] Só concluo a entrega digitando o código correto do cliente.

**HU14: Ver meus ganhos** (RF35)
Como entregador, quero ver quanto ganhei hoje e na semana, para controlar minha renda.
- [x] Vejo o total do dia, dos últimos 7 dias e o histórico de entregas.

---

## 4. Arquitetura

### 4.1 Tecnologias

| Camada | Tecnologia | Por quê |
|---|---|---|
| Base | **Expo SDK 58**, **React Native 0.88**, **React 19** | Um código só para Android, iOS e web. Build do APK na nuvem (EAS), sem Android Studio |
| Linguagem | **TypeScript** | Tipos evitam erros nos modelos (pedido, produto, pet...) e ajudam a manter o código |
| Navegação | **Expo Router** | Navegação por arquivos: cada arquivo em `src/app/` é uma tela |
| Estado global | **Zustand** | Simples e leve. Usado para o login, a sacola (salva no aparelho) e os favoritos |
| Dados locais | **AsyncStorage** | Guarda os dados de demonstração no aparelho até o Firebase ser ligado |
| Mapas | **react-native-maps** | Mapa das lojas e rota do entregador |
| Recursos do aparelho | **expo-location**, **expo-image-picker**, **expo-notifications** | GPS do entregador, fotos de pets e produtos, lembrete de ração |
| Qualidade | **ESLint** + **React Compiler** | Lint e otimização automática das telas |
| Publicação | **EAS Build** (APK) e **GitHub Actions** + **GitHub Pages** (versão web) | Build e deploy automáticos |

### 4.2 Visão em camadas

```mermaid
flowchart TB
  subgraph UI["Telas (src/app) e componentes (src/components)"]
    C[Cliente]:::c
    L[Loja]:::c
    E[Entregador]:::c
  end
  subgraph LOGIC["Lógica do app"]
    H["Hooks (src/hooks)<br/>pedidos em tempo real, rastreio, lembretes"]
    S["Estado global (src/store)<br/>login, sacola, favoritos"]
    U["Regras puras (src/utils)<br/>consumo de ração, cupons, distância, filtros"]
  end
  subgraph SERV["Camada de serviços (src/services)"]
    T["types.ts<br/>contratos (interfaces)"]
    I["index.ts<br/>escolhe a implementação"]
    M["mock/<br/>AsyncStorage (atual)"]
    F["firebase/<br/>Firestore (próxima etapa)"]:::f
  end
  UI --> H & S & U
  H --> I
  S --> I
  I --> T
  M -. implementa .-> T
  F -. implementa .-> T
  classDef c fill:#FFE8D1,stroke:#FF7A00
  classDef f stroke-dasharray:4 3
```

**Regra principal:** as telas nunca acessam o banco. Elas chamam serviços (`orderService.create(...)`,
`deliveryService.accept(...)`), definidos como interfaces em `src/services/types.ts`.

Hoje esses serviços são implementados em `src/services/mock/`, gravando no AsyncStorage. Cada
"coleção" do mock avisa quem está inscrito quando um dado muda, imitando o tempo real do Firestore.
Para ligar o Firebase, basta criar `src/services/firebase/` com as mesmas interfaces e trocar as
linhas de `src/services/index.ts`. **Nenhuma tela muda.**

São 12 serviços: `auth`, `catalog`, `pet`, `address`, `order`, `storeAdmin`, `delivery`,
`favorite`, `review`, `coupon`, `chat` e `subscription`.

### 4.3 Navegação

```mermaid
flowchart LR
  R["_layout.tsx<br/>(raiz)"] --> A["(auth)<br/>boas-vindas · login · cadastro"]
  R --> CL["cliente/"]
  R --> LJ["loja/"]
  R --> EN["entregador/"]
  CL --> CT["(tabs)<br/>Início · Buscar · Pedidos · Perfil"]
  CL --> CS["loja/[id] · produto/[id] · carrinho · checkout<br/>pedido/[id] · mapa · pets · endereços · favoritos<br/>chat · avaliar · assinar · assinaturas"]
  LJ --> LT["(tabs)<br/>Pedidos · Produtos · Mensagens · Minha loja · Perfil"]
  LJ --> LS["pedido/[id] · produto/[id] · chat · cupons · avaliações"]
  EN --> ET["(tabs)<br/>Entregas · Ganhos · Perfil"]
  EN --> ES["entrega/[id]"]
```

- Cada perfil tem a sua pasta com um `_layout.tsx` (pilha de telas) e um grupo `(tabs)` (abas de baixo).
- O componente `RoleGuard` confere o perfil do usuário logado e redireciona quem tentar abrir a área de outro perfil.
- Ao todo são 39 telas, em 124 arquivos TypeScript, com cerca de 10 mil linhas.

### 4.4 Fluxo de um pedido entre os três perfis

```mermaid
sequenceDiagram
  actor Cli as Cliente
  participant OS as orderService
  actor Loj as Loja
  actor Ent as Entregador
  Cli->>OS: create(sacola, endereço, pagamento, cupom)
  Note over OS: valida loja aberta, pedido mínimo,<br/>estoque e cupom · baixa o estoque
  OS-->>Loj: pedido novo (tempo real)
  Loj->>OS: aceito → preparando → pronto
  OS-->>Cli: status atualizado (tempo real)
  OS-->>Ent: entrega disponível (tempo real)
  Ent->>OS: accept() · pickup()
  loop a cada 3 s
    Ent->>OS: posição do entregador
    OS-->>Cli: entregador no mapa
  end
  Cli-->>Ent: informa o código de 4 dígitos
  Ent->>OS: complete(código)
  OS-->>Cli: entregue → pode avaliar
```

### 4.5 Estados do pedido

As transições permitidas ficam numa tabela em `src/services/mock/orders.ts`. Qualquer outra
mudança é recusada pelo serviço, mesmo que a tela tente.

```mermaid
stateDiagram-v2
  [*] --> aguardando: cliente faz o pedido
  aguardando --> aceito: loja aceita
  aguardando --> cancelado: loja recusa
  aceito --> preparando
  aceito --> cancelado
  preparando --> pronto
  preparando --> cancelado
  pronto --> a_caminho: entregador retira
  a_caminho --> entregue: código correto
  entregue --> [*]
  cancelado --> [*]: estoque devolvido
```

### 4.6 Modelo de dados

```mermaid
flowchart TB
  SP[Species] -->|classifica| PET[Pet]
  U[User<br/>cliente · loja · entregador] -->|tem| PET
  U -->|tem| AD[Address]
  U -->|é dono de| ST[Store]
  ST -->|vende| PR[Product]
  ST -->|cria| CP[Coupon]
  U -->|faz / entrega| OR[Order]
  ST -->|recebe| OR
  OR -->|contém| OI[OrderItem]
  PR -.->|copiado em| OI
  OR -->|gera| RV[Review]
  U -->|assina| SB[Subscription]
  PR -.-> SB
  U -->|marca| FV[Favorite]
  U -->|conversa| CH[Chat]
  ST -->|conversa| CH
  CH -->|tem| CM[ChatMessage]
```

Os mesmos tipos (`src/types/models.ts`) servem para o mock e, depois, para as coleções do Firestore.

Principais campos de cada entidade:

| Entidade | Campos principais |
|---|---|
| User | id, name, email, role (cliente, loja, entregador), vehicle |
| Pet | speciesId, size, weightKg, birthDate, foodPackage |
| Store | name, address, isOpen, deliveryFee, minOrder, rating |
| Product | categoryId, price, promoPrice, stock, speciesIds, sizes, lifeStages, packageKg |
| Order | status, items, subtotal, deliveryFee, discount, total, deliveryCode, statusHistory, courierLocation |
| Coupon | code, type (percent, fixed, frete_gratis), value, minOrder, expiresAt |
| Subscription | productId, petId, intervalDays, nextDeliveryDate, active |

Decisões importantes do modelo:

- **O pedido guarda cópias** do nome e do preço dos itens, do endereço e do nome do cliente. Se o
  produto mudar de preço depois, o histórico continua certo.
- **Espécie é dado, não código.** Incluir pássaros ou peixes é só cadastrar uma nova espécie.
- **`statusHistory`** guarda o horário de cada etapa, para a linha do tempo do pedido.

### 4.7 Organização das pastas

```
src/
├── app/            # Telas (Expo Router): (auth), cliente, loja, entregador
├── components/     # Componentes reutilizáveis; ui/ = botões, campos, chips, estrelas
├── data/           # Dados de demonstração: lojas, 80 produtos, contas, pedidos e cupons
├── hooks/          # useStoreOrders, useCourierOrders, useDeliveryTracking, useFoodStatuses...
├── services/       # types.ts (contratos) · index.ts (escolha) · mock/ (implementação local)
├── store/          # Zustand: auth, cart (persistida), favorites
├── theme/          # Cores, espaçamentos e fontes (laranja #FF7A00)
├── types/          # models.ts: User, Pet, Store, Product, Order, Coupon, Chat...
└── utils/          # Regras puras: food.ts, coupons.ts, geo.ts, pets.ts, products.ts...
```

### 4.8 Recursos do aparelho

| Recurso | Onde é usado | Permissão |
|---|---|---|
| Localização (GPS) | Posição do entregador no modo GPS (a distância das lojas usa o endereço padrão do cliente) | Pedida quando o entregador escolhe o modo GPS |
| Câmera / galeria | Foto do pet e dos produtos | Pedida ao escolher a foto |
| Notificações locais | Lembrete 3 dias antes de a ração acabar | Pedida quando o app agenda o primeiro lembrete |
| Mapa nativo | Mapa das lojas e rota da entrega | Sem chave do Google Maps no APK, o app usa um mapa simplificado desenhado pelo próprio app |

### 4.9 Próxima etapa: Firebase

| Serviço do Firebase | Substitui |
|---|---|
| Authentication | `mock/auth.ts` (login e cadastro) |
| Firestore (`onSnapshot`) | `mock/collection.ts` (dados e tempo real) |
| Storage | Fotos de pets e produtos (hoje ficam no aparelho) |
| Cloud Messaging | Notificações push de status do pedido |
| Cloud Functions | Geração diária dos pedidos de assinatura (hoje feita ao abrir o app) |

---

## 5. Plano e registro de testes

### 5.1 Estratégia

| Tipo | Como é feito | Quando |
|---|---|---|
| **Verificação estática** | `npx tsc --noEmit` (tipos) e `npx eslint .` (lint, incluindo as regras do React Compiler) | A cada alteração e automaticamente na GitHub Action antes de publicar |
| **Testes funcionais de ponta a ponta** | Execução dos fluxos completos dos três perfis na versão web, com navegador automatizado (Playwright) | Ao fim de cada fase |
| **Testes manuais no aparelho** | Roteiro abaixo, executado no Expo Go e no APK instalado | Antes da entrega |

Os testes funcionais usam as contas de demonstração (senha `123456`): `cliente@petgo.com`,
`loja@petgo.com` e `entregador@petgo.com`.

### 5.2 Casos de teste

Resultado: ✅ passou (teste automatizado na versão web) · ⬜ a executar · – não se aplica à web.

| ID | Caso de teste | Passos | Resultado esperado | Web | Aparelho |
|---|---|---|---|---|---|
| CT01 | Login por perfil | Entrar com cada conta demo | Cada perfil abre a sua área com as suas abas | ✅ | ⬜ |
| CT02 | Bloqueio entre perfis | Logado como cliente, abrir uma rota de `/loja` | O app redireciona para a área do cliente | ⬜ | ⬜ |
| CT03 | Cadastro | Criar conta de tutor, loja e entregador | Conta criada e login automático no perfil escolhido | ⬜ | ⬜ |
| CT04 | Cadastro de pet | Adicionar um pet com foto, espécie, porte e peso | Pet aparece na lista e nos atalhos da busca | ⬜ | ⬜ |
| CT05 | Busca e filtros | Buscar "ração", filtrar Cachorro + Grande, ordenar por menor preço | Só aparecem rações de cães grandes, da mais barata à mais cara | ✅ | ⬜ |
| CT06 | Sacola de outra loja | Com itens da loja A, adicionar produto da loja B | O app pergunta se deve esvaziar a sacola | ✅ | ⬜ |
| CT07 | Pedido mínimo | Tentar finalizar abaixo do pedido mínimo | Mensagem com o valor mínimo; pedido não é criado | ⬜ | ⬜ |
| CT08 | Cupom | Aplicar `PETGO10` num pedido acima de R$ 50 | Desconto de 10% no resumo e no pedido | ✅ | ⬜ |
| CT09 | Cupom inválido | Aplicar `AMIGO15` abaixo de R$ 100 | Mensagem de valor mínimo; cupom não aplicado | ⬜ | ⬜ |
| CT10 | Baixa de estoque | Fazer pedido de 2 unidades e ver o produto na loja | Estoque diminui 2 | ✅ | ⬜ |
| CT11 | Loja recebe pedido | Cliente faz pedido; entrar como loja | Pedido aparece em "Novos" com contador na aba | ✅ | ⬜ |
| CT12 | Recusa com motivo | Loja recusa com "Produto sem estoque" | Cliente vê "Cancelado" e o motivo; estoque volta | ✅ | ⬜ |
| CT13 | Transição inválida | Tentar marcar como entregue um pedido "aguardando" | Serviço recusa a mudança | ⬜ | ⬜ |
| CT14 | Entrega disponível | Loja marca "Pronto"; entrar como entregador | Pedido aparece em "Disponíveis agora" | ✅ | ⬜ |
| CT15 | Rastreio simulado | Entregador retira o pedido no modo simulado | Cliente vê o entregador andar no mapa até chegar (~90 s) | ✅ | ⬜ |
| CT16 | Código errado | Entregador digita código errado | Entrega não é concluída; mensagem de erro | ✅ | ⬜ |
| CT17 | Conclusão | Entregador digita o código certo | Pedido "Entregue" para o cliente; ganho somado ao entregador | ✅ | ⬜ |
| CT18 | Avaliação e resposta | Cliente avalia; loja responde | Cliente vê a resposta da loja no pedido | ✅ | ⬜ |
| CT19 | Chat | Cliente envia mensagem; loja responde | Mensagens aparecem dos dois lados e o contador de não lidas zera ao abrir | ✅ | ⬜ |
| CT20 | Pedir de novo | No histórico, tocar em "Pedir de novo" | Mesmos itens na sacola; indisponíveis ficam de fora com aviso | ⬜ | ⬜ |
| CT21 | Lembrete de ração | Abrir a tela inicial do cliente demo | Avisos de ração da Mia e do Thor com dias restantes | ✅ | ⬜ |
| CT22 | Notificação | No aparelho, permitir notificações | Lembrete agendado para 3 dias antes de acabar | – | ⬜ |
| CT23 | Assinatura | Assinar ração a cada 40 dias com "fazer o primeiro pedido agora" | Assinatura criada e pedido gerado para a loja | ✅ | ⬜ |
| CT24 | Sacola persistente | Adicionar itens, fechar e abrir o app | Itens continuam na sacola | ⬜ | ⬜ |
| CT25 | Foto da galeria | Loja troca a foto de um produto | Foto nova aparece no produto | ⬜ | ⬜ |
| CT26 | GPS real | Entregador escolhe "GPS do celular" | Permissão pedida; posição real enviada ao cliente | – | ⬜ |

### 5.3 Resultados da verificação estática

```
npx tsc --noEmit   → 0 erros
npx eslint .       → 0 erros, 0 avisos
```

### 5.4 Limitações conhecidas

- Os dados ficam no próprio aparelho: cliente, loja e entregador precisam usar o mesmo aparelho
  (trocando de conta) até o Firebase ser ligado.
- No APK, o mapa aparece no modo simplificado, porque o projeto ainda não tem chave própria do
  Google Maps. No Expo Go o mapa real aparece.
- O pagamento é simulado: nenhuma cobrança é feita.

---

## 6. Manual de instalação e uso

### 6.1 Instalar o APK no Android

O APK está na página de [Releases](https://github.com/pedrodero2026/PetGo/releases) do GitHub
(arquivo `PetGo.apk`). Ele não fica dentro das pastas do repositório porque tem mais de 100 MB,
o limite do GitHub para um arquivo.

1. Copie o arquivo `PetGo.apk` para o celular, ou abra o link de download direto no celular.
2. Toque no arquivo para instalar.
3. Se o Android pedir, permita **instalar apps desconhecidos** para o navegador ou o gerenciador de arquivos.
4. Se o Play Protect avisar que o app é desconhecido, toque em **Instalar mesmo assim**. O aviso
   aparece porque o app não veio da Play Store.
5. Abra o **PetGo**.

Requisitos: Android 7.0 ou mais novo. O arquivo tem cerca de 107 MB, porque inclui as bibliotecas
para todos os tipos de processador (celulares e emuladores).

### 6.2 Usar sem instalar (navegador)

🌐 **https://pedrodero2026.github.io/PetGo/**

Abre no navegador do computador ou do celular. No navegador o mapa aparece simplificado e não há
notificações.

### 6.3 Rodar a partir do código-fonte

Pré-requisitos: **Node.js 20+**, **Git** e o app **Expo Go** no celular (mesma rede Wi-Fi do computador).

```bash
git clone https://github.com/pedrodero2026/PetGo.git
cd PetGo
npm install
npx expo start
```

Leia o QR code com o Expo Go (Android) ou com a câmera (iOS).

| Problema | Solução |
|---|---|
| Windows: "running scripts is disabled on this system" | `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, ou use `npm.cmd` / `npx.cmd` |
| O celular não conecta ao servidor | `npx expo start --tunnel` |
| Erro `ENOENT ... codesigning` | Faça login na conta Expo quando o terminal pedir, ou rode com `EXPO_OFFLINE=1` |
| "Project is incompatible with this version of Expo Go" | Atualize o Expo Go (o projeto usa o SDK 58) |

### 6.4 Gerar um novo APK

O build é feito na nuvem pelo EAS (Expo Application Services), sem Android Studio:

```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

O perfil `preview` (em `eas.json`) gera um APK para instalação direta. O perfil `production` gera
o `.aab` para a Play Store.

### 6.5 Contas de demonstração

Senha de todas: `123456`. A tela de login tem atalhos que preenchem as contas.

| Perfil | E-mail | O que já vem cadastrado |
|---|---|---|
| Cliente | cliente@petgo.com | Ana, com 2 pets (Thor e Mia), 1 endereço e 1 pedido entregue há 30 dias |
| Loja | loja@petgo.com | Carlos, dono do Pet Shop Amigo Fiel |
| Entregador | entregador@petgo.com | Bruno, de moto |

Cupons de exemplo: `PETGO10` (10% acima de R$ 50), `FRETEGRATIS` (acima de R$ 80) e `AMIGO15`
(R$ 15 no Pet Shop Amigo Fiel, acima de R$ 100).

### 6.6 Roteiro rápido de uso (um pedido completo)

Como os dados ficam no aparelho, os três perfis são testados no mesmo celular, trocando de conta.

1. **Cliente:** entre com `cliente@petgo.com`, abra o *Pet Shop Amigo Fiel*, adicione uma ração e
   finalize o pedido com o cupom `PETGO10`.
2. **Loja:** saia (Perfil → Sair) e entre com `loja@petgo.com`. Aceite o pedido, toque em
   **Começar a separar** e depois em **Pronto para entrega**.
3. **Entregador:** entre com `entregador@petgo.com`, aceite a entrega e toque em **Retirei o pedido**.
   Deixe o modo **Simulado** ligado.
4. **Cliente:** entre de novo com `cliente@petgo.com` e abra o pedido. O entregador está andando no
   mapa. Anote o **código de entrega**.
5. **Entregador:** digite o código e toque em **Confirmar entrega**.
6. **Cliente:** o pedido aparece como **Entregue**. Toque em **Avaliar**.

Telas de referência de cada etapa: [docs/telas](https://github.com/pedrodero2026/PetGo/blob/main/docs/telas/README.md).
