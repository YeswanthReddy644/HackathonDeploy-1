import React from 'react';
import PAPERS from '../../data/researchPapersData';
import styles from './ResearchPapers.module.css';

export default function ResearchPapers(){
  return (
    <div className={styles.container}>
      <header className={styles.header}><h1>Research & Publications</h1></header>
      <div className={styles.list}>
        {PAPERS.map(p => (
          <article key={p.id} className={styles.item}>
            <div className={styles.row}><strong>{p.title}</strong><span className={styles.meta}>{p.year} — {p.status}</span></div>
            <div className={styles.journal}>{p.journal}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
