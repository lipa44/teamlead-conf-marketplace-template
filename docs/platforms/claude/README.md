# Claude Code и Cowork

## Claude Code

Подключите каталог и откройте сеанс.

```sh
claude plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
claude
```

Для установки из локальной копии запустите следующие команды из её корня.

```sh
claude plugin marketplace add ./
claude
```

В сеансе выполните `/plugin install example-toolkit@teamlead-conf-marketplace-template`. Выберите **Install for you** и введите `Ada` в поле **Имя для приветствия**. Если диалог параметров не открылся, перейдите в **/plugin → Installed → example-toolkit → Configure options**. Там же можно изменить имя. [Настройка плагинов](https://code.claude.com/docs/en/plugins/install#manage-installed-plugins)

Примените изменения через `/reload-plugins` или откройте новый сеанс. Вызовите `/example-toolkit:hello-world` для проверки скилла. В `/mcp` виден статус сервера. Попросите вызвать `greet` и проверьте ответ `Hello, Ada!`.

### Проверка из терминала

После добавления каталога имя можно передать одной настройкой при установке.

```sh
claude plugin install example-toolkit@teamlead-conf-marketplace-template --config hello_name=Ada
claude mcp list
```

### Конфигурация MCP

[Манифест плагина](../../../plugins/example-toolkit/.claude-plugin/plugin.json) объявляет `userConfig.hello_name` и указывает `mcpServers: "./mcp.claude.json"`. В [`mcp.claude.json`](../../../plugins/example-toolkit/mcp.claude.json) выражение `${user_config.hello_name}` передаёт имя серверу как `HELLO_NAME`. `${CLAUDE_PLUGIN_ROOT}` разрешается в корень установленного пакета. Claude Code также автоматически загружает `.mcp.json` в корне пакета, если он присутствует. Явный путь позволяет хранить настройки Claude Code отдельно от настроек остальных клиентов. [Формат mcpServers](https://code.claude.com/docs/en/plugins/manifest-reference#mcpservers) · [Параметры userConfig](https://code.claude.com/docs/en/plugins/manifest-reference#user-configuration)

### Обновление из GitHub

```sh
claude plugin marketplace update teamlead-conf-marketplace-template
claude plugin update example-toolkit@teamlead-conf-marketplace-template
```

## Cowork

1. Откройте **Cowork → Customize → Plugins → Add → Add marketplace → Add from a repository**.
2. Укажите `https://github.com/lipa44/teamlead-conf-marketplace-template` и добавьте `example-toolkit`.
3. В новом сеансе выберите `hello-world` из меню `/`.

Сценарий с запросом имени для MCP показан в Claude Code. [Импорт каталога в Cowork](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)
