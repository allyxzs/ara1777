# ARA 1777 — Planificador de Dragon Boat y Canoa Polinesia

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1777 demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1777 logo">

> Sincronía de la tripulación, golpes de tambor y tramos de regata — planificados sin conexión.

Local y privado: corre solo en `127.0.0.1:17770`, solo biblioteca estándar, cero dependencias, sin telemetría, nada sale de tu máquina. La interfaz y esta documentación son trilingües — inglés principal, con portugués y español (selector en la página, preferencia guardada localmente).

## Qué hace

- Tiempos por tramo desde cadencia, longitud de palada y factor de eficiencia de la tripulación.
- Golpes de tambor por tramo para que tambor y timonel sigan un mismo plan.
- Alertas por cadencias insostenibles y caídas bruscas entre tramos.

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

## Cómo ejecutarlo

```console
./bin/ara1777 serve
./bin/ara1777 analyze exemplo/trechos.json
./bin/ara1777 grafico assets/grafico.svg
```

Luego abre http://127.0.0.1:17770 — inglés por defecto, selector EN/PT/ES en el encabezado.

## API

`GET /api/health` → `{"ok":true,"agente":"ara1777","porta":17770}` · `GET /api/demo` → resultado de la demo · `POST /api/analyze` con el JSON de `exemplo/trechos.json` → tarjetas, filas y códigos de alerta.

## Pruebas

`make check` ejecuta la suite de pruebas (núcleo, API HTTP, diccionarios trilingües de la página y enlaces de los README), verifica `assets/grafico.svg` byte a byte contra el comando `grafico` y corre la demo y el comando principal sobre el archivo de ejemplo.

## Privacidad

Sin cuentas, sin nube, sin peticiones externas. Tu entrada queda en la página/CLI de esta máquina; la única preferencia guardada es el idioma de la interfaz en `localStorage`.

## Límites honestos

La velocidad es un modelo de planificación (cadencia × longitud × eficiencia), no una simulación hidrodinámica: viento, corriente, casco y sincronía cambian los tiempos reales. Consulta reglas oficiales y seguridad con tu federación y la organización.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
