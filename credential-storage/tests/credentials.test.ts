import { CredentialsService } from '../src/services/credentials.service';
import { Credential } from '../src/models/credential.model';

describe('CredentialsService', () => {
  let service: CredentialsService;

  beforeEach(() => {
    service = new CredentialsService();
  });

  it('should save credentials correctly', () => {
    const credential: Credential = {
      username: 'testUser',
      password: 'testPassword',
      service: 'testService',
    };

    const result = service.saveCredentials(credential);
    expect(result).toBeTruthy();
  });

  it('should validate credentials correctly', () => {
    const validCredential: Credential = {
      username: 'validUser',
      password: 'validPassword',
      service: 'validService',
    };

    const invalidCredential: Credential = {
      username: '',
      password: 'short',
      service: 'invalidService',
    };

    expect(service.validateCredential(validCredential)).toBe(true);
    expect(service.validateCredential(invalidCredential)).toBe(false);
  });

  it('should retrieve saved credentials', () => {
    const credential: Credential = {
      username: 'retrieveUser',
      password: 'retrievePassword',
      service: 'retrieveService',
    };

    service.saveCredentials(credential);
    const retrieved = service.getCredentials('retrieveUser');
    expect(retrieved).toEqual(credential);
  });
});