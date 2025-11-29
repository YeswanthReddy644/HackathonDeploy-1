import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';

function generateCaptcha() {
  let chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let captcha = "";
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
}

function Login() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('');
  const [popup, setPopup] = useState({ show: false, message: '' });

  useEffect(() => {
    setCaptchaCode(generateCaptcha());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (captchaInput !== captchaCode) {
      alert("Captcha does not match. Try again.");
      setCaptchaCode(generateCaptcha()); // Regenerate captcha on failure
      setCaptchaInput(''); // Clear captcha input
      return;
    }

    // Student credential flow:
    // - 'login' mode: validate credentials, show failure if not found or wrong password
    // - 'signup' mode: create a new credential if the id is available and passwords match

    try {
      const raw = localStorage.getItem('studentsCredentials') || '{}';
      const creds = JSON.parse(raw);

      if (mode === 'login') {
        if (creds[userId]) {
          // Existing user: verify password
          if (creds[userId] === password) {
            localStorage.setItem('userId', userId);
            navigate('/dashboard');
          } else {
            setPopup({ show: true, message: 'Login failed: incorrect password' });
            setCaptchaCode(generateCaptcha());
            setCaptchaInput('');
            setPassword('');
            setTimeout(() => setPopup({ show: false, message: '' }), 3000);
          }
        } else {
          // Not found — tell user and suggest signup
          setPopup({ show: true, message: 'User not found — try Sign Up' });
          setTimeout(() => setPopup({ show: false, message: '' }), 2500);
        }
      } else {
        // signup
        if (!userId || !password) {
          setPopup({ show: true, message: 'Enter valid ID and password' });
          setTimeout(() => setPopup({ show: false, message: '' }), 2500);
        } else if (password !== confirm) {
          setPopup({ show: true, message: 'Passwords do not match' });
          setConfirm('');
          setPassword('');
          setTimeout(() => setPopup({ show: false, message: '' }), 2500);
        } else if (creds[userId]) {
          setPopup({ show: true, message: 'A user with that ID already exists' });
          setTimeout(() => setPopup({ show: false, message: '' }), 2500);
        } else {
          creds[userId] = password;
          localStorage.setItem('studentsCredentials', JSON.stringify(creds));
          localStorage.setItem('userId', userId);
          setPopup({ show: true, message: 'Registered — logging in...' });
          setTimeout(() => navigate('/dashboard'), 800);
        }
      }
    } catch (err) {
      console.error('Credential storage error', err);
      setPopup({ show: true, message: 'An error occurred. Try again.' });
      setTimeout(() => setPopup({ show: false, message: '' }), 3000);
    }
  };

  return (
    <div className={styles.body}>
      <div className={styles.loginBox}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            type="text"
            id="userid"
            placeholder="User ID Number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          /><br />
          <input
            type="password"
            id="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          /><br />
          {mode === 'signup' && (
            <>
              <input
                type="password"
                id="confirm"
                placeholder="Confirm Password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              /><br />
            </>
          )}
          <div className={styles.captchaBox}>{captchaCode}</div><br />
          <input
            type="text"
            id="captchaInput"
            placeholder="Enter Captcha"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            required
          /><br />
          <button type="submit" className={styles.loginBtn}>{mode === 'login' ? 'Login' : 'Sign Up'}</button>
        </form>
        {popup.show && (
          <div style={{
            marginTop: 12,
            padding: '10px 14px',
            background: '#ffdddd',
            color: '#a71c1c',
            border: '1px solid #a71c1c',
            borderRadius: 8,
            fontWeight: 600,
          }}>{popup.message}</div>
        )}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12 }}>
          <button
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className={styles.loginBtn}
            style={{ width: 'auto', padding: '8px 12px', background: '#fff', color: '#a71c1c', border: '1.5px solid #a71c1c' }}
          >
            {mode === 'login' ? 'Switch to Sign Up' : 'Back to Login'}
          </button>
        </div>
        <div className={styles.links} style={{ marginTop: 10 }}>
          <a href="#">Forgot Password?</a> |
          <a href="#">Parent Registration</a>
        </div>
      </div>
    </div>
  );
}

export default Login;