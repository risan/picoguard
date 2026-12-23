import * as R from './rig.mjs'; export const defs = R.defs + '<clipPath id="sq"><rect x="-26" y="-103" width="52" height="66" rx="0"/></clipPath>';
// The head alone, for the page header.
export const frames = [{ name: 'head', w: 60, h: 84, ox: 30, oy: 122, art: `<clipPath id="hd"><rect x="-30" y="-122" width="60" height="83"/></clipPath><g clip-path="url(#hd)">${R.pico({ headOnly: true, bare: true })}</g>` }];
