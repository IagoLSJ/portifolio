# 💼 Portfólio - José Iago da Silva Lima

Portfolio pessoal desenvolvido com HTML5, CSS3 e JavaScript puro, sem frameworks. Design moderno e minimalista com dark mode e animações suaves.

## 🎨 Características

- ✨ Design moderno e minimalista
- 🌙 Dark mode por padrão
- 📱 Totalmente responsivo
- 🎭 Animações suaves com CSS
- ⚡ Performance otimizada
- 🎯 SEO otimizado

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com gradientes e animações
- **JavaScript** - Interatividade e efeitos dinâmicos
- **Remix Icons** - Biblioteca de ícones via CDN
- **Google Fonts** - Tipografia (Inter & JetBrains Mono)

## 📂 Estrutura do Projeto

```
portifolio/
│
├── index.html          # Estrutura HTML principal
├── style.css           # Estilos e design system
├── script.js           # Funcionalidades JavaScript
└── README.md           # Este arquivo
```

## 🎯 Seções do Portfolio

1. **Header/Navbar** - Navegação fixa com links suaves
2. **Hero Section** - Apresentação principal com CTA
3. **Sobre Mim** - Informações profissionais e estatísticas
4. **Experiência** - Timeline de experiências profissionais
5. **Skills** - Habilidades técnicas organizadas por categoria
6. **Projetos** - Galeria de projetos em destaque
7. **Contato** - Informações de contato e redes sociais
8. **Footer** - Informações finais e links sociais

## 🛠️ Como Usar

### Visualização Local

1. Clone ou baixe os arquivos
2. Abra o arquivo `index.html` no seu navegador
3. Ou use um servidor local:

```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server
```

### Personalização

#### 1. Informações Pessoais

Edite o `index.html` e atualize:
- Nome e cargo na seção Hero
- Descrição sobre você
- Experiências profissionais
- Skills e tecnologias
- Links de redes sociais
- Informações de contato

#### 2. Cores e Tema

No arquivo `style.css`, você pode personalizar as variáveis CSS:

```css
:root {
    /* Altere as cores principais */
    --color-primary: #667eea;
    --color-secondary: #764ba2;
    
    /* Customize os gradientes */
    --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

#### 3. Adicionar Projetos

No `index.html`, duplique o bloco `.project-card` e edite:

```html
<article class="project-card">
    <div class="project-card__image">
        <img src="URL_DA_IMAGEM" alt="Nome do Projeto">
        <div class="project-card__overlay">
            <div class="project-card__links">
                <a href="URL_GITHUB" target="_blank" class="project-link">
                    <i class="ri-github-fill"></i>
                </a>
                <a href="URL_DEMO" target="_blank" class="project-link">
                    <i class="ri-external-link-line"></i>
                </a>
            </div>
        </div>
    </div>
    <div class="project-card__content">
        <h3 class="project-card__title">Nome do Projeto</h3>
        <p class="project-card__description">
            Descrição do projeto...
        </p>
        <div class="project-card__tech">
            <span class="tech-badge">Tecnologia 1</span>
            <span class="tech-badge">Tecnologia 2</span>
        </div>
    </div>
</article>
```

#### 4. Links de Contato

Atualize os links na seção de contato com suas informações:

```html
<!-- Email -->
<a href="mailto:seu.email@example.com" class="contact-card">

<!-- LinkedIn -->
<a href="https://linkedin.com/in/seu-usuario" target="_blank" class="contact-card">

<!-- GitHub -->
<a href="https://github.com/seu-usuario" target="_blank" class="contact-card">

<!-- WhatsApp -->
<a href="https://wa.me/5585999999999" target="_blank" class="contact-card">
```

## 🎨 Paleta de Cores

O design utiliza uma paleta vibrante de roxo e azul:

- **Primary**: `#667eea` (Azul/Roxo)
- **Secondary**: `#764ba2` (Roxo)
- **Accent**: `#f093fb` (Rosa)
- **Accent 2**: `#4facfe` (Azul claro)

## ✨ Funcionalidades JavaScript

- **Mobile Menu** - Menu hambúrguer responsivo
- **Smooth Scrolling** - Navegação suave entre seções
- **Scroll Reveal** - Animações ao rolar a página
- **Active Link** - Destaque do link ativo na navegação
- **Back to Top** - Botão para voltar ao topo
- **Header Shadow** - Sombra no header ao rolar
- **Parallax Effect** - Efeito parallax no hero
- **Card Tilt** - Efeito 3D nos cards (desktop)
- **Performance** - Debounce nos eventos de scroll

## 🔧 Customizações Avançadas

### Adicionar Currículo para Download

1. Coloque seu arquivo PDF na pasta do projeto (ex: `curriculo.pdf`)
2. Atualize o link no botão:

```html
<a href="curriculo.pdf" class="btn btn--outline" download>
    <i class="ri-download-line"></i>
    Download CV
</a>
```

### Adicionar Google Analytics

Adicione antes do fechamento da tag `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Adicionar Favicon Personalizado

Substitua o emoji SVG por uma imagem:

```html
<link rel="icon" type="image/png" href="favicon.png">
```

## 📱 Responsividade

O portfolio é totalmente responsivo com breakpoints:

- **Desktop**: > 968px
- **Tablet**: 576px - 968px
- **Mobile**: < 576px
- **Small Mobile**: < 350px

## 🌐 Deploy

Você pode fazer deploy gratuitamente em:

- **GitHub Pages**: Commit e ative GitHub Pages nas configurações
- **Netlify**: Arraste a pasta para netlify.com/drop
- **Vercel**: Deploy com `vercel --prod`
- **Cloudflare Pages**: Upload via painel ou Git

### Deploy no GitHub Pages

1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em Settings > Pages
4. Selecione a branch `main` e pasta `/root`
5. Clique em Save

Seu site estará em: `https://seu-usuario.github.io/portifolio`

## 📝 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar.

## 👨‍💻 Autor

**José Iago da Silva Lima**
- Email: contato@example.com
- LinkedIn: [linkedin.com/in/joseiago](https://linkedin.com/in/joseiago)
- GitHub: [github.com/joseiago](https://github.com/joseiago)

---

⭐ Se você gostou deste portfolio, considere dar uma estrela no repositório!
