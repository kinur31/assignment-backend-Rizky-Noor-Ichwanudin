import { Request, Response, NextFunction } from 'express';

// Extend Express Request interface to include 'user'
declare global {
    namespace Express {
        interface Request {
            user?: {
                role?: string;
                [key: string]: any;
            };
        }
    }
}

export const checkRole = (roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const userRole = req.user?.role;

        if(!userRole) {
            return res.status(403).json({message: 'Access denied. No role found.'});
        }

        if(!roles.includes(userRole)) {
            return res.status(403).json({ message: 'Access denied. Insufficient permissions.' })
        }
    }
}