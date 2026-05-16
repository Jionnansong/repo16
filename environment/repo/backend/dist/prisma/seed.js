"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    // Check if admin exists
    const adminExists = await prisma.user.findUnique({
        where: { username: 'admin' },
    });
    if (!adminExists) {
        await prisma.user.create({
            data: {
                username: 'admin',
                password: '123456', // In production this must be hashed
                role: 'ADMIN',
            },
        });
        console.log('Admin user created: admin / 123456');
    }
    // Check if there are any stores
    const storeCount = await prisma.store.count();
    if (storeCount === 0) {
        const store = await prisma.store.create({
            data: {
                name: '星际网咖 (Star Cafe)',
                address: '深圳市南山区科技园',
                status: 'OPEN',
            },
        });
        console.log('Sample store created');
        // Add some sample devices
        await prisma.device.createMany({
            data: [
                { name: 'PC-001', type: 'PC', status: 'IDLE', storeId: store.id },
                { name: 'PC-002', type: 'PC', status: 'IN_USE', storeId: store.id },
                { name: 'PC-003', type: 'PC', status: 'MAINTENANCE', storeId: store.id },
                { name: 'PS5-001', type: 'CONSOLE', status: 'IDLE', storeId: store.id },
            ],
        });
        console.log('Sample devices created');
    }
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
