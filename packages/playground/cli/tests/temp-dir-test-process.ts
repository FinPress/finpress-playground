import { create } from 'domain';
import { createPlaygroundCliTempDir } from '../src/temp-dir';

if (process.send === undefined) {
	console.error('process.send is undefined');
	process.exit(1);
}

process.on('message', async (message: any) => {
	if (message.type === 'create-temp-dir') {
		process.send!({
			type: 'temp-dir',
			tempDir: await createPlaygroundCliTempDir(
				message.substrToIdentifyTempDirs,
				message.skipCleanup ?? false
			),
		});
	} else if (message.type === 'exit') {
		process.exit(0);
	}
});
