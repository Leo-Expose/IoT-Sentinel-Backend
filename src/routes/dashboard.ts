/**
 * Dashboard Routes — Stats, Risk Distribution, Trends, Posture, Notables
 */

import { Router, Request, Response } from 'express';
import { getDatabaseService } from '../database/connection';
import { devices, incidents, alerts } from '../data/mockData';

const router = Router();

/**
 * GET /api/dashboard/stats
 * Aggregated KPI metrics
 */
router.get('/stats', async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const stats = await db.getDashboardStats();

        return res.json({
            success: true,
            data: stats,
        });
    } catch (error: any) {
        console.error('Dashboard stats error:', error);
        return res.status(500).json({ success: false, error: 'Failed to fetch dashboard stats' });
    }
});

/**
 * GET /api/dashboard/risk-distribution
 * Device risk level breakdown
 */
router.get('/risk-distribution', async (req: Request, res: Response) => {
    try {
        const riskCounts: Record<string, number> = {
            trusted: 0, low: 0, medium: 0, high: 0, critical: 0,
        };
        devices.forEach(d => { riskCounts[d.risk_level]++; });

        const distribution = Object.entries(riskCounts).map(([level, count]) => ({
            risk_level: level,
            count,
            percentage: Math.round((count / devices.length) * 100),
        }));

        return res.json({
            success: true,
            data: distribution,
        });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch risk distribution' });
    }
});

/**
 * GET /api/dashboard/trend
 * Trust score trend data (7d, 30d, 90d)
 */
router.get('/trend', async (req: Request, res: Response) => {
    try {
        const range = (req.query.range as string) || '7d';
        const days = range === '24h' ? 1 : range === '7d' ? 7 : range === '30d' ? 30 : 90;

        const trendData = [];
        const now = new Date('2026-03-09T14:00:00Z');

        for (let i = days; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            const variation = Math.floor(Math.random() * 10) - 5;

            trendData.push({
                date: date.toISOString().split('T')[0],
                avg_trust_score: Math.max(30, Math.min(80, 58 + variation)),
                high_risk_count: Math.max(2, Math.min(6, 4 + Math.floor(Math.random() * 3) - 1)),
                incident_count: Math.max(0, Math.min(4, 2 + Math.floor(Math.random() * 3) - 1)),
            });
        }

        return res.json({
            success: true,
            data: trendData,
        });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch trend data' });
    }
});

/**
 * GET /api/dashboard/posture
 * Security posture data for executive summary
 */
router.get('/posture', async (req: Request, res: Response) => {
    try {
        const range = (req.query.range as string) || '7d';

        const postureData: Record<string, any> = {
            '24h': { mean_triage: '18m', mean_resolution: '2.1h', investigations: 3 },
            '7d': { mean_triage: '24m', mean_resolution: '3.5h', investigations: 12 },
            '30d': { mean_triage: '31m', mean_resolution: '4.2h', investigations: 47 },
            '90d': { mean_triage: '28m', mean_resolution: '3.8h', investigations: 134 },
        };

        const data = postureData[range] || postureData['7d'];

        // Build sparkline data
        const days = range === '24h' ? 24 : range === '7d' ? 7 : range === '30d' ? 30 : 90;
        const sparkline = [];
        for (let i = 0; i < days; i++) {
            sparkline.push({
                label: range === '24h' ? `${i}:00` : `Day ${i + 1}`,
                trust_score: Math.max(30, Math.min(85, 58 + Math.floor(Math.random() * 20) - 10)),
            });
        }

        return res.json({
            success: true,
            data: {
                ...data,
                range,
                sparkline,
            },
        });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch posture data' });
    }
});

/**
 * GET /api/dashboard/notables/urgency
 * Notable events by urgency
 */
router.get('/notables/urgency', async (req: Request, res: Response) => {
    try {
        const data = [
            { urgency: 'Critical', count: incidents.filter(i => i.severity === 'critical' && i.status !== 'closed').length, color: '#7B0D0D' },
            { urgency: 'High', count: incidents.filter(i => i.severity === 'high' && i.status !== 'closed').length, color: '#C0392B' },
            { urgency: 'Medium', count: incidents.filter(i => i.severity === 'medium' && i.status !== 'closed').length, color: '#D4890A' },
            { urgency: 'Low', count: incidents.filter(i => i.severity === 'low' && i.status !== 'closed').length, color: '#856404' },
        ];

        return res.json({ success: true, data });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch notables by urgency' });
    }
});

/**
 * GET /api/dashboard/notables/domain
 * Notable events by domain/category
 */
router.get('/notables/domain', async (req: Request, res: Response) => {
    try {
        // Count incidents by device class
        const domainCounts: Record<string, number> = {};
        for (const inc of incidents) {
            const device = devices.find(d => d.id === inc.device_id);
            const domain = device?.class || 'Unknown';
            domainCounts[domain] = (domainCounts[domain] || 0) + 1;
        }

        const data = Object.entries(domainCounts).map(([domain, count]) => ({ domain, count }));

        return res.json({ success: true, data });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch notables by domain' });
    }
});

/**
 * GET /api/dashboard/untriaged/source
 * Top untriaged event sources
 */
router.get('/untriaged/source', async (req: Request, res: Response) => {
    try {
        const openIncidents = incidents.filter(i => i.status === 'open');
        const sourceCounts: Record<string, number> = {};

        for (const inc of openIncidents) {
            const device = devices.find(d => d.id === inc.device_id);
            const source = device?.name || inc.device_id;
            sourceCounts[source] = (sourceCounts[source] || 0) + 1;
        }

        const data = Object.entries(sourceCounts)
            .map(([source, count]) => ({ source, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);

        return res.json({ success: true, data });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch untriaged by source' });
    }
});

/**
 * GET /api/dashboard/untriaged/type
 * Untriaged events by type
 */
router.get('/untriaged/type', async (req: Request, res: Response) => {
    try {
        const unreadAlerts = alerts.filter(a => !a.is_read);
        const typeCounts: Record<string, number> = {};

        for (const alert of unreadAlerts) {
            typeCounts[alert.type] = (typeCounts[alert.type] || 0) + 1;
        }

        const data = Object.entries(typeCounts)
            .map(([type, count]) => ({ type, count }))
            .sort((a, b) => b.count - a.count);

        return res.json({ success: true, data });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch untriaged by type' });
    }
});

export default router;
