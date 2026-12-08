# 5. Plano e registro de testes

## 5.1 Estratégia

| Tipo | Como é feito | Quando |
|---|---|---|
| **Verificação estática** | `npx tsc --noEmit` (tipos) e `npx eslint .` (lint, incluindo as regras do React Compiler) | A cada alteração e automaticamente na GitHub Action antes de publicar |
| **Testes funcionais de ponta a ponta** | Execução dos fluxos completos dos três perfis na versão web, com navegador automatizado (Playwright) | Ao fim de cada fase |
| **Testes manuais no aparelho** | Roteiro abaixo, executado no Expo Go e no APK instalado | Antes da entrega |

Os testes funcionais usam as contas de demonstração (senha `123456`): `cliente@petgo.com`,
`loja@petgo.com` e `entregador@petgo.com`.

## 5.2 Casos de teste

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

## 5.3 Resultados da verificação estática

```
npx tsc --noEmit   → 0 erros
npx eslint .       → 0 erros, 0 avisos
```

## 5.4 Limitações conhecidas

- Os dados ficam no próprio aparelho: cliente, loja e entregador precisam usar o mesmo aparelho
  (trocando de conta) até o Firebase ser ligado.
- No APK, o mapa aparece no modo simplificado, porque o projeto ainda não tem chave própria do
  Google Maps. No Expo Go o mapa real aparece.
- O pagamento é simulado: nenhuma cobrança é feita.
