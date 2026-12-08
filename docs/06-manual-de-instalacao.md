# 6. Manual de instalação e uso

## 6.1 Instalar o APK no Android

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

## 6.2 Usar sem instalar (navegador)

🌐 **https://pedrodero2026.github.io/PetGo/**

Abre no navegador do computador ou do celular. No navegador o mapa aparece simplificado e não há
notificações.

## 6.3 Rodar a partir do código-fonte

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

## 6.4 Gerar um novo APK

O build é feito na nuvem pelo EAS (Expo Application Services), sem Android Studio:

```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

O perfil `preview` (em `eas.json`) gera um APK para instalação direta. O perfil `production` gera
o `.aab` para a Play Store.

## 6.5 Contas de demonstração

Senha de todas: `123456`. A tela de login tem atalhos que preenchem as contas.

| Perfil | E-mail | O que já vem cadastrado |
|---|---|---|
| Cliente | cliente@petgo.com | Ana, com 2 pets (Thor e Mia), 1 endereço e 1 pedido entregue há 30 dias |
| Loja | loja@petgo.com | Carlos, dono do Pet Shop Amigo Fiel |
| Entregador | entregador@petgo.com | Bruno, de moto |

Cupons de exemplo: `PETGO10` (10% acima de R$ 50), `FRETEGRATIS` (acima de R$ 80) e `AMIGO15`
(R$ 15 no Pet Shop Amigo Fiel, acima de R$ 100).

## 6.6 Roteiro rápido de uso (um pedido completo)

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

Telas de referência de cada etapa: [docs/telas](telas/README.md).
