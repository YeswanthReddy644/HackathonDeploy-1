import React from 'react';
import REVIEWS from '../../data/assignmentsReviewData';
import styles from './AssignmentsReview.module.css';

export default function AssignmentsReview(){
  return (
    <div className={styles.container}>
      <header className={styles.header}><h1>Assignments to Review</h1></header>
      <div className={styles.list}>
        {REVIEWS.map(r => (
          <article key={r.id} className={styles.item}>
            <div className={styles.titleRow}><strong>{r.title}</strong><div className={styles.meta}>{r.status} • {r.submittedOn}</div></div>
            <div className={styles.small}>Student: {r.studentId}</div>
            <div className={styles.actions}><button className={styles.button}>Open</button><button className={styles.buttonAlt}>Mark</button></div>
          </article>
        ))}
      </div>
    </div>
  );
}
