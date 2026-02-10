# Financial Research Analysis Tool (MERN Stack)

A structured earnings call / management commentary analyzer.

## Setup

```bash
npm run install-all
```

## Run

```bash
# Start MongoDB first, then:
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:3000

## API

**POST /api/analyze**  
Body: `{ "text": "..." }`  
Returns structured JSON analysis.

**GET /api/analyses**  
Returns all saved analyses.

**GET /api/analyses/:id**  
Returns a single analysis by ID.
