# Employee Check-in System

A web-based application for managing employee workplace attendance using geolocation.

## Features

- Employee self-registration
- Location-based check-in/out
- Real-time attendance tracking
- Workplace assignment management
- Attendance history and reporting

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Quick Start

1. Clone the repository:
```bash
git clone https://github.com/yourusername/checkinmywebapp.git
cd checkinmywebapp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Initialize the database:
```bash
npm run db:setup
```

5. Start the development server:
```bash
npm run dev
```

## Project Structure

```
├── src/
│   ├── api/          # Backend API routes
│   ├── components/   # React components
│   ├── config/       # Configuration files
│   ├── models/       # Database models
│   ├── services/     # Business logic
│   └── utils/        # Helper functions
├── tests/
│   ├── unit/        # Unit tests
│   ├── integration/ # Integration tests
│   └── e2e/         # End-to-end tests
└── docs/            # Documentation
```

## Documentation

- [API Documentation](docs/api.md)
- [Development Guide](docs/development.md)
- [Testing Guide](docs/testing.md)
- [Deployment Guide](docs/deployment.md)

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.