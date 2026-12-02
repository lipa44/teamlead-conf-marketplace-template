# Шаблон маркетплейса для TeamLead Conf

Стартовый репозиторий с плагином `example-toolkit`. В нём один скилл [`hello-world`](plugins/example-toolkit/skills/hello-world/SKILL.md) и локальный MCP-сервер [`greeting-demo`](plugins/example-toolkit/scripts/greeting-server.mjs).

- **Скилл.** Попросите применить `hello-world` и показать первый пример на Python. Плагин использует один и тот же `SKILL.md` для всех клиентов.
- **MCP.** При настройке в Claude Code или Cursor IDE введите, например, `TeamLead Conf`. Попросите вызвать инструмент `greet`. Ожидаемый результат — `Hello, TeamLead Conf!`. Для MCP нужен Node.js 20+ в `PATH` запускающего клиента. Сервер работает локально, без учётных данных и сетевого доступа.

## Установка

Если у вас уже есть локальная копия, откройте инструкцию для своего клиента и выполняйте команды из корня этой копии. После публикации шаблона на GitHub скачайте его так:

```sh
git clone https://github.com/lipa44/teamlead-conf-marketplace-template.git
cd teamlead-conf-marketplace-template
```

Claude Code, Codex и Copilot CLI также могут подключить каталог напрямую из GitHub. Для импорта в Cowork и проверки формы ввода в Cursor IDE используйте тот же GitHub-репозиторий после публикации.

| Клиент | Инструкция | Что показывает пример |
| --- | --- | --- |
| Claude Code | [Установка и настройка](docs/platforms/claude/README.md) | Каталог, плагин и запрос имени через `userConfig` |
| Codex | [Установка и настройка](docs/platforms/codex/README.md) | Каталог и загрузка MCP из плагина |
| Cursor | [Установка и настройка](docs/platforms/cursor/README.md) | Каталог и запрос значения `HELLO_NAME` в IDE |
| GitHub Copilot CLI | [Установка и настройка](docs/platforms/copilot/README.md) | Общий с Claude каталог и отдельные настройки MCP |
| Kimi Code CLI | [Установка и настройка](docs/platforms/kimi/README.md) | Собственный JSON-каталог и манифест плагина |
| OpenCode | [Установка и настройка](docs/platforms/opencode/README.md) | Общие скиллы и подключение локального MCP |

## Как устроен шаблон

- Каталоги `.agents/plugins/`, `.claude-plugin/`, `.cursor-plugin/` и `.kimi-plugin/` регистрируют пакеты из `plugins/`.
- Внутри [`example-toolkit`](plugins/example-toolkit/) лежат клиентские манифесты, общий `skills/` и один исполняемый MCP-сервер. Формат [Agent Skills](https://agentskills.io/specification) определяет структуру `SKILL.md`.
- Поля `mcpServers` в манифестах [Claude Code](docs/platforms/claude/README.md#конфигурация-mcp) и [Codex](docs/platforms/codex/README.md#конфигурация-и-проверка-mcp) явно указывают на разные конфигурации одного сервера. Это позволяет показать ввод имени в Claude Code и запуск с заданным именем в Codex.
- [`marketplace.config.json`](marketplace.config.json) задаёт имя и описание маркетплейса. [`scripts/sync_marketplace.py`](scripts/sync_marketplace.py) собирает каталоги и сверяет метаданные пакетов.

Чтобы добавить свои скиллы или завести второй плагин, следуйте [руководству по созданию своего маркетплейса](docs/maintainers/getting-started.md).
