# GitHub Copilot CLI

## Подключение

Добавьте маркетплейс и установите плагин.

```sh
copilot plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
copilot plugin install example-toolkit@teamlead-conf-marketplace-template
```

## Проверка скилла

Запустите `copilot` и вызовите `/example-toolkit/hello-world`. Ожидаемый ответ — `Hello, world!`. [Вызов скиллов](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#agent-skills-reference)

## Проверка MCP

Попросите вызвать MCP-инструмент `greet`. Ожидаемый ответ — `Hello, World!`.

## Конфигурация MCP

GitHub Copilot CLI читает [каталог](../../../.claude-plugin/marketplace.json) и [манифест плагина](../../../plugins/example-toolkit/.github/plugin/plugin.json), где серверу задано `HELLO_NAME=World`. Команда `copilot mcp get greeting-demo` показывает конфигурацию сервера. [Формат и расположение манифестов](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#file-locations)

## Обновление

Обновите маркетплейс и плагин.

```sh
copilot plugin marketplace update teamlead-conf-marketplace-template
copilot plugin update example-toolkit
```
