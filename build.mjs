import { copyFile, mkdir } from 'node:fs/promises';

await mkdir('dist/assets', { recursive: true });
for (const file of ['index.html', 'styles.css', 'assets/portrait.webp']) {
  await copyFile(file, 'dist/' + file);
}
