# Storne Design System (`src/components/ui/`)

## 1. Tokens Semânticos (`src/app/globals.css`)
- **Superfícies**: `--surface-canvas: #f4f7fa`, `--surface-card: #ffffff`, `--surface-subtle: #f8fafc`
- **Navegação**: `--nav-bg: #082342` (azul-marinho), `--nav-active: #12365d`
- **Ação Principal**: `--action-primary: #108a4e`, `--action-primary-hover: #0c713f`
- **Foco (WCAG 2.2 AA)**: `--focus-ring: #0084d1` (`:focus-visible` com `outline: 2px solid`)
- **Tema por Condomínio**: `--tenant-primary`, `--tenant-secondary`, `--tenant-accent` preservados via `ThemeProvider` (ex.: `damha1`, `village-damha`).

## 2. Componentes Compartilhados
- `AppShell.tsx`: estrutura com sidebar azul-marinho no desktop, drawer no mobile, topbar com seletor de condomínio e atalho para o Portal do Morador.
- `CondoSelector.tsx`: seletor de condomínio ativo (modo somente leitura para perfis vinculados a um único condomínio).
- `PageHeader.tsx`: cabeçalho padronizado com `h1`, subtítulo e ação principal.
- `KpiCard.tsx`: cartão de indicador com suporte a `scopeLabel` (`Condomínio` / `Rede`).
- `StatusBadge.tsx`: etiquetas semânticas (`evento`, `patrimonio`, `assembleia`, `ativo`, `em_revisao`, `pendente`, `patrocinado`).
- `DataTable.tsx`: tabela ordenável no desktop com fallback automático para cards compactos no mobile, estados de loading/vazio/erro.
- `ActionMenu.tsx`: menu `...` acessível por teclado (`Escape`, `aria-expanded`).
- `MiniCalendar.tsx`: calendário mensal interativo com filtro por data.
- `StateFeedback.tsx`: `LoadingState`, `EmptyState` e `ErrorState` com ação de tentar novamente.

