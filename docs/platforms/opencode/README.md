# OpenCode V1

## Подключение

Для подключения нужны Git и `curl`. Пример проверен на OpenCode 1.19.6.

Скачайте адаптер и его конфигурацию с GitHub.

```sh
teamlead_opencode_dir="${XDG_CONFIG_HOME:-$HOME/.config}/opencode/teamlead-conf"
mkdir -p "$teamlead_opencode_dir" &&
curl -fsSL https://raw.githubusercontent.com/lipa44/teamlead-conf-marketplace-template/main/.opencode-plugin/marketplace-plugin.ts \
  -o "$teamlead_opencode_dir/marketplace-plugin.ts" &&
curl -fsSL https://raw.githubusercontent.com/lipa44/teamlead-conf-marketplace-template/main/.opencode-plugin/opencode-v1.json \
  -o "$teamlead_opencode_dir/opencode-v1.json"
```

## Проверка скилла

Проверьте, что `hello-world` появился в списке скиллов.

```sh
OPENCODE_CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}/opencode/teamlead-conf/opencode-v1.json" opencode debug skill
```

Из каталога проекта запустите OpenCode V1 с той же конфигурацией и отправьте [запрос для проверки скилла](../../../README.md#проверка-скилла).

```sh
OPENCODE_CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}/opencode/teamlead-conf/opencode-v1.json" opencode
```

## Конфигурация адаптера

[Конфигурация](../../../.opencode-plugin/opencode-v1.json) задаёт Git-адрес репозитория и пути к папкам со скиллами. [Адаптер](../../../.opencode-plugin/marketplace-plugin.ts) загружает скиллы и регистрирует их через `skills.paths`. [Плагины OpenCode V1](https://opencode.ai/v1/docs/plugins/) · [Хук конфигурации](https://github.com/anomalyco/opencode/blob/v1.19.6/packages/opencode/src/plugin/index.ts#L244-L253) · [Скиллы OpenCode V1](https://opencode.ai/v1/docs/skills/)

## Обновление

При первом запуске адаптер загружает скиллы из Git, при следующих обновляет их через fast-forward. При недоступности Git используется последняя полученная версия. Если изменился адаптер или список источников, повторите команды скачивания.
