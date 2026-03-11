/**
 * IoT Sentinel Backend — Main Entry Point
 *
 * Express + WebSocket server serving 30 REST API endpoints
 * for the IoT Sentinel dashboard and mobile app.
 */

import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';

// Database
import { initializeDatabaseService } from './database/connection';
import { MockDatabaseAdapter } from './database/adapters/mock';

// Routes
import authRoutes from './routes/auth';
import deviceRoutes from './routes/devices';
import incidentRoutes from './routes/incidents';
import alertRoutes from './routes/alerts';
import dashboardRoutes from './routes/dashboard';
import topologyRoutes from './routes/topology';
import settingsRoutes from './routes/settings';

// Middleware
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { optionalAuth } from './middleware/auth';

// WebSocket
import { setupWebSocket, shutdownWebSocket } from './websocket';

// ============================================================
// CONFIG
// ============================================================

const PORT = parseInt(process.env.PORT || '3001', 10);
const CORS_ORIGIN = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:3000,http://localhost:8081').split(',');

// ============================================================
// EXPRESS APP
// ============================================================

const app = express();
const server = createServer(app);

// Security & parsing middleware
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Optional auth — attaches user to req if valid token present
app.use(optionalAuth);

// ============================================================
// HEALTH CHECK
// ============================================================

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        data: {
            status: 'healthy',
            version: '1.0.0',
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
            database: process.env.DB_MODE || 'mock',
        },
    });
});

// ============================================================
// API ROUTES
// ============================================================

app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/topology', topologyRoutes);
app.use('/api/settings', settingsRoutes);

// ============================================================
// ERROR HANDLING
// ============================================================

app.use(notFoundHandler);
app.use(errorHandler);

// ============================================================
// STARTUP
// ============================================================

async function start() {
    try {
        // Initialize database
        const dbMode = process.env.DB_MODE || 'mock';
        let mockAdapter: MockDatabaseAdapter | undefined;

        if (dbMode === 'mock') {
            mockAdapter = new MockDatabaseAdapter();
            const db = initializeDatabaseService(mockAdapter);
            await db.connect();
            console.log('📦 Database: Mock adapter (in-memory data)');
        } else {
            // Future: Supabase or PostgreSQL adapter
            console.log(`📦 Database mode: ${dbMode} (not yet implemented, falling back to mock)`);
            mockAdapter = new MockDatabaseAdapter();
            const db = initializeDatabaseService(mockAdapter);
            await db.connect();
        }

        // Setup WebSocket
        setupWebSocket(server, mockAdapter);

        // Start HTTP server
        server.listen(PORT, () => {
            console.log('');
            console.log('╔══════════════════════════════════════════════════════╗');
            console.log('║                                                      ║');
            console.log('║   🛡️  IoT Sentinel Backend API                       ║');
            console.log('║                                                      ║');
            console.log(`║   🌐 REST API:  http://localhost:${PORT}               ║`);
            console.log(`║   🔌 WebSocket: ws://localhost:${PORT}/ws/alerts/stream ║`);
            console.log('║   📋 Health:    http://localhost:3001/api/health      ║');
            console.log('║                                                      ║');
            console.log('║   Endpoints:                                         ║');
            console.log('║    • Auth:      POST /api/auth/login                 ║');
            console.log('║    • Devices:   GET  /api/devices                    ║');
            console.log('║    • Incidents: GET  /api/incidents                  ║');
            console.log('║    • Alerts:    GET  /api/alerts                     ║');
            console.log('║    • Dashboard: GET  /api/dashboard/stats            ║');
            console.log('║    • Topology:  GET  /api/topology/graph             ║');
            console.log('║    • Settings:  GET  /api/settings                   ║');
            console.log('║                                                      ║');
            console.log('╚══════════════════════════════════════════════════════╝');
            console.log('');
        });

        // Graceful shutdown
        const shutdown = async () => {
            console.log('\n🔄 Shutting down gracefully...');
            shutdownWebSocket();
            server.close(() => {
                console.log('✅ Server stopped');
                process.exit(0);
            });
        };

        process.on('SIGINT', shutdown);
        process.on('SIGTERM', shutdown);

    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

start();
