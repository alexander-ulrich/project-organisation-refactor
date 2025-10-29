import '#db';
import express from 'express';
import { postRouter, userRouter } from '#routers';
import { errorHandler, actionLogger } from '#middlewares';

const app = express();
const port = process.env.PORT || 8080;

// Middleware, CORS, body-parser
app.use(express.json());

// Routes
app.use('/users', actionLogger, userRouter);
app.use('/posts', actionLogger, postRouter);

// Error-Handler
app.use(errorHandler);

app.listen(port, () => console.log(`\x1b[34mMain app listening at http://localhost:${port}\x1b[0m`));
