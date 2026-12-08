# 3. Histórias de usuário

Formato: **Como** [perfil], **quero** [ação], **para** [benefício].
Cada história tem critérios de aceitação e os requisitos que atende (veja [2-requisitos](02-requisitos.md)).

## Personas

| Persona | Quem é |
|---|---|
| **Ana, tutora** | 29 anos, mora em apartamento em São Paulo com o Thor (labrador, 30 kg) e a Mia (gata filhote). Trabalha o dia todo e pede quase tudo por app |
| **Carlos, dono de pet shop** | 45 anos, dono do Pet Shop Amigo Fiel. Vende bem no balcão, mas perde clientes para as grandes redes online |
| **Bruno, entregador** | 24 anos, faz entregas de moto por apps e quer mais corridas no fim do dia |

## Cliente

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

## Loja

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

## Entregador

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
