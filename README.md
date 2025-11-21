# Text Generation WebUI Launcher

One-click Pinokio launcher for [oobabooga/text-generation-webui](https://github.com/oobabooga/text-generation-webui). It clones the upstream repo, installs dependencies from `requirements/portable/requirements.txt` with `uv` into `app/venv`, and starts the Gradio WebUI with the REST API enabled..

## How to use
- **Install**: Run `install.js` to clone the repo and install the portable requirements into `app/venv`.
- **Start**: Run `start.js` to launch the WebUI on a free local port (captured automatically). The server runs with `--api` enabled so you can call it programmatically.
- **Update**: Run `update.js` to pull the latest upstream changes and refresh dependencies.
- **Factory Reset**: Run `reset.js` to remove the cloned repo and virtual environment, then reinstall via `install.js`.

## Scripts
- `install.js`: Clones `https://github.com/oobabooga/text-generation-webui` into `app` and installs `requirements/portable/requirements.txt` with `uv` in `app/venv`.
- `start.js`: Launches `python server.py --listen-port <free port> --api` inside `app`, captures the served URL, and keeps the process alive.
- `update.js`: Pulls the latest changes (with submodules) and reinstalls the portable requirements.
- `reset.js`: Removes `app` and `venv` so you can reinstall cleanly.

## API examples
The launcher exposes the built-in REST API at `/api/v1/generate` once `start.js` is running. Replace `<URL_FROM_PINOKIO>` with the URL shown in the Pinokio sidebar (for example `http://127.0.0.1:7860`).

### JavaScript (fetch)
```js
const endpoint = "<URL_FROM_PINOKIO>/api/v1/generate"
const payload = {
  prompt: "Hello from Pinokio!",
  max_new_tokens: 64
}

fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload)
})
  .then((res) => res.json())
  .then((data) => console.log(data));
```

### Python (requests)
```python
import requests

endpoint = "<URL_FROM_PINOKIO>/api/v1/generate"
payload = {
    "prompt": "Hello from Pinokio!",
    "max_new_tokens": 64,
}

resp = requests.post(endpoint, json=payload, timeout=120)
resp.raise_for_status()
print(resp.json())
```

### cURL
```bash
curl -X POST "<URL_FROM_PINOKIO>/api/v1/generate" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Hello from Pinokio!","max_new_tokens":64}'
```

Use the WebUI to select models and adjust parameters; the API uses the currently loaded model and settings.
