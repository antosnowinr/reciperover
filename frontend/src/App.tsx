
import { Navigate, Routes, Route, Outlet } from 'react-router';
import { useAuth } from './AuthContext';

import Recipes from '../components/Recipes';
import AddRecipe from '../components/AddRecipe';
import AuthComponent from '../components/AuthComponent';
import SuggestedRecipes from '../components/SuggestedRecipes';
import Header from '../components/Header';
import './style.css';

function Protected({ admin = false }) {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (admin && user.role !== 'admin') {
        return <Navigate to="/suggested-recipes" replace />;
    }

    return <Outlet />;
}

function App() {
    const { user } = useAuth();

    return (
        <div className="container">

            {user && <Header />}

            <Routes>
                <Route
                    path="/"
                    element={<Navigate to={
                        user ? '/suggested-recipes' : '/login'
                    } replace />}
                />

                <Route
                    path="/login"
                    element={<AuthComponent mode="login" />}
                />
                <Route
                    path="/register"
                    element={<AuthComponent mode="register" />}
                />

                <Route element={<Protected />}>
                    <Route
                        path="/suggested-recipes"
                        element={<SuggestedRecipes />}
                    />
                </Route>

                <Route element={<Protected admin />}>
                    <Route path="/recipes" element={<Recipes />} />
                    <Route path="/add-recipe" element={<AddRecipe />} />
                </Route>

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>

        </div>
    );
}

export default App;
