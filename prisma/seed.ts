import { db } from '@/lib/db';

async function seed() {
  // Seed site stats
  const stats = await db.siteStats.upsert({
    where: { id: 'main' },
    update: {
      totalParcels: 15743280,
      totalMerchants: 12480,
      totalRiders: 8920,
      districtsCovered: 64,
      totalHubs: 127,
      totalRevenue: 4250000000,
      avgDeliveryHrs: 18.5,
    },
    create: {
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

  console.log('Stats seeded:', stats);

  // Seed jobs
  const jobs = [
    {
      title: 'Senior Backend Engineer',
      department: 'Engineering',
      location: 'Dhaka',
      type: 'full-time',
      level: 'senior',
      salaryMin: 180000,
      salaryMax: 300000,
      description: 'Design and build microservices for our 66+ service architecture. Work with Kafka, PostgreSQL, and event-driven systems at massive scale.',
      requirements: '5+ years backend experience, Go/Node.js/Java proficiency, distributed systems knowledge, Kafka event streaming.',
    },
    {
      title: 'AI/ML Engineer',
      department: 'AI & Intelligence',
      location: 'Dhaka',
      type: 'full-time',
      level: 'senior',
      salaryMin: 200000,
      salaryMax: 350000,
      description: 'Build fraud detection, route optimization, and recommendation engines. Work with our AI Command Center managing 17+ AI modules.',
      requirements: '3+ years ML experience, Python/PyTorch, computer vision, NLP, real-time inference systems.',
    },
    {
      title: 'Product Manager — Logistics',
      department: 'Product',
      location: 'Dhaka',
      type: 'full-time',
      level: 'senior',
      salaryMin: 160000,
      salaryMax: 250000,
      description: 'Own the Merchant Portal and Hub Portal product roadmap. Drive 0→1 features for Bangladesh\'s largest courier platform.',
      requirements: '4+ years PM experience, B2B SaaS background, logistics/e-commerce domain knowledge.',
    },
    {
      title: 'React Native Developer',
      department: 'Engineering',
      location: 'Dhaka (Hybrid)',
      type: 'full-time',
      level: 'mid',
      salaryMin: 120000,
      salaryMax: 200000,
      description: 'Build offline-first mobile apps for riders and merchants. Work with complex state management and real-time data sync.',
      requirements: '3+ years React Native, offline-first architecture, state management, performance optimization.',
    },
    {
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Dhaka',
      type: 'full-time',
      level: 'senior',
      salaryMin: 150000,
      salaryMax: 280000,
      description: 'Manage AWS EKS clusters, Kafka infrastructure, and CI/CD pipelines. Ensure 99.99% uptime across 66+ microservices.',
      requirements: '4+ years DevOps, AWS EKS, Kafka, Terraform, monitoring (Datadog/Grafana).',
    },
    {
      title: 'Data Analyst — BI',
      department: 'Analytics',
      location: 'Dhaka',
      type: 'full-time',
      level: 'mid',
      salaryMin: 100000,
      salaryMax: 180000,
      description: 'Build dashboards and insights for the BI Command Center. Work with millions of delivery data points to drive business decisions.',
      requirements: '2+ years analytics, SQL, Python, Tableau/PowerBI, statistical analysis.',
    },
  ];

  for (const job of jobs) {
    await db.jobListing.upsert({
      where: { id: job.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') },
      update: job,
      create: {
        id: job.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        ...job,
      },
    });
  }

  console.log(`${jobs.length} jobs seeded`);

  // Seed featured products
  const products = [
    { name: 'Wireless Bluetooth Earbuds Pro', shopName: 'GadgetZone BD', price: 1299, originalPrice: 2499, imageUrl: '/products/earbuds.jpg', category: 'Electronics', rating: 4.7, reviewCount: 2341, isTrending: true },
    { name: 'Premium Cotton Panjabi - White', shopName: 'StyleHub Dhaka', price: 899, originalPrice: 1599, imageUrl: '/products/panjabi.jpg', category: 'Fashion', rating: 4.5, reviewCount: 1876, isTrending: true },
    { name: 'Smart Watch X200', shopName: 'TechBazar', price: 2450, originalPrice: 3999, imageUrl: '/products/watch.jpg', category: 'Electronics', rating: 4.3, reviewCount: 982, isTrending: true },
    { name: 'Organic Basmati Rice 5kg', shopName: 'FreshMart BD', price: 650, originalPrice: 850, imageUrl: '/products/rice.jpg', category: 'Grocery', rating: 4.8, reviewCount: 4521, isTrending: true },
    { name: 'Running Shoes AirMax', shopName: 'SneakerWorld BD', price: 3200, originalPrice: 5500, imageUrl: '/products/shoes.jpg', category: 'Footwear', rating: 4.6, reviewCount: 1245, isTrending: false },
    { name: 'LED Desk Lamp with Wireless Charger', shopName: 'HomeDecor Plus', price: 1850, originalPrice: 2800, imageUrl: '/products/lamp.jpg', category: 'Home', rating: 4.4, reviewCount: 567, isTrending: true },
    { name: 'Bangladesh Cricket Jersey 2024', shopName: 'SportsZone BD', price: 1590, originalPrice: 1990, imageUrl: '/products/jersey.jpg', category: 'Sports', rating: 4.9, reviewCount: 8901, isTrending: true },
    { name: 'Premium Leather Wallet', shopName: 'Accessories BD', price: 750, originalPrice: 1200, imageUrl: '/products/wallet.jpg', category: 'Fashion', rating: 4.2, reviewCount: 342, isTrending: false },
  ];

  for (const product of products) {
    await db.featuredProduct.upsert({
      where: { id: product.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') },
      update: product,
      create: {
        id: product.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        ...product,
      },
    });
  }

  console.log(`${products.length} products seeded`);
  console.log('Seed completed successfully!');
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void db.$disconnect();
  });