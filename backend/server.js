const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Prefijo requerido (/api/v1)
server.use((req, res, next) => {
  if (req.url.startsWith('/api/v1')) {
    req.url = req.url.replace('/api/v1', '');
  }
  next();
});


server.use((req, res, next) => {
  if (req.method === 'POST' && req.url === '/solicitudes') {
    req.body.creationDate = new Date().toISOString();
    req.body.lastChangeDate = new Date().toISOString();
  }
  if (req.method === 'PUT' || req.method === 'PATCH') {
    req.body.lastChangeDate = new Date().toISOString();
  }
  next();
});

// Endpoint para indicadores del Dashboard
server.get('/dashboard-stats', (req, res) => {
  const db = router.db;
  const solicitudes = db.get('solicitudes').value();

  const stats = {
    total: solicitudes.length,
    pendiente: solicitudes.filter(s => s.status === 'PENDIENTE').length,
    enRevision: solicitudes.filter(s => s.status === 'EN_REVISION').length,
    aprobada: solicitudes.filter(s => s.status === 'APROBADA').length,
    rechazada: solicitudes.filter(s => s.status === 'RECHAZADA').length,
    cerrada: solicitudes.filter(s => s.status === 'CERRADA').length
  };

  res.jsonp(stats);
});

server.use(router);
server.listen(5000, () => {
  console.log('Mock API corriendo en http://localhost:5000/api/v1');
});