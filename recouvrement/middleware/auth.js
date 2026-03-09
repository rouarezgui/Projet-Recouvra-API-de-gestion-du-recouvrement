const jwt = require("jsonwebtoken")

// Middleware d'authentification JWT
const authenticate = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) return res.status(401).json({ msg: "Accès refusé" });

  const token = authHeader.replace("Bearer ", "");
  try {
    const verified = jwt.verify(token, "secretkey");
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ msg: "Token invalide" });
  }
};

// Middleware pour vérifier les rôles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ msg: "Accès interdit" });
    }
    next();
  };
};

module.exports = { authenticate, authorize };