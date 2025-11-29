# Credential Storage System

This project implements a storage system for saving user credentials for various types of logins. It provides a secure way to manage user credentials using different storage options, including SQLite and file-based storage.

## Features

- User authentication and credential management
- Support for multiple storage adapters (SQLite and file-based)
- Encryption of sensitive information
- Input validation for user credentials
- Unit tests to ensure functionality

## Project Structure

```
credential-storage
├── src
│   ├── server.ts                  # Entry point of the application
│   ├── controllers
│   │   └── credentials.controller.ts # Handles user login and credential storage
│   ├── services
│   │   └── credentials.service.ts  # Business logic for managing credentials
│   ├── models
│   │   └── credential.model.ts      # Defines the structure of a credential object
│   ├── storage
│   │   ├── adapters
│   │   │   ├── sqlite.adapter.ts     # SQLite storage adapter
│   │   │   └── file.adapter.ts       # File-based storage adapter
│   │   └── index.ts                 # Storage adapter selection
│   ├── crypto
│   │   └── encryption.ts            # Functions for encrypting and decrypting credentials
│   ├── routes
│   │   └── credentials.routes.ts    # Sets up routes for credential management
│   ├── utils
│   │   └── validator.ts             # Functions for validating user input
│   └── types
│       └── index.d.ts               # TypeScript interfaces and types
├── tests
│   └── credentials.test.ts          # Unit tests for credential management
├── package.json                     # npm configuration file
├── tsconfig.json                    # TypeScript configuration file
├── .env.example                     # Example environment variables
├── .gitignore                       # Files and directories to ignore
└── README.md                        # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd credential-storage
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables by copying `.env.example` to `.env` and updating the values as needed.

## Usage

To start the application, run:
```
npm start
```

You can then access the API for managing user credentials.

## Testing

To run the tests, use:
```
npm test
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.