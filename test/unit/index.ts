// 単体テストの実行時に、コンパイル済みテストを収集して Mocha に渡す。
import { globSync } from 'glob';
import * as path from 'path';

// Use require for dependencies to avoid TypeScript import issues
const Mocha = require('mocha');

export function run(): Promise<void> {
    // Create the mocha test
    const mocha = new Mocha({
        ui: 'tdd',
        color: true
    });

    // Limit unit test discovery to the unit test folder to avoid pulling
    // in e2e/integration tests that require the `vscode` runtime.
    const testsRoot = path.resolve(__dirname);

    return new Promise((resolve, reject) => {
        try {
            const files = globSync('**/**.test.js', { cwd: testsRoot }).sort();
            files.forEach(file => mocha.addFile(path.resolve(testsRoot, file)));

            mocha.run((failures: number) => {
                if (failures > 0) {
                    reject(new Error(`${failures} tests failed.`));
                } else {
                    resolve();
                }
            });
        } catch (err) {
            console.error(err);
            reject(err);
        }
    });
}
