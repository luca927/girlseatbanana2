import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        
        // Per ora facciamo un test locale, poi lo collegheremo a Laravel
        if (email === "admin@test.it" && password === "password123") {
            localStorage.setItem('isAdmin', 'true'); // Salviamo il "permesso"
            navigate('/admin'); // Entriamo nella dashboard
        } else {
            alert("Credenziali errate!");
        }
    };

    return (
        <div style={{ height: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif' }}>
            <form onSubmit={handleLogin} style={{ padding: '40px', border: '2px solid #000', width: '300px', backgroundColor: '#fff' }}>
                <h2 style={{ textTransform: 'uppercase', marginBottom: '20px', textAlign: 'center' }}>Admin Access</h2>
                
                <label style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>EMAIL</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '15px', border: '1px solid #000' }} required />
                
                <label style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>PASSWORD</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #000' }} required />
                
                <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#000', color: '#fff', fontWeight: 'bold', cursor: 'pointer', border: 'none' }}>LOG IN</button>
            </form>
        </div>
    );
}