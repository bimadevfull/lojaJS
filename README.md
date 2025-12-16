# 🛒 Loja Virtual Completa

<div align="center">

![Status](https://img.shields.io/badge/Status-Ativo-success? style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**E-commerce completo com catálogo inteligente, carrinho dinâmico, gestão de estoque e checkout simulado**

[🎯 Demo ao Vivo](#) • [✨ Funcionalidades](#-funcionalidades) • [🚀 Instalação](#-instalação) • [📖 Documentação](#-documentação)

</div>

---

## 📋 Sobre o Projeto

**Loja Virtual Completa** é uma aplicação de e-commerce full-featured desenvolvida 100% em **Vanilla JavaScript** (sem frameworks), demonstrando um sistema completo de compras online com:

- ✅ **Catálogo dinâmico** com 18+ produtos
- ✅ **Filtros avançados** (categoria, preço, busca)
- ✅ **Carrinho inteligente** com persistência
- ✅ **Sistema de cupons** de desconto
- ✅ **Gestão de estoque** em tempo real
- ✅ **Checkout completo** (Cartão, PIX, Boleto)
- ✅ **Validação de pagamentos** simulada
- ✅ **Interface moderna** e responsiva

> **Nota**:  Todos os pagamentos são simulados para fins de demonstração educacional.

---

## ✨ Funcionalidades

### 🏪 Catálogo de Produtos

- **7 categorias**:  Eletrônicos, Moda, Casa e Cozinha, Esportes, Beleza, Games
- **Filtros inteligentes**:
  - Busca em tempo real (nome + descrição)
  - Filtro por categoria (chips interativos)
  - Slider de preço máximo
  - Ordenação (relevância, preço, mais vendidos)
- **Cards detalhados**:  imagem, preço, avaliação, estoque
- **Modal de detalhes**: visualização completa do produto

### 🛒 Carrinho de Compras

- **Gerenciamento completo**:
  - Adicionar/remover produtos
  - Ajustar quantidades (com validação de estoque)
  - Persistência em `localStorage`
  - Indicador visual de itens no header
- **Cálculos automáticos**:
  - Subtotal
  - Frete (Econômico/Expresso/Retirada)
  - Descontos por cupom
  - Total final
- **Sistema de cupons**:
  - `DESC10` → 10% de desconto
  - `FRETEGRATIS` → Frete grátis
  - `BEMVINDO` → R$ 20 OFF em compras acima de R$ 150

### 💳 Checkout Completo (4 Etapas)

#### **Etapa 1: Endereço de Entrega**
- Formulário com validação completa
- Campos: Nome, E-mail, Telefone, CEP, Endereço, Cidade, UF

#### **Etapa 2: Forma de Pagamento**

**Cartão de Crédito**
- Validação de número (algoritmo de Luhn)
- Validação de validade (MM/AA)
- Validação de CVV (3-4 dígitos)
- Feedback visual de erros

**PIX**
- QR Code gerado dinamicamente via API
- Código copia e cola
- Botão de cópia rápida

**Boleto Bancário**
- Linha digitável gerada automaticamente
- Botão de cópia rápida
- Aviso de processamento (2 dias úteis)

#### **Etapa 3: Revisão do Pedido**
- Lista completa de produtos
- Resumo de valores (subtotal, frete, descontos, total)
- Confirmação final

#### **Etapa 4: Pedido Concluído**
- Número do pedido gerado (formato: `LV-XXXXXXXXX`)
- Histórico salvo em `localStorage`
- Estoque atualizado automaticamente
- Carrinho limpo

### 📦 Gestão de Estoque

- **Controle em tempo real**:  estoque diminui após compras
- **Validação inteligente**: bloqueia quantidades acima do disponível
- **Indicador visual**: badge "Esgotado" em produtos sem estoque
- **Persistência**: estoque salvo em `localStorage`

### 🎨 Interface e UX

- **Design moderno**:  gradientes, sombras suaves, animações
- **Totalmente responsivo**: mobile-first approach
- **Acessibilidade**: atributos ARIA, navegação por teclado (ESC fecha modais)
- **Feedback visual**: toasts de confirmação, animações de hover
- **Drawer lateral**: carrinho em painel deslizante
- **Modals elegantes**: backdrop com blur, transições suaves

---

## 🚀 Instalação

### Opção 1: Clonar o Repositório

```bash
# Clone o repositório
git clone https://github.com/bimadevfull/loja-virtual-completa.git

# Entre na pasta
cd loja-virtual-completa

# Abra o arquivo index.html no navegador
open index.html
```

### Opção 2: Download Direto

1. [Baixe o ZIP](https://github.com/bimadevfull/loja-virtual-completa/archive/refs/heads/main.zip)
2. Extraia os arquivos
3. Abra `index.html` em qualquer navegador moderno

### Opção 3: Deploy Online (GitHub Pages)

```bash
# No repositório GitHub, vá em: 
Settings → Pages → Source:  main → root → Save

# Seu site estará em: 
# https://bimadevfull.github.io/loja-virtual-completa/
```

---

## 📁 Estrutura do Projeto

```
loja-virtual-completa/
│
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos CSS (variáveis, layout, componentes)
├── app.js              # Lógica JavaScript (estado, eventos, funções)
├── README.md           # Este arquivo
└── LICENSE             # Licença MIT
```

### Arquitetura do Código

**`index.html`** (420 linhas)
- Header com busca, filtros e carrinho
- Hero section com produtos em destaque
- Grid de produtos dinâmico
- Drawer do carrinho
- Modals (detalhes do produto, checkout)
- Toast de notificações

**`styles.css`** (300+ linhas)
- Variáveis CSS (`:root`)
- Reset e base styles
- Componentes (cards, buttons, modals, drawer)
- Grid responsivo (12 colunas)
- Animações e transições

**`app.js`** (600+ linhas)
- **Utils**: formatação, localStorage, toast, debounce
- **Data**: 18 produtos seed + categorias
- **State**: carrinho, filtros, checkout
- **Renders**: produtos, carrinho, modals
- **Events**: busca, filtros, checkout, validações
- **Persistence**: localStorage para carrinho, estoque, pedidos

---

## 🎯 Como Usar

### 1. Explorar Produtos

- Use a **barra de busca** para procurar por nome ou descrição
- Clique nos **chips de categoria** para filtrar
- Ajuste o **slider de preço** para definir orçamento
- Ordene por **preço** ou **mais vendidos**

### 2. Adicionar ao Carrinho

- Clique em **"Adicionar"** no card do produto, ou
- Clique em **"Detalhes"** → veja informações completas → **"Adicionar ao carrinho"**
- Use **"Comprar agora"** para checkout direto

### 3. Gerenciar Carrinho

- Clique no botão **"Carrinho"** no header
- Ajuste **quantidades** com os botões `−` e `+`
- **Remova** itens indesejados
- Aplique **cupons** (ex: `DESC10`)
- Escolha o **tipo de entrega**

### 4. Finalizar Compra

**Passo 1**: Preencha o endereço de entrega

**Passo 2**:  Escolha a forma de pagamento
- **Cartão**:  use números fictícios (ex: `4111 1111 1111 1111`, validade futura)
- **PIX**: escaneie o QR Code ou copie o código
- **Boleto**: copie a linha digitável

**Passo 3**: Revise o pedido

**Passo 4**:  Confirme!  Seu número de pedido será gerado. 

---

## 🧪 Dados de Teste

### Cartões de Crédito Válidos (Luhn)

```
4111 1111 1111 1111  (Visa)
5500 0000 0000 0004  (Mastercard)
3400 0000 0000 009   (Amex)

Validade: qualquer data futura (ex: 12/29)
CVV: qualquer 3 dígitos (ex: 123)
Titular: seu nome
```

### Cupons de Desconto

| Código | Descrição |
|--------|-----------|
| `DESC10` | 10% de desconto no subtotal |
| `FRETEGRATIS` | Frete grátis (qualquer valor) |
| `BEMVINDO` | R$ 20 OFF em compras acima de R$ 150 |

### Frete Grátis Automático

- **Econômico**: grátis em compras acima de R$ 250
- **Expresso**: R$ 35 fixo
- **Retirada na loja**: sempre grátis

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica, acessibilidade (ARIA) |
| **CSS3** | Grid, Flexbox, Variáveis CSS, Animações |
| **JavaScript (ES6+)** | Vanilla JS, LocalStorage API, Fetch API (QR Code) |
| **Unsplash API** | Imagens de produtos (CDN) |
| **QR Server API** | Geração de QR Codes para PIX |

### Destaques Técnicos

- ✅ **Zero dependências** (sem jQuery, React, Vue, etc.)
- ✅ **Performance**:  debounce na busca, lazy rendering
- ✅ **Persistência**: localStorage para estado
- ✅ **Validação**: algoritmo de Luhn para cartões
- ✅ **Acessibilidade**: ARIA labels, navegação por teclado
- ✅ **Responsividade**: mobile-first, breakpoints inteligentes

---

## 📊 Funcionalidades Avançadas

### 🔐 Validação de Cartão de Crédito

```javascript
// Algoritmo de Luhn (módulo 10)
function luhn(num) {
  let sum = 0, dbl = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let d = Number(num[i]);
    if (dbl) {
      d = d * 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}
```

### 📦 Gestão de Estoque

```javascript
// Estoque persistente
const inventory = store.get('inventory', defaultInventory);

// Atualização ao finalizar pedido
state.cart.forEach(({id, qty}) => {
  inventory[id] = Math.max(0, inventory[id] - qty);
});
store.set('inventory', inventory);
```

### 🎫 Sistema de Cupons

```javascript
function applyCouponCalc(subtotal, ship, coupon) {
  if (!coupon) return {discount: 0, ship};
  
  let discount = 0, shipCost = ship;
  
  if (coupon. code === 'DESC10') 
    discount = subtotal * 0.10;
  
  if (coupon.code === 'FRETEGRATIS') 
    shipCost = 0;
  
  if (coupon.code === 'BEMVINDO' && subtotal >= 150) 
    discount = 20;
  
  return {discount, ship: shipCost};
}
```

---

## 🎨 Customização

### Alterar Cores (Variáveis CSS)

```css
:root {
  --bg:  #0b0f14;           /* Fundo principal */
  --panel: #0f1520;        /* Painéis/cards */
  --brand: #4f8cff;        /* Cor primária */
  --accent: #22c55e;       /* Cor de destaque */
  --text: #e6edf3;         /* Texto */
  --muted: #a7b0be;        /* Texto secundário */
  --border: #223147;       /* Bordas */
}
```

### Adicionar Novos Produtos

```javascript
// Em app.js, adicione ao array productsSeed: 
{
  id: 'p19',
  name: 'Seu Produto',
  category: 'Categoria',
  price: 299.90,
  stock: 15,
  rating: 4.5,
  sold: 120,
  image: 'https://exemplo.com/imagem.jpg',
  desc: 'Descrição completa do produto.'
}
```

### Adicionar Novos Cupons

```javascript
// Em app.js, na função applyCouponCalc: 
if (coupon.code === 'MEUCUPOM') {
  discount = subtotal * 0.15; // 15% de desconto
}
```

---

## 🐛 Solução de Problemas

### Imagens não carregam

**Causa**: Conexão lenta ou bloqueio de CDN externo  
**Solução**: As imagens são carregadas do Unsplash.  Verifique sua conexão.

### Carrinho não persiste

**Causa**: LocalStorage desabilitado  
**Solução**: Habilite cookies/localStorage nas configurações do navegador.

### QR Code PIX não aparece

**Causa**: Bloqueio de requisições externas (API do QR Server)  
**Solução**: Permita requisições para `api.qrserver.com`.

### Estoque não atualiza

**Causa**:  Múltiplas abas abertas com cache antigo  
**Solução**:  Feche outras abas e recarregue a página.

---

## 🤝 Contribuindo

Contribuições são muito bem-vindas! Siga os passos:

1. **Fork** o projeto
2. Crie uma **branch** para sua feature: 
   ```bash
   git checkout -b feature/MinhaNovaFeature
   ```
3. **Commit** suas mudanças:
   ```bash
   git commit -m "Adiciona nova funcionalidade X"
   ```
4. **Push** para a branch:
   ```bash
   git push origin feature/MinhaNovaFeature
   ```
5. Abra um **Pull Request**

### Ideias de Contribuições

- [ ] 🌍 Tradução para inglês/espanhol
- [ ] 🔐 Autenticação de usuários
- [ ] 📊 Dashboard administrativo
- [ ] 🧾 Histórico de pedidos (página dedicada)
- [ ] ⭐ Sistema de avaliações de produtos
- [ ] 🔔 Notificações de estoque baixo
- [ ] 📱 PWA (Progressive Web App)
- [ ] 🌙 Modo escuro/claro (toggle)
- [ ] 💬 Chat de suporte (simulado)
- [ ] 🔗 Integração com APIs reais de pagamento

---

## 📝 Roadmap

### Versão 1.0 ✅
- [x] Catálogo de produtos
- [x] Carrinho funcional
- [x] Checkout completo
- [x] Gestão de estoque
- [x] Sistema de cupons

### Versão 1.1 (Planejado)
- [ ] Histórico de pedidos persistente
- [ ] Filtro por faixa de preço (min-max)
- [ ] Wishlist (lista de desejos)
- [ ] Comparador de produtos

### Versão 2.0 (Futuro)
- [ ] Backend em Node.js + MongoDB
- [ ] Autenticação JWT
- [ ] Painel administrativo
- [ ] Integração com Stripe/PayPal

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

```
MIT License

Copyright (c) 2025 Abimael de Menezes Pedro

É concedida permissão, gratuitamente, a qualquer pessoa que obtenha uma cópia
deste software e arquivos de documentação associados, para usar, copiar,
modificar, mesclar, publicar, distribuir, sublicenciar e/ou vender cópias
do Software, sujeito às seguintes condições:  [...]
```

---

## 👨‍💻 Autor

<div align="center">

**Abimael de Menezes Pedro**

[![Website](https://img.shields.io/badge/Website-abimaeldev. eng.br-blue? style=for-the-badge&logo=google-chrome)](https://www.abimaeldev.eng.br/)
[![GitHub](https://img.shields.io/badge/GitHub-bimadevfull-black?style=for-the-badge&logo=github)](https://github.com/bimadevfull)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Abimael_Pedro-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/abimaelpedro)

</div>

---

## 🙏 Agradecimentos

- **Unsplash** - Pelas imagens de alta qualidade
- **QR Server API** - Pela geração de QR Codes
- **Comunidade Open Source** - Por inspirações e feedback
- **Você** - Por usar e apoiar este projeto!  ⭐

---

## 📞 Suporte

Encontrou um bug?  Tem uma sugestão? 

- 🐛 [Abra uma Issue](https://github.com/bimadevfull/loja-virtual-completa/issues)
- 💬 [Inicie uma Discussion](https://github.com/bimadevfull/loja-virtual-completa/discussions)
- 📧 Email: contato@abimaeldev. eng.br

---

<div align="center">

**Desenvolvido com ❤️ e muito café ☕**

Se este projeto te ajudou, considere dar uma ⭐! 

[⬆ Voltar ao topo](#-loja-virtual-completa)

</div>
