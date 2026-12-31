/**
 * The real next/image component, unwrapped. next/image is CommonJS whose
 * `module.exports` is `{ default, getImageProps }`; Vite's library build
 * imports it in Node interop mode, so a default import yields that whole
 * object and React throws #130 when CpAsset renders. Next's own bundler does
 * not have this problem, so only the fixture needs the unwrap.
 */
import * as external from 'next/dist/shared/lib/image-external.js';

const mod = external.default ?? external;
const Image = mod.$$typeof ? mod : mod.default;
export default Image;
export const getImageProps = mod.getImageProps;
