# Codex

## Установка

```sh
codex plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
codex plugin add example-toolkit@teamlead-conf-marketplace-template
```

Команды для локальной копии запускаются из её корня.

```sh
codex plugin marketplace add .
codex plugin add example-toolkit@teamlead-conf-marketplace-template
```

Запустите `codex`. Введите `$`, выберите `hello-world` и отправьте запрос. В новом сеансе `/mcp` покажет `greeting-demo`. Попросите вызвать `greet` и проверьте ответ `Hello, World!`. [Команды CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli#codex-plugin)

## Настольное приложение

Откройте локальный репозиторий в настольном Codex. В **Plugins** выберите каталог **TeamLead Conf Marketplace Template** и установите `example-toolkit`. После добавления каталога в репозиторий перезапустите приложение, чтобы обновить список источников. [Локальные каталоги Codex](https://developers.openai.com/plugins/build/plugins#build-your-own-curated-plugin-list)

## Конфигурация MCP

[Манифест пакета](../../../plugins/example-toolkit/.codex-plugin/plugin.json) указывает `mcpServers: "./mcp.codex.json"`. Для формата `.codex-plugin/plugin.json` путь по умолчанию — `.mcp.json`. [`mcp.codex.json`](../../../plugins/example-toolkit/mcp.codex.json) задаёт `HELLO_NAME=World` и `cwd: "."`, чтобы относительный путь к скрипту разрешался от корня установленного пакета. [Обработка mcpServers](https://github.com/openai/codex/blob/rust-v0.173.0/codex-rs/core-plugins/src/manifest.rs#L2946-L2969)

Переносимый формат Agent Plugins использует корневые `plugin.json` и `mcp.json` с другим форматом конфигурации. [Форматы пакетов Codex](https://developers.openai.com/plugins/build/plugins#package-and-distribute-plugins)

## Обновление из GitHub

```sh
codex plugin marketplace upgrade teamlead-conf-marketplace-template
```
