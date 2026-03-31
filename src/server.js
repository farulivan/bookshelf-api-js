import express from 'express';
import routes from './routes.js';

const app = express();
const port = 9000;

app.use(express.json());
app.use(routes);

app.listen(port, () => {
  console.log(`Bookshelf API running on http://localhost:${port}`);
});
