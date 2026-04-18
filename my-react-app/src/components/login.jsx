import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    // Se l'utente è già loggato, rimandalo subito all'admin senza chiedergli i dati
    useEffect(() => {
        if (localStorage.getItem('isAdmin') === 'true') {
            navigate('/admin');
        }
    }, [navigate]);

    const handleLogin = (e) => {
        e.preventDefault();

        // TEST LOCALE: Queste saranno le tue credenziali temporanee
        const ADMIN_EMAIL = "admin@test.it";
        const ADMIN_PASS = "password123";

        if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
            localStorage.setItem('isAdmin', 'true'); // Crea la "chiave" nel browser
            navigate('/admin'); // Entra nella dashboard
        } else {
            alert("Credenziali errate! Riprova.");
        }
    };

    return (
        <div style={{ 
            height: '100vh', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            backgroundColor: '#fff',
            fontFamily: 'sans-serif' 
        }}>
            <div style={{ 
                width: '100%', 
                maxWidth: '400px', 
                padding: '40px', 
                border: '3px solid #000',
                boxShadow: '10px 10px 0px #000' // Effetto ombra brutale/moderno
            }}>
                <h2 style={{ 
                    textTransform: 'uppercase', 
                    textAlign: 'center', 
                    letterSpacing: '2px',
                    marginBottom: '30px'
                }}>
                    Admin Access
                </h2>

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '5px' }}>EMAIL</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ width: '100%', padding: '12px', border: '2px solid #000', boxSizing: 'border-box' }}
                            required 
                        />
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '5px' }}>PASSWORD</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ width: '100%', padding: '12px', border: '2px solid #000', boxSizing: 'border-box' }}
                            required 
                        />
                    </div>

                    <button 
                        type="submit" 
                        style={{ 
                            width: '100%', 
                            padding: '15px', 
                            backgroundColor: '#000', 
                            color: '#fff', 
                            fontWeight: 'bold', 
                            border: 'none', 
                            cursor: 'pointer',
                            textTransform: 'uppercase'
                        }}
                    >
                        Entra nella Dashboard
                    </button>
                </form>
                
                <p style={{ textAlign: 'center', fontSize: '0.8rem', marginTop: '20px', color: '#666' }}>
                    Area riservata al personale autorizzato.
                </p>
            </div>
        </div>
    );
}