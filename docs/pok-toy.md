# POK toy: Unity side

The site code is ready and switched off (`content/toy.ts`, `enabled: false`). This is what the Unity build needs so it plugs straight in.

## 1. Export

- **Platform:** Web (Unity 6). Use the **Minimal** WebGL template; the site draws its own loader.
- **Product name / build name:** `pok-toy`, so the files are `pok-toy.loader.js`, `pok-toy.data.br`, `pok-toy.framework.js.br`, `pok-toy.wasm.br`. (If you use another name, change `buildName` in `content/toy.ts`.)
- **Output:** copy the exported `Build/` folder to `public/unity/pok-toy/Build/`.
- **Compression:** Brotli (Player Settings > Publishing Settings > Compression Format).
  - The site sends `Content-Encoding: br` for `/unity/**/*.br` (and `gzip` for `*.gz`), set in `next.config.ts`, so **leave Decompression Fallback off**.
  - If a preview deploy shows the build failing to start, Vercel isn't sending those headers. In that case, turn on **Decompression Fallback**. The trade-off: it works on any host, but the loader is larger and startup is slower, because the browser decompresses in JavaScript instead of natively.
- **Size:** aim for well under **25 MB compressed** in total. Helps: Managed Stripping Level High, IL2CPP Code Generation "Optimize Size", no unused packages, compressed textures (ASTC/ETC2/DXT), short audio. Put the total in `downloadMB` in `content/toy.ts`; the site shows it before Play.

## 2. Unity → website events

Add a `.jslib` to `Assets/Plugins/WebGL/ToyEvents.jslib`:

```js
mergeInto(LibraryManager.library, {
  ToyScore: function (score) {
    window.dispatchReactUnityEvent("ToyScore", score);
  },
  ToyShot: function (power) {
    window.dispatchReactUnityEvent("ToyShot", power);
  },
});
```

Call it from C#:

```csharp
using System.Runtime.InteropServices;
using UnityEngine;

public static class ToyEvents
{
#if UNITY_WEBGL && !UNITY_EDITOR
    [DllImport("__Internal")] private static extern void ToyScore(int score);
    [DllImport("__Internal")] private static extern void ToyShot(float power);
#else
    private static void ToyScore(int score) { }
    private static void ToyShot(float power) { }
#endif

    public static void Score(int score) => ToyScore(score);
    public static void Shot(float power) => ToyShot(power);
}
```

The HUD shows the latest `ToyScore` value and counts `ToyShot` calls.

## 3. Website → Unity messages

Put a GameObject named **`ToyBridge`** in the scene with public methods:

```csharp
using UnityEngine;

public class ToyBridge : MonoBehaviour
{
    public void Restart() { /* reset the arena and score */ }
    public void Pause()   { Time.timeScale = 0f; AudioListener.pause = true; }
    public void Resume()  { Time.timeScale = 1f; AudioListener.pause = false; }
}
```

The site calls `Pause` when the tab is hidden and `Resume` when the visitor comes back (unless they paused it themselves). The site has no sound effects of its own; if the toy has audio, it plays only after the visitor presses Play.

## 4. Switch it on

1. Fill in `downloadMB` and set `enabled: true` in `content/toy.ts`.
2. Optional: drop a short looping clip of the toy at `public/media/pok/toy.gif`, add it to `LOOPS` in `scripts/media.mjs`, and run `npm run media` (used as the poster on phones).
3. `npm run build`, then deploy a preview and check in the browser's network tab that the `.br` files arrive with `Content-Encoding: br`.
