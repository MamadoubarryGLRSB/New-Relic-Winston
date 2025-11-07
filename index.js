// IMPORTANT: New Relic doit être importé en premier (si la clé est configurée)
// Vérifier si une clé valide est configurée
const hasNewRelicKey = (process.env.NEW_RELIC_LICENSE_KEY && 
                        process.env.NEW_RELIC_LICENSE_KEY !== 'YOUR_LICENSE_KEY_HERE' &&
                        process.env.NEW_RELIC_LICENSE_KEY !== '');

if (hasNewRelicKey) {
  require('newrelic');
}

const logger = require('./logger');

// Afficher un message selon la configuration
if (hasNewRelicKey) {
  logger.info('New Relic agent loaded');
} else {
  logger.warn('New Relic non configuré - Pour activer le monitoring, configurez NEW_RELIC_LICENSE_KEY');
  logger.warn('Voir README.md pour obtenir une clé gratuite');
  logger.warn('L\'application fonctionne sans New Relic - vous pouvez tester Winston');
}
const express = require('express');
const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Route racine - Affiche les routes disponibles
app.get('/', (req, res) => {
  res.json({
    message: 'TP - New Relic & Winston',
    status: 'Server is running',
    routes: {
      '/ping': 'GET - Route de test (retourne pong)',
      '/slow': 'GET - Route avec latence simulée (2 secondes)',
      '/error': 'GET - Route qui génère une erreur',
      '/debug': 'GET - Route de debug (nécessite LOG_LEVEL=debug)'
    },
    newRelic: hasNewRelicKey ? 'Configured' : 'Not configured - See README.md for setup'
  });
});

// Route ping
app.get('/ping', (req, res) => {
  logger.info('Ping received', { route: '/ping', ip: req.ip });
  res.json({ message: 'pong' });
});

// Route slow avec latence simulée
app.get('/slow', async (req, res) => {
  logger.warn('Slow endpoint triggered', { route: '/slow' });
  await new Promise(resolve => setTimeout(resolve, 2000));
  logger.info('Slow endpoint completed', { route: '/slow', duration: '2000ms' });
  res.json({ status: 'ok', message: 'This was slow!' });
});

// Route error pour simuler une erreur
app.get('/error', (req, res) => {
  logger.error('Unexpected error occurred', { route: '/error' });
  throw new Error('Boom!');
});

// Route debug (bonus)
app.get('/debug', (req, res) => {
  logger.debug('Debug endpoint called', { route: '/debug', query: req.query });
  res.json({ status: 'ok', message: 'Check console for debug logs' });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  logger.error('Error handler triggered', { 
    error: err.message, 
    stack: err.stack,
    route: req.path 
  });
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: err.message 
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT}`, { port: PORT });
});

