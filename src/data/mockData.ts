/**
 * Complete Mock Data for IoT Sentinel Backend
 * Matches the frontend's mockData.ts structure exactly
 */

import type {
    DeviceRow, EvidenceRow, IncidentRow, AlertRow,
    NetworkNode, NetworkEdge, AnalystNote, SystemSetting,
    DashboardStatsView, DeviceTrustHistory
} from '../types';

// ============================================================
// DEVICES (12 IoT devices)
// ============================================================

export const devices: DeviceRow[] = [
    {
        id: 'DEV-001', name: 'CCTV Camera – Lobby', class: 'Surveillance', vendor: 'Hikvision',
        trust_score: 23, risk_level: 'critical', status: 'active',
        last_seen: '2026-03-09T14:32:00Z', mac_address: 'AA:BB:CC:01:01:01', ip_address: '192.168.1.101',
        behavioral_score: 18, policy_score: 30, drift_score: 25, threat_score: 15,
        firmware_version: '5.7.1', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:32:00Z'
    },
    {
        id: 'DEV-002', name: 'Smart Thermostat – Floor 2', class: 'HVAC', vendor: 'Nest',
        trust_score: 87, risk_level: 'trusted', status: 'active',
        last_seen: '2026-03-09T14:30:00Z', mac_address: 'AA:BB:CC:02:02:02', ip_address: '192.168.1.102',
        behavioral_score: 90, policy_score: 85, drift_score: 88, threat_score: 82,
        firmware_version: '3.2.0', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:30:00Z'
    },
    {
        id: 'DEV-003', name: 'Door Lock – Server Room', class: 'Access Control', vendor: 'August',
        trust_score: 45, risk_level: 'medium', status: 'active',
        last_seen: '2026-03-09T14:28:00Z', mac_address: 'AA:BB:CC:03:03:03', ip_address: '192.168.1.103',
        behavioral_score: 50, policy_score: 40, drift_score: 48, threat_score: 42,
        firmware_version: '2.1.3', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:28:00Z'
    },
    {
        id: 'DEV-004', name: 'Industrial PLC – Line A', class: 'OT/ICS', vendor: 'Siemens',
        trust_score: 31, risk_level: 'high', status: 'active',
        last_seen: '2026-03-09T14:25:00Z', mac_address: 'AA:BB:CC:04:04:04', ip_address: '192.168.1.104',
        behavioral_score: 28, policy_score: 35, drift_score: 30, threat_score: 32,
        firmware_version: '1.5.0', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:25:00Z'
    },
    {
        id: 'DEV-005', name: 'Patient Monitor – ICU', class: 'Medical', vendor: 'Philips',
        trust_score: 15, risk_level: 'critical', status: 'active',
        last_seen: '2026-03-09T14:20:00Z', mac_address: 'AA:BB:CC:05:05:05', ip_address: '192.168.1.105',
        behavioral_score: 12, policy_score: 18, drift_score: 14, threat_score: 10,
        firmware_version: '4.0.1', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:20:00Z'
    },
    {
        id: 'DEV-006', name: 'Smart Light – Conference Room', class: 'Lighting', vendor: 'Philips Hue',
        trust_score: 92, risk_level: 'trusted', status: 'active',
        last_seen: '2026-03-09T14:35:00Z', mac_address: 'AA:BB:CC:06:06:06', ip_address: '192.168.1.106',
        behavioral_score: 95, policy_score: 90, drift_score: 93, threat_score: 88,
        firmware_version: '2.8.0', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:35:00Z'
    },
    {
        id: 'DEV-007', name: 'CCTV Camera – Parking', class: 'Surveillance', vendor: 'Dahua',
        trust_score: 56, risk_level: 'medium', status: 'active',
        last_seen: '2026-03-09T14:18:00Z', mac_address: 'AA:BB:CC:07:07:07', ip_address: '192.168.1.107',
        behavioral_score: 60, policy_score: 52, drift_score: 55, threat_score: 58,
        firmware_version: '3.1.2', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:18:00Z'
    },
    {
        id: 'DEV-008', name: 'Smart Lock – Main Entrance', class: 'Access Control', vendor: 'Yale',
        trust_score: 78, risk_level: 'low', status: 'active',
        last_seen: '2026-03-09T14:33:00Z', mac_address: 'AA:BB:CC:08:08:08', ip_address: '192.168.1.108',
        behavioral_score: 80, policy_score: 75, drift_score: 79, threat_score: 76,
        firmware_version: '1.9.0', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:33:00Z'
    },
    {
        id: 'DEV-009', name: 'Temperature Sensor – Lab', class: 'Environmental', vendor: 'Sensirion',
        trust_score: 71, risk_level: 'low', status: 'active',
        last_seen: '2026-03-09T14:31:00Z', mac_address: 'AA:BB:CC:09:09:09', ip_address: '192.168.1.109',
        behavioral_score: 74, policy_score: 68, drift_score: 72, threat_score: 70,
        firmware_version: '1.2.0', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:31:00Z'
    },
    {
        id: 'DEV-010', name: 'Network Switch – Floor 1', class: 'Networking', vendor: 'Cisco',
        trust_score: 38, risk_level: 'high', status: 'active',
        last_seen: '2026-03-09T14:29:00Z', mac_address: 'AA:BB:CC:10:10:10', ip_address: '192.168.1.110',
        behavioral_score: 35, policy_score: 40, drift_score: 38, threat_score: 36,
        firmware_version: '16.12.4', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:29:00Z'
    },
    {
        id: 'DEV-011', name: 'Wireless AP – Cafeteria', class: 'Networking', vendor: 'Ubiquiti',
        trust_score: 85, risk_level: 'trusted', status: 'active',
        last_seen: '2026-03-09T14:34:00Z', mac_address: 'AA:BB:CC:11:11:11', ip_address: '192.168.1.111',
        behavioral_score: 88, policy_score: 82, drift_score: 86, threat_score: 84,
        firmware_version: '6.5.0', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:34:00Z'
    },
    {
        id: 'DEV-012', name: 'HVAC Controller – Basement', class: 'HVAC', vendor: 'Honeywell',
        trust_score: 62, risk_level: 'medium', status: 'maintenance',
        last_seen: '2026-03-09T13:00:00Z', mac_address: 'AA:BB:CC:12:12:12', ip_address: '192.168.1.112',
        behavioral_score: 65, policy_score: 58, drift_score: 63, threat_score: 60,
        firmware_version: '2.3.1', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T13:00:00Z'
    },
];

// ============================================================
// EVIDENCE
// ============================================================

export const evidence: EvidenceRow[] = [
    {
        id: 'EV-001', device_id: 'DEV-001', type: 'Unusual Outbound Traffic',
        severity: 'critical', timestamp: '2026-03-09T14:15:00Z',
        details: 'Device initiated 47 outbound connections to 12 unique external IPs in 3 minutes. Normal baseline: 2-3 connections per hour.',
        created_at: '2026-03-09T14:15:00Z'
    },
    {
        id: 'EV-002', device_id: 'DEV-001', type: 'Firmware Drift',
        severity: 'high', timestamp: '2026-03-09T13:45:00Z',
        details: 'Firmware hash mismatch detected. Current hash does not match the vendor-approved firmware version 5.7.1.',
        created_at: '2026-03-09T13:45:00Z'
    },
    {
        id: 'EV-003', device_id: 'DEV-001', type: 'Port Scan Detected',
        severity: 'critical', timestamp: '2026-03-09T14:20:00Z',
        details: 'Sequential port scanning detected targeting internal subnet 192.168.1.0/24. Ports 22, 23, 80, 443, 8080 probed on 8 hosts.',
        created_at: '2026-03-09T14:20:00Z'
    },
    {
        id: 'EV-004', device_id: 'DEV-003', type: 'Failed Authentication Attempts',
        severity: 'high', timestamp: '2026-03-09T12:30:00Z',
        details: '15 failed authentication attempts from IP 192.168.1.104 within 2 minutes. Possible brute force attack.',
        created_at: '2026-03-09T12:30:00Z'
    },
    {
        id: 'EV-005', device_id: 'DEV-004', type: 'Protocol Violation',
        severity: 'high', timestamp: '2026-03-09T11:00:00Z',
        details: 'Modbus TCP communication detected on non-standard port 8502. Expected port 502.',
        created_at: '2026-03-09T11:00:00Z'
    },
    {
        id: 'EV-006', device_id: 'DEV-004', type: 'Unusual DNS Queries',
        severity: 'medium', timestamp: '2026-03-09T10:30:00Z',
        details: 'Device queried 23 unique DNS domains in 10 minutes. Historical baseline: 1-2 domains per hour.',
        created_at: '2026-03-09T10:30:00Z'
    },
    {
        id: 'EV-007', device_id: 'DEV-005', type: 'Data Exfiltration Attempt',
        severity: 'critical', timestamp: '2026-03-09T14:10:00Z',
        details: 'Large data transfer (2.4GB) to external IP 185.220.101.34 (known Tor exit node). Normal upload: <50MB/day.',
        created_at: '2026-03-09T14:10:00Z'
    },
    {
        id: 'EV-008', device_id: 'DEV-005', type: 'Beaconing Behavior',
        severity: 'critical', timestamp: '2026-03-09T13:55:00Z',
        details: 'Periodic HTTP POST requests every 30 seconds to suspicious C2 domain (cmd.evil-infra.net). Beaconing score: 0.94.',
        created_at: '2026-03-09T13:55:00Z'
    },
    {
        id: 'EV-009', device_id: 'DEV-010', type: 'Configuration Change',
        severity: 'high', timestamp: '2026-03-09T09:00:00Z',
        details: 'Switch configuration changed via SSH from unrecognized IP 10.0.0.55. VLAN trunk ports modified.',
        created_at: '2026-03-09T09:00:00Z'
    },
    {
        id: 'EV-010', device_id: 'DEV-010', type: 'ARP Table Anomaly',
        severity: 'medium', timestamp: '2026-03-09T09:15:00Z',
        details: 'Duplicate MAC address detected in ARP table. Possible ARP spoofing attack.',
        created_at: '2026-03-09T09:15:00Z'
    },
    {
        id: 'EV-011', device_id: 'DEV-007', type: 'Off-Hours Activity',
        severity: 'medium', timestamp: '2026-03-09T03:15:00Z',
        details: 'Camera initiated 12 outbound connections between 02:00-04:00. No scheduled maintenance during this period.',
        created_at: '2026-03-09T03:15:00Z'
    },
    {
        id: 'EV-012', device_id: 'DEV-003', type: 'Access Pattern Anomaly',
        severity: 'medium', timestamp: '2026-03-09T11:45:00Z',
        details: 'Lock/unlock frequency 3x higher than normal. 18 events in 1 hour vs baseline of 5-6.',
        created_at: '2026-03-09T11:45:00Z'
    },
];

// ============================================================
// INCIDENTS
// ============================================================

export const incidents: IncidentRow[] = [
    {
        id: 'INC-001', device_id: 'DEV-001', risk_level: 'critical', severity: 'critical',
        status: 'open', trust_score: 23, confidence: 94,
        vendor: 'Hikvision', ip_address: '192.168.1.101',
        recommended_action: 'Immediately isolate CCTV Camera – Lobby to VLAN 99. Block all outbound traffic. Initiate forensic analysis of firmware integrity.',
        narrative: 'The CCTV Camera in the lobby (DEV-001) has exhibited a rapid trust score decline from 89 to 23 over the past 6 hours. Three critical evidence items have been detected: (1) Unusual outbound traffic with 47 connections to 12 unique external IPs, far exceeding the normal baseline of 2-3 per hour. (2) Firmware hash mismatch suggesting unauthorized firmware modification. (3) Active port scanning of the internal subnet targeting common service ports. This behavior pattern is consistent with a compromised IoT device being used as a network pivot point, similar to Mirai-variant botnet behavior.',
        assigned_to: null,
        created_at: '2026-03-09T14:22:00Z', updated_at: '2026-03-09T14:22:00Z', resolved_at: null
    },
    {
        id: 'INC-002', device_id: 'DEV-005', risk_level: 'critical', severity: 'critical',
        status: 'investigating', trust_score: 15, confidence: 97,
        vendor: 'Philips', ip_address: '192.168.1.105',
        recommended_action: 'Immediately isolate Patient Monitor – ICU. Contact medical device team for clinical impact assessment. Preserve network logs for forensic review.',
        narrative: 'The Patient Monitor in ICU (DEV-005) has dropped to a critical trust score of 15. Two critical indicators have been identified: (1) A 2.4GB data transfer to a known Tor exit node (185.220.101.34), vastly exceeding normal daily upload of <50MB. (2) Periodic HTTP POST beaconing every 30 seconds to a suspected C2 domain (cmd.evil-infra.net) with a beaconing score of 0.94. Given the medical context, immediate isolation is recommended with parallel clinical assessment to ensure patient safety.',
        assigned_to: null,
        created_at: '2026-03-09T14:12:00Z', updated_at: '2026-03-09T14:15:00Z', resolved_at: null
    },
    {
        id: 'INC-003', device_id: 'DEV-004', risk_level: 'high', severity: 'high',
        status: 'open', trust_score: 31, confidence: 82,
        vendor: 'Siemens', ip_address: '192.168.1.104',
        recommended_action: 'Move Industrial PLC to monitored VLAN. Enable enhanced Modbus logging. Schedule firmware audit within 24 hours.',
        narrative: 'The Industrial PLC on Line A (DEV-004) shows concerning behavior with a trust score of 31. Two notable events: (1) Modbus TCP communication detected on non-standard port 8502 instead of expected port 502, indicating possible protocol manipulation. (2) DNS query volume has spiked to 23 unique domains in 10 minutes versus a baseline of 1-2 per hour. While not definitively malicious, this OT device requires immediate attention given the potential for industrial process disruption.',
        assigned_to: null,
        created_at: '2026-03-09T11:05:00Z', updated_at: '2026-03-09T11:05:00Z', resolved_at: null
    },
    {
        id: 'INC-004', device_id: 'DEV-010', risk_level: 'high', severity: 'high',
        status: 'open', trust_score: 38, confidence: 78,
        vendor: 'Cisco', ip_address: '192.168.1.110',
        recommended_action: 'Review configuration changes. Block IP 10.0.0.55. Revert VLAN trunk modifications. Enable enhanced logging.',
        narrative: 'The Network Switch on Floor 1 (DEV-010) experienced unauthorized configuration changes. An SSH session from unrecognized IP 10.0.0.55 modified VLAN trunk port settings. Additionally, a potential ARP spoofing attack has been detected with duplicate MAC addresses in the ARP table. Network infrastructure compromise can enable broader lateral movement.',
        assigned_to: null,
        created_at: '2026-03-09T09:20:00Z', updated_at: '2026-03-09T09:20:00Z', resolved_at: null
    },
    {
        id: 'INC-005', device_id: 'DEV-003', risk_level: 'medium', severity: 'medium',
        status: 'resolved', trust_score: 45, confidence: 65,
        vendor: 'August', ip_address: '192.168.1.103',
        recommended_action: 'Monitor access patterns. Review authentication logs for failed attempts. Consider enforcing rate limiting on the door lock API.',
        narrative: 'The Door Lock on the Server Room (DEV-003) triggered multiple alerts: 15 failed authentication attempts from DEV-004 suggest a brute force attempt, and access frequency is 3x higher than normal. Investigation revealed this may be related to a malfunctioning badge reader, but the brute force origin from DEV-004 requires further investigation.',
        assigned_to: null,
        created_at: '2026-03-08T15:00:00Z', updated_at: '2026-03-09T10:00:00Z', resolved_at: '2026-03-09T10:00:00Z'
    },
    {
        id: 'INC-006', device_id: 'DEV-007', risk_level: 'medium', severity: 'medium',
        status: 'closed', trust_score: 56, confidence: 58,
        vendor: 'Dahua', ip_address: '192.168.1.107',
        recommended_action: 'Review off-hours activity logs. Configure alert suppression for scheduled maintenance windows.',
        narrative: 'The Parking CCTV Camera (DEV-007) showed off-hours network activity with 12 outbound connections between 02:00-04:00. Investigation confirmed this was caused by an automatic firmware update process by the vendor. Trust score partially recovered after baseline update.',
        assigned_to: null,
        created_at: '2026-03-07T08:00:00Z', updated_at: '2026-03-08T12:00:00Z', resolved_at: '2026-03-08T12:00:00Z'
    },
];

// ============================================================
// INCIDENT EVIDENCE (evidence descriptions per incident)
// ============================================================

export const incidentEvidence: Record<string, string[]> = {
    'INC-001': [
        'Outbound connection burst: 47 connections to 12 IPs in 3 minutes',
        'Firmware hash mismatch: SHA-256 does not match vendor database',
        'Sequential port scan: Ports 22, 23, 80, 443, 8080 on 8 internal hosts',
    ],
    'INC-002': [
        'Data exfiltration: 2.4GB transfer to Tor exit node 185.220.101.34',
        'C2 beaconing: HTTP POST every 30s to cmd.evil-infra.net (score: 0.94)',
    ],
    'INC-003': [
        'Protocol violation: Modbus TCP on port 8502 (expected 502)',
        'DNS anomaly: 23 unique domains in 10 minutes (baseline: 1-2/hour)',
    ],
    'INC-004': [
        'Unauthorized SSH: Configuration changed from IP 10.0.0.55',
        'ARP anomaly: Duplicate MAC address in ARP table',
        'VLAN modification: Trunk port settings altered',
    ],
    'INC-005': [
        'Brute force: 15 failed auth attempts from 192.168.1.104',
        'Access anomaly: 18 lock/unlock events in 1 hour (baseline: 5-6)',
    ],
    'INC-006': [
        'Off-hours activity: 12 outbound connections between 02:00-04:00',
    ],
};

// ============================================================
// INCIDENT TIMELINE
// ============================================================

export const incidentTimelines: Record<string, Array<{ time: string; event: string }>> = {
    'INC-001': [
        { time: '08:15', event: 'Device baseline established — trust score 89' },
        { time: '10:30', event: 'First anomalous outbound connection detected' },
        { time: '12:45', event: 'Firmware hash mismatch flagged by integrity check' },
        { time: '14:15', event: 'Connection burst: 47 connections in 3 minutes' },
        { time: '14:18', event: 'Port scan activity detected on internal subnet' },
        { time: '14:22', event: 'Trust score drops to 23 — Critical incident created' },
    ],
    'INC-002': [
        { time: '10:00', event: 'Baseline behavior normal — trust score 82' },
        { time: '13:55', event: 'Beaconing pattern detected: HTTP POST every 30s' },
        { time: '14:05', event: 'Large data transfer initiated to external IP' },
        { time: '14:10', event: 'Transfer destination identified as Tor exit node' },
        { time: '14:12', event: 'Trust score drops to 15 — Critical incident created' },
    ],
    'INC-003': [
        { time: '09:00', event: 'PLC operating normally on standard Modbus port 502' },
        { time: '10:30', event: 'DNS query burst: 23 unique domains in 10 minutes' },
        { time: '11:00', event: 'Modbus traffic detected on non-standard port 8502' },
        { time: '11:05', event: 'Trust score drops to 31 — High incident created' },
    ],
    'INC-004': [
        { time: '08:45', event: 'Switch operating with standard configuration' },
        { time: '09:00', event: 'SSH session from unrecognized IP 10.0.0.55' },
        { time: '09:05', event: 'VLAN trunk port configuration modified' },
        { time: '09:15', event: 'ARP table duplicate MAC detected' },
        { time: '09:20', event: 'Trust score drops to 38 — High incident created' },
    ],
    'INC-005': [
        { time: '12:00', event: 'Door lock operating normally' },
        { time: '12:30', event: '15 failed authentication attempts detected' },
        { time: '11:45', event: 'Access frequency spike: 3x normal rate' },
        { time: '15:00', event: 'Incident created — medium severity' },
        { time: '10:00', event: 'Root cause: malfunctioning badge reader — resolved' },
    ],
    'INC-006': [
        { time: '02:00', event: 'Camera begins off-hours outbound connections' },
        { time: '03:15', event: '12 connections logged — alert triggered' },
        { time: '04:00', event: 'Activity ceases — firmware update complete' },
        { time: '08:00', event: 'Confirmed vendor firmware update — incident closed' },
    ],
};

// ============================================================
// INCIDENT ADJACENT DEVICES
// ============================================================

export const incidentAdjacentDevices: Record<string, string[]> = {
    'INC-001': ['DEV-003', 'DEV-012'],
    'INC-002': ['DEV-001'],
    'INC-003': ['DEV-003', 'DEV-010'],
    'INC-004': ['DEV-004', 'DEV-012'],
    'INC-005': ['DEV-004'],
    'INC-006': [],
};

// ============================================================
// ALERTS
// ============================================================

export const alerts: AlertRow[] = [
    {
        id: 'ALT-001', type: 'trust_update', device_id: 'DEV-001',
        message: 'Trust score dropped from 89 to 23 (-66 points)', timestamp: '2026-03-09T14:22:00Z',
        severity: 'critical', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T14:22:00Z'
    },
    {
        id: 'ALT-002', type: 'new_incident', device_id: 'DEV-001',
        message: 'New critical incident INC-001 created for CCTV Camera – Lobby', timestamp: '2026-03-09T14:22:00Z',
        severity: 'critical', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T14:22:00Z'
    },
    {
        id: 'ALT-003', type: 'policy_violation', device_id: 'DEV-001',
        message: 'Port scanning activity violates network security policy', timestamp: '2026-03-09T14:20:00Z',
        severity: 'critical', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T14:20:00Z'
    },
    {
        id: 'ALT-004', type: 'trust_update', device_id: 'DEV-005',
        message: 'Trust score dropped from 82 to 15 (-67 points)', timestamp: '2026-03-09T14:12:00Z',
        severity: 'critical', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T14:12:00Z'
    },
    {
        id: 'ALT-005', type: 'new_incident', device_id: 'DEV-005',
        message: 'New critical incident INC-002 created for Patient Monitor – ICU', timestamp: '2026-03-09T14:12:00Z',
        severity: 'critical', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T14:12:00Z'
    },
    {
        id: 'ALT-006', type: 'policy_violation', device_id: 'DEV-004',
        message: 'Modbus communication on non-standard port 8502', timestamp: '2026-03-09T11:00:00Z',
        severity: 'warning', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T11:00:00Z'
    },
    {
        id: 'ALT-007', type: 'new_incident', device_id: 'DEV-004',
        message: 'New high incident INC-003 created for Industrial PLC – Line A', timestamp: '2026-03-09T11:05:00Z',
        severity: 'warning', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T11:05:00Z'
    },
    {
        id: 'ALT-008', type: 'status_change', device_id: 'DEV-010',
        message: 'Network Switch configuration changed from unrecognized IP', timestamp: '2026-03-09T09:00:00Z',
        severity: 'warning', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T09:00:00Z'
    },
    {
        id: 'ALT-009', type: 'graph_anomaly', device_id: 'DEV-004',
        message: 'New communication edge: DEV-004 → DEV-012 (lateral movement)', timestamp: '2026-03-09T10:45:00Z',
        severity: 'warning', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T10:45:00Z'
    },
    {
        id: 'ALT-010', type: 'graph_anomaly', device_id: 'DEV-005',
        message: 'New communication edge: DEV-005 → DEV-010 (suspicious)', timestamp: '2026-03-09T13:50:00Z',
        severity: 'critical', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T13:50:00Z'
    },
    {
        id: 'ALT-011', type: 'trust_update', device_id: 'DEV-003',
        message: 'Trust score decreased from 72 to 45 (-27 points)', timestamp: '2026-03-09T12:30:00Z',
        severity: 'warning', is_read: true, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T12:30:00Z'
    },
    {
        id: 'ALT-012', type: 'status_change', device_id: 'DEV-012',
        message: 'Device moved to maintenance mode', timestamp: '2026-03-09T13:00:00Z',
        severity: 'info', is_read: true, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T13:00:00Z'
    },
    {
        id: 'ALT-013', type: 'trust_update', device_id: 'DEV-010',
        message: 'Trust score dropped from 65 to 38 (-27 points)', timestamp: '2026-03-09T09:20:00Z',
        severity: 'warning', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T09:20:00Z'
    },
    {
        id: 'ALT-014', type: 'trust_update', device_id: 'DEV-007',
        message: 'Trust score recovered from 42 to 56 (+14 points)', timestamp: '2026-03-09T08:00:00Z',
        severity: 'info', is_read: true, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T08:00:00Z'
    },
    {
        id: 'ALT-015', type: 'policy_violation', device_id: 'DEV-005',
        message: 'Data transfer to known Tor exit node violates security policy', timestamp: '2026-03-09T14:10:00Z',
        severity: 'critical', is_read: false, acknowledged_by: null, acknowledged_at: null, created_at: '2026-03-09T14:10:00Z'
    },
];

// ============================================================
// NETWORK TOPOLOGY
// ============================================================

export const networkNodes: NetworkNode[] = [
    { id: 'GATEWAY', node_type: 'gateway', position_x: 400, position_y: 260, trust_score: 100, risk_level: 'trusted', created_at: '2026-01-15T08:00:00Z', updated_at: '2026-03-09T14:00:00Z' },
    ...devices.map((d, i) => {
        const positions = [
            { x: 200, y: 80 }, { x: 350, y: 50 }, { x: 500, y: 80 }, { x: 600, y: 150 },
            { x: 650, y: 260 }, { x: 600, y: 370 }, { x: 500, y: 440 }, { x: 350, y: 470 },
            { x: 200, y: 440 }, { x: 100, y: 370 }, { x: 50, y: 260 }, { x: 100, y: 150 },
        ];
        const pos = positions[i] || { x: 400, y: 260 };
        return {
            id: d.id,
            node_type: 'device' as const,
            position_x: pos.x,
            position_y: pos.y,
            trust_score: d.trust_score,
            risk_level: d.risk_level,
            created_at: d.created_at,
            updated_at: d.updated_at,
        };
    }),
];

export const networkEdges: NetworkEdge[] = [
    // Gateway connections to all devices
    ...devices.map((d, i) => ({
        id: `edge-gw-${i + 1}`,
        source_id: 'GATEWAY',
        target_id: d.id,
        edge_type: 'normal' as const,
        is_suspicious: false,
        suspicious_label: null,
        created_at: '2026-01-15T08:00:00Z',
        updated_at: '2026-03-09T14:00:00Z',
    })),
    // Suspicious lateral movement edges
    {
        id: 'edge-sus-1',
        source_id: 'DEV-004', target_id: 'DEV-012',
        edge_type: 'normal' as const, is_suspicious: true, suspicious_label: 'Lateral Movement',
        created_at: '2026-03-09T10:45:00Z', updated_at: '2026-03-09T10:45:00Z',
    },
    {
        id: 'edge-sus-2',
        source_id: 'DEV-005', target_id: 'DEV-010',
        edge_type: 'normal' as const, is_suspicious: true, suspicious_label: 'Suspicious',
        created_at: '2026-03-09T13:50:00Z', updated_at: '2026-03-09T13:50:00Z',
    },
];

// ============================================================
// TRUST HISTORY (30-day mock data per device)
// ============================================================

function generateTrustHistory(deviceId: string, currentScore: number): DeviceTrustHistory[] {
    const history: DeviceTrustHistory[] = [];
    const now = new Date('2026-03-09T14:00:00Z');
    for (let i = 29; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const variation = Math.floor(Math.random() * 20) - 10;
        const score = Math.max(0, Math.min(100, currentScore + variation + Math.floor(i * 0.5)));
        history.push({
            id: `hist-${deviceId}-${i}`,
            device_id: deviceId,
            trust_score: score,
            risk_level: score >= 85 ? 'trusted' : score >= 65 ? 'low' : score >= 40 ? 'medium' : score >= 20 ? 'high' : 'critical',
            behavioral_score: null,
            policy_score: null,
            drift_score: null,
            threat_score: null,
            recorded_at: date.toISOString(),
        });
    }
    return history;
}

export const trustHistories: Record<string, DeviceTrustHistory[]> = Object.fromEntries(
    devices.map(d => [d.id, generateTrustHistory(d.id, d.trust_score)])
);

// ============================================================
// ANALYST NOTES
// ============================================================

export const analystNotes: AnalystNote[] = [
    {
        id: 'note-001', incident_id: 'INC-001', user_id: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
        note_text: 'Initial triage: Confirmed outbound connections to known botnet C2 infrastructure. Escalating to incident response team.',
        created_at: '2026-03-09T14:30:00Z'
    },
    {
        id: 'note-002', incident_id: 'INC-002', user_id: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
        note_text: 'Contacted medical device team. Patient safety assessment underway. Network isolation implemented without impacting clinical monitoring.',
        created_at: '2026-03-09T14:20:00Z'
    },
];

// ============================================================
// SYSTEM SETTINGS
// ============================================================

export const systemSettings: SystemSetting[] = [
    { id: 'set-001', setting_key: 'maintenance_mode', setting_value: 'false', setting_type: 'boolean', description: 'Enable system-wide maintenance mode', updated_by: null, updated_at: '2026-03-09T08:00:00Z' },
    { id: 'set-002', setting_key: 'maintenance_duration', setting_value: '4h', setting_type: 'string', description: 'Default maintenance duration', updated_by: null, updated_at: '2026-03-09T08:00:00Z' },
    { id: 'set-003', setting_key: 'alert_retention_days', setting_value: '90', setting_type: 'number', description: 'Number of days to retain alerts', updated_by: null, updated_at: '2026-03-09T08:00:00Z' },
    { id: 'set-004', setting_key: 'data_retention_days', setting_value: '365', setting_type: 'number', description: 'Number of days to retain historical data', updated_by: null, updated_at: '2026-03-09T08:00:00Z' },
    { id: 'set-005', setting_key: 'two_factor_enabled', setting_value: 'false', setting_type: 'boolean', description: 'Require two-factor authentication', updated_by: null, updated_at: '2026-03-09T08:00:00Z' },
    { id: 'set-006', setting_key: 'api_key', setting_value: 'sk-sentinel-prod-xxxxxxxxxxxx', setting_type: 'string', description: 'API key for external integrations', updated_by: null, updated_at: '2026-03-09T08:00:00Z' },
];

// ============================================================
// DASHBOARD STATS
// ============================================================

export function computeDashboardStats(): DashboardStatsView {
    return {
        total_devices: devices.length,
        trusted_devices: devices.filter(d => d.risk_level === 'trusted').length,
        high_risk_devices: devices.filter(d => d.risk_level === 'high' || d.risk_level === 'critical').length,
        active_incidents: incidents.filter(i => i.status === 'open' || i.status === 'investigating').length,
        avg_trust_score: Math.round(devices.reduce((sum, d) => sum + d.trust_score, 0) / devices.length),
        unread_alerts: alerts.filter(a => !a.is_read).length,
    };
}

// ============================================================
// DEFAULT USER
// ============================================================

export const defaultUser = {
    id: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
    email: 'analyst@iot-sentinel.io',
    full_name: 'Security Analyst',
    role: 'admin' as const,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-03-09T14:00:00Z',
    last_login: '2026-03-09T08:00:00Z',
    is_active: true,
    password_hash: '$2a$10$93CmE6V07UoWD2E7.9JGo.mSbWJEDAJ9Wux7H0kYWXHXB.3MdOfKi', // password: "sentinel2026"
};
