# Feedback Dashboard

React frontend for the Feedback Management Dashboard.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional):
```
VITE_API_URL=http://localhost:3001
```

3. Run the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Deployment

Deploy to Vercel or Netlify:

1. **Vercel:**
   - Connect your GitHub repository
   - Set environment variable `VITE_API_URL` to your backend URL
   - Deploy

2. **Netlify:**
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Add environment variable `VITE_API_URL`

