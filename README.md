# buncha.ai website

Static site for [buncha.ai](https://github.com/boristsr/buncha.ai), the self-hosted AI router.

Single page, no build step: `index.html` + `style.css` + `assets/`. Served by nginx in a container, deployable anywhere — set up in Coolify as a Dockerfile-based app.

## Local preview

```sh
python3 -m http.server 8080
# or
docker build -t buncha-website . && docker run -p 8080:80 buncha-website
```

## Assets

- `assets/llm-switching.mp4` — the prefill/caching demo, rendered with manim from the `buncha_ai` animations repo (`llm_switching.py`).
- `assets/poster-thrashing.png` — video poster frame.
- Admin UI screenshots can be added later under `assets/` and referenced from `index.html`.