# Project Plan

    ** Status **: Planning
        ** Created **: 2026 - 12 - 03
            ** Mode **: AUGMENT

---

## 1. Project Overview

    ** Goal **: Improve and preserve "Ultima Zona", a complete single - player browser survival arena that uses keyboard, touch, and a micro: bit as controls.The project is designed so that every module is independently testable.

** App Type **: Static + API

    ** API Login **: No

        ** Mode **: AUGMENT

            ** Deployment Plan **: No deployment plan found

---

## 2. Frontend — Web App

    | Component | Technology |
| -----------| -----------|
| ** Language ** | JavaScript |
| ** Framework ** | HTML, CSS and JavaScript without framework |
| ** Package Manager ** | npm |
| ** Test Runner ** | Node built -in test runner |
| ** Mocking Library ** | node: test mocks |
| ** Test Command ** | npm test |

    ---

## 3. Services Required

    | Azure Service | Role in App | Environment Variable | Default Value(Local) | Classification |
| ---------------| -------------| ---------------------| ----------------------| ----------------|
| None — browser - only app | The game runs entirely on the device; no remote service or datastore is required | — | — | Essential |

    ---

## 4. Prerequisites

Identify the required tools, then inventory them for local run and browser debugging.

### Run

    | Tool | Service(s) | Installed | Version |
| ------| ------------| -----------| ---------|
| Node.js | frontend | ✅ | v24.11.1 |
| npm | frontend | ✅ | 11.6.2 |

### Debug

    | Tool | Service(s) | Installed | Version |
| ------| ------------| -----------| ---------|
| Microsoft Edge | frontend | ✅ | 149.0.2781.0 or newer installation detected |

    The static app can run in a browser through localhost or a secure static host.No Docker runtime or Azure emulator is required because the project has no Azure dependencies.Git and browser - extension prerequisites were not required for the confirmed frontend shape.

---

## 5. Design System & UI

    ** Component Library **: Pico.css
        ** Style Direction **: Dark tactical dashboard with high contrast, compact telemetry, lime survival accents, cyan micro: bit indicators, and restrained rounded panels.
** Typography **: Segoe UI

### Color Palette

    | Token | Hex | Usage |
| -------| -----| -------|
| `primary` | `#c9f36a` | Start and restart actions, active - match accents, and player progress |
| `accent` | `#74e6ef` | Shield telemetry and micro: bit connection states |
| `surface` | `#0c131d` | Main page background and arena shell |
| `text` | `#edf4fa` | Headings, controls, HUD values, and primary copy |
| `muted` | `#91a1b3` | Labels, objective copy, timestamps, and secondary instructions |
| `border` | `#2b3949` | Arena frame, cards, HUD separators, and control outlines |

### Pages

    | Page | Route | Purpose | Layout |
| ------| -------| ---------| --------|
| Arena | `/` | Play a single - player survival match and configure micro: bit controls | `header, main, grid, sidebar, footer` |

### Sample Content

Arena — match state:
| Rival | Life | Shield | Match status | Survivors |
| -------| ------| --------| --------------| -----------|
| Player | 100 | 50 | Ready to play | 5 |
| Rival 1 | 50 | 0 | Active | 4 |
| Rival 2 | 50 | 0 | Active | 3 |

    Arena — controls: WASD / Arrow keys move; Space shoots; E builds a wall; A shoots on micro: bit; B builds on micro: bit

---

## 6. Project Structure

    ```
ultima-zona/
├── index.html
├── styles.css
├── app.js
├── manifest.webmanifest
├── sw.js
└── .azure/
    ├── project-plan.md
    └── .preview-temp/
        ├── theme.css
        ├── manifest.json
        └── arena.html
```

---

## 7. Route Definitions

    | # | Method | Path | Description | Request Body | Response Body | Status Codes |
| ---| --------| ------| -------------| --------------| -------------| --------------|
| 1 | GET | `/` | Load the standalone arena and PWA shell | — | HTML, CSS and JavaScript assets | 200 |
| 2 | GET | `/styles.css` | Load the tactical visual system | — | CSS | 200 |
| 3 | GET | `/app.js` | Load game simulation and micro: bit controls | — | JavaScript | 200 |
| 4 | GET | `/manifest.webmanifest` | Load PWA metadata | — | Web app manifest | 200 |

    ---

## 8. Next Steps

1. Run ** azure - project - scaffold ** to execute this plan
2. Run ** azure - project - integrate ** to wire the frontend to live data, smoke - test the backend, and create the migrations
3. Run ** azure - debug - plan ** → ** azure - debug - generate ** for Docker emulators and VS Code debugging
4. Run the ** azure - deploy ** agent when ready; it uses ** azure - app - onboard ** for architecture, cost estimation, IaC generation, provisioning, and health verification
basic.forever(function () {
	
})
