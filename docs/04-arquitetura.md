# 4. Arquitetura

## 4.1 Tecnologias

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

## 4.2 Visão em camadas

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

## 4.3 Navegação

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

## 4.4 Fluxo de um pedido entre os três perfis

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

## 4.5 Estados do pedido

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

## 4.6 Modelo de dados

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

## 4.7 Organização das pastas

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

## 4.8 Recursos do aparelho

| Recurso | Onde é usado | Permissão |
|---|---|---|
| Localização (GPS) | Posição do entregador no modo GPS (a distância das lojas usa o endereço padrão do cliente) | Pedida quando o entregador escolhe o modo GPS |
| Câmera / galeria | Foto do pet e dos produtos | Pedida ao escolher a foto |
| Notificações locais | Lembrete 3 dias antes de a ração acabar | Pedida quando o app agenda o primeiro lembrete |
| Mapa nativo | Mapa das lojas e rota da entrega | Sem chave do Google Maps no APK, o app usa um mapa simplificado desenhado pelo próprio app |

## 4.9 Próxima etapa: Firebase

| Serviço do Firebase | Substitui |
|---|---|
| Authentication | `mock/auth.ts` (login e cadastro) |
| Firestore (`onSnapshot`) | `mock/collection.ts` (dados e tempo real) |
| Storage | Fotos de pets e produtos (hoje ficam no aparelho) |
| Cloud Messaging | Notificações push de status do pedido |
| Cloud Functions | Geração diária dos pedidos de assinatura (hoje feita ao abrir o app) |
