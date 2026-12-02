# Kimi Code CLI

Из корня локальной копии запустите Kimi. Значение `TeamLead` используется в ответе демонстрационного MCP-сервера. Для запуска сервера понадобится Node.js в `PATH`.

```sh
HELLO_NAME=TeamLead kimi
```

1. Выполните `/plugins marketplace ./.kimi-plugin/marketplace.json`.
2. Во вкладке **Custom** выберите **Example Toolkit**, нажмите Enter и подтвердите установку через **Trust and install**.
3. Выполните `/reload`, затем `/plugins info example-toolkit`. Проверьте, что пакет включён и каталог `skills` обнаружен.
4. Вызовите `/skill:example-toolkit:hello-world`. Ожидаемый ответ — `Hello, world!`.

Локальный пакет можно установить напрямую через `/plugins install ./plugins/example-toolkit`. Этой же командой обновите установленный пакет после обновления локальной копии, затем выполните `/reload`.

## Локальный MCP

В сеансе, запущенном командой выше, выполните `/plugins mcp enable example-toolkit greeting`, затем `/reload`. Откройте `/mcp`, проверьте состояние подключения и попросите вызвать инструмент `greet` сервера `plugin-example-toolkit:greeting`. Ожидаемый ответ — `Hello, TeamLead!`.

Чтобы отключить пример, выполните `/plugins mcp disable example-toolkit greeting` и `/reload`.

[Серверы MCP в плагинах Kimi Code CLI](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#mcp-servers-in-plugins)

## Раздача своего каталога

В локальном [marketplace.json](../../../.kimi-plugin/marketplace.json) поле `source` содержит путь относительно самого каталога. Для своего каталога по HTTPS можно опубликовать ZIP-архив пакета и указать прямую ссылку на архив. В корне архива должны находиться [.kimi-plugin/plugin.json](../../../plugins/example-toolkit/.kimi-plugin/plugin.json) и остальные файлы пакета.

[Документация Kimi Code CLI](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/plugins#custom-marketplace-json)
