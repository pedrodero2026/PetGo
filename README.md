# PetGo: delivery de ração e produtos pet

`PPC-CC: PUC Poços de Caldas - Ciência da Computação`

`Disciplina: Engenharia de Software Móvel`

`2026 - Semestre 2`

## Integrantes

- Pedro de Mello Camargo (pedrodero2026 - E-mail GitHub)
- Flavio de Lima e Silva Neto (Usuário GitHub - E-mail GitHub)
- Diego Oliveira Peixoto (Usuário GitHub - E-mail GitHub)

## Professor

- [Will Ricardo dos Santos Machado](https://pucminas.instructure.com/courses/288258/users/29928)

*Os conteúdos a serem entregues são alinhados conforme solicitado pelo(a) professor(a) da disciplina.*

# Documentação

[Documentação](docs/README.md)

- [Visão geral](docs/01-visao-geral.md): problema, objetivos, motivação, público-alvo, potencial de negócio e monetização
- [Requisitos](docs/02-requisitos.md): requisitos funcionais, não funcionais e regras de negócio
- [Histórias de usuário](docs/03-historias-de-usuario.md)
- [Arquitetura](docs/04-arquitetura.md): tecnologias, camadas, navegação, fluxo do pedido e modelo de dados
- [Testes](docs/05-testes.md)
- [Manual de instalação e uso](docs/06-manual-de-instalacao.md)
- [Telas do app](docs/telas/README.md): capturas das 54 telas
- [Documentação completa em PDF](docs/Documentacao-PetGo.pdf)

# Apresentação

[Apresentação](docs/Roteiro-de-apresentacao-PetGo.pdf)

- Vídeo de apresentação: [link do vídeo]
- [Roteiro da apresentação e perguntas técnicas (PDF)](docs/Roteiro-de-apresentacao-PetGo.pdf)

# Código

[Código Fonte](src/)

- Aplicativo em **React Native** com **Expo SDK 58**, **TypeScript** e **Expo Router**
- Telas em [`src/app/`](src/app/), serviços em [`src/services/`](src/services/), modelos em [`src/types/models.ts`](src/types/models.ts)

---

## Sobre o projeto

O PetGo é um aplicativo de delivery de ração e produtos para animais domésticos, no estilo iFood.
Um único app atende três perfis:

| Perfil | O que faz |
|---|---|
| **Cliente (tutor)** | Cadastra os pets, encontra pet shops no mapa, compra, acompanha a entrega em tempo real, assina recompra automática |
| **Loja** | Recebe e gerencia pedidos em tempo real, cadastra produtos e estoque, conversa com clientes, cria cupons |
| **Entregador** | Aceita entregas, segue a rota e confirma a entrega com um código |

<p>
  <img src="docs/telas/2-cliente/01-inicio.png" width="200">
  <img src="docs/telas/2-cliente/08-produto.png" width="200">
  <img src="docs/telas/3-loja/01-pedidos-novos.png" width="200">
  <img src="docs/telas/2-cliente/24-pedido-a-caminho-mapa.png" width="200">
</p>

## Como usar

**APK (Android):** baixe o `PetGo.apk` na página de [Releases](https://github.com/pedrodero2026/PetGo/releases)
e instale no celular. Passo a passo no [manual de instalação](docs/06-manual-de-instalacao.md).

**No navegador, sem instalar:** https://pedrodero2026.github.io/PetGo/

**Pelo código-fonte** (Node.js 20+ e o app Expo Go no celular):

```bash
npm install
npx expo start
```

### Contas de demonstração

Senha de todas: `123456`. A tela de login tem atalhos que preenchem as contas.

| Perfil | E-mail |
|---|---|
| Cliente | cliente@petgo.com |
| Loja | loja@petgo.com |
| Entregador | entregador@petgo.com |

Cupons de exemplo: `PETGO10`, `FRETEGRATIS` e `AMIGO15`.

## Estrutura do repositório

```
docs/                    # Documentação, telas, PDFs e material da loja de apps
public/                  # Página da política de privacidade (publicada com a versão web)
assets/                  # Ícone e tela de abertura do app
src/
├── app/                 # Telas (Expo Router): (auth), cliente, loja, entregador
├── components/          # Componentes reutilizáveis
├── data/                # Dados de demonstração (lojas, produtos, contas, cupons)
├── hooks/               # Pedidos em tempo real, rastreio, lembretes de ração
├── services/            # Contratos (types.ts), escolha da implementação (index.ts) e mock/
├── store/               # Estado global (Zustand): login, sacola, favoritos
├── theme/               # Cores, espaçamentos e fontes
├── types/models.ts      # Modelos de dados
└── utils/               # Regras puras: consumo de ração, cupons, distância, filtros
```

As telas nunca acessam o banco diretamente: chamam os serviços de `src/services/`. Hoje eles usam
dados locais (AsyncStorage). Para ligar o Firebase basta criar `services/firebase/` com as mesmas
interfaces e trocar uma linha em `services/index.ts`, sem mexer nas telas.

## Verificações

```bash
npx tsc --noEmit
npx eslint .
```

A cada push no `main`, a GitHub Action [`publicar-web.yml`](.github/workflows/publicar-web.yml)
verifica o código e publica a versão web no GitHub Pages.
