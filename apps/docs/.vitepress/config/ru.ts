import type { LocaleEntry } from '../config'
import locale from '../locales/ru.json'

const config: LocaleEntry = {
  // Ключ в locales: 'root' — язык по умолчанию, остальные дают префикс в URL.
  key: 'root',
  label: 'Русский',
  lang: 'ru',
  searchTranslations: {
    button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск по документации' },
    modal: {
      displayDetails: 'Показать подробности',
      resetButtonTitle: 'Сбросить поиск',
      backButtonTitle: 'Закрыть поиск',
      noResultsText: 'Ничего не найдено',
      footer: {
        selectText: 'выбрать',
        navigateText: 'навигация',
        closeText: 'закрыть',
      },
    },
  },
  themeConfig: {
    outline: { level: 'deep' as const, label: 'На странице' },
    // Переводы стартовой страницы. Кладём в themeConfig — VitePress отдаёт
    // их через useData().theme, реактивно к локали. Заменяет vue-i18n.
    home: locale.home,
    sidebar: [
      {
        text: 'Документация проекта',
        items: [
          {
            text: 'Запуск проекта',
            link: '/guide/getting-started/',
            collapsed: false,
            items: [
              { text: 'Подготовка', link: '/guide/getting-started/setup' },
              { text: 'Через pnpm', link: '/guide/getting-started/run-pnpm' },
              { text: 'Через Docker', link: '/guide/getting-started/run-docker' },
            ],
          },
          {
            text: 'Структура проекта',
            link: '/guide/structure/',
            collapsed: true,
            items: [
              {
                text: 'apps',
                link: '/guide/structure/apps/',
                collapsed: true,
                items: [
                  {
                    text: 'backend',
                    link: '/guide/structure/apps/backend/',
                    collapsed: true,
                    items: [
                      { text: 'Dockerfile', link: '/guide/structure/apps/backend/docker-image' },
                      { text: '.env.example', link: '/guide/structure/apps/backend/env-example' },
                      { text: 'package.json', link: '/guide/structure/apps/backend/package-json' },
                      { text: 'tsconfig.json', link: '/guide/structure/apps/backend/tsconfig' },
                      { text: 'tsconfig.build.json', link: '/guide/structure/apps/backend/tsconfig-build' },
                      { text: 'prisma', link: '/guide/structure/apps/backend/prisma/' },
                    ],
                  },
                  {
                    text: 'frontend',
                    link: '/guide/structure/apps/frontend/',
                    collapsed: true,
                    items: [
                      { text: 'Dockerfile', link: '/guide/structure/apps/frontend/docker-image' },
                      { text: '.env.example', link: '/guide/structure/apps/frontend/env-example' },
                      { text: 'package.json', link: '/guide/structure/apps/frontend/package-json' },
                      { text: 'tsconfig.json', link: '/guide/structure/apps/frontend/tsconfig' },
                    ],
                  },
                  {
                    text: 'docs',
                    link: '/guide/structure/apps/docs/',
                    collapsed: true,
                    items: [
                      { text: 'Dockerfile', link: '/guide/structure/apps/docs/docker-image' },
                      { text: '.env.example', link: '/guide/structure/apps/docs/env-example' },
                      { text: 'package.json', link: '/guide/structure/apps/docs/package-json' },
                      { text: 'tsconfig.json', link: '/guide/structure/apps/docs/tsconfig' },
                    ],
                  },
                ],
              },
              {
                text: 'packages',
                link: '/guide/structure/packages/',
                collapsed: true,
                items: [
                  {
                    text: 'shared',
                    link: '/guide/structure/packages/shared/',
                    collapsed: true,
                    items: [
                      { text: 'package.json', link: '/guide/structure/packages/shared/package-json' },
                      { text: 'tsconfig.json', link: '/guide/structure/packages/shared/tsconfig' },
                    ],
                  },
                  {
                    text: 'ui',
                    link: '/guide/structure/packages/ui/',
                    collapsed: true,
                    items: [
                      { text: 'package.json', link: '/guide/structure/packages/ui/package-json' },
                      { text: 'tsconfig.json', link: '/guide/structure/packages/ui/tsconfig' },
                    ],
                  },
                ],
              },
              {
                text: 'infra',
                link: '/guide/structure/infra/',
                collapsed: true,
                items: [
                  {
                    text: 'nginx',
                    link: '/guide/structure/infra/nginx/',
                    collapsed: true,
                    items: [
                      { text: 'Dockerfile', link: '/guide/structure/infra/nginx/docker-image' },
                    ],
                  },
                ],
              },
              {
                text: 'scripts',
                link: '/guide/structure/scripts/',
                collapsed: true,
                items: [
                  { text: 'predev.mjs', link: '/guide/structure/scripts/predev' },
                  { text: 'predocker.mjs', link: '/guide/structure/scripts/predocker' },
                  { text: 'copy-env.mjs', link: '/guide/structure/scripts/copy-env' },
                  { text: 'copy-env-cli.mjs', link: '/guide/structure/scripts/copy-env-cli' },
                  { text: 'check-ports.mjs', link: '/guide/structure/scripts/check-ports' },
                  { text: 'check-node.mjs', link: '/guide/structure/scripts/check-node' },
                  { text: 'ensure-network.mjs', link: '/guide/structure/scripts/ensure-network' },
                  { text: 'log.mjs', link: '/guide/structure/scripts/log' },
                  { text: 'db.mjs', link: '/guide/structure/scripts/db' },
                  { text: 'dev.mjs', link: '/guide/structure/scripts/dev' },
                  { text: 'reinstall.mjs', link: '/guide/structure/scripts/reinstall' },
                  { text: 'versions.test.mjs', link: '/guide/structure/scripts/versions-test' },
                ],
              },
              { text: '.husky', link: '/guide/structure/husky/' },
              { text: 'docker-compose.yml', link: '/guide/structure/docker-compose' },
              { text: 'tsconfig.base.json', link: '/guide/structure/tsconfig-base' },
              { text: '.env.example', link: '/guide/structure/env-example' },
              { text: 'package.json', link: '/guide/structure/package-json' },
            ],
          },
          { text: 'Архитектура', link: '/guide/architecture' },
          { text: 'Переменные окружения', link: '/guide/env-variables' },
          {
            text: 'Docker',
            link: '/guide/docker/',
            collapsed: true,
            items: [
              { text: 'Dockerfile', link: '/guide/docker/dockerfiles' },
            ],
          },
          { text: 'Reverse proxy', link: '/guide/reverse-proxy' },
          {
            text: 'Тестирование',
            link: '/guide/testing/',
            collapsed: true,
            items: [
              { text: 'Тесты backend', link: '/guide/testing/backend' },
            ],
          },
          {
            text: 'Авторизация',
            link: '/guide/auth/',
            collapsed: true,
            items: [
              { text: 'Бэкенд', link: '/guide/auth/backend' },
              { text: 'Фронтенд', link: '/guide/auth/frontend' },
            ],
          },
          {
            text: 'База данных',
            link: '/guide/database/',
            collapsed: true,
            items: [
              { text: 'Конфигурация', link: '/guide/database/configuration' },
              { text: 'Prisma: схема и клиент', link: '/guide/database/prisma' },
              { text: 'Миграции', link: '/guide/database/migrations' },
              { text: 'Ошибки Prisma', link: '/guide/database/errors' },
            ],
          },
        ],
      },
      {
        text: 'Дополнительная информация',
        items: [
          { text: 'Обновление зависимостей', link: '/guide/dependencies' },
          {
            text: 'Частые проблемы',
            link: '/guide/troubleshooting/',
            collapsed: true,
            items: [
              { text: 'Не та версия pnpm', link: '/guide/troubleshooting/pnpm' },
              { text: 'Порт занят', link: '/guide/troubleshooting/ports' },
              { text: 'Не создана Docker-сеть', link: '/guide/troubleshooting/docker-network' },
              { text: 'Нет файлов .env', link: '/guide/troubleshooting/env-files' },
            ],
          },
        ],
      },
      {
        text: 'Для мейнтейнера',
        items: [
          { text: 'Ветки шаблона', link: '/guide/maintainer/' },
          { text: 'Релизы', link: '/guide/maintainer/release' },
          { text: 'Деплой и TLS', link: '/guide/maintainer/deploy' },
          { text: 'Настройка сервера', link: '/guide/maintainer/server' },
        ],
      },
    ],
    docFooter: {
      prev: 'Предыдущая страница',
      next: 'Следующая страница',
    },
    returnToTopLabel: 'Наверх',
    darkModeSwitchLabel: 'Тема',
    sidebarMenuLabel: 'Меню',
  },
}

export default config
