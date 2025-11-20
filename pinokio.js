const path = require("path")

module.exports = {
  version: "3.4.0",
  title: "Text Generation WebUI",
  description: "One-click launcher for the official text-generation-webui by oobabooga.",
  icon: "https://avatars.githubusercontent.com/oobabooga",
  menu: async (kernel, info) => {
    const installing = info.running("install.js")
    const installed = info.exists("app")
    const running = info.running("start.js")
    const updating = info.running("update.js")
    const resetting = info.running("reset.js")

    if (installing) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing...",
        href: "install.js"
      }]
    }

    if (!installed) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js"
      }]
    }

    if (updating) {
      return [{
        default: true,
        icon: "fa-solid fa-arrows-rotate",
        text: "Updating...",
        href: "update.js"
      }]
    }

    if (resetting) {
      return [{
        default: true,
        icon: "fa-solid fa-broom",
        text: "Resetting...",
        href: "reset.js"
      }]
    }

    if (running) {
      const local = kernel.memory.local[path.resolve(__dirname, "start.js")]
      if (local && local.url) {
        return [{
          default: true,
          popout: true,
          icon: "fa-solid fa-rocket",
          text: "Open WebUI",
          href: local.url
        }, {
          icon: "fa-solid fa-terminal",
          text: "Terminal",
          href: "start.js"
        }]
      }

      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Terminal",
        href: "start.js"
      }]
    }

    return [{
      default: true,
      icon: "fa-solid fa-power-off",
      text: "Start",
      href: "start.js"
    }, {
      icon: "fa-solid fa-arrows-rotate",
      text: "Update",
      href: "update.js"
    }, {
      icon: "fa-solid fa-plug",
      text: "Install",
      href: "install.js"
    }, {
      icon: "fa-solid fa-broom",
      text: "Factory Reset",
      href: "reset.js"
    }]
  }
}
