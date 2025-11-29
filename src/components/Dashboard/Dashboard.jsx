import React, { useEffect, useState } from 'react';
import { SAMPLE_RESULTS, computeCgpa } from '../../data/sampleResults';
import ASSIGNMENTS from '../../data/assignmentsData';
import EXAMS from '../../data/examsData';
import { useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css'; // Import CSS Module

function Dashboard() {
  const navigate = useNavigate();

  const toggleDropdown = (element) => {
    const dropdownMenu = element.nextElementSibling;
    dropdownMenu.classList.toggle(styles.show);
  };

  const handleLogout = (e) => {
    e.preventDefault();
    // Clear student session key(s) and redirect to the public homepage
    localStorage.removeItem('userId');
    // Redirect to index.html (public landing page)
    window.location.href = '/index.html';
  };

  const redirectWithAnimation = (card, url, event) => {
    card.classList.add(styles.animate);

    const ripple = document.createElement('span');
    ripple.classList.add(styles.ripple);

    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';

    card.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
    setTimeout(() => {
      // Navigate to internal route when provided (e.g. /attendance)
      if (url && url !== '#') {
        navigate(url);
      }
      console.log(`Navigating to: ${url}`); // Placeholder
    }, 300);
  };

  useEffect(() => {
    // Set welcome message based on user ID from localStorage
    const userId = localStorage.getItem("userId") || "Student";
    document.getElementById("welcomeUser").textContent = `Welcome, ${userId}`;
  }, []);

  // Ticket modal state
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function openTicketModal(){ setTicketSubject(''); setTicketMessage(''); setShowTicketModal(true); }

  function submitTicket(e){
    e && e.preventDefault();
    if(!ticketSubject.trim() || !ticketMessage.trim()){ alert('Please provide subject and message'); return; }
    setSubmitting(true);
    try{
      const userId = localStorage.getItem('userId') || 'unknown';
      const raw = localStorage.getItem('supportTickets') || '[]';
      const list = JSON.parse(raw || '[]');
      const ticket = {
        id: 'TKT-'+Date.now(),
        studentId: userId,
        subject: ticketSubject.trim(),
        message: ticketMessage.trim(),
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      list.unshift(ticket);
      localStorage.setItem('supportTickets', JSON.stringify(list));
      alert('Ticket submitted. Admin will review it under "Tickets to be verified".');
      setShowTicketModal(false);
    }catch(err){ console.error(err); alert('Failed to submit ticket'); }
    setSubmitting(false);
  }

  return (
    <div className={styles.body}>
      <div className={styles.sidebar}>
        <h2>ERP Menu</h2>
        <ul>
          <li><a href="#"><i className="fas fa-home"></i> Home</a></li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-book"></i> Academic Registration
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">New Registration</a></li>
              <li><a href="#">Modify Registration</a></li>
              <li><a href="#">Cancel Registration</a></li>
            </ul>
          </li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); navigate('/attendance'); }}><i className="fas fa-clipboard-list"></i> Attendance Register</a></li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-stream"></i> Courses
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">Current Courses</a></li>
              <li><a href="#">Course History</a></li>
            </ul>
          </li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-file-alt"></i> Exam Section
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">Exam Schedule</a></li>
              <li><a href="#">Results</a></li>
            </ul>
          </li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-users"></i> Clubs/Activities
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">Join Clubs</a></li>
              <li><a href="#">Activities Calendar</a></li>
            </ul>
          </li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-credit-card"></i> Fee Payments
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">View Fees</a></li>
              <li><a href="#">Make Payment</a></li>
            </ul>
          </li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-bed"></i> Hostel Management
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">Room Allotment</a></li>
              <li><a href="#">Mess Menu</a></li>
            </ul>
          </li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-book-open"></i> Library
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">Search Books</a></li>
              <li><a href="#">Issued Books</a></li>
              <li><a href="#">Return Books</a></li>
            </ul>
          </li>
          <li className={styles.dropdown}>
            <div className={styles.dropdownToggle} onClick={(e) => toggleDropdown(e.currentTarget)}>
              <i className="fas fa-user"></i> Profile
              <i className="fas fa-chevron-down" style={{ marginLeft: 'auto' }}></i>
            </div>
            <ul className={styles.dropdownMenu}>
              <li><a href="#">View Profile</a></li>
              <li><a href="#">Edit Profile</a></li>
              <li><a href="#">Change Password</a></li>
            </ul>
          </li>
          <li><a href="#" onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> Logout</a></li>
        </ul>
      </div>

      <div className={styles.mainContent}>
        <header>
          <h1 id="welcomeUser">Welcome, Student</h1>
        </header>

        <div className={styles.dashboardCards}>
          <div className={styles.card} onClick={(e) => redirectWithAnimation(e.currentTarget, '/attendance', e)}>
            <h3><i className="fas fa-user-check"></i> Attendance %</h3>
            <p>92%</p>
          </div>

          <div className={styles.card} onClick={(e) => redirectWithAnimation(e.currentTarget, '/cgpa', e)}>
            <h3><i className="fas fa-graduation-cap"></i> CGPA</h3>
            <p>{computeCgpa(SAMPLE_RESULTS).cgpa.toFixed(2)}</p>
          </div>

          <div className={styles.card} onClick={(e) => redirectWithAnimation(e.currentTarget, '/assignments', e)}>
            <h3><i className="fas fa-tasks"></i> Assignments Due</h3>
            <p>{ASSIGNMENTS.length}</p>
          </div>

          <div className={styles.card} onClick={(e) => redirectWithAnimation(e.currentTarget, '/exams', e)}>
            <h3><i className="fas fa-calendar-alt"></i> Exam History</h3>
            <p>{EXAMS.length}</p>
          </div>
          <div className={styles.card} onClick={() => openTicketModal()}>
            <h3><i className="fas fa-ticket-alt"></i> Raise Ticket</h3>
            <p>Report a problem</p>
          </div>
        </div>
        {/* Ticket modal (simple) */}
        {showTicketModal && (
          <div className={styles.modalBackdrop} onClick={() => setShowTicketModal(false)}>
            <div className={styles.modal} onClick={(e)=>e.stopPropagation()}>
              <h3>Raise a Support Ticket</h3>
              <form onSubmit={submitTicket}>
                <div style={{marginBottom:8}}>
                  <label style={{display:'block',fontWeight:600,marginBottom:6}}>Subject</label>
                  <input value={ticketSubject} onChange={(e)=>setTicketSubject(e.target.value)} placeholder="Short subject" style={{width:'100%',padding:8,borderRadius:6,border:'1px solid #ddd'}} />
                </div>
                <div style={{marginBottom:8}}>
                  <label style={{display:'block',fontWeight:600,marginBottom:6}}>Message</label>
                  <textarea value={ticketMessage} onChange={(e)=>setTicketMessage(e.target.value)} placeholder="Describe the issue" style={{width:'100%',padding:8,borderRadius:6,border:'1px solid #ddd',minHeight:100}} />
                </div>
                <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
                  <button type="button" onClick={() => setShowTicketModal(false)} className={styles.smallCancel}>Cancel</button>
                  <button type="submit" disabled={submitting} className={styles.primaryBtn}>{submitting ? 'Submitting...' : 'Submit Ticket'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;