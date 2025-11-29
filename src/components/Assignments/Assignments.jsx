import React from 'react';
import styles from './Assignments.module.css';
import ASSIGNMENTS from '../../data/assignmentsData';

export default function Assignments(){
  const assignments = ASSIGNMENTS;

  return (
    <div className={styles.container}>
      <header className={styles.header}><h1>Assignments</h1></header>

      <section className={styles.list}>
        {assignments.length === 0 && (
          <div className={styles.empty}>No assignments found.</div>
        )}

        {assignments.map(a => (
          <article key={a.id} className={styles.item}>
            <div className={styles.row}>
              <h3 className={styles.title}>{a.title}</h3>
              <div className={styles.meta}>{a.status} • Due {a.due}</div>
            </div>
            <p className={styles.desc}>{a.description}</p>
            <div className={styles.actions}>
              <a className={styles.details} href={`#/assignments/${a.id}`}>View details</a>
              <button className={styles.submit} disabled={a.status === 'Submitted'}>Submit</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
