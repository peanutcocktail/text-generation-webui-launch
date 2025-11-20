module.exports = {
  daemon: true,
  run: [
    {
      // Reserve a free port for the web UI
      method: "local.set",
      params: {
        port: "{{port}}"
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "venv",
        path: "app",
        message: [
          "python server.py --listen-port {{local.port}} --api"
        ],
        on: [{
          event: "/Running on local URL:[ ]*(http:\\/\\/[0-9.:]+)/",
          done: true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[1]}}"
      }
    }
  ]
}
