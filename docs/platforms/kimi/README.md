# Kimi Code CLI

## Подключение

Каталог и плагин находятся в одном репозитории. Запись `example-toolkit` в каталоге ссылается на его ветку `main`.

Запустите Kimi Code CLI с именем для приветствия.

```sh
HELLO_NAME=TeamLead kimi
```

1. Откройте каталог командой `/plugins marketplace https://raw.githubusercontent.com/lipa44/teamlead-conf-marketplace-template/main/.kimi-plugin/marketplace.json`.
2. Выберите **Example Toolkit**, нажмите Enter и в диалоге выберите **Trust and install**.
3. Выполните `/reload`. [Формат каталога](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#custom-marketplace-json)

## Проверка скилла

Вызовите `/skill:example-toolkit:hello-world`. Ожидаемый ответ — `Hello, world!`.

## Проверка MCP

Выполните `/plugins mcp enable example-toolkit greeting` и `/reload`. Проверьте сервер `plugin-example-toolkit:greeting` в `/mcp`. Попросите вызвать MCP-инструмент `greet`. Ожидаемый ответ — `Hello, TeamLead!`.

## Конфигурация MCP

[Манифест плагина](../../../kimi.plugin.json) задаёт сервер `greeting` в `mcpServers`. Поле `cwd` указывает на `plugins/example-toolkit/`. Сервер получает `HELLO_NAME` из окружения процесса, а `enabled: false` оставляет его выключенным до команды включения. [MCP в плагинах Kimi](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#mcp-servers-in-plugins)
