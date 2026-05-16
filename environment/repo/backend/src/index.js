"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const client_1 = require("@prisma/client");
const path_1 = __importDefault(require("path"));
const winston_1 = __importDefault(require("winston"));
const app = (0, express_1.default)();
const prisma = new client_1.PrismaClient();
const port = process.env.PORT || 3000;
// Setup Winston logger
const logger = winston_1.default.createLogger({
    level: 'info',
    format: winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.json()),
    transports: [
        new winston_1.default.transports.Console()
    ]
});
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// --- APIs ---
// Login API
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await prisma.user.findUnique({ where: { username } });
        if (user && user.password === password) {
            logger.info(`User logged in: ${username}`);
            res.json({ success: true, user: { id: user.id, username: user.username, role: user.role } });
        }
        else {
            logger.warn(`Failed login attempt for: ${username}`);
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    }
    catch (error) {
        logger.error('Login error', { error });
        res.status(500).json({ success: false, message: 'Server error' });
    }
});
// Dashboard Stats
app.get('/api/dashboard', async (req, res) => {
    try {
        const storeCount = await prisma.store.count();
        const deviceCount = await prisma.device.count();
        const inUseCount = await prisma.device.count({ where: { status: 'IN_USE' } });
        // Some mockup data for charts just to look good, but based on real DB stats
        res.json({
            success: true,
            data: {
                stores: storeCount,
                devices: deviceCount,
                inUse: inUseCount,
                revenue: inUseCount * 10 // Example calc
            }
        });
    }
    catch (error) {
        logger.error('Dashboard error', { error });
        res.status(500).json({ success: false, message: 'Server error' });
    }
});
// Stores API
app.get('/api/stores', async (req, res) => {
    const stores = await prisma.store.findMany({ include: { _count: { select: { devices: true } } } });
    res.json({ success: true, data: stores });
});
app.post('/api/stores', async (req, res) => {
    const { name, address, status } = req.body;
    const store = await prisma.store.create({ data: { name, address, status } });
    logger.info(`Created store: ${name}`);
    res.json({ success: true, data: store });
});
app.delete('/api/stores/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.store.delete({ where: { id: parseInt(id) } });
    logger.info(`Deleted store: ${id}`);
    res.json({ success: true });
});
// Devices API
app.get('/api/devices', async (req, res) => {
    const devices = await prisma.device.findMany({ include: { store: true } });
    res.json({ success: true, data: devices });
});
app.post('/api/devices', async (req, res) => {
    const { name, type, status, storeId } = req.body;
    const device = await prisma.device.create({ data: { name, type, status, storeId: parseInt(storeId) } });
    logger.info(`Created device: ${name}`);
    res.json({ success: true, data: device });
});
app.put('/api/devices/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const device = await prisma.device.update({ where: { id: parseInt(id) }, data: { status } });
    res.json({ success: true, data: device });
});
// Serve static frontend files in production
const publicPath = path_1.default.join(__dirname, '../public');
app.use(express_1.default.static(publicPath));
app.get('*', (req, res) => {
    res.sendFile(path_1.default.join(publicPath, 'index.html'));
});
app.listen(port, () => {
    logger.info(`Server started on port ${port}`);
});
//# sourceMappingURL=index.js.map