# GitHub Copilot CLI

Copilot CLI читает [манифест каталога](../../../.claude-plugin/marketplace.json) и [манифест плагина](../../../plugins/example-toolkit/.github/plugin/plugin.json). [Справка по формату](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#file-locations)

## Локальная установка

Выполните из корня шаблона.

```sh
copilot plugin marketplace add "$PWD"
copilot plugin install example-toolkit@teamlead-conf-marketplace-template
copilot skill list
```

Проверьте, что вывод содержит `hello-world`, затем запустите интерактивный сеанс `copilot` и вызовите `/example-toolkit/hello-world`. После правок в локальном плагине начните новый сеанс или выполните `/restart`. [Работа со скиллами из CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#agent-skills-reference)

## Проверка MCP

Для сервера `greeting-demo` нужен Node.js в `PATH`. В манифесте плагина задано демонстрационное значение `HELLO_NAME=World`. Выполните `copilot mcp get greeting-demo` и проверьте, что в списке инструментов есть `greet`. Затем в новом сеансе попросите вызвать инструмент `greet` через MCP. Ожидаемый ответ сервера — `Hello, World!`.

## Подключение из Git

После публикации шаблона на GitHub подключите каталог и установите плагин.

```sh
copilot plugin marketplace add https://github.com/lipa44/teamlead-conf-marketplace-template.git
copilot plugin install example-toolkit@teamlead-conf-marketplace-template
```

Перед выпуском увеличьте `version` в манифесте плагина. После публикации обновите каталог и плагин следующими командами. [Управление каталогами и плагинами](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference#cli-commands)

```sh
copilot plugin marketplace update teamlead-conf-marketplace-template
copilot plugin update example-toolkit
```
