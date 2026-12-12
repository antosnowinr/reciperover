import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function requireAuth(req, res, next) {
    try {

        //"Bearer abc123".split(' ')
        // ["Bearer", "abc123"]
        const token = req.headers.authorization?.split(' ')[1];
        if (!token)
            return res.status(401).json({ error: 'Please log in.' });
        const decoded = jwt.verify(token, 'secret', { algorithms: ['HS256'] });
        const user = await User.findById(decoded.sub);
        if (!user)
            return res.status(401).json({ error: 'Account no longer exists.' });
        req.user = user;
        next();
    } catch (e) {
        return res.status(401).json({ error: 'Session expired or invalid. Please log in again.' })
    }
}
export function requireAdmin(req, res, next) {
    if (req.user?.role !== 'admin')
        return res.status(403).json({ error: 'Admin access required.' });
    next()
}
