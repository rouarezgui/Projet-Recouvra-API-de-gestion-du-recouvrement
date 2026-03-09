const express = require("express")
const router = express.Router()
const Paiement = require("../models/Paiement")
const { authenticate, authorize } = require('../middleware/auth');
const { validatePaiementCreation, validatePaiementUpdate } = require('../validation/paiementValidation');
const mongoose = require('mongoose')

// Route publique sans authentification
/**
 * @swagger
 * /api/paiements:
 *   get:
 *     summary: Récupérer tous les paiements
 *     responses:
 *       200:
 *         description: Liste des paiements
 */
router.get('/', async (req, res) => {
  try {
    const paiements = await Paiement.find();
    res.json(paiements);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});



// Route protégée par authentification JWT
// router.post('/', authenticate, authorize('manager', 'admin'), async (req, res) => {
//   const { error } = validatePaiementCreation(req.body);
//   if (error) return res.status(400).json({ erreur: error.details[0].message });
//   try {
//     const paiement = new Paiement(req.body);
//     await paiement.save();
//     res.status(201).json(paiement);
//   } catch (err) {
//     res.status(400).json({ erreur: err.message });
//   }
// });

// Route publique sans authentification

/**
 * @swagger
 * /api/paiements:
 *   post:
 *     summary: Ajouter un paiement
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               factureId:
 *                 type: string
 *               montant:
 *                 type: number
 *               date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Paiement créé
 */
router.post('/', async (req, res) => {
  const { error } = validatePaiementCreation(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });
  try {
    const paiement = new Paiement(req.body);
    await paiement.save();
    res.status(201).json(paiement);
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

// PATCH
// router.patch('/:id', authenticate, authorize('manager', 'admin'), async (req, res) => {
//   const { error } = validatePaiementUpdate(req.body);
//   if (error) return res.status(400).json({ erreur: error.details[0].message });
//   try {
//     const paiement = await Paiement.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (paiement) {
//       res.json(paiement);
//     } else {
//       res.status(404).json({ erreur: 'Paiement introuvable' });
//     }
//   } catch (err) {
//     res.status(400).json({ erreur: err.message });
//   }
// });



/**
 * @swagger
 * /api/paiements/{id}:
 *   patch:
 *     summary: Mettre à jour un paiement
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
 *               factureId:
 *                 type: string
 *               montant:
 *                 type: number
 *               date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Paiement mis à jour
 *       404:
 *         description: Paiement introuvable
 */

router.patch('/:id', async (req, res) => {
  const { error } = validatePaiementUpdate(req.body);
  if (error) return res.status(400).json({ erreur: error.details[0].message });
  try {
    const paiement = await Paiement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (paiement) {
      res.json(paiement);
    } else {
      res.status(404).json({ erreur: 'Paiement introuvable' });
    }
  } catch (err) {
    res.status(400).json({ erreur: err.message });
  }
});

// DELETE
// router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
//   try {
//     const paiement = await Paiement.findByIdAndDelete(req.params.id);
//     if (paiement) {
//       res.json({ message: 'Paiement supprimé' });
//     } else {
//       res.status(404).json({ erreur: 'Paiement introuvable' });
//     }
//   } catch (err) {
//     res.status(500).json({ erreur: err.message });
//   }
// });


/**
 * @swagger
 * /api/paiements/{id}:
 *   delete:
 *     summary: Supprimer un paiement
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Paiement supprimé
 *       404:
 *         description: Paiement introuvable
 */
router.delete('/:id', async (req, res) => {
  try {
    const paiement = await Paiement.findByIdAndDelete(req.params.id);
    if (paiement) {
      res.json({ message: 'Paiement supprimé' });
    } else {
      res.status(404).json({ erreur: 'Paiement introuvable' });
    }
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
});

module.exports = router;
