const express = require('express');
const mongoose = require('mongoose');
const Incident = require('../models/Incident');

const router = express.Router();

// GET /api/incidents?status=Open&severity=High&q=auth
router.get('/', async (req, res, next) => {
  try {
    const { status, severity, q } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (severity && severity !== 'All') filter.severity = severity;
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { service: { $regex: q, $options: 'i' } },
      ];
    }
    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    next(err);
  }
});

// GET /api/incidents/stats
router.get('/stats', async (req, res, next) => {
  try {
    const all = await Incident.find();
    const stats = {
      total: all.length,
      open: all.filter((i) => i.status === 'Open').length,
      investigating: all.filter((i) => i.status === 'Investigating').length,
      resolved: all.filter((i) => i.status === 'Resolved').length,
      critical: all.filter((i) => i.severity === 'Critical' && i.status !== 'Resolved').length,
    };
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

// POST /api/incidents
router.post('/', async (req, res, next) => {
  try {
    const { title, service, description, severity, status } = req.body;
    if (!title || !service) {
      return res.status(400).json({ error: 'Title and service are required.' });
    }
    const incident = await Incident.create({ title, service, description, severity, status });
    res.status(201).json(incident);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
});

// PATCH /api/incidents/:id
router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid incident ID.' });
    }
    const updated = await Incident.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Incident not found.' });
    res.json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
});

// DELETE /api/incidents/:id
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid incident ID.' });
    }
    const deleted = await Incident.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Incident not found.' });
    res.json({ message: 'Incident deleted', id: req.params.id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
