import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    let stats = await db.siteStats.findUnique({ where: { id: 'main' } });
    
    if (!stats) {
      stats = await db.siteStats.create({
        data: {
          id: 'main',
          totalParcels: 15743280,
          totalMerchants: 12480,
          totalRiders: 8920,
          districtsCovered: 64,
          totalHubs: 127,
          totalRevenue: 4250000000,
          avgDeliveryHrs: 18.5,
        },
      });
    }

    // Simulate real-time increment
    const incrementParcels = Math.floor(Math.random() * 15) + 3;
    const updated = await db.siteStats.update({
      where: { id: 'main' },
      data: { totalParcels: stats.totalParcels + incrementParcels },
    });

    return NextResponse.json({
      totalParcels: updated.totalParcels,
      totalMerchants: updated.totalMerchants,
      totalRiders: updated.totalRiders,
      districtsCovered: updated.districtsCovered,
      totalHubs: updated.totalHubs,
      avgDeliveryHrs: updated.avgDeliveryHrs,
    });
  } catch (error) {
    console.error('Stats API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}