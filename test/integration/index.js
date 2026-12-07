"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = void 0;
const tslib_1 = require("tslib");
// 統合テストの実行時に、コンパイル済みテストを収集して Mocha に渡す。
const glob_1 = require("glob");
const path = tslib_1.__importStar(require("path"));
// Use require for dependencies to avoid TypeScript import issues
const Mocha = require('mocha');
function run() {
    // Create the mocha test
    const mocha = new Mocha({
        ui: 'tdd',
        color: true,
        timeout: 10000
    });
    const testsRoot = path.resolve(__dirname);
    return new Promise((resolve, reject) => {
        try {
            const files = (0, glob_1.globSync)('**/**.test.js', { cwd: testsRoot }).sort();
            files.forEach(file => mocha.addFile(path.resolve(testsRoot, file)));
            mocha.run((failures) => {
                if (failures > 0) {
                    reject(new Error(`${failures} tests failed.`));
                }
                else {
                    resolve();
                }
            });
        }
        catch (err) {
            console.error(err);
            reject(err);
        }
    });
}
exports.run = run;
//# sourceMappingURL=index.js.map