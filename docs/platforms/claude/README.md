# Claude Code и Cowork

## Claude Code

### Подключение

Добавьте маркетплейс и запустите Claude Code.

```sh
claude plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
claude
```

1. В сеансе выполните `/plugin install example-toolkit@teamlead-conf-marketplace-template`.
2. Выберите **Install for you** и введите `Ada` в поле **Имя для приветствия**. Поле также доступно в **/plugin → Installed → example-toolkit → Configure options**.
3. Выполните `/reload-plugins` или откройте новый сеанс. [Управление плагинами](https://code.claude.com/docs/en/plugins/install#manage-installed-plugins)

После добавления маркетплейса плагин можно установить из терминала с тем же значением параметра.

```sh
claude plugin install example-toolkit@teamlead-conf-marketplace-template --config hello_name=Ada
```

### Проверка скилла

Вызовите `/example-toolkit:hello-world`. Ожидаемый ответ — `Hello, world!`.

### Проверка MCP

Проверьте статус сервера в `/mcp` или из терминала.

```sh
claude mcp list
```

Попросите вызвать MCP-инструмент `greet`. Ожидаемый ответ — `Hello, Ada!`.

### Конфигурация MCP

[Манифест плагина](../../../plugins/example-toolkit/.claude-plugin/plugin.json) объявляет параметр `userConfig.hello_name` и задаёт `mcpServers: "./mcp.claude.json"`. В [`mcp.claude.json`](../../../plugins/example-toolkit/mcp.claude.json) выражение `${user_config.hello_name}` передаёт имя серверу как `HELLO_NAME`, а `${CLAUDE_PLUGIN_ROOT}` указывает на корень установленного пакета. Claude Code также автоматически загружает корневой `.mcp.json`, если он есть в пакете. [Формат mcpServers](https://code.claude.com/docs/en/plugins/manifest-reference#mcpservers) · [Параметры userConfig](https://code.claude.com/docs/en/plugins/manifest-reference#user-configuration)

### Обновление

Обновите маркетплейс и плагин, затем откройте новый сеанс.

```sh
claude plugin marketplace update teamlead-conf-marketplace-template
claude plugin update example-toolkit@teamlead-conf-marketplace-template
```

## Cowork

### Подключение

1. Откройте **Cowork → Customize → Plugins → Add → Add marketplace → Add from a repository**.
2. Укажите `https://github.com/lipa44/teamlead-conf-marketplace-template`.
3. Во вкладке **Discover** откройте `example-toolkit` и нажмите **Add**. [Импорт каталога в Cowork](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)

### Проверка скилла

В новом сеансе выберите `hello-world` из меню `/` и отправьте [запрос для проверки скилла](../../../README.md#проверка-скилла).
