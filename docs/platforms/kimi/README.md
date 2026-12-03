# Kimi Code CLI

## Установка

Запустите Kimi из корня локальной копии. В этой команде `TeamLead` — имя для приветствия через MCP.

```sh
HELLO_NAME=TeamLead kimi
```

1. Выполните `/plugins marketplace ./.kimi-plugin/marketplace.json`.
2. В открывшемся каталоге выберите **Example Toolkit**, нажмите Enter и подтвердите **Trust and install**.
3. Выполните `/reload`, затем вызовите `/skill:example-toolkit:hello-world`. Ожидаемый ответ — `Hello, world!`.

## Проверка MCP

Сервер выключен по умолчанию. В том же сеансе выполните `/plugins mcp enable example-toolkit greeting` и `/reload`. Убедитесь через `/mcp`, что сервер `plugin-example-toolkit:greeting` подключён, затем попросите вызвать инструмент `greet`. Ожидаемый ответ — `Hello, TeamLead!`.

Чтобы отключить сервер, выполните `/plugins mcp disable example-toolkit greeting` и `/reload`. [MCP в плагинах Kimi](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#mcp-servers-in-plugins)

## Конфигурация и обновление

В [каталоге](../../../.kimi-plugin/marketplace.json) локальный `source` разрешается относительно самого файла каталога. [Манифест пакета](../../../plugins/example-toolkit/.kimi-plugin/plugin.json) задаёт путь к скиллам и команду запуска MCP.

Команда `/plugins install ./plugins/example-toolkit` устанавливает пакет напрямую и обновляет его после обновления локального клона. Выполните `/reload`, чтобы применить изменения. [Установка и источники Kimi](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#custom-marketplace-json)
