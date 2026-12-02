# Claude Code и Cowork

[Манифест каталога](../../../.claude-plugin/marketplace.json) указывает путь к плагину относительно корня репозитория.

## Конфигурация MCP

Claude Code автоматически ищет `.mcp.json` в корне плагина. Поле `mcpServers` также принимает явный путь к конфигурации внутри пакета. В [манифесте этого плагина](../../../plugins/example-toolkit/.claude-plugin/plugin.json) указан путь [`./mcp.claude.json`](../../../plugins/example-toolkit/mcp.claude.json). Имя файла выбрано для этого шаблона. [Формат поля mcpServers](https://code.claude.com/docs/en/plugins/manifest-reference#mcpservers)

Манифест объявляет `userConfig.hello_name`. Claude Code подставляет сохранённое значение `${user_config.hello_name}` в переменную `HELLO_NAME` и раскрывает `${CLAUDE_PLUGIN_ROOT}` в путь установленного пакета. Для запуска сервера нужен Node.js в `PATH`. [Пользовательские параметры](https://code.claude.com/docs/en/plugins/manifest-reference#user-configuration)

## Локальная проверка в Claude Code

Из корня шаблона проверьте манифест и подключите каталог.

```sh
claude plugin validate --strict .
claude plugin marketplace add ./
claude
```

В сеансе выполните `/plugin install example-toolkit@teamlead-conf-marketplace-template`. На карточке выберите **Install for you** и введите `Ada` в поле **Имя для приветствия**. Если интерфейс отложил настройку до завершения установки, выберите плагин в **/plugin → Installed → Configure** и сохраните значение там. Откройте новый сеанс или выполните `/reload-plugins`. Запустите `/example-toolkit:hello-world` для проверки скилла и попросите вызвать инструмент `greet` через MCP для проверки приветствия `Hello, Ada!`. Состояние сервера видно в `/mcp`. Чтобы сменить имя, снова откройте **/plugin → Installed → Configure**. [Установка и настройка плагинов](https://code.claude.com/docs/en/plugins/install)

Для проверки в командной строке передайте значение параметра при установке.

```sh
claude plugin install example-toolkit@teamlead-conf-marketplace-template --config hello_name=Ada
claude plugin details example-toolkit
claude mcp list
```

После правок в локальном плагине достаточно начать новый сеанс или выполнить `/reload-plugins`. [Руководство по созданию каталога](https://code.claude.com/docs/en/plugins/create-marketplace)

## Подключение из Git

После публикации шаблона на GitHub выполните команды из любого рабочего каталога. В открывшемся сеансе установите плагин через `/plugin install example-toolkit@teamlead-conf-marketplace-template` и заполните поле с именем.

```sh
claude plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
claude
```

Для выпуска изменённого плагина увеличьте `version` в его манифесте. Чтобы получить опубликованную версию, выполните команды ниже и начните новый сеанс. [Справка по обновлениям](https://code.claude.com/docs/en/plugins/install)

```sh
claude plugin marketplace update teamlead-conf-marketplace-template
claude plugin update example-toolkit@teamlead-conf-marketplace-template
```

## Cowork

После публикации шаблона откройте **Cowork → Customize → Plugins → Add → Add marketplace → Add from a repository**. Введите `https://github.com/lipa44/teamlead-conf-marketplace-template`, найдите `example-toolkit` и нажмите **Add**. В новом сеансе выберите `hello-world` из меню `/`. Личный импорт поддерживает GitHub, а также публичные репозитории на gitlab.com и bitbucket.org. Демонстрация ввода параметра MCP рассчитана на Claude Code. [Руководство Cowork](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)
