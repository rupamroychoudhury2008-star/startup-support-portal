import express from 'express';
const router = express.Router();

// simple in-memory store (replace with DB later)
const tickets = [];
let idCounter = 1;

/**
 * POST /api/tickets
 * body: { title, description, priority }
 */
router.post('/', (req, res) => {
  const { title, description, priority = 'medium' } = req.body;
  if (!title || !description) return res.status(400).json({ success: false, error: 'title and description required' });

  const ticket = { id: idCounter++, title, description, priority, status: 'open', createdAt: new Date().toISOString() };
  tickets.push(ticket);
  res.status(201).json({ success: true, ticket });
});

/** GET /api/tickets */
router.get('/', (req, res) => {
  res.json({ success: true, tickets });
});

/** GET /api/tickets/:id */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const t = tickets.find(x => x.id === id);
  if (!t) return res.status(404).json({ success: false, error: 'not found' });
  res.json({ success: true, ticket: t });
});

/** PATCH /api/tickets/:id - update status or fields */
router.patch('/:id', (req, res) => {
  const id = Number(req.params.id);
  const t = tickets.find(x => x.id === id);
  if (!t) return res.status(404).json({ success: false, error: 'not found' });
  Object.assign(t, req.body);
  res.json({ success: true, ticket: t });
});

export default router;
