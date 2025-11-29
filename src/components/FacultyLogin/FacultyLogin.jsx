import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './FacultyLogin.module.css';
import { validateRolePasswordFormat, getExpectedPassword } from '../../auth/rolePasswords';
import stylesFromNT from '../NonTeachingLogin/NonTeachingLogin.module.css';

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let captcha = '';
  for (let i = 0; i < 6; i++) captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  return captcha;
}

export default function FacultyLogin() {
  const navigate = useNavigate();
  const [facultyId, setFacultyId] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('');
  const [errors, setErrors] = useState({});
  const [popup, setPopup] = useState({ show: false, message: '' });
  const [mode, setMode] = useState('login'); // 'login' or 'signup'

  useEffect(() => {
    setCaptchaCode(generateCaptcha());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (captchaInput !== captchaCode) {
      alert('Captcha does not match. Try again.');
      setCaptchaCode(generateCaptcha());
      setCaptchaInput('');
      return;
    }

    const errs = {};
    if (!facultyId) errs.facultyId = 'Please enter Faculty ID.';

    // Validate format policy first
    const format = validateRolePasswordFormat('Faculty', password);
    if (!format.ok) errs.password = `Password format invalid: ${format.description}`;

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      const raw = localStorage.getItem('facultyCredentials') || '{}';
      const creds = JSON.parse(raw);

      if (mode === 'signup') {
        if (creds[facultyId]) {
          setPopup({ show: true, message: 'Account already exists. Please login.' });
          setTimeout(() => setPopup({ show: false, message: '' }), 3000);
          return;
        }
        creds[facultyId] = password;
        localStorage.setItem('facultyCredentials', JSON.stringify(creds));
        localStorage.setItem('facultyId', facultyId);
        navigate('/faculty-dashboard');
      } else {
        // login mode
        if (creds[facultyId]) {
          if (creds[facultyId] === password) {
            localStorage.setItem('facultyId', facultyId);
            navigate('/faculty-dashboard');
          } else {
            setPopup({ show: true, message: 'Login failed: incorrect credentials' });
            setTimeout(() => setPopup({ show: false, message: '' }), 3000);
          }
        } else {
          // No local account found
          setPopup({ show: true, message: 'No account found. Please sign up first.' });
          setTimeout(() => setPopup({ show: false, message: '' }), 3000);
        }
      }
    } catch (err) {
      console.error('Faculty credential storage error', err);
      setPopup({ show: true, message: 'An error occurred. Try again.' });
      setTimeout(() => setPopup({ show: false, message: '' }), 3000);
    }
  };

  return (
    <div className={styles.body}>
      <div className={styles.loginBox}>
        <h2>Faculty Login</h2>
        <form onSubmit={handleSubmit} autoComplete="off" noValidate>
          <input
            type="text"
            id="facultyId"
            placeholder="Faculty ID Number"
            value={facultyId}
            onChange={(e) => setFacultyId(e.target.value)}
            required
          />
          {errors.facultyId && <div className={stylesFromNT.error}>{errors.facultyId}</div>}
          <br />
          <input
            type="password"
            id="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {errors.password && <div className={stylesFromNT.error}>{errors.password}</div>}
          <br />
          <div className={styles.captchaBox}>{captchaCode}</div>
          <br />
          <input
            type="text"
            id="captchaInput"
            placeholder="Enter Captcha"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            required
          />
          <br />
          <button type="submit" className={styles.loginBtn}>Login</button>
        </form>
        {popup.show && (
          <div style={{
            marginTop: 12,
            padding: '10px 14px',
            background: '#ffdddd',
            color: '#0b5b8a',
            border: '1px solid #0b5b8a',
            borderRadius: 8,
            fontWeight: 600,
          }}>{popup.message}</div>
        )}
        <div style={{ marginTop: 10 }}>
          {mode === 'login' ? (
            <button onClick={() => setMode('signup')} className={styles.loginBtn} style={{ background: '#fff', color: '#0b5b8a', border: '1.5px solid #0b5b8a' }}>Sign Up</button>
          ) : (
            <button onClick={() => setMode('login')} className={styles.loginBtn} style={{ background: '#fff', color: '#0b5b8a', border: '1.5px solid #0b5b8a' }}>Back to Login</button>
          )}
        </div>
        <div className={styles.links}>
          <a href="#">Forgot Password?</a> |
          <a href="#">Contact Admin</a>
        </div>
      </div>
    </div>
  );
}
