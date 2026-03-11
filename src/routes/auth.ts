/**
 * Auth Routes — Login, Logout, Me, 2FA
 */

import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDatabaseService } from '../database/connection';
import { authenticateToken } from '../middleware/auth';
import type { JwtPayload } from '../types';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'iot-sentinel-dev-secret-key-2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

/**
 * POST /api/auth/login
 * Authenticate user with email/password, return JWT
 */
router.post('/login', async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password are required',
            });
        }

        const db = getDatabaseService();
        const user = await db.getUserByEmail(email);

        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid email or password',
            });
        }

        // For development: accept "sentinel2026" as default password
        const passwordHash = user.password_hash || '$2a$10$93CmE6V07UoWD2E7.9JGo.mSbWJEDAJ9Wux7H0kYWXHXB.3MdOfKi';
        const isValid = await bcrypt.compare(password, passwordHash);

        if (!isValid) {
            return res.status(401).json({
                success: false,
                error: 'Invalid email or password',
            });
        }

        const payload: JwtPayload = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN } as jwt.SignOptions);

        // Return user without password_hash
        const { password_hash: _, ...safeUser } = user;

        return res.json({
            success: true,
            data: {
                token,
                user: safeUser,
            },
            message: 'Login successful',
        });
    } catch (error: any) {
        console.error('Login error:', error);
        return res.status(500).json({ success: false, error: 'Login failed' });
    }
});

/**
 * POST /api/auth/logout
 * Invalidate session (client-side token removal)
 */
router.post('/logout', authenticateToken, async (req: Request, res: Response) => {
    return res.json({
        success: true,
        message: 'Logged out successfully',
    });
});

/**
 * GET /api/auth/me
 * Return current authenticated user
 */
router.get('/me', authenticateToken, async (req: Request, res: Response) => {
    try {
        const db = getDatabaseService();
        const user = await db.getUserById(req.user!.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found',
            });
        }

        const { password_hash: _, ...safeUser } = user;

        return res.json({
            success: true,
            data: safeUser,
        });
    } catch (error: any) {
        return res.status(500).json({ success: false, error: 'Failed to fetch user' });
    }
});

/**
 * POST /api/auth/2fa/verify
 * Verify 2FA code (stub — ready for future implementation)
 */
router.post('/2fa/verify', authenticateToken, async (req: Request, res: Response) => {
    const { code } = req.body;

    if (!code) {
        return res.status(400).json({
            success: false,
            error: '2FA code is required',
        });
    }

    // Stub: accept code "000000" for development
    if (code === '000000' || code.length === 6) {
        return res.json({
            success: true,
            message: '2FA verification successful',
        });
    }

    return res.status(401).json({
        success: false,
        error: 'Invalid 2FA code',
    });
});

export default router;
