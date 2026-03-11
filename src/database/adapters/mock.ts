/**
 * Mock Database Adapter
 * Returns realistic data from mockData.ts — enables running without a real database
 */

import type { DatabaseAdapter } from '../connection';
import {
    devices, evidence, incidents, alerts, networkNodes, networkEdges,
    trustHistories, analystNotes, incidentEvidence, incidentTimelines,
    incidentAdjacentDevices, systemSettings, computeDashboardStats, defaultUser,
} from '../../data/mockData';
import type {
    DeviceRow, IncidentRow, AlertRow, EvidenceRow, AnalystNote,
    DeviceTrustHistory, NetworkNode, NetworkEdge, SystemSetting, DashboardStatsView,
} from '../../types';

// Deep clone helper
function clone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
}

export class MockDatabaseAdapter implements DatabaseAdapter {
    private connected = false;

    // In-memory mutable copies
    private _devices: DeviceRow[] = clone(devices);
    private _evidence: EvidenceRow[] = clone(evidence);
    private _incidents: IncidentRow[] = clone(incidents);
    private _alerts: AlertRow[] = clone(alerts);
    private _networkNodes: NetworkNode[] = clone(networkNodes);
    private _networkEdges: NetworkEdge[] = clone(networkEdges);
    private _analystNotes: AnalystNote[] = clone(analystNotes);
    private _settings: SystemSetting[] = clone(systemSettings);
    private _alertCounter = 16;

    async connect(): Promise<void> {
        this.connected = true;
        console.log('✅ MockDatabaseAdapter: Connected (using in-memory data)');
    }

    async disconnect(): Promise<void> {
        this.connected = false;
        console.log('MockDatabaseAdapter: Disconnected');
    }

    isConnected(): boolean {
        return this.connected;
    }

    async query<T = any>(sql: string, params?: any[]): Promise<T[]> {
        return this.handleQuery<T>(sql, params || []);
    }

    async queryOne<T = any>(sql: string, params?: any[]): Promise<T | null> {
        const results = await this.query<T>(sql, params);
        return results[0] || null;
    }

    async execute(sql: string, params?: any[]): Promise<void> {
        await this.handleQuery(sql, params || []);
    }

    async beginTransaction(): Promise<void> { }
    async commit(): Promise<void> { }
    async rollback(): Promise<void> { }

    // ============================================================
    // QUERY ROUTER — parses SQL and routes to correct mock handler
    // ============================================================

    private async handleQuery<T>(sql: string, params: any[]): Promise<T[]> {
        const normalized = sql.trim().toLowerCase().replace(/\s+/g, ' ');

        // ---- DEVICES ----
        if (normalized.includes('from devices') && normalized.startsWith('select')) {
            return this.handleDeviceQuery<T>(normalized, params);
        }
        if (normalized.includes('from devices') && normalized.includes('count(*)')) {
            return this.handleDeviceCount<T>(normalized, params);
        }
        if (normalized.includes('update devices set')) {
            return this.handleDeviceUpdate<T>(params);
        }
        if (normalized.includes('delete from devices')) {
            return this.handleDeviceDelete(params) as any;
        }

        // ---- TRUST HISTORY ----
        if (normalized.includes('from device_trust_history')) {
            const deviceId = params[0];
            const history = trustHistories[deviceId] || [];
            return clone(history) as any;
        }

        // ---- EVIDENCE ----
        if (normalized.includes('from evidence')) {
            const deviceId = params[0];
            return clone(this._evidence.filter(e => e.device_id === deviceId)) as any;
        }

        // ---- INCIDENTS ----
        if (normalized.includes('from incidents') && normalized.startsWith('select')) {
            return this.handleIncidentQuery<T>(normalized, params);
        }
        if (normalized.includes('from incidents') && normalized.includes('count(*)')) {
            return this.handleIncidentCount<T>(normalized, params);
        }
        if (normalized.includes('update incidents set')) {
            return this.handleIncidentUpdate<T>(params);
        }

        // ---- INCIDENT EVIDENCE ----
        if (normalized.includes('from incident_evidence')) {
            const incidentId = params[0];
            const items = incidentEvidence[incidentId] || [];
            return items.map(desc => ({ evidence_description: desc })) as any;
        }

        // ---- INCIDENT TIMELINE ----
        if (normalized.includes('from incident_timeline')) {
            const incidentId = params[0];
            const timeline = incidentTimelines[incidentId] || [];
            return clone(timeline) as any;
        }

        // ---- ADJACENT DEVICES ----
        if (normalized.includes('from incident_adjacent_devices')) {
            const incidentId = params[0];
            const adjacent = incidentAdjacentDevices[incidentId] || [];
            return adjacent.map(id => ({ device_id: id })) as any;
        }

        // ---- ANALYST NOTES ----
        if (normalized.includes('from analyst_notes')) {
            const incidentId = params[0];
            return clone(this._analystNotes.filter(n => n.incident_id === incidentId)) as any;
        }
        if (normalized.includes('insert into analyst_notes')) {
            const newNote: AnalystNote = {
                id: `note-${Date.now()}`,
                incident_id: params[0],
                user_id: params[1],
                note_text: params[2],
                created_at: new Date().toISOString(),
            };
            this._analystNotes.unshift(newNote);
            return [clone(newNote)] as any;
        }

        // ---- ALERTS ----
        if (normalized.includes('from alerts') && normalized.startsWith('select')) {
            return this.handleAlertQuery<T>(normalized, params);
        }
        if (normalized.includes('from alerts') && normalized.includes('count(*)')) {
            return this.handleAlertCount<T>(normalized, params);
        }
        if (normalized.includes('insert into alerts')) {
            return this.handleAlertInsert<T>(params);
        }
        if (normalized.includes('update alerts set')) {
            return this.handleAlertUpdate(params) as any;
        }
        if (normalized.includes('delete from alerts')) {
            this._alerts = [];
            return [] as any;
        }

        // ---- NETWORK TOPOLOGY ----
        if (normalized.includes('from network_nodes')) {
            return clone(this._networkNodes) as any;
        }
        if (normalized.includes('from network_edges')) {
            return clone(this._networkEdges) as any;
        }

        // ---- DASHBOARD VIEWS ----
        if (normalized.includes('from vw_dashboard_stats')) {
            const stats = computeDashboardStats();
            return [stats] as any;
        }
        if (normalized.includes('from vw_high_risk_devices')) {
            const highRisk = this._devices
                .filter(d => d.risk_level === 'high' || d.risk_level === 'critical')
                .filter(d => d.status === 'active')
                .sort((a, b) => a.trust_score - b.trust_score)
                .slice(0, 10)
                .map(d => ({
                    ...d,
                    evidence_count: this._evidence.filter(e => e.device_id === d.id).length,
                    incident_count: this._incidents.filter(i => i.device_id === d.id && ['open', 'investigating'].includes(i.status)).length,
                }));
            return clone(highRisk) as any;
        }
        if (normalized.includes('from vw_active_incidents')) {
            const active = this._incidents
                .filter(i => ['open', 'investigating'].includes(i.status))
                .map(i => {
                    const device = this._devices.find(d => d.id === i.device_id);
                    return {
                        ...i,
                        device_name: device?.name || 'Unknown',
                        device_class: device?.class || 'Unknown',
                        device_vendor: device?.vendor || 'Unknown',
                        assigned_to_name: null,
                        assigned_to_email: null,
                        note_count: this._analystNotes.filter(n => n.incident_id === i.id).length,
                    };
                })
                .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
            return clone(active) as any;
        }

        // ---- SETTINGS ----
        if (normalized.includes('from system_settings')) {
            return clone(this._settings) as any;
        }
        if (normalized.includes('update system_settings set')) {
            const key = params[0];
            const value = params[1];
            const setting = this._settings.find(s => s.setting_key === key);
            if (setting) {
                setting.setting_value = value;
                setting.updated_at = new Date().toISOString();
            }
            return [] as any;
        }

        // ---- USERS ----
        if (normalized.includes('from users') && normalized.includes('email')) {
            const email = params[0];
            if (email === defaultUser.email) {
                return [clone(defaultUser)] as any;
            }
            return [] as any;
        }
        if (normalized.includes('from users') && normalized.includes('id')) {
            const id = params[0];
            if (id === defaultUser.id) {
                return [clone(defaultUser)] as any;
            }
            return [] as any;
        }

        // Default: empty
        return [];
    }

    // ---- Device query helpers ----

    private handleDeviceQuery<T>(sql: string, params: any[]): T[] {
        let result = clone(this._devices);

        // Single device by ID
        if (sql.includes('where id =')) {
            const id = params[0];
            const device = result.find(d => d.id === id);
            return device ? [device] as any : [];
        }

        // Apply filters from params (simplified)
        // For mock, return all and let the service layer handle filtering
        return result as any;
    }

    private handleDeviceCount<T>(sql: string, params: any[]): T[] {
        return [{ count: String(this._devices.length) }] as any;
    }

    private handleDeviceUpdate<T>(params: any[]): T[] {
        const id = params[0];
        const device = this._devices.find(d => d.id === id);
        if (device) {
            // params[1] onwards are update values — simplified: just return the device
            device.updated_at = new Date().toISOString();
            return [clone(device)] as any;
        }
        return [];
    }

    private handleDeviceDelete(params: any[]): void {
        const id = params[0];
        this._devices = this._devices.filter(d => d.id !== id);
    }

    // ---- Incident query helpers ----

    private handleIncidentQuery<T>(sql: string, params: any[]): T[] {
        let result = clone(this._incidents);

        if (sql.includes('where id =')) {
            const id = params[0];
            const incident = result.find(i => i.id === id);
            return incident ? [incident] as any : [];
        }

        return result as any;
    }

    private handleIncidentCount<T>(sql: string, params: any[]): T[] {
        return [{ count: String(this._incidents.length) }] as any;
    }

    private handleIncidentUpdate<T>(params: any[]): T[] {
        const id = params[0];
        const incident = this._incidents.find(i => i.id === id);
        if (incident) {
            incident.updated_at = new Date().toISOString();
            return [clone(incident)] as any;
        }
        return [];
    }

    // ---- Alert query helpers ----

    private handleAlertQuery<T>(sql: string, params: any[]): T[] {
        let result = clone(this._alerts);
        result.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        return result as any;
    }

    private handleAlertCount<T>(sql: string, params: any[]): T[] {
        return [{ count: String(this._alerts.length) }] as any;
    }

    private handleAlertInsert<T>(params: any[]): T[] {
        // Simple insert handler
        return [] as any;
    }

    private handleAlertUpdate(params: any[]): void {
        const id = params[0];
        const userId = params[1];
        const alert = this._alerts.find(a => a.id === id);
        if (alert) {
            alert.is_read = true;
            alert.acknowledged_by = userId;
            alert.acknowledged_at = new Date().toISOString();
        }
    }

    // ---- Public method: generate new alert (for WebSocket) ----

    public generateAlert(): AlertRow {
        const types: Array<AlertRow['type']> = ['trust_update', 'policy_violation', 'status_change', 'graph_anomaly', 'new_incident'];
        const severities: Array<AlertRow['severity']> = ['info', 'warning', 'critical'];
        const randomDevice = this._devices[Math.floor(Math.random() * this._devices.length)];
        const type = types[Math.floor(Math.random() * types.length)];
        const severity = severities[Math.floor(Math.random() * severities.length)];

        const messages: Record<string, string> = {
            'trust_update': `Trust score changed for ${randomDevice.name}`,
            'policy_violation': `Policy violation detected on ${randomDevice.name}`,
            'status_change': `Status changed for ${randomDevice.name}`,
            'graph_anomaly': `Network anomaly detected involving ${randomDevice.name}`,
            'new_incident': `New incident created for ${randomDevice.name}`,
        };

        const alert: AlertRow = {
            id: `ALT-${String(this._alertCounter++).padStart(3, '0')}`,
            type,
            device_id: randomDevice.id,
            message: messages[type],
            timestamp: new Date().toISOString(),
            severity,
            is_read: false,
            acknowledged_by: null,
            acknowledged_at: null,
            created_at: new Date().toISOString(),
        };

        this._alerts.unshift(alert);
        return alert;
    }
}
