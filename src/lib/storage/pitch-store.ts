/**
 * GeoRank Pro - Magic Pitch Pack Storage Layer
 * Path: /src/lib/storage/pitch-store.ts
 *
 * Persists generated client Pitch Packs to .data/pitch-packs.json
 * with in-memory fallback so public /pitch/:pitchId links always resolve.
 */

import fs from 'fs';
import path from 'path';
import { resolveStorageDir, atomicWriteJsonSync } from './scan-store.ts';
import type { MagicPitchPack } from '../pitch/magic-pitch-builder.ts';

const inMemoryPitchPacks = new Map<string, MagicPitchPack>();

function initPitchStorage() {
  try {
    const dir = resolveStorageDir();
    if (!dir) return;
    const file = path.join(dir, 'pitch-packs.json');
    if (fs.existsSync(file)) {
      const raw = fs.readFileSync(file, 'utf-8');
      if (raw.trim()) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((p: MagicPitchPack) => {
            if (p?.pitchId) inMemoryPitchPacks.set(p.pitchId, p);
          });
        }
      }
    }
  } catch (err) {
    console.warn('PitchStore: Could not load pitch packs from disk, using in-memory mode:', err);
  }
}

initPitchStorage();

function persistAllPitchPacks() {
  try {
    const dir = resolveStorageDir();
    if (!dir) return;
    const file = path.join(dir, 'pitch-packs.json');
    const list = Array.from(inMemoryPitchPacks.values()).slice(-100);
    atomicWriteJsonSync(file, list);
  } catch (err) {
    console.warn('PitchStore: Failed persisting pitch packs:', err);
  }
}

export function savePitchPack(pack: MagicPitchPack): MagicPitchPack {
  inMemoryPitchPacks.set(pack.pitchId, pack);
  persistAllPitchPacks();
  return pack;
}

export function getPitchPack(pitchId: string): MagicPitchPack | null {
  if (!pitchId || pitchId === 'latest') {
    const all = Array.from(inMemoryPitchPacks.values());
    return all.length > 0 ? all[all.length - 1] : null;
  }
  return inMemoryPitchPacks.get(pitchId) || null;
}

export function listPitchPacks(): MagicPitchPack[] {
  return Array.from(inMemoryPitchPacks.values()).reverse();
}
