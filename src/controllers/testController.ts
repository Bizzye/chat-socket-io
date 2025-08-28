import { Request, Response } from 'express';

export const getTest = (req: Request, res: Response) => {
  res.json({
    message: 'Test route working!',
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    query: req.query,
    headers: {
      'user-agent': req.get('User-Agent'),
      'content-type': req.get('Content-Type')
    }
  });
};

export const postTest = (req: Request, res: Response) => {
  const { name, message } = req.body;
  
  res.json({
    message: 'POST test successful!',
    receivedData: {
      name: name || 'Anonymous',
      message: message || 'No message provided'
    },
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path
  });
};

export const getTestWithParams = (req: Request, res: Response) => {
  const { id } = req.params;
  
  res.json({
    message: 'Test with parameters working!',
    parameters: {
      id: id
    },
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path
  });
};
