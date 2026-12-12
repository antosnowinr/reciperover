import { createContext, useContext, useState } from 'react'

const context = createContext<any | null>(null);
import { api } from '../services/api-service'
export function AuthProvider({children}) {
    const [user, setUser] = useState<any>(()=>{
        const saved = sessionStorage.getItem('kitchen_user');
        return saved? JSON.parse(saved): null
    })
    const save = (data => {
        sessionStorage.setItem('kitchen_token', data.token)
        sessionStorage.setItem('kitchen_user', JSON.stringify(data.user))
        setUser(data.user)
    })

    const login = async (email, password) => {
        const response = await api.post('/login', { email, password })
        save(response.data)
    }
    const register = async (name, email, password) => {
        const response = await api.post('/register', { name, email, password })
        save(response.data)
    }
    const logout = ()=>{
        sessionStorage.removeItem('kitchen_token')
        sessionStorage.removeItem('kitchen_user')
        setUser(null)

    }
    return <context.Provider value={{ user, login, register, logout }}>{children}</context.Provider>
}

export function useAuth() {
    return useContext(context)
}