# Cursor

[Манифест каталога](../../../.cursor-plugin/marketplace.json) перечисляет плагины и их пути относительно корня репозитория. [Манифест плагина](../../../plugins/example-toolkit/.cursor-plugin/plugin.json) подключает [конфигурацию MCP](../../../plugins/example-toolkit/mcp.json). `${CURSOR_PLUGIN_ROOT}` указывает на папку установленного плагина. Сервер запускается через `node`, доступный в `PATH`. [Справка по формату](https://docs.grok.com/build/agents-window/reference/plugins#mcp-servers)

## Установка с вводом параметра

Для этого сценария нужен опубликованный GitHub-репозиторий шаблона и Cursor IDE 3.20 или новее. В этой версии Cursor добавил поля ввода для параметров `${env:NAME}` при установке или редактировании плагина. В шаблоне так объявлен параметр `HELLO_NAME`. [Заметки к выпуску Cursor 3.20](https://prod.cursor.com/docs/release-notes/ide#3-20)

1. Откройте палитру команд и выполните **Open Customize**.
2. Перейдите в **Plugins → Browse Marketplace → Add Marketplace → Import from GitHub**.
3. Введите `https://github.com/lipa44/teamlead-conf-marketplace-template` и оставьте область **User**.
4. Найдите `example-toolkit` в **Personal**, нажмите **Install**, введите `Ada` в поле `HELLO_NAME` и сохраните. [Инструкция команды Cursor по личному импорту](https://forum.cursor.com/t/custom-plugins-removed-from-pro-accounts/177179)
5. В **Customize** проверьте наличие скилла `hello-world` и MCP-сервера `greeting-demo`. В новом чате попросите вызвать инструмент `greet` именно через MCP. Ожидаемый ответ сервера — `Hello, Ada!`.

Перед выпуском новой версии увеличьте `version` в манифесте плагина.

## Локальная проверка

Если доступен **Import from Disk** в **Customize**, выполните эту команду из корня локальной копии и выберите напечатанную папку в диалоге импорта.

```sh
printf '%s\n' "$(pwd -P)/plugins/example-toolkit"
```

После импорта проверьте, что в **Customize** появился скилл `hello-world`. В управляемой организации локальный импорт может требовать разрешения администратора. Для проверки самого окна ввода используйте установку из каталога по шагам выше. [Проверка локального плагина](https://docs.grok.com/build/agents-window/plugins#test-plugins-locally)

## Командный каталог

На Team или Enterprise каталог из Git подключается через **Dashboard → Plugins & MCPs → Team marketplaces → New marketplace → Import from a repository**. Укажите `https://github.com/lipa44/teamlead-conf-marketplace-template`. Для обновлений доступны **Refresh** и, для GitHub с подключённым GitHub App, **Enable Auto Refresh**. Демонстрация ввода имени использует личную установку из раздела выше. Общие параметры для команды администратор настраивает в Dashboard. [Импорт каталога](https://docs.grok.com/build/agents-window/plugins#add-a-team-marketplace) · [Параметры командного плагина](https://docs.grok.com/build/agents-window/reference/plugins#variables)
