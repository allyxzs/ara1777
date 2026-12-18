# ARA 1777 — Dragon Boat and Outrigger Planner

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1777 demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1777 logo">

> Crew timing, drum beats and race segments — planned offline.

Local and private: it runs only on `127.0.0.1:17770`, standard library only, zero dependencies, no telemetry, nothing leaves your machine. The interface and this documentation are trilingual — English first, with Portuguese and Spanish (selector in the page, preference saved locally).

## What it does

- Segment times from stroke rate, stroke length and a crew-size efficiency factor.
- Drum beats per segment so the drummer and steerer share one plan.
- Warnings for unsustainable rates and abrupt rate drops between segments.

![ARA 1777 print](assets/print.png)

![ARA 1777 chart](assets/grafico.svg)

## Demo

```console
$ ./bin/ara1777 demo
ARA 1777 — Dragon Boat and Outrigger Planner (demo, fixed offline data)
total_distance: 500 m
total_time: 3:16.0
avg_speed: 2.55 m/s
total_beats: 258
- Start | 0:38.8 | 2.58 m/s | 56
- Settle | 1:21.1 | 2.47 m/s | 100
- Push | 0:57.7 | 2.60 m/s | 75
- Finish | 0:18.4 | 2.71 m/s | 27
```

## Run it

```console
./bin/ara1777 serve
./bin/ara1777 analyze exemplo/trechos.json
./bin/ara1777 grafico assets/grafico.svg
```

Then open http://127.0.0.1:17770 — English by default, EN/PT/ES selector in the header.

## API

`GET /api/health` → `{"ok":true,"agente":"ara1777","porta":17770}` · `GET /api/demo` → demo result · `POST /api/analyze` with the JSON shape from `exemplo/trechos.json` → cards, rows and warning codes.

## Tests

`make check` runs the test suite (core math, HTTP API, trilingual page dictionaries and README links), verifies `assets/grafico.svg` byte-for-byte against the `grafico` command, and runs the demo plus the main command on the example file.

## Privacy

No accounts, no cloud, no external requests. Your input stays in the page/CLI on this machine; the only stored preference is the interface language in `localStorage`.

## Honest limits

Speed is a planning model (rate × stroke length × crew efficiency), not a hydrodynamic simulation: wind, current, hull and synchrony change real times. Check official race rules and safety requirements with your federation and event organisers.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
