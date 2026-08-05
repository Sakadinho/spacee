# Space Explorer

A polished cross-platform app for exploring NASA's **Astronomy Picture of the Day (APOD)**. Browse today's image, shuffle the archive, dive into any date since 1995, save your favourites for offline viewing, and keep an eye on your live connection status. Built with **Ionic 8** and **Angular 18 standalone components**.

---

## Highlights

- **Today** – the current Astronomy Picture of the Day as a full-bleed hero, with a horizontally scrolling rail of the past week.
- **Gallery** – shuffle a random set from NASA's entire archive, or jump to any specific date with a calendar picker.
- **Detail** – full explanation, an image-copyright credit, a tap-to-zoom HD lightbox, and one-tap sharing.
- **Saved** – favourites are persisted on device and remain fully viewable **offline**.
- **Settings** – manage your NASA API key, watch live network status, and clear cached data.
- **Offline-aware** – the app detects connectivity with the Capacitor Network plugin and transparently falls back to cached data when you go offline.

## Technology

| Area | Choice |
| --- | --- |
| UI framework | Ionic 8 (standalone components, iOS mode) |
| App framework | Angular 18 (100% standalone, no NgModules) |
| Reactivity | Angular Signals |
| HTTP | `provideHttpClient` + RxJS Observables |
| Persistence | `@ionic/storage-angular` (IndexedDB / localStorage) |
| Native bridge | Capacitor 6 — Network (featured) and Share (bonus) |
| Data source | NASA APOD Open API |

---

## Getting started

### Prerequisites

- **Node.js 18 or newer** (developed on Node 22)
- **npm 9 or newer**

### Install and run

```bash
git clone <your-repository-url>
cd space-explorer
npm install
npm start
```

Then open **http://localhost:4200/** in your browser. The app loads today's picture immediately using NASA's shared `DEMO_KEY`, so there is nothing else to configure.

> The project intentionally ships with no committed `node_modules`. A single `npm install` restores every dependency and the app opens in the browser with `npm start`.

### Production build

```bash
npm run build
```

The optimised, ahead-of-time compiled bundle is written to `dist/app`.

---

## Running on a mobile device and on Windows desktop

The featured native plugin (**Capacitor Network**) ships with both a web implementation and native implementations, so the same codebase runs in two environments:

**Windows desktop** – run `npm start` (development) or serve the `dist/app` folder (production) in any desktop browser such as Edge or Chrome. The Network plugin reports live connectivity through the browser's connection APIs.

**Mobile device (Android / iOS)** – add a native platform and run through Capacitor:

```bash
npm run build
npx cap add android      # or: npx cap add ios
npx cap sync
npx cap open android     # opens the native project in Android Studio
```

On device, the Network plugin reports real radio connectivity and the Share action opens the native share sheet.

---

## Project structure

```
src/
  main.ts                     Application bootstrap and provider setup
  global.scss                 Global theme, layout utilities, animations
  theme/variables.scss        Ionic design tokens (clean light palette)
  app/
    app.component.ts          Root shell (ion-app + router outlet)
    app.routes.ts             Router configuration with lazy standalone pages
    models/
      apod.model.ts           Types, defaults, and pure helper functions
    services/
      apod.service.ts         HttpClient calls, Observables, cache fallback
      storage.service.ts      Ionic Storage: favourites, settings, cache
      network.service.ts      Capacitor Network status as signals
    shared/
      apod-card.component.ts   Reusable image card
      share.util.ts            Native share with clipboard fallback
    pages/
      tabs/                    Bottom tab navigation shell
      home/                    Today's picture + recent rail
      gallery/                 Random and by-date browsing
      detail/                  Single image, lightbox, actions
      favorites/               Saved, offline-ready collection
      settings/                API key, connection, storage, about
```

---

## How the minimum requirements are met

| Requirement | Where it lives |
| --- | --- |
| **Angular framework with standalone components** | Every component sets `standalone: true`; the app has **zero** `NgModule`s. Bootstrapped via `bootstrapApplication` in `src/main.ts`. |
| **Runs in the browser after clone + install** | `npm install` then `npm start` serves the app at `localhost:4200`. Verified with a clean production build. |
| **Interpolation** | Titles, dates, explanations, counts and status text throughout every page, e.g. `{{ item.title }}`, `{{ network.connectionType() }}`. |
| **Two-way data binding** | `[(ngModel)]` on the Gallery mode segment, image-count range, and date picker, and on the Settings API-key field. |
| **Angular Router** | `provideRouter` with lazy `loadComponent` routes, a tab shell with child routes, and a parameterised `detail/:date` route bound to a component input. |
| **Ionic Native / Capacitor plugin (mobile + Windows desktop)** | `@capacitor/network` powers the live connection banner and Settings status; it runs on device natively and in the desktop browser via its web implementation. `@capacitor/share` is included as a bonus. |
| **Read JSON from an external URL via Observable + `provideHttpClient`** | `ApodService` calls the NASA APOD API with `HttpClient` and returns RxJS `Observable`s; `provideHttpClient()` is registered in `main.ts`. |
| **Data persistence with `IonicStorageModule`** | `StorageService` uses `@ionic/storage-angular` to persist favourites, settings, and a response cache. |
| **No code comments** | The entire `src/` tree contains no comments; readability comes from descriptive names and small, single-purpose functions. |

---

## Notes that go beyond the labs

- **Signals-first architecture.** Services expose Angular Signals (`favorites`, `settings`, `status`) so the UI updates reactively without manual subscriptions or change-detection plumbing.
- **Offline-first data layer.** `ApodService` composes network state, HTTP, and storage into a single Observable pipeline: online responses are cached with `tap`, and `catchError` transparently serves the cached copy when a request fails or the device is offline.
- **Instant detail loads.** Opening a saved image seeds the Detail page from storage immediately, then refreshes from the network if available — so favourites open with no spinner, even offline.
- **Reusable presentation component.** `ApodCardComponent` uses signal inputs (`input.required`) and is shared across Home, Gallery, and Saved.
- **Modern control flow.** Templates use the built-in `@if` / `@else` / `@for` blocks and `@let` bindings rather than structural directives.
- **Considered design system.** A small set of design tokens in `variables.scss` plus utility classes in `global.scss` give a consistent, clean, light aesthetic with tasteful motion.

---

## Configuration

The app uses NASA's public `DEMO_KEY` out of the box. `DEMO_KEY` is rate limited (roughly 30 requests per hour). For heavier use, get a free key in seconds at **https://api.nasa.gov/**, open **Settings → NASA API key**, paste it, and tap **Save key**. The key is stored on device and used for every subsequent request.

## Troubleshooting

- **Images stop loading / "We could not reach NASA".** You have likely hit the `DEMO_KEY` rate limit. Add a personal key in Settings, or wait a few minutes.
- **A specific day fails in Gallery.** Today's picture is published in the morning (US time). If you pick a date before it is posted, choose an earlier day.
- **Port 4200 in use.** Run `npm start -- --port 4300`.

## Attribution

Imagery and text are provided by NASA's Astronomy Picture of the Day and its Open APIs. NASA content is generally free to use; please review NASA's media guidelines for any redistribution.

## License

Released for educational purposes.
