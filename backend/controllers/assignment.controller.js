import Assignment from "../models/assignment.model.js";

const getAllAssignments =async (req, res) => {
    try {
        const assignments = await Assignment.find();
        if(assignments.length === 0) {
            return res.status(404).json({ message: "No assignments found" });
        }
        res.status(200).json(assignments);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Error fetching assignments" }); 
    }
};

const addAssignment = async (req, res) => { 
    try {
        const { title, description, difficulty, tables, solutionQuery } = req.body;
        if(!title || !description || !difficulty || !tables || !solutionQuery) {
            return res.status(400).json({ message: "All fields are required" });
        };
        const newAssignment = new Assignment({ title, description, difficulty, tables, solutionQuery });
        await newAssignment.save();
        res.status(201).json({ message: "Assignment added successfully" });
    } catch (error) {   
        console.log(error.message);
        res.status(500).json({ message: "Error adding assignment" });
    }
};         


const getAssignmentById = async (req, res) => {
    try {
        const assignmentId = req.params.assignmentId;   
        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) {
            return res.status(404).json({ message: "Assignment not found" });
        }   
        res.status(200).json(assignment);
    } catch (error) {   
        console.log(error.message);
        res.status(500).json({ message: "Error fetching assignment" });
    }
};


export {
    getAllAssignments,
    addAssignment,
    getAssignmentById
};