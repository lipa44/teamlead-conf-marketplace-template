# Codex

[Манифест каталога](../../../.agents/plugins/marketplace.json) хранит путь к плагину в `source.path` относительно корня репозитория. [Манифест плагина](../../../plugins/example-toolkit/.codex-plugin/plugin.json) задаёт его версию и каталог скиллов. [Справка по формату](https://developers.openai.com/plugins/build/plugins)

## Локальная установка

Выполните из корня шаблона.

```sh
codex plugin marketplace add .
codex plugin add example-toolkit@teamlead-conf-marketplace-template
codex plugin list
```

В новом сеансе введите `$`, выберите `hello-world` и отправьте сообщение. В настольном приложении откройте **Plugins**, выберите каталог **TeamLead Conf Marketplace Template** и установите `example-toolkit`. Если локальный каталог ещё не появился, перезапустите приложение. [Команды CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli#codex-plugin)

## Конфигурация и проверка MCP

Для формата `.codex-plugin/plugin.json` файл по умолчанию — `.mcp.json` в корне пакета. [Манифест этого плагина](../../../plugins/example-toolkit/.codex-plugin/plugin.json) явно указывает [`./mcp.codex.json`](../../../plugins/example-toolkit/mcp.codex.json) в поле `mcpServers`. Имя файла выбрано для этого шаблона. [Формат Codex](https://developers.openai.com/plugins/build/plugins#plugin-creator-output) · [Обработка mcpServers в загрузчике](https://github.com/openai/codex/blob/rust-v0.173.0/codex-rs/core-plugins/src/manifest.rs#L2946-L2961)

В переносимом формате Agent Plugins с корневым `plugin.json` используется другая схема загрузки. У неё файл `mcp.json` без начальной точки, с полем `$schema` и явным типом транспорта. [Переносимая упаковка MCP](https://developers.openai.com/plugins/build/plugins#bundled-mcp-servers-and-lifecycle-hooks)

Конфигурация задаёт `cwd: "."`, чтобы относительный путь к скрипту разрешался от корня установленного пакета, и передаёт `HELLO_NAME=World` напрямую. Для сервера `greeting-demo` нужен Node.js в `PATH`. Выполните `/mcp` в новом сеансе и попросите вызвать инструмент `greet` через этот сервер. Ожидаемый ответ — `Hello, World!`.

## Подключение из Git

После публикации шаблона на GitHub подключите каталог и установите плагин.

```sh
codex plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
codex plugin add example-toolkit@teamlead-conf-marketplace-template
```

Перед выпуском изменённого плагина увеличьте `version` в его манифесте. После публикации обновите источник командой `codex plugin marketplace upgrade teamlead-conf-marketplace-template` и начните новый сеанс. [Управление источниками каталога](https://learn.chatgpt.com/docs/developer-commands?surface=cli#codex-plugin-marketplace)
