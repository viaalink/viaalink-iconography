# Viaalink icons

95 icons, each as a flat icon (SVG and PNG) in a light and a dark edition; 73 of them also as a 2.5D render (Blender).

| Folder | What |
|---|---|
| `png/25d/{light,dark}` | 2.5D renders, 1024 px, transparent |
| `png/flat/{light,dark}`, `svg/{light,dark}` | flat twins |
| `svg/themeable` | flat twins that follow CSS variables `--via-p --via-s --via-n --via-m --via-r --via-c` (light colours as fallback) |
| `svg/mono` | one colour (`currentColor`), for stamps, favicons and print |
| `mermaid/viaalink.json` | Iconify set for Mermaid |
| `drawio/*.xml` | draw.io / diagrams.net libraries (File → Open Library); draw.io exports Visio (.vsdx) |

## Mermaid

```js
mermaid.registerIconPacks([{ name: "viaalink", loader: () => fetch("/viaalink.json").then((r) => r.json()) }])
```

```mermaid
architecture-beta
  service phone(viaalink:record)[Notetaker phone]
  service relay(viaalink:relay)[Your Relay]
  service ai(viaalink:ai-a)[Your AI]
  phone:R --> L:relay
  relay:R --> L:ai
```

Use `viaalink:<name>-mono` for the one-colour version.

## Icons

`add` · `ai-a` · `api` · `archive` · `back` · `backup` · `bell` · `browser` · `browser-ext` · `bucket` · `cache` · `calendar` · `call` · `certstore` · `chat` · `check` · `chip` · `cicd` · `cli` · `close` · `cloud` · `cluster` · `config` · `container` · `copy` · `database` · `desktop` · `dns` · `download` · `edit` · `error` · `files` · `firewall` · `globe` · `graduation` · `image` · `image-gen` · `info` · `key` · `laptop` · `license` · `link` · `loadbalancer` · `lock` · `logs` · `mail` · `mcp-a` · `meet` · `mic` · `minutes` · `modem` · `monitoring` · `more` · `nas` · `notetaker` · `page` · `pause` · `payment` · `pending` · `phone` · `play` · `qr-pair` · `queue` · `record` · `relay` · `report` · `router` · `search` · `send` · `server` · `server-ports` · `settings` · `share` · `shield` · `social` · `speak` · `stop` · `switch` · `sync` · `tablet` · `team` · `transcribe` · `translate` · `trash` · `unlock` · `upload` · `user` · `video` · `vm` · `voice-profile` · `vscode` · `wake` · `warning` · `webhook` · `wifi`

Platform marks (GitHub, Apple, Windows, Linux, Android, Docker, Raspberry Pi, Bluetooth, Caddy) are trademarks of their owners; use them only to say where Viaalink runs.
