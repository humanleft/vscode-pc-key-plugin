import * as path from 'path';

export function run(): Promise<void> {
  const Mocha = require('mocha');
  const { glob } = require('glob');
  const mocha = new Mocha({ ui: 'tdd', color: true, timeout: 10000 });
  const testsRoot = path.resolve(__dirname);

  return new Promise((resolve, reject) => {
    const testFiles = glob.sync('**/*.test.js', { cwd: testsRoot });
    testFiles.forEach((f: string) => mocha.addFile(path.resolve(testsRoot, f)));

    mocha.run((failures: number) => {
      if (failures > 0) {
        reject(new Error(`${failures} tests failed.`));
      } else {
        resolve();
      }
    });
  });
}
