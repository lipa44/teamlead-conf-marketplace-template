# GitHub Copilot CLI

## Установка

```sh
copilot plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
copilot plugin install example-toolkit@teamlead-conf-marketplace-template
```

Команды для локальной копии запускаются из её корня.

```sh
copilot plugin marketplace add "$PWD"
copilot plugin install example-toolkit@teamlead-conf-marketplace-template
```

Запустите `copilot` и вызовите `/example-toolkit/hello-world`. Попросите вызвать `greet` через MCP и проверьте ответ `Hello, World!`. [Вызов скиллов](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#agent-skills-reference)

## Конфигурация MCP

CLI читает [общий каталог](../../../.claude-plugin/marketplace.json) и [свой манифест пакета](../../../plugins/example-toolkit/.github/plugin/plugin.json). Команда `copilot mcp get greeting-demo` показывает конфигурацию сервера. В манифесте ему передаётся `HELLO_NAME=World`. [Формат и расположение манифестов](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#file-locations)

## Обновление из GitHub

```sh
copilot plugin marketplace update teamlead-conf-marketplace-template
copilot plugin update example-toolkit
```
