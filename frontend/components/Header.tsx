import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../src/AuthContext'
export default function Header() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate('/login')
    }

    return <header className="site-header">
        <nav className="nav container">
            <div className="brand">
                <span>Little Kitchen</span>
            </div>
            <div className="links">
                <NavLink to="/suggested-recipes">
                    AI Suggestions
                </NavLink>
                {user?.role === 'admin' &&
                    <div>
                        <NavLink to="/recipes">My Recipes | </NavLink>
                        <NavLink to="/add-recipe">Add Recipe</NavLink>
                    </div>
                }
                <button className="btn secondary" onClick={handleLogout}>Logout</button>


            </div>

        </nav>
    </header>
}
