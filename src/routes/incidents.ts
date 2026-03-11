/**
 * Incident Routes — List, Detail, Notes, Status Update
 */

import { Router, Request, Response } from 'express';
import { getDatabaseService } from '../database/connection';
import type { IncidentFilters, PaginationParams, SortParams, IncidentRow } from '../types';

const router = Router();

/**
 * GET /api/incidents
 * List incidents with optional filters
 */
router.get('/', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();

        const filters: IncidentFilters = {};
        if (req.query.status) {
            filters.status = (req.query.status as string).split(',') as any;
        }
        if (req.query.severity) {
            filters.severity = (req.query.severity as string).split(',') as any;
        }
        if (req.query.device_id) {
            filters.device_id = req.query.device_id as string;
        }
        if (req.query.search) {
            filters.search = req.query.search as string;
        }

        const pagination: PaginationParams = {
            page: parseInt(req.query.page as string, 10) || 1,
            limit: parseInt(req.query.limit as string, 10) || 50,
        };

        const sort: SortParams<IncidentRow> = {
            sort_by: (req.query.sort_by as keyof IncidentRow) || 'created_at',
            sort_order: (req.query.sort_order as 'asc' | 'desc') || 'desc',
        };

        const result = await db.getIncidents(filters, pagination, sort);

        return res.json({
            success: true,
            ...result,
        });
    } catch (error: any) {
        console.error('Get incidents error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch incidents' });
    }
});

/**
 * GET /api/incidents/:id
 * Get full incident detail with evidence, timeline, adjacent devices, notes
 */
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const incident = await db.getIncidentById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                error: `Incident ${req.params.id} not found`,
            });
        }

        // Fetch related data
        const [evidence, timeline, adjacentDevices, notes] = await Promise.all([
            db.getIncidentEvidence(req.params.id),
            db.getIncidentTimeline(req.params.id),
            db.getIncidentAdjacentDevices(req.params.id),
            db.getIncidentNotes(req.params.id),
        ]);

        // Fetch device info
        const device = await db.getDeviceById(incident.device_id);

        return res.json({
            success: true,
            data: {
                ...incident,
                evidence,
                timeline,
                adjacent_devices: adjacentDevices,
                notes,
                device: device ? {
                    name: device.name,
                    class: device.class,
                    vendor: device.vendor,
                    trust_score: device.trust_score,
                    risk_level: device.risk_level,
                    status: device.status,
                } : null,
            },
        });
    } catch (error: any) {
        console.error('Get incident error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch incident' });
    }
});

/**
 * POST /api/incidents/:id/notes
 * Add analyst note to incident
 */
router.post('/:id/notes', async (req: Request, res: Response) => {
    try {
        const { note_text, user_id } = req.body;

        if (!note_text) {
            return res.status(400).json({
                success: false,
                error: 'note_text is required',
            });
        }

        const db = getDatabaseService();
        const incident = await db.getIncidentById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                error: `Incident ${req.params.id} not found`,
            });
        }

        const note = await db.createAnalystNote({
            incident_id: req.params.id,
            user_id: user_id || req.user?.userId || 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
            note_text,
        });

        return res.status(201).json({
            success: true,
            data: note,
            message: 'Note added successfully',
        });
    } catch (error: any) {
        console.error('Add note error:', error);
        return res.status(500).json({ success: false, error: 'Failed to add note' });
    }
});

/**
 * PATCH /api/incidents/:id/status
 * Update incident status
 */
router.patch('/:id/status', async (req: Request, res: Response) => {
    try {
        const { status } = req.body;
        const validStatuses = ['open', 'investigating', 'resolved', 'closed'];

        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
            });
        }

        const db = getDatabaseService();
        const incident = await db.getIncidentById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                error: `Incident ${req.params.id} not found`,
            });
        }

        const updates: any = { status };
        if (status === 'resolved' || status === 'closed') {
            updates.resolved_at = new Date().toISOString();
        }

        const updated = await db.updateIncident(req.params.id, updates);

        return res.json({
            success: true,
            data: updated,
            message: `Incident ${req.params.id} status updated to ${status}`,
        });
    } catch (error: any) {
        console.error('Update incident status error:', error);
        return res.status(500).json({ success: false, error: 'Failed to update incident status' });
    }
});

export default router;
