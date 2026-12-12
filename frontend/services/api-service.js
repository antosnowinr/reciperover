import axios from 'axios'

export const api = axios.create({
    baseURL: 'http://localhost:3000',
    headers: {
        'Content-Type': 'application/json'
    }
})

api.interceptors.request.use(config=>{
    const token = sessionStorage.getItem("kitchen_token")
    if(token) config.headers.Authorization = `Bearer ${token}`
    return config
})

api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            sessionStorage.removeItem('kitchen_token');
            sessionStorage.removeItem('kitchen_user');

            if (
                window.location.pathname !== '/login' &&
                window.location.pathname !== '/register'
            ) {
                window.location.replace('/login');
            }
        }

        return Promise.reject(error);
    }
);

export async function getRecipes() {
    const response = await api.get('/recipes')
    return response.data
}

export async function addRecipe(recipe) {
    const reponse = await api.post('/recipes', recipe)
    return reponse
}

export async function getSuggestedRecipes(ingredients, preferences) {
    const response = await api.post('/suggest', { ingredients, preferences })
    return response.data
}