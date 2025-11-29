export function validateUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9._-]{3,}$/;
  return usernameRegex.test(username);
}

export function validatePassword(password: string): boolean {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
}

export function validateService(service: string): boolean {
  return service.length > 0;
}

export function validateCredentials(username: string, password: string, service: string): boolean {
  return validateUsername(username) && validatePassword(password) && validateService(service);
}