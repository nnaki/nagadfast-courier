import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  type: z.enum(['merchant', 'enterprise', 'developer']).default('merchant'),
  plan: z.enum(['silver', 'gold', 'platinum', 'enterprise']).optional(),
  message: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = leadSchema.parse(body);

    const lead = await db.lead.create({
      data: {
        name: validated.name,
        email: validated.email,
        phone: validated.phone,
        company: validated.company,
        type: validated.type,
        plan: validated.plan,
        message: validated.message,
      },
    });

    return NextResponse.json(
      { success: true, id: lead.id, message: 'Thank you! We will contact you within 24 hours.' },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.flatten() },
        { status: 400 }
      );
    }
    console.error('Lead API error:', error);
    return NextResponse.json(
      { error: 'Failed to submit lead' },
      { status: 500 }
    );
  }
}