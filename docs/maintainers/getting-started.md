# Создать свой маркетплейс

## Каталог и первый скилл

1. Создайте форк репозитория через **Fork**.
2. Настройте [`marketplace.config.json`](../../marketplace.config.json). Поле `name` принимает до 64 строчных латинских букв и цифр с дефисами между словами. Claude Code, Codex и Copilot CLI используют его после `@` при установке. Например, для каталога `team-platform-marketplace` и пакета `example-toolkit` идентификатор будет `example-toolkit@team-platform-marketplace`.
3. Начните со [скилла `hello-world`](../../plugins/example-toolkit/skills/hello-world/SKILL.md). У скилла есть папка, `SKILL.md` с совпадающим `name` и `description`, по которому клиент решает, когда загрузить скилл.
4. Пересоберите каталоги. Для пересборки нужен Python 3.9+.

```sh
python3 scripts/sync_marketplace.py
python3 scripts/sync_marketplace.py --check
```

Скрипт сверяет метаданные пакетов и проверяет наличие скиллов. Он полностью пересобирает четыре каталога из конфигурации и манифестов. Опубликуйте изменения в форке и подключите его как Git-источник по [инструкции для клиента](../../README.md#попробовать). Проверьте вызов скилла и MCP-инструмента, если он входит в пакет.

## Состав пакета

- Для второго пакета используйте структуру [`example-toolkit`](../../plugins/example-toolkit/). В манифестах пакета синхронизируйте `name`, `version` и `description`. Имя пакета совпадает с именем папки. Перед выпуском новой версии обновите манифесты, затем пересоберите каталоги.
- В [конфигурации OpenCode V1](../../.opencode-plugin/opencode-v1.json) поле `repositories[].url` задаёт Git-адрес. В форке укажите его Git-адрес и используйте Raw URL адаптера и конфигурации из форка. `subpaths` перечисляет папки скиллов внутри Git-репозитория.
- Kimi читает каталог по Raw URL. Корневой [`kimi.plugin.json`](../../kimi.plugin.json) описывает `example-toolkit` этого репозитория. Его `name`, `version` и `description` совпадают с метаданными пакета. В `marketplace.kimiSources` в [конфигурации](../../marketplace.config.json) указаны GitHub-источники пакетов. Для форка адрес `example-toolkit` должен вести на ветку этого форка. Пакеты из других репозиториев поставляются с манифестом Kimi в их корне. [Источники Kimi](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#custom-marketplace-json)

## MCP

Локальный сервер в этом примере поставляется вместе с пакетом. Для одного сервера с пользовательским параметром сравните конфигурации [Claude Code](../platforms/claude/README.md#конфигурация-mcp) и [Cursor](../platforms/cursor/README.md#конфигурация-mcp). Claude Code объявляет поле в `userConfig`. Cursor показывает поле для `${env:HELLO_NAME}`.

При добавлении `.mcp.json` в корень пакета учтите порядок загрузки Copilot CLI. Если имя сервера совпадает, этот файл может перекрыть его настройки в `.github/plugin/plugin.json`. [Расположение конфигураций Copilot](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#file-locations)

Для секретного поля в Claude Code задайте `sensitive: true` в `userConfig`. Храните значения параметров вне репозитория.
