import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { removeStoredFile } from '@/lib/file-storage';
import { ensureDbReady } from '@/lib/ensure-db';

export async function DELETE(
  _: NextRequest,
  { params }: { params: { id: string; attachmentId: string } }
) {
  await ensureDbReady();
  const attachment = await prisma.taskAttachment.findFirst({
    where: { id: params.attachmentId, taskId: params.id }
  });

  if (!attachment) {
    return NextResponse.json(
      { success: false, error: { code: 'NOT_FOUND', message: 'Attachment not found' } },
      { status: 404 }
    );
  }

  await prisma.taskAttachment.delete({ where: { id: attachment.id } });
  await removeStoredFile(attachment.storagePath);

  return NextResponse.json({ success: true, data: { id: attachment.id } });
}
