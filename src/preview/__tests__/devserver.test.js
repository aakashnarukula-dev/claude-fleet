'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const devserver = require('../../devserver.js');

for (const stop of [devserver.stopDevServer, devserver.stopDevServerSync]) {
  test(`${stop.name} cancels a preview before it starts a child process`, async () => {
    const key = stop.name;
    const ready = devserver.startDevServer({
      key,
      cwd: __dirname,
      command: [process.execPath, '--version'],
    });
    const record = devserver._servers.get(key);

    assert.deepEqual(stop(key), { ok: true, stopped: true });
    await assert.rejects(ready, /cancelled/);
    await new Promise((resolve) => setImmediate(resolve));

    assert.equal(record.proc, null);
    assert.equal(devserver.statusOf(key).running, false);
  });
}
