'use client'
import { Toaster } from 'react-hot-toast'

export default function ToastProvider() {
    return (
        <Toaster
            position="top-center"
            toastOptions={{
                duration: 4000,
                style: {
                    background: '#1a1a1a',
                    color: '#fff',
                    borderRadius: '12px',
                    padding: '14px 20px',
                    fontSize: '15px',
                    fontWeight: '500',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                },
                success: {
                    iconTheme: {
                        primary: '#22c55e',
                        secondary: '#fff',
                    },
                },
                error: {
                    iconTheme: {
                        primary: '#F41F11',
                        secondary: '#fff',
                    },
                },
            }}
        />
    )
}
