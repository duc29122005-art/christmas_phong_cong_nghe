const fs = require('node:fs');
const path = require('node:path');

const directory = path.dirname(require.resolve('@mediapipe/tasks-vision', {
  paths: [require.resolve('@react-three/drei')],
}));

// ponytail: Remove these aliases when MediaPipe publishes correctly named maps.
for (const extension of ['mjs', 'cjs']) {
  const map = path.join(directory, `vision_bundle.${extension}.map`);
  const alias = path.join(directory, `vision_bundle_${extension}.js.map`);
  if (fs.existsSync(map) && !fs.existsSync(alias)) fs.copyFileSync(map, alias);
}
