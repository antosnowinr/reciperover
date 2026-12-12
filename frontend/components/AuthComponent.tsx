import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../src/AuthContext';
export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
    const { login, register } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const isRegister = mode === 'register';
    async function submit(e: any) {
        e.preventDefault(); setError('');
        if (isRegister && name.trim().length < 2)
            return setError('Name must be at least 2 characters.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            return setError('Enter a valid email.');
        if (isRegister && (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)))
            return setError('Password needs 8+ characters, uppercase, lowercase and a number.');
        if (isRegister && password !== confirm)
            return setError('Passwords do not match.');
        setBusy(true);
        try {
            if (isRegister)
                await register(name, email, password);
            else await login(email, password);
            navigate('/suggested-recipes', { replace: true })
        } catch (err: any) {
            setError(err.response?.data?.error || 'Unable to connect. Try again.')
        } finally {
            setBusy(false)
        }
    }
    return <div className="auth-screen">
        <div className="auth-panel">
            <div className="auth-art">
                <span className="art-emoji">🍋</span>
                <h1>A little joy in every dish.</h1>
                <p>Save your favorite family recipes and discover what to cook with what you already have.</p>
                <div className="art-note">Fresh ideas · Familiar flavors · Made with love</div>
            </div>
            <section className="auth-form">
                <div className="eyebrow">WELCOME TO LITTLE KITCHEN</div>
                <h2>{isRegister ? 'Create your account' : 'Welcome back!'}</h2>
                <p className="muted">{isRegister ? 'Start collecting your favorite recipes.' : 'Your cozy cooking corner is waiting.'}</p>
                <form onSubmit={submit}>
                    {isRegister &&
                        <label>Your name
                            <input required minLength={2} value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
                        </label>
                    }
                    <label>Email address
                        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
                    </label>
                    <label>Password
                        <input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" />
                    </label>
                    {isRegister &&
                        <label>Confirm password<input required type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat password" />
                        </label>
                    }
                    {error && <div className="error" role="alert">{error}</div>}
                    <button className="btn primary full" disabled={busy}>{busy ? 'Just a moment…' : isRegister ? 'Create account' : 'Log in'} →</button>
                </form>
                <p className="auth-switch">
                    {isRegister ? 'Already have an account?' : 'New to the kitchen?'}
                    <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}
                    </Link>
                </p>
            </section>
        </div>
    </div>
}
