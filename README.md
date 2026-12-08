# Eskinax

Caixa (PDV), estoque, fechamento de caixa, relatórios e ranking gamificado da equipe para a adega.
Roda no navegador do PC (modo kiosk) e no celular (instalado como app). Os dados ficam no Firebase e aparecem em todos os aparelhos na hora; sem internet, as vendas ficam guardadas no aparelho e sobem quando a conexão volta.

Link: https://probrunogc.github.io/eskinax/

## Arquivos

| Arquivo | O que é |
| --- | --- |
| `index.html` | O app inteiro (HTML, CSS e JS num arquivo só) |
| `manifest.webmanifest` + ícones | Instalação como app no celular |
| `sw.js` | Guarda o app no aparelho para abrir sem internet |
| `firestore.rules` | Regras de segurança para colar no Firebase |

## Configurar o Firebase (uma vez)

1. console.firebase.google.com → Adicionar projeto → `eskinax`.
2. Firestore Database → Criar banco → modo produção → `southamerica-east1`.
3. Authentication → E-mail/senha → ativar → Usuários → Adicionar usuário (e-mail e senha do bar).
4. Firestore → Regras → cole o conteúdo de `firestore.rules`, com o e-mail do passo 3 → Publicar.
5. Configurações do projeto → Seus apps → Web → copie o `firebaseConfig` e coloque em `const FB_CONFIG=` no `index.html`.

Sem o `FB_CONFIG` no código, o app pede para colar a configuração na primeira tela (fica salva só naquele aparelho) ou deixa usar sem nuvem.

## Usar

- PC em modo kiosk: atalho do Chrome com `chrome.exe --kiosk https://probrunogc.github.io/eskinax/`
- Celular: abrir o link → menu do navegador → Instalar app / Adicionar à tela inicial.
- Primeira vez: no Caixa, toque em "Carregar catálogo do Eskina (36 produtos)" e confira preços, custos e quantidades em Estoque.

## Como os dados são guardados (Firestore)

- `products/{id}`: produto (nome, categoria, preço, custo, mínimo, ficha técnica)
- `ops/{id}`: pessoas da equipe
- `cfg/main`: ajustes (loja, meta, Pix, PIN)
- `stock/{id}`: contagem base do estoque (o app refaz a cada 10 dias)
- `days/{data}_{aparelho}`: vendas (`s`), entradas e contagens (`e`) e caixa (`c`) do dia, um documento por aparelho

O saldo do estoque é a contagem base mais entradas, menos vendas, considerando contagens manuais. O dia vira às 6h.
