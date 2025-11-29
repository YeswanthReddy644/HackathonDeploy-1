import { Database } from 'sqlite3';
import { Credential } from '../models/credential.model';

export class SQLiteAdapter {
  private db: Database;

  constructor(databaseFile: string) {
    this.db = new Database(databaseFile);
    this.initialize();
  }

  private initialize() {
    this.db.run(`CREATE TABLE IF NOT EXISTS credentials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      password TEXT NOT NULL,
      service TEXT NOT NULL
    )`);
  }

  public saveCredential(credential: Credential): Promise<void> {
    return new Promise((resolve, reject) => {
      const { username, password, service } = credential;
      this.db.run(
        `INSERT INTO credentials (username, password, service) VALUES (?, ?, ?)`,
        [username, password, service],
        (err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        }
      );
    });
  }

  public getCredentials(): Promise<Credential[]> {
    return new Promise((resolve, reject) => {
      this.db.all(`SELECT * FROM credentials`, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows.map(row => new Credential(row.username, row.password, row.service)));
        }
      });
    });
  }

  public close(): void {
    this.db.close();
  }
}