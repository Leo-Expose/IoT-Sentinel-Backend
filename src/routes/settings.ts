/**
 * Settings Routes — Get, Update, Rotate API Key
 */

import { Router, Request, Response } from 'express';
import { getDatabaseService } from '../database/connection';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

/**
 * GET /api/settings
 * Get all system settings
 */
router.get('/', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const settings = await db.getSettings();

        // Convert to key-value object for easier frontend consumption
        const settingsMap: Record<string, any> = {};
        for (const setting of settings) {
            let value: any = setting.setting_value;
            if (setting.setting_type === 'boolean') value = value === 'true';
            else if (setting.setting_type === 'number') value = Number(value);
            else if (setting.setting_type === 'json') {
                try { value = JSON.parse(value); } catch { }
            }
            settingsMap[setting.setting_key] = {
                value,
                type: setting.setting_type,
                description: setting.description,
                updated_at: setting.updated_at,
            };
        }

        return res.json({
            success: true,
            data: settingsMap,
        });
    } catch (error: any) {
        console.error('Get settings error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch settings' });
    }
});

/**
 * PATCH /api/settings
 * Update one or more settings
 */
router.patch('/', async (req: Request, res: Response) => {
    try {
        const updates = req.body;

        if (!updates || typeof updates !== 'object') {
            return res.status(400).json({
                success: false,
                error: 'Request body must be an object of { key: value } pairs',
            });
        }

        const db = getDatabaseService();

        for (const [key, value] of Object.entries(updates)) {
            await db.updateSetting(key, String(value));
        }

        return res.json({
            success: true,
            message: 'Settings updated successfully',
        });
    } catch (error: any) {
        console.error('Update settings error:', error);
        return res.status(500).json({ success: false, error: 'Failed to update settings' });
    }
});

/**
 * POST /api/settings/api-key/rotate
 * Generate and return a new API key
 */
router.post('/api-key/rotate', async (req: Request, res: Response) => {
    try {
        const newKey = `sk-sentinel-${uuidv4().replace(/-/g, '').substring(0, 24)}`;

        const db = getDatabaseService();
        await db.updateSetting('api_key', newKey);

        return res.json({
            success: true,
            data: { api_key: newKey },
            message: 'API key rotated successfully',
        });
    } catch (error: any) {
        console.error('Rotate API key error:', error);
        return res.status(500).json({ success: false, error: 'Failed to rotate API key' });
    }
});

export default router;
