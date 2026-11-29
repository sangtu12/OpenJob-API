import express from 'express';
import usersRouter from './routes/users.js';
import authenticationsRouter from './routes/authentications.js';
import companiesRouter from './routes/companies.js';
import categoriesRouter from './routes/categories.js';
import jobsRouter from './routes/jobs.js';
import applicationsRouter from './routes/applications.js';
import bookmarksRouter from './routes/bookmarks.js';
import profileRouter from './routes/profile.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json({ limit: '1mb' }));

app.use('/users', usersRouter);
app.use('/authentications', authenticationsRouter);
app.use('/companies', companiesRouter);
app.use('/categories', categoriesRouter);
app.use('/jobs', jobsRouter);
app.use('/applications', applicationsRouter);
app.use('/bookmarks', bookmarksRouter);
app.use('/profile', profileRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
