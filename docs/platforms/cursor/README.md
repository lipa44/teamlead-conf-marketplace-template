# Cursor IDE

## Подключение

Для формы параметров MCP нужна Cursor IDE 3.20 или новее. [Заметки к выпуску](https://prod.cursor.com/docs/release-notes/ide#3-20)

1. Выполните **Open Customize** из палитры команд.
2. Откройте **Plugins → Browse Marketplace → Add Marketplace → Import from GitHub**.
3. Укажите `https://github.com/lipa44/teamlead-conf-marketplace-template` и выберите область **User**.
4. Найдите `example-toolkit` в **Personal**, нажмите **Install**, введите `Ada` в поле `HELLO_NAME` и сохраните. [Личный импорт](https://forum.cursor.com/t/custom-plugins-removed-from-pro-accounts/177179)

## Проверка скилла

В новом чате отправьте [запрос для проверки скилла](../../../README.md#проверка-скилла).

## Проверка MCP

Попросите вызвать MCP-инструмент `greet`. Ожидаемый ответ — `Hello, Ada!`.

## Конфигурация MCP

[Манифест плагина](../../../plugins/example-toolkit/.cursor-plugin/plugin.json) задаёт `mcpServers: "./mcp.json"`. В [`mcp.json`](../../../plugins/example-toolkit/mcp.json) выражение `${CURSOR_PLUGIN_ROOT}` указывает на корень установленного пакета, а `${env:HELLO_NAME}` получает значение из формы установки. [Схема манифеста Cursor](https://github.com/cursor/plugins/blob/main/schemas/plugin.schema.json)
