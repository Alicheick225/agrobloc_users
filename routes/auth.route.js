const express = require('express');
const router = express.Router();

const { register } = require('../controllers/register.controller');
const { login } = require('../controllers/login.controller');
const { deleteUser } = require('../controllers/delete_user.controller');
const authenticateToken = require('../middlewares/auth');
const isAdminOrSelf = require('../middlewares/admin');
const { updateProfile } = require('../controllers/update_profile.controller');
const { getUserInfo } = require('../controllers/get_user.controller');
const { logout } = require('../controllers/logout.controller');
const { requestResetPassword } = require('../controllers/requestPassword.controller');
const { verifyOtp } = require('../controllers/verifyOtp.controller');
const { resetPassword } = require('../controllers/resetPassword.controller');
const { updateProfileInfo } = require('../controllers/profil_informations.controller');

router.post('/inscription', register);
router.post('/connexion', login);
router.delete('/supprimer-utilisateur/:id', authenticateToken, isAdminOrSelf, deleteUser);
router.put('/modifier-profil/:id', authenticateToken, updateProfile);
router.get('/utilisateur/:id', authenticateToken, isAdminOrSelf, getUserInfo);
router.post('/deconnexion', authenticateToken, logout);
router.post('/mot-de-passe-oublié', requestResetPassword);
router.post('/verification-otp', verifyOtp);
router.post('/mot-de-passe-reinitialisation', resetPassword);
router.put('/modifier-informations-profil/:userId', authenticateToken, updateProfileInfo);

module.exports = router;
