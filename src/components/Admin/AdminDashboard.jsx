import React, { useEffect, useState } from 'react';
import styles from './AdminDashboard.module.css';
import { useNavigate } from 'react-router-dom';

import ADMIN_USERS from '../../data/adminUsers';

export default function AdminDashboard(){
  const [activeSection, setActiveSection] = useState('overview');
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [savedLogins, setSavedLogins] = useState([]);
  const [revealed, setRevealed] = useState({});
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(()=>{
    const id = localStorage.getItem('adminId');
    const el = document.getElementById('adminWelcome');
    if(el && id) el.textContent = `Welcome, ${id}`
    // load demo users
    setUsers(Array.isArray(ADMIN_USERS) ? ADMIN_USERS : []);
    refreshSavedLogins();
    refreshTickets();
  },[])

  function refreshTickets(){
    try{
      const raw = localStorage.getItem('supportTickets') || '[]';
      const list = JSON.parse(raw || '[]');
      setTickets(Array.isArray(list) ? list : []);
    }catch(e){ console.warn('Failed to load tickets', e); setTickets([]); }
  }

  const filteredTickets = tickets.filter(t => filter === 'all' ? true : t.status === filter);

  function openTicketDetail(ticket){ setSelectedTicket(ticket); }

  function setTicketStatus(ticketId, status){
    try{
      const raw = JSON.parse(localStorage.getItem('supportTickets') || '[]');
      const list = raw.map(t => t.id === ticketId ? { ...t, status } : t);
      localStorage.setItem('supportTickets', JSON.stringify(list));
      refreshTickets();
    }catch(e){ console.warn('Failed to update ticket', e); }
  }

  function refreshSavedLogins(){
    try{
      const studentsRaw = localStorage.getItem('studentsCredentials') || '{}';
      const facultyRaw = localStorage.getItem('facultyCredentials') || '{}';
      const adminRaw = localStorage.getItem('adminCredentials') || '{}';
      const students = JSON.parse(studentsRaw || '{}');
      const faculty = JSON.parse(facultyRaw || '{}');
      const admins = JSON.parse(adminRaw || '{}');

      const list = [];
      Object.entries(students).forEach(([id,pwd]) => list.push({ id, role: 'Student', password: pwd }));
      Object.entries(faculty).forEach(([id,pwd]) => list.push({ id, role: 'Faculty', password: pwd }));
      Object.entries(admins).forEach(([id,obj]) => {
        // adminCredentials previously stored as objects { password }
        const pwd = (obj && typeof obj === 'object') ? obj.password : obj;
        list.push({ id, role: 'Admin', password: pwd });
      });

      // enrich with demo record data where available
      const enriched = list.map(entry => {
        const demo = ADMIN_USERS.find(u => u.id === entry.id || u.username === entry.id);
        return { ...entry, name: demo?.name || '', email: demo?.email || '', username: demo?.username || '' };
      });

      setSavedLogins(enriched);
    }catch(e){
      console.warn('Failed to load saved logins', e);
      setSavedLogins([]);
    }
  }

  function toggleReveal(index){ setRevealed(prev => ({ ...prev, [index]: !prev[index] })); }

  function removeSaved(id, role){
    try{
      const key = role === 'Student' ? 'studentsCredentials' : role === 'Faculty' ? 'facultyCredentials' : 'adminCredentials';
      const raw = JSON.parse(localStorage.getItem(key) || '{}');
      if(raw[id]){ delete raw[id]; localStorage.setItem(key, JSON.stringify(raw)); }
      refreshSavedLogins();
    }catch(e){ console.warn('Failed to remove saved login', e); }
  }

  // Reset password for an entry (prompt admin to enter new password)
  function setNewPassword(id, role){
    try{
      const key = role === 'Student' ? 'studentsCredentials' : role === 'Faculty' ? 'facultyCredentials' : 'adminCredentials';
      const raw = JSON.parse(localStorage.getItem(key) || '{}');
      if(!raw[id]){ alert('Record not found'); return; }
      const newPwd = window.prompt(`Enter new password for ${id} (${role}) — leave blank to cancel`,'');
      if(!newPwd) return;
      // adminCredentials may store object { password }
      if(role === 'Admin' && raw[id] && typeof raw[id] === 'object'){
        raw[id].password = newPwd;
      } else {
        raw[id] = newPwd;
      }
      localStorage.setItem(key, JSON.stringify(raw));
      refreshSavedLogins();
      alert('Password updated (demo)');
    }catch(e){ console.warn('Failed to update password', e); alert('Failed to update password') }
  }

  // Generate a temporary random password, set it, copy to clipboard and show alert
  function resetToTemp(id, role){
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#%^&*';
    let tmp = '';
    for(let i=0;i<10;i++) tmp += chars.charAt(Math.floor(Math.random()*chars.length));
    try{
      const key = role === 'Student' ? 'studentsCredentials' : role === 'Faculty' ? 'facultyCredentials' : 'adminCredentials';
      const raw = JSON.parse(localStorage.getItem(key) || '{}');
      if(!raw[id]){ alert('Record not found'); return; }
      if(role === 'Admin' && raw[id] && typeof raw[id] === 'object') raw[id].password = tmp; else raw[id] = tmp;
      localStorage.setItem(key, JSON.stringify(raw));
      refreshSavedLogins();
      try{ navigator.clipboard?.writeText(tmp); }catch(_){ /* ignore */ }
      alert('Temporary password set and copied to clipboard (demo): ' + tmp);
    }catch(e){ console.warn('Failed to set temp password', e); alert('Failed to set temp password') }
  }

  // --- CSV export/import (frontend only demo) ---
  function exportSavedLoginsCsv(){
    try{
      const header = ['role','id','username','name','email','password'];
      const rows = savedLogins.map(r => [r.role, r.id, r.username || '', r.name || '', r.email || '', r.password || '']);
      const csv = [header.join(',')].concat(rows.map(r => r.map(escapeCsvField).join(','))).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'saved-logins.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }catch(e){ console.warn('Failed to export CSV', e); alert('Export failed'); }
  }

  function escapeCsvField(v){
    if(v === null || v === undefined) return '';
    const s = String(v);
    // If field contains comma, quote or newline wrap in quotes and escape inner quotes
    if(/[",\n]/.test(s)) return '"'+s.replace(/"/g,'""')+'"';
    return s;
  }

  async function handleCsvFile(evt){
    const file = evt?.target?.files?.[0];
    if(!file) return;
    try{
      const text = await file.text();
      const rows = simpleParseCsv(text);
      if(!rows || rows.length === 0){ alert('No rows found'); return; }

      // Expect header: role,id,username?,name?,email?,password
      for(const r of rows){
        const role = (r.role || r.Role || '').trim();
        const id = (r.id || r.ID || r.userId || '').trim();
        const password = (r.password || r.pwd || '').trim();
        if(!role || !id) continue;

        const key = role.toLowerCase().startsWith('student') ? 'studentsCredentials' : role.toLowerCase().startsWith('faculty') ? 'facultyCredentials' : 'adminCredentials';
        const raw = JSON.parse(localStorage.getItem(key) || '{}');
        if(role.toLowerCase().startsWith('admin')){
          raw[id] = { password };
        } else {
          raw[id] = password;
        }
        localStorage.setItem(key, JSON.stringify(raw));
      }
      // cleanup input and refresh
      evt.target.value = '';
      refreshSavedLogins();
      alert('CSV import complete (demo)');
    }catch(e){ console.warn('CSV import failed', e); alert('CSV import failed'); }
  }

  function simpleParseCsv(text){
    // Basic CSV parser supporting quoted fields (not full RFC) — good for simple demo import files
    const lines = text.split(/\r?\n/).filter(l=>l.trim()!=='');
    if(lines.length === 0) return [];
    const header = parseCsvLine(lines[0]).map(h => h.trim());
    const result = [];
    for(let i=1;i<lines.length;i++){
      const fields = parseCsvLine(lines[i]);
      if(fields.length === 0) continue;
      const item = {};
      for(let j=0;j<header.length;j++) item[header[j]] = fields[j] || '';
      result.push(item);
    }
    return result;
  }

  function parseCsvLine(line){
    const out = [];
    let cur = '';
    let inQuotes = false;
    for(let i=0;i<line.length;i++){
      const ch = line[i];
      if(inQuotes){
        if(ch === '"'){
          if(line[i+1] === '"'){ cur += '"'; i++; } else { inQuotes = false; }
        } else cur += ch;
      } else {
        if(ch === ','){ out.push(cur); cur = ''; }
        else if(ch === '"'){ inQuotes = true; }
        else cur += ch;
      }
    }
    out.push(cur);
    return out;
  }

  const handleLogout = (e)=>{ e.preventDefault(); localStorage.removeItem('adminId'); // return visitor to the public landing page
    window.location.href = '/index.html'; }

  const scrollToSection = (ev, id) => {
    ev && ev.preventDefault();
    const el = document.getElementById(id);
    if(el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
      if(id === 'tickets') refreshTickets();
    }
  }

  // No CRUD — display demo users and allow viewing details (demo-only)

  return (
    <div className={styles.body}>
      <aside className={styles.sidebar}>
        <h2>Admin</h2>
        <nav>
          <a href="#overview" onClick={(e)=>scrollToSection(e,'overview')} className={activeSection==='overview'?styles.active:''}>Overview</a>
          <a href="#users" onClick={(e)=>scrollToSection(e,'users')} className={activeSection==='users'?styles.active:''}>Users</a>
          <a href="#settings" onClick={(e)=>scrollToSection(e,'settings')} className={activeSection==='settings'?styles.active:''}>Settings</a>
          <a href="#tickets" onClick={(e)=>scrollToSection(e,'tickets')} className={activeSection==='tickets'?styles.active:''}>Tickets</a>
          <a href="#reports" onClick={(e)=>scrollToSection(e,'reports')} className={activeSection==='reports'?styles.active:''}>Reports</a>
          <a href="#logs" onClick={(e)=>scrollToSection(e,'logs')} className={activeSection==='logs'?styles.active:''}>Logs</a>
        </nav>
        <a href="#" onClick={handleLogout} className={styles.logout}>Logout</a>
      </aside>

      <main className={styles.main}>
        <header><h1 id="adminWelcome">Welcome, Admin</h1></header>
        <section id="overview" className={styles.section}>
          <h3>Overview</h3>
          <div className={styles.cards}>
            <div className={styles.card}>
              <strong>Saved Logins</strong>
              <div className={styles.big}>{savedLogins.length}</div>
            </div>
            <div className={styles.card}>
              <strong>Pending</strong>
              <div className={styles.big}>32</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
            <button onClick={() => navigate('/dashboard')} className={styles.adminAction}>Open Student Dashboard</button>
            <button onClick={() => navigate('/faculty-dashboard')} className={styles.adminActionAlt}>Open Faculty Dashboard</button>
          </div>
        </section>

        <section id="users" className={styles.section}>
          <div style={{marginBottom:12, color:'#333', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <div>Click a row to view details.</div>
            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              {/* Export / Import CSV (frontend-only demo) */}
              <input id="adminCsvImport" type="file" accept=".csv,text/csv" style={{display:'none'}} onChange={(e)=>handleCsvFile(e)} />
              <button onClick={exportSavedLoginsCsv} className={styles.smallBtn}>Export CSV</button>
              <button onClick={()=>document.getElementById('adminCsvImport').click()} className={styles.smallBtn}>Import CSV</button>
            </div>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>User ID</th>
                <th>Role</th>
                <th>Username</th>
                <th>Name / Email</th>
                <th>Password</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {savedLogins.length === 0 ? (
                <tr><td colSpan={7} style={{textAlign:'center', color:'#666'}}>No saved login records in localStorage.</td></tr>
              ) : (
                savedLogins.map((u,i) => (
                  <tr key={`${u.role}-${u.id}`}>
                    <td>{i+1}</td>
                    <td>{u.id}</td>
                    <td>{u.role}</td>
                    <td>{u.username || (u.id)}</td>
                    <td>{u.name || '-'}{u.email?` — ${u.email}`:''}</td>
                    <td style={{fontFamily:'monospace'}}>{revealed[i] ? (u.password || '') : (u.password ? '••••••••' : '')}</td>
                    <td style={{display:'flex',gap:8}}>
                      <button onClick={()=>toggleReveal(i)} className={styles.smallBtn}>{revealed[i] ? 'Hide' : 'Reveal'}</button>
                      <button onClick={()=>{ navigator.clipboard?.writeText(u.password||''); alert('Password copied to clipboard (demo)'); }} className={styles.smallBtn}>Copy</button>
                      <button onClick={()=>setNewPassword(u.id,u.role)} className={styles.smallBtn}>Reset</button>
                      <button onClick={()=>resetToTemp(u.id,u.role)} className={styles.smallBtn}>Temp</button>
                      <button onClick={()=>removeSaved(u.id,u.role)} className={styles.dangerBtn}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <div style={{marginTop:12, color:'#666', fontSize:13}}>
            CSV format for import/export (demo): role,id,username?,name?,email?,password
            <div style={{marginTop:6}}><strong>Example row:</strong> Student,2400031010,s.alice,Alice Kumar,alice@example.edu,mysecret</div>
          </div>
        </section>

        <section id="tickets" className={styles.section}>
          <h3>Tickets</h3>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <div>
              <button className={styles.smallBtn} onClick={()=>setFilter('all')} style={{marginRight:8}}>All ({tickets.length})</button>
              <button className={styles.smallBtn} onClick={()=>setFilter('pending')} style={{marginRight:8}}>Pending ({tickets.filter(t=>t.status==='pending').length})</button>
              <button className={styles.smallBtn} onClick={()=>setFilter('verified')} style={{marginRight:8}}>Verified ({tickets.filter(t=>t.status==='verified').length})</button>
              <button className={styles.smallBtn} onClick={()=>setFilter('closed')}>Closed ({tickets.filter(t=>t.status==='closed').length})</button>
            </div>
            <div style={{color:'#666',fontSize:13}}>Click a ticket to view full details</div>
          </div>

          {filteredTickets.length === 0 ? (
            <div style={{padding:12,color:'#666'}}>No tickets found for this filter.</div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr><th>#</th><th>Ticket ID</th><th>Student ID</th><th>Subject</th><th>Created</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filteredTickets.map((t,i)=> (
                  <tr key={t.id} style={{cursor:'pointer'}} onClick={()=>openTicketDetail(t)}>
                    <td>{i+1}</td>
                    <td style={{fontFamily:'monospace'}}>{t.id}</td>
                    <td>{t.studentId}</td>
                    <td>{t.subject}</td>
                    <td>{new Date(t.createdAt).toLocaleString()}</td>
                    <td>{t.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Ticket detail modal */}
          {selectedTicket && (
            <div className={styles.detailBackdrop} onClick={()=>setSelectedTicket(null)}>
              <div className={styles.detailModal} onClick={(e)=>e.stopPropagation()}>
                <h3>Ticket {selectedTicket.id}</h3>
                <div style={{marginBottom:8,color:'#444'}}>From: <strong>{selectedTicket.studentId}</strong> — <span style={{color:'#666'}}>{new Date(selectedTicket.createdAt).toLocaleString()}</span></div>
                <div style={{marginBottom:12}}><strong>Subject:</strong> {selectedTicket.subject}</div>
                <div style={{marginBottom:12,whiteSpace:'pre-wrap',background:'#fafafa',padding:12,borderRadius:8}}>{selectedTicket.message}</div>
                <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
                  {selectedTicket.status !== 'verified' && <button className={styles.smallBtn} onClick={()=>{ setTicketStatus(selectedTicket.id,'verified'); setSelectedTicket(null); }}>Mark Verified</button>}
                  {selectedTicket.status !== 'closed' && <button className={styles.dangerBtn} onClick={()=>{ setTicketStatus(selectedTicket.id,'closed'); setSelectedTicket(null); }}>Close Ticket</button>}
                  <button className={styles.smallBtn} onClick={()=>setSelectedTicket(null)}>Close</button>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
