# Eskinax para Windows

Programa que abre o Eskinax numa janela própria (sem navegador), com ícone, tela cheia e tela que não apaga.
Carrega sempre a versão publicada em https://probrunogc.github.io/eskinax/, então as atualizações do app chegam sozinhas, sem reinstalar.

Atalhos: F11 tela cheia · Ctrl+Shift+K modo caixa travado (sem sair da tela) · F5 recarregar.

## Gerar o instalador (Linux)

```
npm i -D electron@33 electron-builder@25 resedit@2
npx electron-builder --win --x64 --dir   # monta dist/win-unpacked com ícone (afterPack.js)
makensis installer.nsi                   # gera dist/Eskinax-Instalador.exe
```
