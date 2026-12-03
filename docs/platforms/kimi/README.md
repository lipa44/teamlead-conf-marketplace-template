# Kimi Code CLI

## Подключение

Запустите Kimi. В этой команде `TeamLead` — имя для демонстрационного приветствия.

```sh
HELLO_NAME=TeamLead kimi
```

1. Откройте каталог командой `/plugins marketplace https://raw.githubusercontent.com/lipa44/teamlead-conf-marketplace-template/main/.kimi-plugin/marketplace.json`.
2. Выберите **Example Toolkit**, нажмите Enter и в диалоге выберите **Trust and install**.
3. Выполните `/reload`, затем вызовите `/skill:example-toolkit:hello-world`. Ожидаемый ответ — `Hello, world!`.

## Проверка MCP

В том же сеансе выполните `/plugins mcp enable example-toolkit greeting` и `/reload`. В `/mcp` сервер `plugin-example-toolkit:greeting` должен быть подключён. Попросите вызвать `greet`. Ожидаемый ответ — `Hello, TeamLead!`. [MCP в плагинах Kimi](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#mcp-servers-in-plugins)

## Упаковка

Kimi читает [JSON-каталог](../../../.kimi-plugin/marketplace.json) по Raw URL. Запись `example-toolkit` указывает на ветку `main` того же GitHub-репозитория. Kimi скачивает архив ветки и загружает корневой [`kimi.plugin.json`](../../../kimi.plugin.json). Манифест подключает скилл и MCP из `plugins/example-toolkit/`. [Формат каталога](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#custom-marketplace-json) · [Установка пакетов из GitHub](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#installing-from-github)
