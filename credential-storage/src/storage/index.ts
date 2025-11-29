export function getStorageAdapter(adapterType: string) {
  switch (adapterType) {
    case 'sqlite':
      return import('./adapters/sqlite.adapter').then(module => module.SQLiteAdapter);
    case 'file':
      return import('./adapters/file.adapter').then(module => module.FileAdapter);
    default:
      throw new Error('Invalid storage adapter type');
  }
}