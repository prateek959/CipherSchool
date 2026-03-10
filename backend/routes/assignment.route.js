import express from 'express';
import { getAllAssignments, addAssignment, getAssignmentById } from '../controllers/assignment.controller.js';

const assignmentRouter = express.Router();


assignmentRouter.get('/',getAllAssignments);
assignmentRouter.post('/add',addAssignment);
assignmentRouter.get('/:assignmentId',getAssignmentById);


export default assignmentRouter;