import { createCanvas } from 'canvas';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const staticDir = join(__dirname, '..', 'static');

function drawIcon(size) {
	const canvas = createCanvas(size, size);
	const ctx = canvas.getContext('2d');

	ctx.fillStyle = '#0d0d12';
	ctx.fillRect(0, 0, size, size);

	ctx.fillStyle = '#a78bfa';
	ctx.font = `${Math.round(size * 0.6)}px sans-serif`;
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText('庵', size / 2, size / 2 + size * 0.05);

	return canvas.toBuffer('image/png');
}

for (const size of [192, 512]) {
	writeFileSync(join(staticDir, `icon-${size}.png`), drawIcon(size));
	console.log(`wrote icon-${size}.png`);
}
