import express from 'express';
import { testQuery } from '../controllers/test.controller.js';
import { hint } from '../controllers/hint.controller.js';

const testRouter = express.Router();

testRouter.post("/query/:assignmentId", testQuery);
testRouter.get("/hint/:assignmentId", hint);

export default testRouter;