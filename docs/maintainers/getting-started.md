# Создать свой маркетплейс

## Каталог и первый скилл

1. Создайте форк репозитория через **Fork**.
2. Настройте [`marketplace.config.json`](../../marketplace.config.json). Имя каталога в поле `name` состоит из строчных латинских букв и цифр с дефисами между словами, до 64 символов. Claude Code, Codex CLI и GitHub Copilot CLI используют его после `@`, как в `example-toolkit@teamlead-conf-marketplace-template`.
3. Начните со [скилла `hello-world`](../../plugins/example-toolkit/skills/hello-world/SKILL.md). Имя папки совпадает с полем `name` в `SKILL.md`. Поле `description` описывает, когда применять скилл.
4. Обновите адреса источников для [Kimi Code CLI и OpenCode V1](#источники-в-форке).
5. Пересоберите каталоги. Для пересборки нужен Python 3.9+.

```sh
python3 scripts/sync_marketplace.py
python3 scripts/sync_marketplace.py --check
```

Скрипт сверяет метаданные плагинов, проверяет наличие скиллов и пересобирает четыре каталога. Опубликуйте изменения в форке. Подключите форк по [инструкции для клиента](../../README.md#подключение) и выполните указанные там проверки.

## Состав пакета

Для нового плагина используйте структуру [`example-toolkit`](../../plugins/example-toolkit/). Имя плагина совпадает с именем папки. Перед выпуском синхронизируйте поля `name`, `version` и `description` во всех манифестах плагина и пересоберите каталоги.

## Источники в форке

- **Kimi Code CLI.** Каталог содержит ссылку на ветку GitHub. Kimi Code CLI скачивает архив ветки и находит в его корне [`kimi.plugin.json`](../../kimi.plugin.json). В [`marketplace.kimiSources`](../../marketplace.config.json) адрес `example-toolkit` должен вести на ветку форка. Для подключения откройте [JSON-каталог](../../.kimi-plugin/marketplace.json) в форке и возьмите его адрес через **Raw**. Дополнительные плагины можно подключать из отдельных репозиториев с манифестом Kimi в корне. [Формат каталога](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#custom-marketplace-json) · [Установка плагинов из GitHub](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#installing-from-github)
- **OpenCode V1.** В [конфигурации адаптера](../../.opencode-plugin/opencode-v1.json) поле `repositories[].url` задаёт Git-адрес форка, а `subpaths` перечисляет пути к папкам со скиллами. Для подключения используйте Raw URL адаптера и конфигурации из форка.

## Конфигурация MCP

Общий [MCP-сервер](../../plugins/example-toolkit/scripts/greeting-server.mjs) поставляется вместе с плагином. [Claude Code](../platforms/claude/README.md#конфигурация-mcp) запрашивает имя для приветствия через `userConfig`. [Cursor IDE](../platforms/cursor/README.md#конфигурация-mcp) показывает поле для `${env:HELLO_NAME}`.

При добавлении корневого `.mcp.json` в пакет учтите порядок загрузки GitHub Copilot CLI. Если имя сервера совпадает, этот файл может перекрыть его настройки в `.github/plugin/plugin.json`. [Расположение конфигураций](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#file-locations)

Для секретного поля в Claude Code задайте `sensitive: true` в `userConfig` и храните значение вне репозитория.
