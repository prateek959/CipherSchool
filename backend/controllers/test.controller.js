import pool from "../config/postgres.js";
import Assignment from "../models/assignment.model.js";

const testQuery = async (req, res) => {
  try {
    const { query } = req.body;
    const assignmentId = req.params.assignmentId;

    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }


    const lowerquery = query.trim().toLowerCase();
    if (!lowerquery.startsWith("select")) {
      return res.status(400).json({ message: "Only SELECT queries are allowed" });
    }

    let result;
    try {
      result = await pool.query(query);
    } catch (error) {
      return res.status(400).json({ message: "Error executing query: " + error.message });
    }

    const expectedResult = await pool.query(assignment.solutionQuery);

    const sortRows = (rows) =>
      rows.sort((a, b) =>
        JSON.stringify(a).localeCompare(JSON.stringify(b))
      );

    const sortedResult = sortRows(result.rows);
    const sortedExpected = sortRows(expectedResult.rows);

    if (sortedResult.length !== sortedExpected.length) {
      return res.status(400).json({ message: "Incorrect result." });
    }

    for (let i = 0; i < sortedExpected.length; i++) {
      const resultRow = sortedResult[i];
      const expectedRow = sortedExpected[i];

      for (let key in expectedRow) {
        if (resultRow[key] !== expectedRow[key]) {
          return res.status(400).json({ message: "Incorrect result." });
        }
      }
    }

  
    res.status(200).json({ message: "Correct result!" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error: " + error.message });
  }
};

export { testQuery };