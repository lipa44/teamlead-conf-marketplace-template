# Cursor IDE

## Установка с вводом параметра

Форма для переменных `${env:NAME}` появилась в Cursor IDE 3.20. [Заметки к выпуску](https://prod.cursor.com/docs/release-notes/ide#3-20)

1. Выполните **Open Customize** из палитры команд.
2. Откройте **Plugins → Browse Marketplace → Add Marketplace → Import from GitHub**.
3. Укажите `https://github.com/lipa44/teamlead-conf-marketplace-template` и выберите область **User**.
4. Найдите `example-toolkit` в **Personal**, нажмите **Install**, введите `Ada` в поле `HELLO_NAME` и сохраните. [Личный импорт](https://forum.cursor.com/t/custom-plugins-removed-from-pro-accounts/177179/4)
5. В новом чате используйте скилл `hello-world`, затем попросите вызвать MCP-инструмент `greet`. Ожидаемый ответ сервера — `Hello, Ada!`.

## Конфигурация MCP

[Манифест пакета](../../../plugins/example-toolkit/.cursor-plugin/plugin.json) указывает на [`mcp.json`](../../../plugins/example-toolkit/mcp.json). `${CURSOR_PLUGIN_ROOT}` разрешается в папку установленного пакета, а `${env:HELLO_NAME}` получает значение из формы, показанной при установке из маркетплейса. [Схема манифеста Cursor](https://github.com/cursor/plugins/blob/main/schemas/plugin.schema.json) · [MCP в документации Grok Build](https://docs.grok.com/build/agents-window/reference/plugins#mcp-servers)
