# Codex CLI

## Подключение

Добавьте маркетплейс и установите плагин.

```sh
codex plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
codex plugin add example-toolkit@teamlead-conf-marketplace-template
```

[Команды CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli#codex-plugin)

## Проверка скилла

Запустите `codex`. Введите `$`, выберите **Hello, world!** (`example-toolkit:hello-world`) и отправьте [запрос для проверки скилла](../../../README.md#проверка-скилла).

## Проверка MCP

Проверьте сервер `greeting-demo` в `/mcp`. Попросите вызвать MCP-инструмент `greet`. Ожидаемый ответ — `Hello, World!`.

## Конфигурация MCP

[Манифест плагина](../../../plugins/example-toolkit/.codex-plugin/plugin.json) задаёт `mcpServers: "./mcp.codex.json"`. Для формата `.codex-plugin/plugin.json` путь по умолчанию — `.mcp.json` в корне пакета. [`mcp.codex.json`](../../../plugins/example-toolkit/mcp.codex.json) задаёт `HELLO_NAME=World` и `cwd: "."`, чтобы относительный путь к скрипту разрешался от корня установленного пакета. [Обработка mcpServers](https://github.com/openai/codex/blob/rust-v0.173.0/codex-rs/core-plugins/src/manifest.rs#L2946-L2969)

Переносимый формат Agent Plugins использует корневые `plugin.json` и `mcp.json` с другим форматом конфигурации. [Форматы пакетов Codex](https://developers.openai.com/plugins/build/plugins#package-and-distribute-plugins)

## Обновление

```sh
codex plugin marketplace upgrade teamlead-conf-marketplace-template
```
