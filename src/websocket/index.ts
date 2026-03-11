/**
 * WebSocket Server — Real-time Alert Streaming
 * Path: /ws/alerts/stream
 */

import { Server as HttpServer } from 'http';
import { WebSocket, WebSocketServer } from 'ws';
import { MockDatabaseAdapter } from '../database/adapters/mock';

let wss: WebSocketServer | null = null;
let alertInterval: NodeJS.Timeout | null = null;

export function setupWebSocket(server: HttpServer, mockAdapter?: MockDatabaseAdapter): void {
    wss = new WebSocketServer({ server, path: '/ws/alerts/stream' });

    console.log('🔌 WebSocket server ready on /ws/alerts/stream');

    wss.on('connection', (ws: WebSocket) => {
        console.log('📡 WebSocket client connected');

        // Send welcome message
        ws.send(JSON.stringify({
            type: 'connection',
            message: 'Connected to IoT Sentinel alert stream',
            timestamp: new Date().toISOString(),
        }));

        // Heartbeat ping
        const pingInterval = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
                ws.ping();
            }
        }, 30000);

        ws.on('close', () => {
            console.log('📡 WebSocket client disconnected');
            clearInterval(pingInterval);
        });

        ws.on('error', (error) => {
            console.error('WebSocket error:', error);
            clearInterval(pingInterval);
        });
    });

    // Generate periodic alerts for demo (every 15-45 seconds)
    if (mockAdapter) {
        startAlertGeneration(mockAdapter);
    }
}

function startAlertGeneration(mockAdapter: MockDatabaseAdapter): void {
    const generateAndBroadcast = () => {
        if (!wss || wss.clients.size === 0) return;

        const alert = mockAdapter.generateAlert();

        const message = JSON.stringify({
            type: 'new_alert',
            data: alert,
            timestamp: new Date().toISOString(),
        });

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });

        // Schedule next alert at random interval (15-45s)
        const nextDelay = 15000 + Math.floor(Math.random() * 30000);
        alertInterval = setTimeout(generateAndBroadcast, nextDelay);
    };

    // Start after 10 seconds
    alertInterval = setTimeout(generateAndBroadcast, 10000);
}

export function broadcastAlert(alertData: any): void {
    if (!wss) return;

    const message = JSON.stringify({
        type: 'new_alert',
        data: alertData,
        timestamp: new Date().toISOString(),
    });

    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
}

export function shutdownWebSocket(): void {
    if (alertInterval) {
        clearTimeout(alertInterval);
        alertInterval = null;
    }
    if (wss) {
        wss.clients.forEach((client) => client.close());
        wss.close();
        wss = null;
    }
}
