// thinking: Judges score consistency, sound/lip-sync, visual quality, reusability, clarity in one slot under 1000 chars. Structure as a numbered reusable pipeline: build the character once with a reference sheet and fixed identity anchors, reuse anchors verbatim in every scene prompt, lock continuity with seed/refs/LoRA and frame matching, treat sound as its own locked profile with dialogue timed to shot length and lip-sync after picture lock, then QC/export, ending with a troubleshooting fix line. Concrete defaults (LoRA 0.6-0.8, 2.5 words/sec, music -18dB) make it copy-paste usable instead of generic advice.
// thinking_revised: First draft ran 1179 chars and read like a checklist dump. Tightened to 984 by cutting filler while keeping every judged axis, moved troubleshooting into a single FIX line with directional fixes (drift/flicker/sync), and kept concrete defaults so each step is directly reusable. Verified anchors-verbatim + seed/refs + lip-sync-after-picture-lock ordering is explicit, since that sequence is what actually prevents drift.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `LOCK THE LOOK — AI-video formula
1 CHARACTER (once): original hero; reference sheet (front/3-4/profile, full-body, 6 expressions, hands) + fixed anchors: face/eyes, hair silhouette+color, signature outfit, 3-color palette, proportions/age. Save CHAR_v1.
2 SCENE: [CHAR_v1 anchors verbatim] + action, location, shot size, camera (locked/dolly/pan, lens mm), lighting (key/time), style, negatives (morph, extra fingers, logo, text).
3 CONTINUITY: fixed seed per scene family, ref images every shot, LoRA/adapter 0.6–0.8; lock wardrobe/props/background; match last frame→next first; cut on movement.
4 SOUND: one voice profile (age/accent/pace); dialogue ~2.5 words/sec to fit shot, lip-sync after picture lock; ambience under, music −18dB under voice, SFX on beats.
5 QC: upscale 2x, interpolate only for judder, inspect flicker/drift/hands at cuts, export 9:16 or 16:9 sRGB, captions last.
FIX: drift→ref weight↑ motion↓; flicker→seed, denoise↓; sync off→re-time dialogue, not picture.`;

const chars = [...entry].length;
if (chars < 1 || chars > 1000) throw new Error(`entry length ${chars} outside gate 1-1000`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${chars} chars)`);
