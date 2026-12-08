# 2. Requisitos

Prioridade: **Alta** = essencial para o app funcionar · **Média** = importante · **Baixa** = desejável.
Status: ✅ implementado · 🔜 planejado para a integração com o Firebase.

## 2.1 Requisitos funcionais

### Acesso

| ID | Requisito | Prioridade | Status |
|---|---|---|---|
| RF01 | O usuário deve poder criar conta escolhendo o perfil: cliente, loja ou entregador | Alta | ✅ |
| RF02 | O usuário deve poder entrar com e-mail e senha e sair da conta | Alta | ✅ |
| RF03 | O app deve levar cada perfil para a sua área e impedir o acesso às áreas dos outros perfis | Alta | ✅ |

### Cliente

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

### Loja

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

### Entregador

| ID | Requisito | Prioridade | Status |
|---|---|---|---|
| RF31 | O entregador deve ver em tempo real os pedidos prontos para retirada | Alta | ✅ |
| RF32 | O entregador deve poder aceitar uma entrega e ver a rota até a loja e até o cliente | Alta | ✅ |
| RF33 | O entregador deve compartilhar a localização em tempo real (GPS do celular ou modo simulado) | Alta | ✅ |
| RF34 | O entregador deve confirmar a entrega com o código de 4 dígitos informado pelo cliente | Alta | ✅ |
| RF35 | O entregador deve ver os ganhos do dia, da semana e o histórico | Média | ✅ |

## 2.2 Requisitos não funcionais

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

## 2.3 Regras de negócio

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
