import React from 'react';
import CLASSES from '../../data/facultyClasses';
import styles from './ClassesToday.module.css';

export default function ClassesToday(){
  return (
    <div className={styles.container}>
      <header className={styles.header}><h1>Classes Today</h1></header>
      <div className={styles.list}>
        {CLASSES.map(c => (
          <article key={c.id} className={styles.card}>
            <div className={styles.titleRow}>
              <h3>{c.course}</h3>
              <div className={styles.meta}>{c.time} • Room {c.room}</div>
            </div>
            <div className={styles.footer}>Students: <strong>{c.students}</strong></div>
          </article>
        ))}
      </div>
    </div>
  );
}
