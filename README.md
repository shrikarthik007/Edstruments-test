# Dynamic Filter Component System

A **type-safe, configuration-driven** filter component system built with React 18, TypeScript, and Material UI. Filterable fields are defined once in config — the UI and engine pick them up automatically.

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
```

## Architecture

```
src/
├── types/index.ts          # Core type system (enums, interfaces)
├── config/
│   ├── fieldConfig.ts       # ★ Single source of truth for filterable fields
│   └── theme.ts             # MUI theme configuration
├── data/employees.ts        # 55 sample employee records
├── engine/filterEngine.ts   # Pure filtering logic (no UI dependency)
├── hooks/
│   ├── useFilters.ts        # Filter condition state + localStorage persistence
│   ├── useSorting.ts        # Column sort state + comparator
│   ├── useDebounce.ts       # Generic debounce hook
│   └── useEmployees.ts      # Simulated async data fetch
├── components/
│   ├── filters/
│   │   ├── FilterBuilder.tsx        # Main filter panel (collapsible, AND chips)
│   │   ├── FilterRow.tsx            # Single filter condition (field → op → value)
│   │   └── inputs/
│   │       ├── FilterValueInput.tsx  # Factory: renders correct input by FieldType
│   │       ├── TextFilterInput.tsx
│   │       ├── NumberFilterInput.tsx
│   │       ├── DateRangeFilterInput.tsx
│   │       ├── AmountRangeFilterInput.tsx
│   │       ├── SelectFilterInput.tsx
│   │       ├── MultiSelectFilterInput.tsx
│   │       └── BooleanFilterInput.tsx
│   └── table/
│       └── DataTable.tsx    # Sortable data table with custom cell renderers
├── utils/
│   ├── helpers.ts           # Shared utilities (currency, date, nested access)
│   └── export.ts            # CSV + JSON export with file download
└── App.tsx                  # Root shell wiring everything together
```

## Supported Field Types

| Type | Operators | Value Input |
|------|-----------|-------------|
| **Text** | Contains, Not Contains, Equals, Starts With, Ends With, Is Empty, Is Not Empty | Text field |
| **Number** | =, ≠, >, <, ≥, ≤ | Number field |
| **Date** | Before, After, Between, Equals, Is Empty, Is Not Empty | Date picker (From/To) |
| **Amount** | Between, >, <, =, ≥, ≤ | Min/Max with $ adornment |
| **Single Select** | Is, Is Not | Dropdown |
| **Multi Select** | In, Not In, Contains Any, Contains All | Multi-select with chips |
| **Boolean** | Is True, Is False | Toggle switch |

## Adding a New Filterable Field

Just add an entry to `FIELD_CONFIGS` in `src/config/fieldConfig.ts`:

```typescript
{
  key: 'newField',
  label: 'New Field',
  type: FieldType.Text,
  operators: [
    { value: TextOperator.Contains, label: 'Contains' },
    { value: TextOperator.Equals,   label: 'Equals' },
  ],
}
```

The filter UI and engine will pick it up automatically — no other files need changes.

## Key Design Decisions

- **Configuration-driven**: `FIELD_CONFIGS` is the single source of truth
- **Pure filtering engine**: `applyFilters()` has zero UI dependencies — testable in isolation
- **AND/OR logic**: AND across different fields, OR within same field
- **Type-safe**: Exhaustive operator enums per field type
- **localStorage persistence**: Filter state survives page refresh
- **Debounced text inputs**: 300ms delay prevents excessive re-renders
- **CSV/JSON export**: Exports the currently filtered + sorted data

## Tech Stack

- **React 18** + **TypeScript** (strict mode, `verbatimModuleSyntax`)
- **Vite 7** — fast HMR and build
- **Material UI 7** — components + theme system
- **MUI X Date Pickers** + **Day.js** — date filtering
- **Lucide React** — icons
