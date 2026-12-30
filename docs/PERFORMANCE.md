# Measuring the opening

Open the game with `?perf=1` before the URL fragment. Locally, run `node serve.mjs` in `game/` and visit [the diagnostic build](http://127.0.0.1:8137/?perf=1). The panel appears during gameplay only. Remove the parameter and reload to disable it. There is no recording service, local storage entry or network upload for these measurements.

The panel refreshes twice a second. It shows average FPS, median and 95th-percentile frame interval, the drawing buffer size, draw calls for the last sampled render and the quality preset. A 95th-percentile interval of 33 ms means at least 95% of measured intervals took 33 ms or less.

## Capture a comparable run

1. Use a fresh browser profile, leave hardware acceleration enabled and record browser version, operating system, CPU, GPU, viewport, preset and power mode. Keep developer tools undocked so the viewport stays the same. Use a server that permits caching for warm reloads. The bundled development server sets `no-store`.
2. Start Story as the Hunter. Record whether you skip the intro and how long you wait at the menu. After the first playable frame, run `window.__arrivalPerf.snapshot()` in the browser console. Save the result. Repeat on a cached reload and select Continue. Also try Continue from the title without reloading to isolate reuse of an already built world.
3. Use `window.__arrivalPerf.reset()` just before each segment. It clears frame samples and keeps startup data. Cross the bridge from the starting checkpoint to the city. Take a snapshot. Repeat separately at Saint 09 during a crowded night, facing the fence under attack. Record night, enemy count, duration and internal resolution with each result. Use the same route, camera direction and settings for comparisons.
4. Prefer at least 600 intervals per sustained scene and three runs per preset on hardware. Include the sample count for shorter captures. Note spikes, visual compromises, errors and the last stage reached if startup stalls. Repeat on the same machine after optimizations.

## Reading the numbers

- `downloadsMs` spans the menu asset batch, including parsing and image work inside the scenery loaders. `lightingMs` covers the HDR loads and environment conversion. `skinDecodeMs` covers actor image decoding and texture preparation after their files arrive. Optional downloads can finish after play begins.
- `materialsMs`, `cityBuildMs` and `sessionInitMs` cover surface and actor preparation, city construction and game initialization respectively. `harborSetupMs` covers the first local harbor start or restore, including the map switch. Setup durations belong to the page and persist when `reused` is true. Some work overlaps, so do not sum these numbers.
- `launchAtMs` is the time since page navigation when the hunter selection or Continue action launched play. `firstRenderMs` and `firstControlMs` measure from launch to the end of the first visible render submission and the first one in playable state. Intro video, waiting for a host and cutscenes can affect these times. They measure CPU-side submission, not GPU completion or display latency.
- Frame statistics cover the latest 600 active animation-frame intervals. The first frame after a pause, hidden tab, cutscene or downed state starts a new interval. FPS uses the mean interval. The median averages the middle pair for even counts and p95 uses nearest rank. Raw intervals include stalls even when the game caps simulation time. Draw calls include all passes counted by the renderer for that frame.

## First software-rendered run

Debian 13, AMD EPYC 9V74 virtual CPU, Chromium 158.0.8127.0 headless with ANGLE Vulkan SwiftShader, Low, motion effects off, 640 × 360 viewport, 480 × 270 internal. The temporary test server cached static assets for one hour. The second page used the same isolated profile and made no additional static file requests. The test launched immediately from each menu and skipped the Story intro.

| Elapsed time (ms) | Cold Story | Cached reload + Continue |
| --- | ---: | ---: |
| Asset batch | 2,349 | 1,776 |
| HDR loading and conversion | 1,482 | 936 |
| Actor texture preparation | 1,061 | 2,093 |
| Material and actor setup | 3,595 | 2,842 |
| City construction | 16,716 | 7,825 |
| Game initialization | 1,266 | 856 |
| Launch to first render submission | 43,947 | 28,135 |
| Launch to first playable submission | 43,947 | 28,135 |

Both launches reached the bridge. A substantial stall followed initial render submission in each run. The longest of the first three frame intervals was 19,633 ms cold and 14,566 ms on Continue. City construction warrants profiling alongside first-frame shader work. This comparison changes both cache state and start path, so it cannot isolate the benefit from caching.

### Scene samples

A short automated pass moved the invulnerable test hunter east in 24 position steps from x = −162 to the city. The bridge checkpoint triggered. After returning to the title, the same session launched Saint 09 in Hold the Line, started night one and advanced the spawn timer for twelve arrivals. Each segment had a fresh sample window. These accelerated scenes exercise rendering and counters. They do not measure natural traversal time or combat difficulty.

| Scene | Intervals | Mean FPS | Median ms | p95 ms | Max ms | Final draw calls |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Bridge | 25 | 0.28 | 666.7 | 13,499.4 | 27,615.5 | 871 |
| Saint 09 siege, 12 live foes | 23 | 0.23 | 4,049.8 | 9,316.4 | 10,316.3 | 979 |

The warm, in-session Hold the Line launch took 15,482 ms to first render and control. Both scenes ended at 480 × 270 internally. These short samples include extreme software-renderer stalls. Repeat on a physical GPU before making quality or framerate decisions.

## Hardware runs

Windows 11, Intel Core i5-1155G7, Intel Iris Xe (ANGLE Direct3D 11), 12 GB, Chrome 159 headless with GPU, 1920 × 1080 output, motion effects off, one run per column. "Before" is the build this diagnostics page was written for. The siege has 36 live foes.

| Measure | Before, Medium | After, Medium | After, Auto (chose Low) |
| --- | ---: | ---: | ---: |
| New Game to control, cold | 24.9 s | 13.9 s | 9.7 s |
| Longest freeze while starting | 13.9 s | 1.2 s | 1.2 s |
| Continue to control | 6.5 s | 5.7 s | 5.5 s |
| Bridge, mean FPS | 15 | 24.0 | 30.9 |
| Bridge, median / p95 ms | 50 / 100 | 33.4 / 83.2 | 33.2 / 50.0 |
| Siege, mean FPS | 20.5 | 32.5 | 39.8 |
| Siege, median / p95 ms | 49.9 / 66.7 | 33.2 / 49.9 | 32.9 / 33.4 |
| Internal size, siege | n/a | 1020 × 573 | 1100 × 618 |

The internal size falls when frames are late, so Medium trades sharpness for speed on this chip. The remote timeout did not reproduce. A PC with a dedicated card has not been measured.
