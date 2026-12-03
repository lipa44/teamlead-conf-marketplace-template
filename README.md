# Маркетплейс TeamLead Conf

В шаблоне один пакет `example-toolkit`. Скилл `hello-world` показывает первую программу на выбранном языке, а локальный MCP-инструмент `greet` возвращает приветствие. В Claude Code и Cursor IDE плагин запрашивает имя для приветствия.

[Создать свой маркетплейс](docs/maintainers/getting-started.md)

## Попробовать

| Клиент | Подключение маркетплейса из Git |
| --- | --- |
| [Claude Code](docs/platforms/claude/README.md#claude-code) | GitHub |
| [Cowork](docs/platforms/claude/README.md#cowork) | GitHub |
| [Codex CLI](docs/platforms/codex/README.md) | GitHub |
| [Cursor IDE](docs/platforms/cursor/README.md) | GitHub |
| [GitHub Copilot CLI](docs/platforms/copilot/README.md) | GitHub |
| [Kimi Code CLI](docs/platforms/kimi/README.md) | Установка из Git-репозитория недоступна |
| [OpenCode V1](docs/platforms/opencode/README.md) | Git через адаптер скиллов |

**Запрос для проверки скилла**

```text
Используй скилл hello-world и покажи Hello, world! на Python.
```

**Запрос для проверки MCP**

```text
Вызови MCP-инструмент greet и покажи ответ сервера.
```

Для MCP нужен Node.js 20+ в `PATH`. Сервер запускается локально и получает имя из конфигурации клиента.

## Структура

- Каталоги `.agents/plugins/`, `.claude-plugin/`, `.cursor-plugin/` и `.kimi-plugin/` ссылаются на [один пакет](plugins/example-toolkit/).
- В пакете лежат общие [`SKILL.md`](plugins/example-toolkit/skills/hello-world/SKILL.md) и [сервер MCP](plugins/example-toolkit/scripts/greeting-server.mjs). Клиентские манифесты описывают, как их загрузить.
- [Адаптер OpenCode V1](.opencode-plugin/marketplace-plugin.ts) загружает скиллы из Git.
- [`marketplace.config.json`](marketplace.config.json) задаёт параметры каталога. [`scripts/sync_marketplace.py`](scripts/sync_marketplace.py) собирает каталоги из этих параметров и манифестов пакетов.
