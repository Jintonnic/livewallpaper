import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const uploadDir = path.join(process.cwd(), 'public', 'uploads');

export async function saveFile(file: File) {
  await fs.mkdir(uploadDir, { recursive: true });

  const ext = file.name.includes('.') ? file.name.slice(file.name.lastIndexOf('.')) : '';
  const storedName = `${Date.now()}-${crypto.randomUUID()}${ext}`;
  const storagePath = path.join(uploadDir, storedName);

  const bytes = await file.arrayBuffer();
  await fs.writeFile(storagePath, Buffer.from(bytes));

  return {
    storedName,
    storagePath: `/uploads/${storedName}`,
    mimeType: file.type || 'application/octet-stream',
    fileSize: file.size,
    originalName: file.name
  };
}

export async function removeStoredFile(publicPath: string) {
  const filePath = path.join(process.cwd(), 'public', publicPath.replace(/^\//, ''));
  await fs.unlink(filePath).catch(() => null);
}
