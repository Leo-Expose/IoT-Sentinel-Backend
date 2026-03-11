/**
 * Topology Routes — Network Graph
 */

import { Router, Request, Response } from 'express';
import { getDatabaseService } from '../database/connection';
import { devices } from '../data/mockData';

const router = Router();

/**
 * GET /api/topology/graph
 * Full network topology graph (nodes + edges + device info)
 */
router.get('/graph', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const [nodes, edges] = await Promise.all([
            db.getNetworkNodes(),
            db.getNetworkEdges(),
        ]);

        // Enrich nodes with device details
        const enrichedNodes = nodes.map(node => {
            if (node.node_type === 'gateway') {
                return {
                    ...node,
                    label: 'Gateway',
                    device_class: 'gateway',
                    vendor: 'Network',
                    status: 'active',
                };
            }
            const device = devices.find(d => d.id === node.id);
            return {
                ...node,
                label: device?.name || node.id,
                device_class: device?.class || 'Unknown',
                vendor: device?.vendor || 'Unknown',
                status: device?.status || 'active',
            };
        });

        return res.json({
            success: true,
            data: {
                nodes: enrichedNodes,
                edges,
            },
        });
    } catch (error: any) {
        console.error('Topology graph error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch topology graph' });
    }
});

export default router;
