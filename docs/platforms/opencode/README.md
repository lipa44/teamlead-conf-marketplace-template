# OpenCode

## OpenCode V2

Запустите из корня локальной копии.

```sh
opencode
```

[Конфигурация V2](../../../opencode.json) подключает общий скилл и локальный MCP-сервер. Введите `@hello-world`, чтобы вызвать скилл. Откройте `/mcps` и найдите `greeting-demo`. Когда сервер подключится, попросите вызвать инструмент `greet`. Ожидаемый ответ — `Hello, TeamLead!`.

После запуска сеанса статус MCP можно посмотреть командой `opencode mcp list` из второго терминала в корне репозитория. [Скиллы OpenCode V2](https://opencode.ai/docs/skills/) · [Локальные MCP-серверы](https://opencode.ai/docs/mcp-servers/#local)

## OpenCode V1

[Конфигурация V1](../../../.opencode-plugin/opencode-v1.example.json) подключает `hello-world`. Из корня репозитория проверьте наличие скилла и откройте сеанс.

```sh
OPENCODE_DISABLE_PROJECT_CONFIG=1 OPENCODE_CONFIG="$PWD/.opencode-plugin/opencode-v1.example.json" opencode debug skill
OPENCODE_DISABLE_PROJECT_CONFIG=1 OPENCODE_CONFIG="$PWD/.opencode-plugin/opencode-v1.example.json" opencode
```

В сеансе попросите использовать `hello-world`. [Скиллы OpenCode V1](https://opencode.ai/v1/docs/skills/) · [Чтение конфигурации V1](https://github.com/anomalyco/opencode/blob/v1.19.6/packages/opencode/src/config/config.ts#L2286-L2305)
