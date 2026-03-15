import { Prisma } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { assertNonEmptyTitle, validatePriority, validateStatus } from '@/lib/validators';
import { ensureDbReady } from '@/lib/ensure-db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await ensureDbReady();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search')?.trim();

    const where: Prisma.TaskWhereInput = {
      ...(status ? { status: status as any } : {}),
      ...(search ? { title: { contains: search } } : {})
    };

    const tasks = await prisma.task.findMany({
      where,
      include: { attachments: true },
      orderBy: [{ status: 'asc' }, { createdAt: 'desc' }]
    });

    return NextResponse.json({ success: true, data: tasks });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error';
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message } },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureDbReady();

    const body = await request.json();
    const title = assertNonEmptyTitle(body.title);
    validateStatus(body.status);
    validatePriority(body.priority);

    const task = await prisma.task.create({
      data: {
        title,
        description: body.description ?? null,
        descriptionFormat: body.description_format ?? 'plain_text',
        status: body.status ?? 'inbox',
        priority: body.priority || null,
        dueDate: body.due_date ? new Date(body.due_date) : null,
        assignee: body.assignee ?? null,
        project: body.project ?? null,
        source: body.source ?? null
      }
    });

    return NextResponse.json({ success: true, data: task }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error';
    return NextResponse.json(
      { success: false, error: { code: 'CREATE_TASK_ERROR', message } },
      { status: 500 }
    );
  }
}
