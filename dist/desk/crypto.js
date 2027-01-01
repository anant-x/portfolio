// Stands in for node:crypto in the browser. The hash is the one behind the homepage seal.
class Bytes {
  constructor(hex) { this.hex = hex; }
  readUInt32BE(at) { return parseInt(this.hex.slice(at * 2, at * 2 + 8), 16); }
}
export function createHash() {
  let text = '';
  return {
    update(part) { text += part; return this; },
    digest(as) { const hex = globalThis.Seal.sha256(text); return as === 'hex' ? hex : new Bytes(hex); }
  };
}
export const randomUUID = () => crypto.randomUUID();
