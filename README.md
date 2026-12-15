# FORJA

Landing page de **skin care masculino**.

> ⚠️ **Projeto de portfólio.** Esta é apenas uma página de demonstração, criada para portfólio. A marca FORJA, os produtos e os preços são fictícios, e nada aqui está à venda.

Hero cinematográfico com feixe de luz interativo, carrossel de produtos, ritual em três passos e CTA. Feita em HTML, CSS e JavaScript puros (ES Modules), sem dependências.

O código segue os conceitos de:

- **SOLID**: cada classe e função tem uma única responsabilidade, e as dependências chegam por injeção.
- **Clean Architecture**: o código é dividido em camadas (domínio, aplicação, infraestrutura e apresentação), e o domínio não depende de nenhuma outra camada.
- **Clean Code**: nomes claros, funções curtas, nenhum número mágico e entidades imutáveis.

## Como rodar

Requer Node.js 20+.

```bash
npm start      # servidor local em http://localhost:3000 (PORT=xxxx para mudar)
npm test       # testes unitários com node:test
```

> Os ES Modules não carregam via `file://`, por isso use `npm start` (ou qualquer servidor estático) em vez de abrir o `index.html` direto.

## Estrutura

```
index.html                      # marcação estática da página
404.html                        # página de erro "não encontrada" (mesma identidade visual)
assets/img/                     # fotos dos produtos (.webp)
scripts/serve.js                # servidor estático de desenvolvimento (zero dependências)
src/
├── domain/                     # regras de negócio — não depende de nada
│   ├── entities/               # Product, RitualStep
│   ├── value-objects/          # Money (valor em centavos, imutável)
│   ├── repositories/           # contratos (portas): ProductRepository, RitualRepository
│   └── errors/                 # DomainError
├── application/
│   └── use-cases/              # ListProducts, GetRitualSteps
├── infrastructure/
│   ├── data/                   # dados do catálogo e do ritual
│   └── repositories/           # adaptadores em memória que implementam os contratos
├── presentation/
│   ├── components/             # templates puros + componentes de DOM (carrossel, passos)
│   ├── effects/                # HeroLightEffect (parallax/luz do hero)
│   └── utils/                  # escapeHtml, formatMoney
├── styles/                     # CSS por seção + tokens de design
├── container.js                # composition root (injeção de dependências)
└── main.js                     # bootstrap da página
tests/                          # testes de domínio, casos de uso e templates
```

### Regra de dependência

```
presentation ──► application ──► domain ◄── infrastructure
                         ▲
              container.js liga tudo
```

As camadas internas não conhecem as externas. Só o `container.js` sabe quais implementações concretas são usadas.

## Princípios aplicados

| Princípio | Onde |
|---|---|
| **S** — Responsabilidade única | `productCard` só gera HTML, `ProductCarousel` só navega, `HeroLightEffect` só anima, `formatMoney` só formata. |
| **O** — Aberto/fechado | Nova fonte de dados (ex.: API HTTP) = novo repositório, sem tocar em casos de uso nem na UI. |
| **L** — Substituição de Liskov | `InMemoryProductRepository` estende `ProductRepository` e pode ser trocado por qualquer outra implementação. |
| **I** — Segregação de interfaces | Contratos pequenos e específicos: `findAll()` e `findSteps()`. |
| **D** — Inversão de dependência | Casos de uso recebem o repositório no construtor; as instâncias são criadas no `container.js`. |

**Clean Code:** nomes descritivos, funções curtas, constantes nomeadas no lugar de números mágicos, entidades imutáveis e validadas, escape de HTML na renderização, CSS com tokens e nomes BEM (`card__price`, `btn--solid`).

## Acessibilidade e performance

- Respeita `prefers-reduced-motion` (animações e oscilação automática do hero).
- Carrossel navegável por botões e pelas setas do teclado; foco visível em links e botões.
- Imagens em WebP, com `loading="lazy"` fora da primeira dobra e `fetchpriority="high"` no hero.

## Como adicionar um produto

1. Coloque a foto em `assets/img/<chave>.webp` (proporção 4:3).
2. Adicione um item em `src/infrastructure/data/products.js` com `id`, `name`, `description`, `priceInReais` e `imageKey`.
