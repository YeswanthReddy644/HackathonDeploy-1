import React from 'react';
import STUDENTS from '../../data/facultyStudents';
import styles from './StudentsAssigned.module.css';

export default function StudentsAssigned(){
  return (
    <div className={styles.container}>
      <header className={styles.header}><h1>Students Assigned</h1></header>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Year</th><th>Course</th></tr>
          </thead>
          <tbody>
            {STUDENTS.map(s => (
              <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.year}</td><td>{s.course}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
