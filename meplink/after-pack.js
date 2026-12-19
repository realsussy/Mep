// Linux only: start the app with --no-sandbox (AppImages can't set up Chromium's sandbox helper)
const fs = require('fs'), path = require('path');
exports.default = async ctx => {
  if (ctx.electronPlatformName !== 'linux') return;
  const dir = ctx.appOutDir, name = ctx.packager.executableName;
  fs.renameSync(path.join(dir, name), path.join(dir, name + '.bin'));
  fs.writeFileSync(path.join(dir, name), '#!/bin/bash\nexec "$0.bin" --no-sandbox "$@"\n', { mode: 0o755 });
};
