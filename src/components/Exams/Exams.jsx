import React from 'react';
import styles from './Exams.module.css';
import EXAMS from '../../data/examsData';

export default function Exams(){
  const records = EXAMS;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Exam History</h1>
        <p className={styles.subtitle}>List of all exams for the logged-in student</p>
      </header>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Ref.Id</th>
              <th>Exam Date</th>
              <th>Exam Type</th>
              <th>Exam Slot</th>
              <th>Student University Id</th>
              <th>Course Code</th>
              <th>Room No</th>
              <th>Created On</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, idx)=> (
              <tr key={r.ref || idx}>
                <td>{r.id}</td>
                <td>{r.ref}</td>
                <td>{r.date}</td>
                <td>{r.type}</td>
                <td>{r.slot}</td>
                <td>{r.studentId}</td>
                <td>{r.course}</td>
                <td>{r.room}</td>
                <td>{r.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
