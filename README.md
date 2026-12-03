# Gonzo Print Lab

A mobile-first web prototype of a t-shirt customiser. A placeholder 3D character
wears a tee whose print is a live 2D canvas built from three slots (TEXT /
BACKGROUND / GRAPHIC), guarded by a rule table, with a gonzo-stringer chat
persona and a stub order flow. No backend, no CDNs, no external assets:
everything is procedural or inline.

## Run

```bash
npm install
npm run dev
```

Open the printed URL (default `http://localhost:5173`). The layout targets
390x844; use your browser's mobile viewport or just a narrow window.

Other commands:

```bash
npm run build     # typecheck (strict) + production bundle
npm run preview   # serve the production build
```

## Stack

- Vite + React + TypeScript (strict)
- three.js via @react-three/fiber and @react-three/drei
- Plain CSS (`src/styles/global.css`)

## Structure

```
src/
  main.tsx                  entry
  App.tsx                   state shell: picks, speech, panels, toasts
  types.ts                  slot id unions, Picks, ShirtSize
  styles/global.css         monochrome UI, grain overlay, halftone accents
  design/
    catalog.ts              the three slots + guardrail attributes
    palette.ts              shared print colors + headline font stack
    rules.ts                rule table + enforceRules()
    print.ts                renderPrint() + PNG export (size-independent)
    printBackgrounds.ts     halftone / grain / torn-paper painters
    printMarks.ts           headline, spot rule bar, icon painters
    random.ts               Randomise (always returns a valid combo)
  three/
    Stage.tsx               Canvas, lights, touch-first OrbitControls
    Character.tsx           shirt texture + per-frame animation
    CharacterBody.tsx       placeholder primitives (head, limbs, belly, mouth)
    useQuirks.ts            tickle + easter-egg interaction logic
    useFlingGesture.ts      fast-drag detector for the fling easter egg
  quirks/eggs.ts            easter-egg ids + line banks
  chat/
    ChatProvider.ts         the one interface every chat backend implements
    ScriptedChat.ts         offline persona ("Scoop") with design advice
    LlmChat.ts              stub for a real LLM API (endpoint via env, no keys)
    createChatProvider.ts   picks ScriptedChat unless VITE_LLM_ENDPOINT is set
    useChat.ts              message state hook
    ChatPanel.tsx           chat UI
  order/
    order.ts                OrderRecord builder
    OrderPanel.tsx          summary sheet: picks, size, PNG preview, JSON
  ui/                       Controls, Toast, SpeechBubble, GrainOverlay, useToast
```

## The print pipeline

- `src/design/catalog.ts` holds every option with attributes the guardrails
  read (`length`, `tone`, `busy`, `weight`).
- `src/design/rules.ts` is the rule table. `enforceRules(picks)` applies the
  first broken rule, repeats until the combo is valid, and returns the toast
  messages for each auto-adjustment.
- `src/design/print.ts` renders a print onto any square canvas
  (size-independent units), so the same function feeds the shirt texture
  (1024px), the order preview (420px) and the downloadable file (2048px).

## How to add a design

1. Add the id to `TextId` / `BackgroundId` / `GraphicId` in `src/types.ts`.
2. Add an entry to the matching record in `src/design/catalog.ts`, including
   its guardrail attributes.
3. For a background or graphic, add a drawing branch in `src/design/print.ts`
   (`drawBackground` switch or `drawGraphic` switch).
4. Everything else — chips, guardrails, randomiser, chat advice, order JSON,
   print export — picks it up automatically.

## How to swap the placeholder model

The character is deliberately primitive-based. To drop in a GLB:

1. Put `model.glb` in `src/assets/` (bundled import, still no CDN).
2. In `src/three/Character.tsx`, load it with `useGLTF('/src/assets/model.glb')`
   from @react-three/drei and replace the torso/eyes/hat JSX with
   `<primitive object={gltf.scene} />` (keep `CharacterBody` only for the parts
   you have not replaced).
3. Keep the root `<group ref={root}>`: the wiggle, spin and idle breathing all
   animate that group, so they survive the swap.
4. If you want tickling to keep working, keep (or name) a mesh for the belly
   and attach the two handlers currently passed to `CharacterBody`
   (`onBellyDown`, `onBellyMove`).

## Chat

`ChatProvider` (src/chat/ChatProvider.ts) is the single seam:

```ts
interface ChatProvider {
  id: string;
  label: string;
  greet(ctx: ChatContext): string;
  reply(input: string, ctx: ChatContext): Promise<string>;
}
```

- `ScriptedChat` works fully offline and gives design advice derived from the
  current picks (`src/chat/persona.ts`).
- `LlmChat` is a stub that POSTs `{ input, context }` to an endpoint and reads
  `text` from the response. Set `VITE_LLM_ENDPOINT` at build time to switch
  `createChatProvider()` to it. No keys in client code — point it at your own
  server-side proxy.

## Easter eggs

- Tap the character 5x fast — he spins.
- Long-press the character (~1s) — the squint.
- Fling a fast drag across the stage — the hat pops off.
- Tickle the belly (tap or drag on it) — wiggle plus a line.

## Order flow

The Order button opens a sheet with the current picks, a size picker (S-XL),
a PNG preview of the print, a "Download print PNG" action (stub for the digital
asset) and a generated order JSON you can copy. There is no payment.
