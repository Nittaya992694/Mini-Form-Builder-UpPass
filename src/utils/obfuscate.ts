// obfuscate.ts
// Lightweight XOR + base64 obfuscation. Not cryptographically secure.
// Works both in Node (with Buffer) and in browsers (btoa/atob fallback).

/**
 * Return true if global Buffer is available.
 * Use (globalThis as any).Buffer to avoid TS errors in environments where Buffer isn't declared.
 */
const hasBuffer = typeof (globalThis as any).Buffer !== 'undefined';

export function obfuscate(plain: string, key: string): string {
  const text = new TextEncoder().encode(plain);
  const keyBytes = new TextEncoder().encode(key || 'dev-key');
  const out = new Uint8Array(text.length);

  for (let i = 0; i < text.length; i++) {
    out[i] = text[i] ^ keyBytes[i % keyBytes.length];
  }

  // base64 encode with Buffer (Node) or btoa (browser)
  if (hasBuffer) {
    // using any cast because TS may not know Buffer in some environments
    return (globalThis as any).Buffer.from(out).toString('base64');
  } else {
    // btoa expects a binary string
    const bin = String.fromCharCode(...out);
    return btoa(bin);
  }
}

export function deobfuscate(payload: string, key: string): string {
  if (!payload) return '';

  // base64 decode into Uint8Array
  let bytes: Uint8Array;
  if (hasBuffer) {
    bytes = Uint8Array.from((globalThis as any).Buffer.from(payload, 'base64'));
  } else {
    const bin = atob(payload);
    bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  }

  const keyBytes = new TextEncoder().encode(key || 'dev-key');
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
  }
  return new TextDecoder().decode(out);
}
