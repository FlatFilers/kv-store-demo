# Flatfile KV Store Demo

A demo project showcasing Flatfile's KV Store utility for tracking and validating changed records in real-time.

## Overview

This project demonstrates how to use Flatfile's KV Store to cache changed records and perform batch validation on them. When users modify records in a Flatfile workbook, the system tracks these changes and provides a validation action to process only the modified records.

## Features

- **Excel Import**: Automatically extract data from Excel files
- **Change Tracking**: Monitor record modifications using KV Store
- **Batch Validation**: Validate only changed records for better performance
- **Age Validation**: Warns when users are under 18 years old
- **Custom Actions**: User-triggered validation workflow

## Architecture

The project consists of several key components:

- **Listeners**: Event handlers for record changes and validation jobs
- **Blueprints**: Workbook, sheet, and action configurations
- **KV Store**: Caching layer for tracking changed records

### Data Flow

1. User imports data via Excel or manual entry
2. Record changes are captured and cached in KV Store
3. User triggers "Validate Changed Records" action
4. System processes only cached changed records
5. Validation results are applied and cache is cleared

## Setup

### Prerequisites

- Node.js >= 22.17.0
- Flatfile account and API credentials

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd kv-store-demo
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Flatfile credentials:
- `FLATFILE_API_KEY`: Your Flatfile API key
- `FLATFILE_ENVIRONMENT_ID`: Your Flatfile environment ID

## Usage

### Development

Start the development server:
```bash
npm run dev
```

This will start the Flatfile listener in development mode with console logging.

### Deployment

Deploy to Flatfile:
```bash
npm run deploy
```

### Building

Build TypeScript to JavaScript:
```bash
npm run build
npm start
```

## Project Structure

```
├── blueprints/
│   ├── actions/
│   │   └── validate.changes.action.ts    # Validation action definition
│   ├── sheets/
│   │   └── users.sheet.ts               # Users sheet schema
│   └── workbooks/
│       └── company.workbook.ts          # Workbook configuration
├── listeners/
│   ├── configure-space.listener.ts      # Space configuration
│   ├── record-changed.listener.ts       # Change tracking logic
│   └── validate.changes.listener.ts     # Validation job handler
├── index.ts                            # Main listener setup
└── package.json
```

## Key Components

### Change Tracking

The `record-changed.listener.ts` captures `commit:created` events and stores changed record IDs in the KV Store for later processing.

### Validation Logic

The `validate.changes.listener.ts` processes the validation job by:
- Retrieving changed record IDs from KV Store
- Fetching full record data
- Applying validation rules (age checks, change markers)
- Updating records with validation results
- Clearing the cache

### Schema Definition

The Users sheet includes:
- First Name (string)
- Last Name (string)
- Email (string)
- Date of Birth (date)

## Validation Rules

- **Change Marker**: All modified records receive a warning message
- **Age Validation**: Users under 18 years old get a date of birth warning

## Dependencies

- `@flatfile/api`: Core Flatfile API client
- `@flatfile/listener`: Event listener framework
- `@flatfile/util-kv-store`: Key-value storage utility
- `@flatfile/plugin-xlsx-extractor`: Excel file processing
- Additional Flatfile plugins for job handling and record hooks

## License

MIT
