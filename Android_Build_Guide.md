# Guia de Exportação: Transformando o App Empoderada em APK

Este repositório foi construído usando uma arquitetura PWA (Progressive Web App). Isso significa que você já tem um aplicativo completo, com ícones e suporte offline (Service Worker). 

Para instalar nativamente como **APK** (Android) ou publicar na **Play Store**, você possui dois caminhos super rápidos:

## Caminho 1: PWABuilder (O Mais Fácil e Rápido)
1. Antes de tudo, hospede esta pasta gratuitamente na web. Sugiro o **Vercel** (`npx vercel`), **Netlify** ou **GitHub Pages**. Digamos que ficou: `https://seu-empoderada.vercel.app`.
2. Acesse o site oficial da Microsoft: [PWABuilder.com](https://www.pwabuilder.com/).
3. Cole o link do seu site recém-hospedado na barra principal e clique enter.
4. O PWABuilder analisará seu  `manifest.json` e `sw.js` (que já estão perfeitamente configurados) apontando a nota máxima.
5. Em "Store and App Store Build", clique em **Package For Android**.
6. A plataforma gerará um bundle baixável com o arquivo `.apk` (para instalar direto no celular de suas clientes/via WhatsApp) e também o `.aab` (pacote para lançar na PlayStore). 

## Caminho 2: Bubblewrap CLI (Para Desenvolvedores)
Se você estiver utilizando node local e quiser fazer via linha de comando (Sem precisar de hospedagem online primeiro).
1. Instale o CLI nativo do google com:
   `npm i -g @google/bubblewrap`
2. Na raiz da pasta `empoderada-app`, inicialize o projeto:
   `bubblewrap init --manifest=./manifest.json`
3. Ele pedirá algumas senhas para gerar a chave de desenvolvedor Android (`keystore`), basta definir.
4. Rode a compilação:
   `bubblewrap build`
5. O APK ficará pronto localmente dentro da sua pasta!

## Como Testar Agora Mesmo
Você pode testar esse app no seu computador, não abra dando 2 cliques, abra um servidor local:
1. Abra o terminal na pasta raiz `empoderada-app`.
2. Rode `npx serve` ou no python `python -m http.server 8000`.
3. Acesse `http://localhost:8000` ou a porta informada. 
No navegador Edge/Chrome vai aparecer um iconezinho na barra lateral da url dizendo "App Disponível: Instalar Empoderada". Ao clicar ali, ele instala na sua área de trabalho/Menu iniciar.
No seu celular, a barra inferior mostrará "Adicionar Empoderada à Tela Inicial".
