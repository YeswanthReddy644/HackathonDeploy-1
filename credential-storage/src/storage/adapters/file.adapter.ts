export class FileAdapter {
    private filePath: string;

    constructor(filePath: string) {
        this.filePath = filePath;
    }

    async saveCredentials(credentials: { username: string; password: string; service: string }): Promise<void> {
        const fs = require('fs').promises;
        try {
            const data = await fs.readFile(this.filePath, 'utf-8');
            const credentialsList = JSON.parse(data || '[]');
            credentialsList.push(credentials);
            await fs.writeFile(this.filePath, JSON.stringify(credentialsList, null, 2));
        } catch (error) {
            console.error('Error saving credentials:', error);
            throw new Error('Could not save credentials');
        }
    }

    async getCredentials(): Promise<{ username: string; password: string; service: string }[]> {
        const fs = require('fs').promises;
        try {
            const data = await fs.readFile(this.filePath, 'utf-8');
            return JSON.parse(data || '[]');
        } catch (error) {
            console.error('Error retrieving credentials:', error);
            throw new Error('Could not retrieve credentials');
        }
    }
}