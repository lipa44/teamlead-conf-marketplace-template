# Создать свой маркетплейс

## Каталог и первый скилл

1. Создайте копию репозитория через **Fork** и клонируйте её.
2. Настройте [`marketplace.config.json`](../../marketplace.config.json). Поле `name` принимает до 64 строчных латинских букв и цифр с дефисами между словами. Claude Code, Codex и Copilot CLI используют его после `@` при установке. Например, для каталога `team-platform-marketplace` и пакета `example-toolkit` идентификатор будет `example-toolkit@team-platform-marketplace`.
3. Начните со [скилла `hello-world`](../../plugins/example-toolkit/skills/hello-world/SKILL.md). У скилла есть папка, `SKILL.md` с совпадающим `name` и `description`, по которому клиент решает, когда загрузить скилл.
4. Пересоберите каталоги и подключите локальную копию по [инструкции для клиента](../../README.md#попробовать). Для пересборки нужен Python 3.9+.

```sh
python3 scripts/sync_marketplace.py
python3 scripts/sync_marketplace.py --check
```

Скрипт сверяет метаданные пакетов и содержимое индексов скиллов. Он полностью пересобирает четыре каталога из конфигурации и манифестов. После установки вызовите скилл и, если пакет поставляет MCP, вызовите его инструмент.

## Состав пакета

- Регистрируйте скиллы пакета в `skills/index.json`. Для HTTP-раздачи OpenCode перечислите в `files` все распространяемые файлы скилла и увеличивайте версию его записи при изменениях. [Формат HTTP-каталога](https://opencode.ai/docs/skills/#catalogs)
- Для второго пакета используйте структуру [`example-toolkit`](../../plugins/example-toolkit/). Во всех пяти манифестах пакета синхронизируйте `name`, `version` и `description`. Имя пакета совпадает с именем папки. Перед выпуском новой версии обновите манифесты, затем пересоберите каталоги.
- Для второго пакета в OpenCode добавьте путь к скиллам в `skills` в [V2](../../opencode.json) и в `skills.paths` в [V1](../../.opencode-plugin/opencode-v1.example.json).
- Для HTTPS-каталога Kimi соберите отдельный ZIP для каждого пакета. В корне ZIP должен лежать манифест пакета. `marketplace.kimiSources` в [конфигурации](../../marketplace.config.json) связывает имя пакета с URL его ZIP. [Источники Kimi](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#custom-marketplace-json)

## MCP

Локальный сервер в этом примере поставляется вместе с пакетом. Для одного сервера с пользовательским параметром сравните конфигурации [Claude Code](../platforms/claude/README.md#конфигурация-mcp) и [Cursor](../platforms/cursor/README.md#конфигурация-mcp). Claude Code объявляет поле в `userConfig`. Cursor показывает поле для `${env:HELLO_NAME}`.

При добавлении `.mcp.json` в корень пакета учтите порядок загрузки Copilot CLI. Если имя сервера совпадает, этот файл может перекрыть его настройки в `.github/plugin/plugin.json`. [Расположение конфигураций Copilot](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#file-locations)

Для секретного поля в Claude Code задайте `sensitive: true` в `userConfig`. Храните значения параметров вне репозитория.
