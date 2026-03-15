import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { assertNonEmptyTitle, validatePriority, validateStatus } from '@/lib/validators';
import { ensureDbReady } from '@/lib/ensure-db';

export const dynamic = 'force-dynamic';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  await ensureDbReady();
  const task = await prisma.task.findUnique({ where: { id: params.id }, include: { attachments: true } });
  if (!task) {
    return NextResponse.json({ success: false, error: { code: 'NOT_FOUND', message: 'Task not found' } }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: task });
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbReady();
    const body = await request.json();

    if ('title' in body) assertNonEmptyTitle(body.title);
    if ('status' in body) validateStatus(body.status);
    if ('priority' in body) validatePriority(body.priority);

    const status = body.status as string | undefined;

    const task = await prisma.task.update({
      where: { id: params.id },
      data: {
        ...(body.title !== undefined ? { title: body.title.trim() } : {}),
        ...(body.description !== undefined ? { description: body.description } : {}),
        ...(body.description_format !== undefined ? { descriptionFormat: body.description_format } : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
        ...(body.priority !== undefined ? { priority: body.priority || null } : {}),
        ...(body.due_date !== undefined ? { dueDate: body.due_date ? new Date(body.due_date) : null } : {}),
        ...(body.assignee !== undefined ? { assignee: body.assignee || null } : {}),
        ...(body.project !== undefined ? { project: body.project || null } : {}),
        ...(body.source !== undefined ? { source: body.source || null } : {}),
        ...(status === 'done' ? { completedAt: new Date() } : {}),
        ...(status && status !== 'done' ? { completedAt: null } : {})
      },
      include: { attachments: true }
    });

    return NextResponse.json({ success: true, data: task });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error';
    return NextResponse.json(
      { success: false, error: { code: 'VALIDATION_ERROR', message } },
      { status: 400 }
    );
  }
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  await ensureDbReady();
  await prisma.task.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true, data: { id: params.id } });
}
