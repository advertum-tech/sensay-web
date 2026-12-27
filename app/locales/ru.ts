// Russian landing copy — used when NEXT_PUBLIC_SENSAY_LOCALE=ru
// (sensayapp.ru build). Mirrors the shape of en.ts; locales/index.ts picks
// the right object at build time.

export const ru = {
  lang: "ru",

  metadata: {
    title: "Sensay — Просто скажи",
    description:
      "Говорите. Получайте чистый текст — в email, Slack, WhatsApp или где угодно ещё. Без набора. Без переключения приложений.",
    ogLocale: "ru_RU",
    url: "https://sensayapp.ru",
    siteName: "Sensay",
    ogImage: "https://sensayapp.ru/sensay/link-preview.png",
  },

  footer: {
    tagline: "голосовой ввод на ИИ",
    madeByPrefix: "Сделано командой ",
  },

  heroDownload: {
    macArm: "Скачать для Mac (Apple Silicon)",
    macIntel: "Скачать для Mac (Intel)",
    windows: "Скачать для Windows",
    windowsSoon: "Windows — скоро",
    generic: "Скачать",
    linux: "Скачать для Linux",
    otherPlatforms: "Другие платформы",
  },

  downloadPicker: {
    title: "Скачайте для вашей платформы",
    body: "Бесплатно, без регистрации. Установите и говорите.",
    yourDevice: "Ваше устройство",
    soon: "Скоро",
    btn: "Понятно",
    mac: { name: "macOS", help: "macOS 13 или новее", diskImage: "Образ диска", appleSilicon: "Apple Silicon", intel: "Intel" },
    windows: { name: "Windows", help: "Windows 10 и 11, 64-бит", app: "Приложение Windows", x64: "x64" },
    linux: { name: "Linux", help: "Выберите дистрибутив", deb: "Debian, Ubuntu", rpm: "Fedora", appimage: "Любой дистрибутив" },
    ios: "iOS",
    android: "Android",
  },
} as const;
