import { Request, Response, NextFunction } from 'express';

const validateEmail = (req: Request, res: Response, next: NextFunction): void => {
  const { to, subject, message } = req.body;

  if (!to || !subject || !message) {
    res.status(400).json({ error: 'All fields are required.' });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(to)) {
    res.status(400).json({ error: 'Invalid email address.' });
    return;
  }

  next();
};

export default validateEmail;
