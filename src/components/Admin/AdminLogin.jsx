import React, {useState} from 'react';
import styles from './AdminLogin.module.css';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin(){
  const navigate = useNavigate();
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login');
  const [message, setMessage] = useState('');

  const genCaptcha = () => {
    const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c=''; for(let i=0;i<6;i++) c+=chars.charAt(Math.floor(Math.random()*chars.length)); return c;
  }
  const [captchaCode] = useState(genCaptcha());
  const [captchaInput, setCaptchaInput] = useState('');

  const submit = (e) => { e.preventDefault(); setMessage(''); if(!/^ADMIN\w{1,}$/.test(adminId)){ setMessage('Admin ID should start with ADMIN'); return } if(captchaInput !== captchaCode){ setMessage('Captcha wrong'); return };
    const raw = localStorage.getItem('adminCredentials') || '{}';
    const creds = JSON.parse(raw);
    if(mode === 'signup'){
      if(creds[adminId]){ setMessage('Account exists - login instead'); return }
      if(!password || password.length < 4){ setMessage('Password >= 4 chars'); return }
      creds[adminId] = { password };
      localStorage.setItem('adminCredentials', JSON.stringify(creds));
      localStorage.setItem('adminId', adminId);
      navigate('/admin-dashboard');
      return;
    }
    if(creds[adminId]){
      if(creds[adminId].password === password){ localStorage.setItem('adminId', adminId); navigate('/admin-dashboard'); return }
      setMessage('Incorrect password'); return;
    }
    setMessage('No account found. Sign up first.');
  }

  return (
    <div className={styles.page}>
      <form onSubmit={submit} className={styles.box}>
        <h2>Admin Login</h2>
        <input value={adminId} onChange={(e)=>setAdminId(e.target.value)} placeholder="ADMIN001" />
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" />
        <div className={styles.captchaRow}><div className={styles.captcha}>{captchaCode}</div><input value={captchaInput} onChange={(e)=>setCaptchaInput(e.target.value)} placeholder="Enter Captcha"/></div>
        <div className={styles.row}><button type="submit" className={styles.primary}>{mode==='login'?'Login':'Sign Up'}</button><button type="button" className={styles.secondary} onClick={()=>{setMode(mode==='login'?'signup':'login'); setMessage('')}}>{mode==='login'?'Switch to Sign Up':'Back to Login'}</button></div>
        {message && <div className={styles.msg}>{message}</div>}
        <div className={styles.small}>Demo-only admin flow: credentials stored in browser for now.</div>
      </form>
    </div>
  )
}
