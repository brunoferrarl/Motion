# Motion

A Remotion video example. Videos are defined as React components and rendered frame-by-frame.

## Setup

```bash
npm install
```

## Develop

Open the Remotion Studio to preview compositions with a scrubber:

```bash
npm start
```

## Render

Render the composition to an MP4:

```bash
npm run build
```

The output is written to `out/video.mp4`.

## Structure

- `src/index.ts` — entry point that registers the root
- `src/Root.tsx` — defines the `<Composition>` (id, duration, resolution, fps)
- `src/MyComp.tsx` — the example composition: a three-scene intro using `TransitionSeries`, `spring`, `interpolate`, and `random`

## Skill

The Remotion authoring guide lives at `.claude/skills/remotion/SKILL.md`. Claude Code loads it automatically when working on Remotion files in this repo.
