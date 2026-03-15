import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { saveFile } from '@/lib/file-storage';
import { ensureDbReady } from '@/lib/ensure-db';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  await ensureDbReady();
  const form = await request.formData();
  const file = form.get('file');

  if (!(file instanceof File)) {
    return NextResponse.json(
      { success: false, error: { code: 'VALIDATION_ERROR', message: 'File is required' } },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { success: false, error: { code: 'VALIDATION_ERROR', message: 'Max file size is 10MB' } },
      { status: 400 }
    );
  }

  const stored = await saveFile(file);

  const attachment = await prisma.taskAttachment.create({
    data: {
      taskId: params.id,
      originalName: stored.originalName,
      storedName: stored.storedName,
      mimeType: stored.mimeType,
      fileSize: stored.fileSize,
      storagePath: stored.storagePath
    }
  });

  return NextResponse.json({ success: true, data: attachment }, { status: 201 });
}
