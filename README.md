# Ships of War

![Ships of War](ships-of-war.png)

A 2D multiplayer naval combat game built with **GDevelop** (HTML5 export). Battle another player in a **Red vs Green** ship duel across island waters using broadside cannon fire.

## Features

- **Online Multiplayer Lobby** — Built on GDevelop's multiplayer system. Open the lobby, join or host a match, and jump straight into battle.
- **Red vs Green Ship Duels** — Steer around islands, manage your health, and sink the opposing ship across multiple rounds.
- **Dual-Side Broadside Cannons** — Fire cannon volleys from either side of your ship using mouse buttons, with explosions and sound effects.
- **Host Controls** — The lobby host can restart the match once a winner is declared.

## Controls

| Input | Action |
| --- | --- |
| `Up Arrow` | Move forward |
| `Left Arrow` / `Right Arrow` | Steer / rotate ship |
| `Left Click` | Fire cannons (one side) & lock pointer |
| `Right Click` | Fire cannons (opposite side) |
| `Space` | Start / hide the overlay |

## Running Locally

This repository contains the exported web build of the game. To run it locally, serve the project folder with any static HTTP server (opening `index.html` directly via `file://` may block audio/assets or multiplayer features):

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Built With

- [GDevelop](https://gdevelop.io/) (PixiJS renderer & Howler.js audio)
- GDevelop Multiplayer (lobbies and state synchronization)
