import process from 'node:process';
import childProcess from 'node:child_process';
import fs from 'node:fs';

const [readyFile, childPidFile] = process.argv.slice(2);

const child = childProcess.spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {
	stdio: 'ignore',
});

fs.writeFileSync(childPidFile, String(child.pid));
fs.writeFileSync(readyFile, String(process.pid));

setInterval(() => {}, 1000);
