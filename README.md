# Reto 4 – Automatización E2E Demoblaze (BDD + POM + Jenkins)

Automatización E2E de https://www.demoblaze.com/index.html con **dos herramientas distintas**, escenarios **BDD (Gherkin)**, **Page Object Model**, **evidencias automáticas** y **pipeline Jenkins** con un stage por herramienta.

| Tarea | Entregable | Ubicación |
|---|---|---|
| 1. Escenarios BDD | 4 escenarios Given/When/Then | `docs/ESCENARIOS_BDD.md` + archivos `.feature` |
| 2. Herramienta 1 | **Playwright + Cucumber** (Registro, Login) | `playwright-cucumber/` |
| 3. Herramienta 2 | **Cypress + Cucumber** (Carrito, Compra) | `cypress-cucumber/` |
| 4. Evidencias | Reportes HTML/JUnit, screenshots en fallos, videos | carpeta `reports/` de cada proyecto |
| 5. Jenkins | `Jenkinsfile` versionado, 2 stages obligatorios | `Jenkinsfile` (raíz) |

## Estructura

```
reto4-demoblaze/
├── Jenkinsfile
├── docs/ESCENARIOS_BDD.md
├── playwright-cucumber/                 ← HERRAMIENTA 1
│   ├── cucumber.js                      (formatos de reporte, perfiles default/ci)
│   ├── features/
│   │   ├── registro.feature
│   │   └── login.feature
│   └── src/
│       ├── pages/                       ← POM
│       │   ├── BasePage.js              (manejo genérico de alerts)
│       │   ├── HomePage.js
│       │   ├── SignUpModal.js
│       │   └── LoginModal.js
│       ├── steps/                       (step definitions, sin selectores)
│       ├── support/                     (world, hooks → screenshot en fallo, config)
│       └── utils/dataFactory.js         (usuarios únicos)
└── cypress-cucumber/                    ← HERRAMIENTA 2
    ├── cypress.config.js                (screenshots, video, junit)
    ├── .cypress-cucumber-preprocessorrc.json (reporte HTML cucumber)
    └── cypress/
        ├── e2e/features/
        │   ├── carrito.feature
        │   └── compra.feature
        ├── pages/                       ← POM
        │   ├── HomePage.js
        │   ├── ProductPage.js
        │   ├── CartPage.js
        │   └── OrderModal.js
        ├── support/step_definitions/
        └── fixtures/cliente.json        (datos de la orden)
```

## Requisitos
- Node.js 20 o superior (probado con 22)
- Git
- Para Jenkins: los plugins listados en la sección de Jenkins

## Ejecución local

### Herramienta 1 – Playwright + Cucumber
```bash
cd playwright-cucumber
npm install
npx playwright install chromium
npm test                 # headless
npm run test:headed      # viendo el navegador
npm run test:registro    # solo @registro
npm run test:login       # solo @login
```

### Herramienta 2 – Cypress + Cucumber
```bash
cd cypress-cucumber
npm install
npm test                 # cypress run (headless, Electron)
npm run cy:open          # modo interactivo
npm run test:carrito     # solo @carrito
npm run test:compra      # solo @compra
```

Variables de entorno opcionales: `BASE_URL`, `HEADLESS=false` (Playwright), `BROWSER=firefox|webkit` (Playwright).

## Evidencias generadas

| Evidencia | Playwright | Cypress |
|---|---|---|
| Reporte HTML (Cucumber) | `reports/cucumber-report.html` | `reports/cucumber-report.html` |
| Reporte JUnit (Jenkins) | `reports/junit/cucumber-junit.xml` | `reports/junit/cypress-junit-*.xml` |
| Reporte JSON | `reports/cucumber-report.json` | `reports/cucumber-messages.ndjson` |
| Screenshot en fallo | `reports/screenshots/FALLO_*.png` + adjunto en el HTML | `reports/screenshots/**` + adjunto en el HTML |
| Video | — | `reports/videos/*.mp4` |

**Para demostrar el screenshot en fallo:** cambiar temporalmente un valor esperado en un `.feature` (por ejemplo `"Sign up successful."` → `"Sign up OK"`, o el precio `"360"` → `"999"`) y ejecutar. El escenario falla, se genera el PNG y queda incrustado en el reporte HTML.

## Integración con Jenkins

### Configuración (una sola vez)
1. Instalar plugins: **Pipeline**, **Git**, **NodeJS**, **JUnit**, **HTML Publisher**.
2. *Manage Jenkins → Tools → NodeJS installations*: agregar una instalación llamada exactamente **`NodeJS-22`**.
3. Subir este proyecto a un repositorio Git (GitHub/GitLab).
4. *New Item → Pipeline* → en *Pipeline* elegir **Pipeline script from SCM**, poner la URL del repo, rama, y *Script Path* = `Jenkinsfile`.
5. *Build with Parameters*.

> Si los reportes HTML se ven sin estilos en Jenkins, es la política CSP por defecto. Para entornos académicos se puede relajar en *Manage Jenkins → Script Console*:
> `System.setProperty("hudson.model.DirectoryBrowserSupport.CSP", "")`

### Stages del pipeline
| Stage | Qué hace |
|---|---|
| Checkout | Descarga el código del repositorio |
| **Playwright - Registro y Login** (obligatorio) | `npm ci`, instala Chromium, ejecuta `@registro` y `@login`, publica JUnit + HTML + screenshots |
| **Cypress - Carrito y Compra** (obligatorio) | `npm ci`, verifica Cypress, ejecuta `@carrito` y `@compra`, publica JUnit + HTML + screenshots + videos |

- Cada stage usa `catchError`: si Playwright falla, el stage queda en rojo pero **Cypress igual se ejecuta**, y el build termina en FAILURE.
- El `Jenkinsfile` funciona en agentes **Linux y Windows** (usa `sh` o `bat` según el sistema).
- En el build quedan: tendencia de tests (JUnit), enlaces *Reporte Playwright* y *Reporte Cypress* en el menú lateral y todos los archivos de `reports/` como artefactos.

## Decisiones de diseño
- **POM:** los steps solo expresan intención de negocio; los selectores y las acciones viven en `pages/`. Si cambia la UI, solo se toca el Page Object.
- **Escenarios independientes:** cada uno crea sus propios datos (usuario nuevo con timestamp, producto agregado al carrito en el `Given`). Se pueden correr en cualquier orden.
- **Alerts nativos:** Demoblaze usa `alert()` para registro y carrito. En Playwright se capturan con `page.waitForEvent('dialog')` (en `BasePage`); en Cypress con un `cy.stub()` sobre `window:alert`.
- **Reintento en CI:** 1 reintento por escenario en ambos frameworks para absorber la lentitud ocasional del sitio de demo.
