const express = require("express")
const router = express.Router()
const Action = require('../models/Action');
const { authenticate, authorize } = require('../middleware/auth');
const { validateActionCreation, validateActionUpdate } = require('../validation/actionValidation');
const mongoose = require('mongoose')

// Route publique sans authentification
/**
 * @swagger
 * /api/actions:
 *   get:
 *     summary: Récupérer toutes les actions
 *     responses:
 *       200:
 *         description: Liste des actions
 */
router.get('/', async (req, res) => {
  try {
    const actions = await Action.find();
    res.json(actions);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

// Route protégée par authentification JWT
// router.post('/', authenticate, authorize('manager', 'admin'), async (req, res) => {
//   const { error } = validateActionCreation(req.body);
//   if (error) return res.status(400).json({ erreur: error.details[0].message });
//   try {
//     const action = new Action(req.body);
//     await action.save();
//     res.status(201).json(action);
//   } catch (err) {
//     res.status(400).json({ erreur: err.message });
//   }
// });

// Route publique sans authentification

/**
 * @swagger
 * /api/actions:
 *   post:
 *     summary: Ajouter une action
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               clientId:
 *                 type: string
 *               description:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Action créée
 */

router.post('/', async (req, res) => {
  const { error } = validateActionCreation(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });
  try {
    const action = new Action(req.body);
    await action.save();
    res.status(201).json(action);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

// PATCH
// router.patch('/:id', authenticate, authorize('manager', 'admin'), async (req, res) => {
//   const { error } = validateActionUpdate(req.body);
//   if (error) return res.status(400).json({ erreur: error.details[0].message });
//   try {
//     const action = await Action.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (action) {
//       res.json(action);
//     } else {
//       res.status(404).json({ erreur: 'Action introuvable' });
//     }
//   } catch (err) {
//     res.status(400).json({ erreur: err.message });
//   }
// });

/**
 * @swagger
 * /api/actions/{id}:
 *   patch:
 *     summary: Mettre à jour une action
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               clientId:
 *                 type: string
 *               description:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Action mise à jour
 *       404:
 *         description: Action introuvable
 */
router.patch('/:id', async (req, res) => {
  const { error } = validateActionUpdate(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });
  try {
    const action = await Action.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (action) {
      res.json(action);
    } else {
      res.status(404).json({ erreur: 'Action introuvable' });
    }
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

// DELETE
// router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
//   try {
//     const action = await Action.findByIdAndDelete(req.params.id);
//     if (action) {
//       res.json({ message: 'Action supprimée' });
//     } else {
//       res.status(404).json({ erreur: 'Action introuvable' });
//     }
//   } catch (err) {
//     res.status(500).json({ erreur: err.message });
//   }
// });

/**
 * @swagger
 * /api/actions/{id}:
 *   delete:
 *     summary: Supprimer une action
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Action supprimée
 *       404:
 *         description: Action introuvable
 */
router.delete('/:id', async (req, res) => {
  try {
    const action = await Action.findByIdAndDelete(req.params.id);
    if (action) {
      res.json({ message: 'Action supprimée' });
    } else {
      res.status(404).json({ erreur: 'Action introuvable' });
    }
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;