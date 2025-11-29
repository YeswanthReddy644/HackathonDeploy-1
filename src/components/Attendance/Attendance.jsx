import React, { useState } from 'react';
import styles from './Attendance.module.css';

const SAMPLE_ROWS = [
  { id: 1, course: '24MT2019', desc: 'PROBABILITY AND STATISTICS', ltps: 'L', section: 'S-109-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 28, attended: 28, absent: 0, tcbr: 0, percent: '100%' },
  { id: 2, course: '24SC2006', desc: 'OBJECT ORIENTED PROGRAMMING', ltps: 'L', section: 'S-109-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 49, attended: 48, absent: 0, tcbr: 0, percent: '98%' },
  { id: 3, course: '24AD2001A', desc: 'ARTIFICIAL INTELLIGENCE', ltps: 'L', section: 'S-102-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 56, attended: 56, absent: 0, tcbr: 0, percent: '100%' },
  { id: 4, course: '24OS3001', desc: 'OPERATING SYSTEMS', ltps: 'L', section: 'S-103-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 40, attended: 36, absent: 4, tcbr: 0, percent: '90%' },
  { id: 5, course: '24DB3002', desc: 'DBMS', ltps: 'T', section: 'S-101-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 32, attended: 30, absent: 2, tcbr: 0, percent: '94%' },
  { id: 6, course: '24LC1001', desc: 'LACE', ltps: 'P', section: 'S-110-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 20, attended: 19, absent: 1, tcbr: 0, percent: '95%' },
  { id: 7, course: '24EN1000', desc: 'ENGLISH', ltps: 'T', section: 'S-111-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 36, attended: 34, absent: 2, tcbr: 0, percent: '94%' },
  { id: 8, course: '24SI2005', desc: 'SOCIAL INTERNSHIP', ltps: 'P', section: 'S-115-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 8, attended: 8, absent: 0, tcbr: 0, percent: '100%' },
  { id: 9, course: '24DS2001', desc: 'DATA STRUCTURES', ltps: 'L', section: 'S-109-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 42, attended: 40, absent: 2, tcbr: 0, percent: '95%' },
  { id: 10, course: '24PC3008', desc: 'PROCESSERS AND CONTROLLERS', ltps: 'L', section: 'S-108-MA', year: '2025-2026', sem: 'Odd Sem', fr: 'Y', conducted: 30, attended: 28, absent: 2, tcbr: 0, percent: '93%' },
];

export default function Attendance() {
  const [rows] = useState(SAMPLE_ROWS);
  const [year, setYear] = useState('2025-2026');
  const [semester, setSemester] = useState('Odd Sem');

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h2>Attendance Register</h2>
        <div className={styles.controls}>
          <label>
            Academic year
            <select value={year} onChange={(e) => setYear(e.target.value)}>
              <option>2025-2026</option>
              <option>2024-2025</option>
            </select>
          </label>
          <label>
            Semester
            <select value={semester} onChange={(e) => setSemester(e.target.value)}>
              <option>Odd Sem</option>
              <option>Even Sem</option>
            </select>
          </label>
          <button className={styles.btnPrimary}>Search</button>
          <button className={styles.btn}>Reset</button>
        </div>
      </div>

      <div className={styles.tableWrap}>
        <h3>Attendance</h3>
        <div className={styles.info}>Total {rows.length} items.</div>
        <table className={styles.attTable}>
          <thead>
            <tr>
              <th>#</th>
              <th>Coursecode</th>
              <th>Coursedesc</th>
              <th>Ltps</th>
              <th>Section</th>
              <th>Year</th>
              <th>Semester</th>
              <th>Fr Date</th>
              <th>Total Conducted</th>
              <th>Total Attended</th>
              <th>Total Absent</th>
              <th>Tcbr</th>
              <th>Percentage</th>
              <th>Attendance Register</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id}>
                <td>{i + 1}</td>
                <td>{r.course}</td>
                <td className={styles.left}>{r.desc}</td>
                <td>{r.ltps}</td>
                <td>{r.section}</td>
                <td>{r.year}</td>
                <td>{r.sem}</td>
                <td>{r.fr}</td>
                <td>{r.conducted}</td>
                <td>{r.attended}</td>
                <td>{r.absent}</td>
                <td>{r.tcbr}</td>
                <td>{r.percent}</td>
                <td><a href="#">Register</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
