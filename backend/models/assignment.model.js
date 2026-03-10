import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        required: true,
    },
    tables: [
        {
            name: {type:String, required: true},
            columns: {type: [String], required: true}   
        },
    ],
    solutionQuery: {
        type: String,
        required: true
    }

});

const Assignment = mongoose.model('Assignment', assignmentSchema);

export default Assignment;