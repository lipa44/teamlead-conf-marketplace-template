# Маркетплейс TeamLead Conf

В маркетплейсе один плагин `example-toolkit`. Его скилл `hello-world` показывает первую программу на выбранном языке, а MCP-инструмент `greet` возвращает приветствие. Claude Code и Cursor IDE запрашивают имя для приветствия при установке.

[Создать свой маркетплейс](docs/maintainers/getting-started.md)

## Подключение

| Клиент | Способ подключения |
| --- | --- |
| [Claude Code](docs/platforms/claude/README.md#claude-code) | Репозиторий GitHub |
| [Cowork](docs/platforms/claude/README.md#cowork) | Репозиторий GitHub |
| [Codex CLI](docs/platforms/codex/README.md) | Репозиторий GitHub |
| [Cursor IDE](docs/platforms/cursor/README.md) | Репозиторий GitHub |
| [GitHub Copilot CLI](docs/platforms/copilot/README.md) | Репозиторий GitHub |
| [Kimi Code CLI](docs/platforms/kimi/README.md) | Raw URL каталога на GitHub |
| [OpenCode V1](docs/platforms/opencode/README.md) | Скиллы из Git через адаптер |

## Проверка скилла

```text
Используй скилл hello-world и покажи Hello, world! на Python.
```

## Проверка MCP

Для запуска MCP-сервера нужен Node.js 20+ в `PATH`. Подключите MCP по инструкции для клиента и отправьте запрос.

```text
Вызови MCP-инструмент greet и покажи ответ сервера.
```

## Структура

- Каталоги `.agents/plugins/`, `.claude-plugin/`, `.cursor-plugin/` и `.kimi-plugin/` описывают один плагин `example-toolkit`.
- Папка [`plugins/example-toolkit/`](plugins/example-toolkit/) содержит общий [скилл](plugins/example-toolkit/skills/hello-world/SKILL.md), [MCP-сервер](plugins/example-toolkit/scripts/greeting-server.mjs) и манифесты плагина. Корневой [`kimi.plugin.json`](kimi.plugin.json) использует тот же скилл и сервер.
- [Адаптер OpenCode V1](.opencode-plugin/marketplace-plugin.ts) загружает скиллы из Git.
- [`scripts/sync_marketplace.py`](scripts/sync_marketplace.py) собирает каталоги из [`marketplace.config.json`](marketplace.config.json) и манифестов плагинов.
