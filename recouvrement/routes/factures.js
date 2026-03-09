const express = require("express")
const router = express.Router()
const Facture = require("../models/Facture")
const { authenticate, authorize } = require('../middleware/auth');
const { validateFactureCreation, validateFactureUpdate } = require('../validation/factureValidation');
const mongoose = require('mongoose')

// Route publique sans authentification
/**
 * @swagger
 * /api/factures:
 *   get:
 *     summary: Récupérer toutes les factures
 *     responses:
 *       200:
 *         description: Liste des factures
 */
router.get('/', async (req, res) => {
  try {
    const factures = await Facture.find().populate('clientId');
    res.json(factures);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});


// Route protégée par authentification JWT
// router.post('/', authenticate, authorize('manager', 'admin'), async (req, res) => {
//   const { error } = validateFactureCreation(req.body);
//   if (error) return res.status(400).json({ erreur: error.details[0].message });
//   try {
//     const facture = new Facture(req.body);
//     await facture.save();
//     res.status(201).json(facture);
//   } catch (err) {
//     res.status(400).json({ erreur: err.message });
//   }
// });

// Route publique sans authentification

/**
 * @swagger
 * /api/factures:
 *   post:
 *     summary: Ajouter une facture
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               clientId:
 *                 type: string
 *               montant:
 *                 type: number
 *               statut:
 *                 type: string
 *                 enum: ["payée", "impayée"]
 *     responses:
 *       201:
 *         description: Facture créée
 */

router.post('/', async (req, res) => {
  const { error } = validateFactureCreation(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });
  try {
    const facture = new Facture(req.body);
    await facture.save();
    res.status(201).json(facture);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

// PATCH
// router.patch('/:id', authenticate, authorize('manager', 'admin'), async (req, res) => {
//   const { error } = validateFactureUpdate(req.body);
//   if (error) return res.status(400).json({ erreur: error.details[0].message });
//   try {
//     const facture = await Facture.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (facture) {
//       res.json(facture);
//     } else {
//       res.status(404).json({ erreur: 'Facture introuvable' });
//     }
//   } catch (err) {
//     res.status(400).json({ erreur: err.message });
//   }
// });

/**
 * @swagger
 * /api/factures/{id}:
 *   patch:
 *     summary: Mettre à jour une facture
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
 *               montant:
 *                 type: number
 *               statut:
 *                 type: string
 *                 enum: ["payée", "impayée"]
 *     responses:
 *       200:
 *         description: Facture mise à jour
 *       404:
 *         description: Facture introuvable
 */

router.patch('/:id', async (req, res) => {
  const { error } = validateFactureUpdate(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });
  try {
    const facture = await Facture.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (facture) {
      res.json(facture);
    } else {
      res.status(404).json({ erreur: 'Facture introuvable' });
    }
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

// DELETE
// router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
//   try {
//     const facture = await Facture.findByIdAndDelete(req.params.id);
//     if (facture) {
//       res.json({ message: 'Facture supprimée' });
//     } else {
//       res.status(404).json({ erreur: 'Facture introuvable' });
//     }
//   } catch (err) {
//     res.status(500).json({ erreur: err.message });
//   }
// });

/**
 * @swagger
 * /api/factures/{id}:
 *   delete:
 *     summary: Supprimer une facture
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Facture supprimée
 *       404:
 *         description: Facture introuvable
 */

router.delete('/:id', async (req, res) => {
  try {
    const facture = await Facture.findByIdAndDelete(req.params.id);
    if (facture) {
      res.json({ message: 'Facture supprimée' });
    } else {
      res.status(404).json({ erreur: 'Facture introuvable' });
    }
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;