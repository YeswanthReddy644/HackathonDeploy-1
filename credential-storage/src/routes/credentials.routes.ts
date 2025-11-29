import { Router } from 'express';
import CredentialsController from '../controllers/credentials.controller';

const router = Router();
const credentialsController = new CredentialsController();

router.post('/login', credentialsController.login.bind(credentialsController));
router.post('/save', credentialsController.saveCredentials.bind(credentialsController));

export default function setRoutes(app) {
  app.use('/api/credentials', router);
}