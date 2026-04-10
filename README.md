# tree-sitter-cronus

Tree-sitter grammar for the **CRONUS** declarative language.

CRONUS is a declarative full-stack language where one `.cronus` file compiles
to a single Rust binary with SQLite, REST API, SSR HTML, JWT auth, and SSE.
This repository provides the tree-sitter grammar used by editors (Neovim,
Helix, emacs, and others) and the [VS Code extension](https://github.com/cronusmaster/cronus-vscode).

## Status

⚠️ **Work in progress.** The `grammar.js` source covers all major top-level
blocks (`app`, `entity`, `api`, `page`, `auth`, `style`, `layout`,
`component`, `middleware`, `webhook`, `worker`, `deploy`, `define`,
`import`, `compose`) and is ready for generation, but currently has one
unresolved conflict in the `field` rule that needs either an explicit
associativity declaration or a `conflicts` entry:

```
'entity' identifier '{' identifier type_name • identifier …
```

Until that is fixed, `tree-sitter generate` will not produce `src/parser.c`.
See [issue tracker](https://github.com/cronusmaster/tree-sitter-cronus/issues).

## Structure

```
tree-sitter-cronus/
├── grammar.js            # Source grammar (289 LOC, covers 17 top-level blocks)
├── queries/
│   └── highlights.scm    # Syntax highlight queries (92 LOC, 61 captures)
├── package.json          # tree-sitter-cli 0.22 dev dependency
├── LICENSE               # MIT
└── README.md
```

## Usage

### Install dependencies

```sh
npm install
```

### Generate the parser

```sh
npx tree-sitter generate
```

This produces `src/parser.c` and `src/tree_sitter/` headers that the
runtime needs.

### Test

```sh
npx tree-sitter test
```

Corpus tests live in `test/corpus/` (not yet populated — contributions
welcome).

### Parse a file

```sh
npx tree-sitter parse examples/hello.cronus
```

## Language overview

| Surface | Keywords |
|---|---|
| Top-level blocks | `app`, `entity`, `api`, `page`, `auth`, `style`, `layout`, `component`, `middleware`, `webhook`, `worker`, `deploy`, `define`, `import`, `compose` |
| Field types (16) | `string`, `text`, `email`, `url`, `slug`, `phone`, `number`, `money`, `percentage`, `boolean`, `date`, `ulid`, `json`, `enum`, `ip`, relation (`-> Entity`) |
| Section types (~51) | `hero`, `features`, `pricing`, `faq`, `cta`, `testimonial`, `footer`, `table`, `chart`, `kpi`, `form`, `kanban`, `timeline`, `progress`, `alert`, `toast`, `modal`, `sheet`, `drawer`, `tabs`, `sidebar`, `topbar`, `command`, `card`, `page-header`, `divider`, `accordion`, `dropdown`, `empty`, `error`, `skeleton`, `filters`, `breadcrumb`, `notifications`, `popover`, `stats-card`, `dark-mode`, and more |
| HTTP methods (5) | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |

See the full [LANGUAGE.md](https://github.com/cronusmaster/cronus-kernel/blob/main/LANGUAGE.md)
in the kernel repository for the authoritative reference.

## Related

- [cronusmaster/cronus-kernel](https://github.com/cronusmaster/cronus-kernel) — the Rust compiler
- [cronusmaster/cronus-vscode](https://github.com/cronusmaster/cronus-vscode) — VS Code extension

## License

MIT — see [LICENSE](./LICENSE).
