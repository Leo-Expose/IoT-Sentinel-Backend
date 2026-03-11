/**
 * Alert Routes — List, Clear, Acknowledge
 */

import { Router, Request, Response } from 'express';
import { getDatabaseService } from '../database/connection';
import type { AlertFilters, PaginationParams } from '../types';

const router = Router();

/**
 * GET /api/alerts
 * List alerts with optional filters
 */
router.get('/', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();

        const filters: AlertFilters = {};
        if (req.query.type) {
            filters.type = (req.query.type as string).split(',') as any;
        }
        if (req.query.severity) {
            filters.severity = (req.query.severity as string).split(',') as any;
        }
        if (req.query.device_id) {
            filters.device_id = req.query.device_id as string;
        }
        if (req.query.is_read !== undefined) {
            filters.is_read = req.query.is_read === 'true';
        }

        const pagination: PaginationParams = {
            page: parseInt(req.query.page as string, 10) || 1,
            limit: parseInt(req.query.limit as string, 10) || 100,
        };

        const result = await db.getAlerts(filters, pagination);

        return res.json({
            success: true,
            ...result,
        });
    } catch (error: any) {
        console.error('Get alerts error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch alerts' });
    }
});

/**
 * POST /api/alerts/clear
 * Clear all alerts
 */
router.post('/clear', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        await db.clearAllAlerts();

        return res.json({
            success: true,
            message: 'All alerts cleared',
        });
    } catch (error: any) {
        console.error('Clear alerts error:', error);
        return res.status(500).json({ success: false, error: 'Failed to clear alerts' });
    }
});

/**
 * PATCH /api/alerts/:id/acknowledge
 * Acknowledge/mark alert as read
 */
router.patch('/:id/acknowledge', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const userId = req.body.user_id || req.user?.userId || 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';

        await db.markAlertAsRead(req.params.id, userId);

        return res.json({
            success: true,
            message: `Alert ${req.params.id} acknowledged`,
        });
    } catch (error: any) {
        console.error('Acknowledge alert error:', error);
        return res.status(500).json({ success: false, error: 'Failed to acknowledge alert' });
    }
});

export default router;
