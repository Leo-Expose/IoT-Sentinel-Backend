/**
 * Device Routes — List, Detail, Actions, Trust History
 */

import { Router, Request, Response } from 'express';
import { getDatabaseService } from '../database/connection';
import type { DeviceFilters, PaginationParams, SortParams, DeviceRow } from '../types';

const router = Router();

/**
 * GET /api/devices
 * List devices with optional filters, pagination, sorting
 */
router.get('/', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();

        const filters: DeviceFilters = {};
        if (req.query.risk_level) {
            filters.risk_level = (req.query.risk_level as string).split(',') as any;
        }
        if (req.query.status) {
            filters.status = (req.query.status as string).split(',') as any;
        }
        if (req.query.class) {
            filters.class = (req.query.class as string).split(',');
        }
        if (req.query.vendor) {
            filters.vendor = (req.query.vendor as string).split(',');
        }
        if (req.query.search) {
            filters.search = req.query.search as string;
        }
        if (req.query.min_trust_score) {
            filters.min_trust_score = parseInt(req.query.min_trust_score as string, 10);
        }
        if (req.query.max_trust_score) {
            filters.max_trust_score = parseInt(req.query.max_trust_score as string, 10);
        }

        const pagination: PaginationParams = {
            page: parseInt(req.query.page as string, 10) || 1,
            limit: parseInt(req.query.limit as string, 10) || 50,
        };

        const sort: SortParams<DeviceRow> = {
            sort_by: (req.query.sort_by as keyof DeviceRow) || 'id',
            sort_order: (req.query.sort_order as 'asc' | 'desc') || 'asc',
        };

        const result = await db.getDevices(filters, pagination, sort);

        return res.json({
            success: true,
            ...result,
        });
    } catch (error: any) {
        console.error('Get devices error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch devices' });
    }
});

/**
 * GET /api/devices/:id
 * Get single device with evidence and trust history
 */
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const device = await db.getDeviceById(req.params.id);

        if (!device) {
            return res.status(404).json({
                success: false,
                error: `Device ${req.params.id} not found`,
            });
        }

        const evidence = await db.getDeviceEvidence(req.params.id);
        const trustHistory = await db.getDeviceTrustHistory(req.params.id, 30);

        return res.json({
            success: true,
            data: {
                ...device,
                evidence,
                trust_history: trustHistory,
            },
        });
    } catch (error: any) {
        console.error('Get device error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch device' });
    }
});

/**
 * POST /api/devices/:id/clear
 * Clear device violations
 */
router.post('/:id/clear', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const device = await db.getDeviceById(req.params.id);

        if (!device) {
            return res.status(404).json({
                success: false,
                error: `Device ${req.params.id} not found`,
            });
        }

        // Reset trust score and clear risk
        const updated = await db.updateDevice(req.params.id, {
            trust_score: 85,
            risk_level: 'trusted',
            status: 'active',
        });

        return res.json({
            success: true,
            data: updated,
            message: `Violations cleared for device ${req.params.id}`,
        });
    } catch (error: any) {
        console.error('Clear device error:', error);
        return res.status(500).json({ success: false, error: 'Failed to clear device violations' });
    }
});

/**
 * POST /api/devices/:id/maintenance
 * Toggle device maintenance mode
 */
router.post('/:id/maintenance', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const device = await db.getDeviceById(req.params.id);

        if (!device) {
            return res.status(404).json({
                success: false,
                error: `Device ${req.params.id} not found`,
            });
        }

        const newStatus = device.status === 'maintenance' ? 'active' : 'maintenance';
        const updated = await db.updateDevice(req.params.id, { status: newStatus });

        return res.json({
            success: true,
            data: updated,
            message: `Device ${req.params.id} ${newStatus === 'maintenance' ? 'moved to' : 'removed from'} maintenance mode`,
        });
    } catch (error: any) {
        console.error('Maintenance toggle error:', error);
        return res.status(500).json({ success: false, error: 'Failed to toggle maintenance mode' });
    }
});

/**
 * POST /api/devices/:id/isolate
 * Isolate device to VLAN
 */
router.post('/:id/isolate', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const device = await db.getDeviceById(req.params.id);

        if (!device) {
            return res.status(404).json({
                success: false,
                error: `Device ${req.params.id} not found`,
            });
        }

        const newStatus = device.status === 'isolated' ? 'active' : 'isolated';
        const updated = await db.updateDevice(req.params.id, { status: newStatus });

        return res.json({
            success: true,
            data: updated,
            message: `Device ${req.params.id} ${newStatus === 'isolated' ? 'isolated to VLAN 99' : 'restored from isolation'}`,
        });
    } catch (error: any) {
        console.error('Isolate device error:', error);
        return res.status(500).json({ success: false, error: 'Failed to isolate device' });
    }
});

/**
 * GET /api/devices/:id/trust-history
 * Get device trust score history for charts
 */
router.get('/:id/trust-history', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const days = parseInt(req.query.days as string, 10) || 30;
        const history = await db.getDeviceTrustHistory(req.params.id, days);

        return res.json({
            success: true,
            data: history,
        });
    } catch (error: any) {
        console.error('Get trust history error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch trust history' });
    }
});

export default router;
