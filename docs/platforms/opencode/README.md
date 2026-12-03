# OpenCode V1

Адаптер при запуске OpenCode подтягивает скиллы из Git и регистрирует их через `skills.paths`. Для подключения нужны OpenCode 1.x, Git и `curl`.

## Подключение

Скачайте адаптер и готовую конфигурацию из GitHub.

```sh
teamlead_opencode_dir="${XDG_CONFIG_HOME:-$HOME/.config}/opencode/teamlead-conf"
mkdir -p "$teamlead_opencode_dir" &&
curl -fsSL https://raw.githubusercontent.com/lipa44/teamlead-conf-marketplace-template/main/.opencode-plugin/marketplace-plugin.ts \
  -o "$teamlead_opencode_dir/marketplace-plugin.ts" &&
curl -fsSL https://raw.githubusercontent.com/lipa44/teamlead-conf-marketplace-template/main/.opencode-plugin/opencode-v1.json \
  -o "$teamlead_opencode_dir/opencode-v1.json"
```

Проверьте, что в списке есть `hello-world`.

```sh
OPENCODE_CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}/opencode/teamlead-conf/opencode-v1.json" opencode debug skill
```

Из каталога своего проекта запустите сеанс с тем же конфигом и попросите использовать `hello-world`.

```sh
OPENCODE_CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}/opencode/teamlead-conf/opencode-v1.json" opencode
```

## Обновление из Git

[Конфигурация](../../../.opencode-plugin/opencode-v1.json) передаёт [адаптеру](../../../.opencode-plugin/marketplace-plugin.ts) URL репозитория и путь к скиллам внутри него. При первом запуске адаптер клонирует репозиторий в кэш OpenCode. При следующих запусках он обновляет клон в режиме fast-forward. При сбое Git или локальных правках OpenCode продолжает использовать доступные скиллы из кэша.

Если изменился сам адаптер или список источников, повторите команды скачивания.

[Плагины OpenCode V1](https://opencode.ai/v1/docs/plugins/) · [Хук конфигурации](https://github.com/anomalyco/opencode/blob/v1.19.6/packages/opencode/src/plugin/index.ts#L1223-L1240) · [Скиллы OpenCode V1](https://opencode.ai/v1/docs/skills/)
