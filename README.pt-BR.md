# ARA 1777 — Planejador de Dragon Boat e Canoa Havaiana

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1777 demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1777 logo">

> Sincronia da tripulação, batidas do tambor e trechos de prova — planejados offline.

Local e privado: roda só em `127.0.0.1:17770`, apenas biblioteca padrão, zero dependências, sem telemetria, nada sai da sua máquina. A interface e esta documentação são trilíngues — inglês principal, com português e espanhol (seletor na página, preferência salva localmente).

## O que faz

- Tempos por trecho a partir de cadência, comprimento da remada e fator de eficiência da tripulação.
- Batidas do tambor por trecho para tambor e timoneiro seguirem o mesmo plano.
- Alertas para cadências insustentáveis e quedas bruscas entre trechos.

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

## Como rodar

```console
./bin/ara1777 serve
./bin/ara1777 analyze exemplo/trechos.json
./bin/ara1777 grafico assets/grafico.svg
```

Depois abra http://127.0.0.1:17770 — inglês por padrão, seletor EN/PT/ES no topo.

## API

`GET /api/health` → `{"ok":true,"agente":"ara1777","porta":17770}` · `GET /api/demo` → resultado da demo · `POST /api/analyze` com o JSON de `exemplo/trechos.json` → cartões, linhas e códigos de alerta.

## Testes

`make check` roda a suíte de testes (núcleo, API HTTP, dicionários trilíngues da página e links dos READMEs), confere `assets/grafico.svg` byte a byte contra o comando `grafico` e roda a demo e o comando principal no arquivo de exemplo.

## Privacidade

Sem contas, sem nuvem, sem requisições externas. Sua entrada fica na página/CLI nesta máquina; a única preferência salva é o idioma da interface em `localStorage`.

## Limites honestos

A velocidade é um modelo de planejamento (cadência × comprimento × eficiência), não uma simulação hidrodinâmica: vento, correnteza, casco e sincronia mudam os tempos reais. Confira regras oficiais e segurança com sua federação e a organização da prova.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
