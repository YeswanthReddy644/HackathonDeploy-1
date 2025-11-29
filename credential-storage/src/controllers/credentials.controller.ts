class CredentialsController {
  constructor(private credentialsService: CredentialsService) {}

  async login(req, res) {
    const { username, password } = req.body;
    try {
      const result = await this.credentialsService.validateUser(username, password);
      if (result) {
        res.status(200).json({ message: 'Login successful' });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    } catch (error) {
      res.status(500).json({ message: 'An error occurred during login', error });
    }
  }

  async saveCredentials(req, res) {
    const { username, password, service } = req.body;
    try {
      await this.credentialsService.saveCredentials({ username, password, service });
      res.status(201).json({ message: 'Credentials saved successfully' });
    } catch (error) {
      res.status(500).json({ message: 'An error occurred while saving credentials', error });
    }
  }
}

export default CredentialsController;