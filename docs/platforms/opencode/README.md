# OpenCode

## OpenCode V2

Для MCP понадобится Node.js в `PATH`. Из корня локальной копии запустите OpenCode.

```sh
opencode
```

[Готовый opencode.json](../../../opencode.json) подключает общий каталог скиллов и локальный MCP-сервер. В запросе укажите `@hello-world` для проверки скилла. Чтобы проверить MCP, откройте `/mcps` в сеансе или выполните из второго терминала в корне репозитория:

```sh
opencode mcp list
```

Дождитесь, пока `greeting-demo` перейдёт в состояние `connected`, и попросите вызвать инструмент `greet`. Ожидаемый результат — `Hello, TeamLead!`.

Для раздачи скиллов по HTTPS опубликуйте содержимое папки `plugins/example-toolkit/skills/` вместе с [index.json](../../../plugins/example-toolkit/skills/index.json). При изменении скилла увеличьте версию его записи в индексе, чтобы OpenCode обновил кеш.

[Источники скиллов OpenCode V2](https://opencode.ai/docs/skills/#sources) · [Формат HTTP-каталога](https://opencode.ai/docs/skills/#catalogs) · [Локальные MCP-серверы](https://opencode.ai/docs/mcp-servers/#local)

## OpenCode V1

Для OpenCode 1.x используйте поставляемую [конфигурацию V1](../../../.opencode-plugin/opencode-v1.example.json). Следующие команды из корня репозитория проверяют скилл и открывают сеанс.

```sh
OPENCODE_DISABLE_PROJECT_CONFIG=1 OPENCODE_CONFIG="$PWD/.opencode-plugin/opencode-v1.example.json" opencode debug skill
OPENCODE_DISABLE_PROJECT_CONFIG=1 OPENCODE_CONFIG="$PWD/.opencode-plugin/opencode-v1.example.json" opencode
```

В сеансе попросите использовать `hello-world`. Подключение MCP по инструкции выше относится к V2.

[Документация OpenCode V1](https://opencode.ai/v1/docs/skills/) · [Выбор конфигурации в V1](https://github.com/anomalyco/opencode/blob/v1.19.6/packages/opencode/src/config/config.ts#L2286-L2305)
