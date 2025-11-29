import React from 'react';
import styles from './Cgpa.module.css';
import { SAMPLE_RESULTS, computeCgpa } from '../../data/sampleResults';

export default function Cgpa() {
  const total = SAMPLE_RESULTS.length;
  // Use shared helper to calculate credits and CGPA from the sample results
  const { declaredCredits, cumulativePoints, cgpa } = computeCgpa(SAMPLE_RESULTS);
  // Assume registered credits equals declared credits for this page's sample data
  const registeredCredits = declaredCredits;
  // Obtained credits: count of passed credits (we assume all listed with a grade are obtained)
  const obtainedCredits = declaredCredits;
  const awaitingCredits = registeredCredits - declaredCredits; // 0 for these samples

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div></div>
        <div className={styles.cgpaBox}>CGPA : {cgpa.toFixed(2)}</div>
        <div></div>
      </div>

      <div className={styles.note}>(This is a beta version. In case of any discrepancies please raise a ticket in ERP under Ticketing/Grievances section)</div>

      <div className={styles.infoBar}>
        Registered Credits: {registeredCredits} &nbsp;•&nbsp; Result Declared Credits: {declaredCredits} &nbsp;•&nbsp; Obtained Credits: {obtainedCredits} &nbsp;•&nbsp; Result Awaiting Credits: {awaitingCredits} &nbsp;•&nbsp; Cumulative: {cumulativePoints}
      </div>

      <div className={styles.tableWrap}>
        <div className={styles.total}>Total {total} items.</div>

        <table className={styles.resultTable}>
          <thead>
            <tr>
              <th>#</th>
              <th>University Id</th>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Grade</th>
              <th>Grade Point</th>
              <th>Credits</th>
              <th>Promotion</th>
              <th>Reg Academic Year</th>
              <th>Reg Sem</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_RESULTS.map((r, i) => (
              <tr key={r.id}>
                <td>{i + 1}</td>
                <td>{r.uni}</td>
                <td>{r.code}</td>
                <td className={styles.left}>{r.name}</td>
                <td>{r.grade}</td>
                <td>{r.gp}</td>
                <td>{r.credits}</td>
                <td>{r.promotion}</td>
                <td>{r.year}</td>
                <td>{r.sem}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
