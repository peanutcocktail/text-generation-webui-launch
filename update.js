module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        message: [
          "git pull",
          "git submodule update --init --recursive"
        ]
      }
    },
    {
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
