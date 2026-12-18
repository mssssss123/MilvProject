const fs = require('node:fs');

// Node 22's native cpSync fast path can reinterpret Unicode paths using the
// Windows code page. A filter selects Node's JS/libuv implementation instead.
function copyFilesSync(source, destination, options = {}) {
  return fs.cpSync(source, destination, process.platform === 'win32'
    ? { ...options, filter: options.filter ?? (() => true) } : options);
}

function includeRuntimeAsset(relativePath) {
  return !/\.(?:map|d\.ts|tsbuildinfo)$/.test(relativePath);
}

// Use only for application code. Skill packages may contain their own examples
// or test scripts that are part of the installed workflow.
function includeRuntimeCode(relativePath) {
  return includeRuntimeAsset(relativePath)
    && !/^(?:tests|test-support)(?:\/|$)/.test(relativePath)
    && !/\.(?:test|spec)\.[cm]?[jt]sx?$/.test(relativePath);
}

module.exports = { copyFilesSync, includeRuntimeAsset, includeRuntimeCode };
