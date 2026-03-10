import Assignment from "../models/assignment.model.js";
import main from "../service/gemini.service.js";

const hint = async (req, res) => {
    try {
        const assignmentId = req.params.assignmentId;
        if (!assignmentId) {
            return res.status(400).json({ message: "Assignment ID is required" });
        };
        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) {
            return res.status(404).json({ message: "Assignment not found" });
        }
        try {
            const hintMessage = await main(assignment.description);
            res.status(200).json({ hint: hintMessage });
        } catch (error) {
            console.log(error.message);
            res.status(500).json({ message:"Failed to generate hint" });
        }

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message:"Failed to generate hint" });
    }
};

export {
    hint
};  