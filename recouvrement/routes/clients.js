const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const mongoose = require('mongoose');
const { authenticate, authorize } = require('../middleware/auth');
const { validateClientCreation, validateClientUpdate } = require('../validation/clientValidation');


/**
 * @swagger
 * /clients:
 *   get:
 *     summary: Récupérer tous les clients
 *     responses:
 *       200:
 *         description: Liste des clients
 */


// Route protégée par authentification JWT
// router.get('/', authenticate, async (req, res) => {
//   try {
//     const clients = await Client.find();
//     res.json(clients);
//   } catch (err) {
//     res.status(500).json({ erreur: err.message });
//   }
// });

// Route publique sans authentification
router.get('/', async (req, res) => {
  try {
    const clients = await Client.find();
    res.json(clients);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

/**
 * @swagger
 * /clients/{id}:
 *   get:
 *     summary: Récupérer un client par ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Client trouvé
 *       404:
 *         description: Client introuvable
 */
router.get('/:id', authenticate, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ erreur: 'ID invalide' });
  }
  try {
    const client = await Client.findById(req.params.id);
    if (client) {
      res.json(client);
    } else {
      res.status(404).json({ erreur: 'Client introuvable' });
    }
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

/**
 * @swagger
 * /clients:
 *   post:
 *     summary: Ajouter un client
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               prenom:
 *                 type: string
 *               email:
 *                 type: string
 *               telephone:
 *                 type: string
 *               adresse:
 *                 type: string
 *     responses:
 *       201:
 *         description: Client créé
 */
router.post('/', authenticate, authorize('manager', 'admin'), async (req, res) => {
  const { error } = validateClientCreation(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });

  try {
    const client = new Client(req.body);
    await client.save();
    res.status(201).json(client);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

/**
 * @swagger
 * /clients/{id}:
 *   patch:
 *     summary: Mettre à jour un client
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
 *               nom: { type: string }
 *               prenom: { type: string }
 *               email: { type: string }
 *               telephone: { type: string }
 *               adresse: { type: string }
 *     responses:
 *       200:
 *         description: Client mis à jour
 *       404:
 *         description: Client introuvable
 */
router.patch('/:id', authenticate, authorize('manager', 'admin'), async (req, res) => {
  const { error } = validateClientUpdate(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });

  try {
    const client = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (client) {
      res.json(client);
    } else {
      res.status(404).json({ erreur: 'Client introuvable' });
    }
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

/**
 * @swagger
 * /clients/{id}:
 *   delete:
 *     summary: Supprimer un client
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Client supprimé
 *       404:
 *         description: Client introuvable
 */
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (client) {
      res.json({ message: 'Client supprimé' });
    } else {
      res.status(404).json({ erreur: 'Client introuvable' });
    }
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;