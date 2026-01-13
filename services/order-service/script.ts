import { prisma } from './lib/prisma'

async function main() {
  const user = await prisma.order.create({
    data: {
     id: 'order_123',
     amount: 2500,
     status: 'PENDING',
     product: 'product_123'
    }
  })
  console.log('Created user:', user)

  // Fetch all users with their posts
  const allOrders = await prisma.order.findMany()
  console.log('All orders:', JSON.stringify(allOrders, null, 2))
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })