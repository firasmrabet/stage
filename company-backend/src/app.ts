  import express, { Request, Response, NextFunction } from 'express';
  import bodyParser from 'body-parser';
  import morgan from 'morgan';
  import emailRoutes from './routes/emailRoutes';
  import cors from 'cors';

  const app = express();

  // Environment setup
  const isProduction = process.env.NODE_ENV === 'production';
  app.options('*', cors());
  // For local development only: restrict CORS to localhost origins.
  // Do NOT use the production domain here so testing is done against local host.
  app.use(
    cors({
      // Allow any localhost or 127.0.0.1 origin in development (any port).
      origin: (origin, callback) => {
        if (!origin) return callback(null, true); // allow tools like curl or non-browser requests
        if (isProduction) {
          // In production you should lock this down to your real domain(s).
          const allowed = ['https://your-production-domain.example'];
          return callback(null, allowed.includes(origin));
        }
        // development: allow localhost and 127.0.0.1 on any port
        const allowedLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
        if (allowedLocal.test(origin)) return callback(null, true);
        // otherwise reject
        return callback(new Error('Not allowed by CORS'), false);
      },
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  // Middleware
  app.use(bodyParser.json());
  app.use(morgan(isProduction ? 'combined' : 'dev')); // Use 'combined' for production logs

  // Secure root route
  app.get('/', (req: Request, res: Response) => {
    res.status(403).json({ message: 'Forbidden: Access to root is restricted' });
  });

  // Routes
  app.use('/api/emails', emailRoutes);

  // Catch-all for undefined routes
  app.use((req: Request, res: Response) => {
    res.status(404).json({ message: 'Not Found' });
  });

  // Error handling
  app.use((err: any, req: Request, res: Response, next: NextFunction): void => {
    console.error('Error:', err.stack);
    res.status(500).json({
      error: isProduction ? 'Internal Server Error' : err.message, // Hide details in production
    });
  });

  export default app;

  // If this file is run directly (ts-node-dev src/app.ts), start the HTTP server.
  if (require.main === module) {
    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
  }