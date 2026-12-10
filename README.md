# CEMEV Inova — site institucional

Landing page institucional responsiva para uma clínica de medicina veterinária. O conteúdo e alguns dados foram escritos como proposta inicial e marcados com `[REVISAR]` para validação do CEMEV Inova.

## Rodar localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Para gerar a versão de publicação, use `npm run build`; a pasta `dist/` conterá os arquivos finais. `npm run preview` abre uma prévia local da build.

## Pastas

- `index.html`: conteúdo, SEO e dados estruturados.
- `css/styles.css`: identidade visual, layout e responsividade.
- `js/main.js`: menu, animações leves, galeria acessível e validação do formulário.
- `assets/`: reservado para fotografias e arquivos locais aprovados.

## Personalização

- **Cores:** altere as custom properties no início de `css/styles.css` (`--forest`, `--cream`, `--mint`, `--coral`). O texto principal `--ink` e o fundo verde escuro `--forest-deep` também fazem parte do sistema.
- **Textos:** edite `index.html`. Confirme todos os trechos `[REVISAR]` antes da publicação.
- **Fotos:** troque as URLs de Unsplash por imagens autorizadas da clínica, atualizando também os textos `alt`. Para produção, exporte imagens em AVIF/WebP e acrescente variantes `srcset`.
- **WhatsApp:** no `js/main.js`, preencha `clinicNumber` com o número oficial em formato internacional, apenas dígitos (ex.: `55DDDNÚMERO`).
- **Dados da clínica:** atualize URL, nome oficial, endereço, horários, especialidades e contatos no HTML e no JSON-LD.

## Publicação

Hospede a pasta `dist/` em qualquer serviço estático compatível com Vite (por exemplo, Netlify, Vercel ou hospedagem própria). Configure o domínio oficial e revise título, descrição, URL canônica, Open Graph e os dados JSON-LD antes de publicar.

## Notas de implementação

O pedido original mencionava GSAP, ScrollTrigger e Lenis. Esta proposta usa IntersectionObserver e CSS para manter a navegação simples, leve e confortável no celular, com suporte a `prefers-reduced-motion`. Não inclui integração de analytics. A lista de serviços, endereço, horários, WhatsApp e imagens precisam de confirmação do cliente.
