module.exports = {
  run: [
    {
      // Clone the upstream repo if it is not present yet
      method: "shell.run",
      params: {
        message: "git clone https://github.com/oobabooga/text-generation-webui app",
        when: "{{!exists('app')}}"
      }
    },
    {
      // Keep the repository up to date when reinstalling
      method: "shell.run",
      params: {
        path: "app",
        message: [
          "git pull",
          "git submodule update --init --recursive"
        ],
        when: "{{exists('app/.git')}}"
      }
    },
    {
      // Install Python dependencies into a dedicated virtual environment
      method: "shell.run",
      params: {
        venv: "venv",
        path: "app",
        message: [
          "uv pip install -U pip",
          "uv pip install -r requirements/portable/requirements.txt --upgrade"
        ]
      }
    }
  ]
}
