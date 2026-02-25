import express from 'express';
import { userController } from './controllers/userController';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.get('/users', userController.list);
app.get('/users/:id', userController.getById);
app.post('/users', userController.create);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
