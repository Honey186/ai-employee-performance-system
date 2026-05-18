const Employee = require("../models/Employee");

const getRecommendation = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ performanceScore: -1 });

    if (employees.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No employees found"
      });
    }

    const recommendations = employees.map((emp, index) => {
      let suggestion = "";

      if (emp.performanceScore >= 85) {
        suggestion = "Promotion recommended. Employee shows excellent performance.";
      } else if (emp.performanceScore >= 60) {
        suggestion = "Training recommended to improve advanced skills.";
      } else {
        suggestion = "Performance improvement plan required.";
      }

      return {
        rank: index + 1,
        name: emp.name,
        department: emp.department,
        performanceScore: emp.performanceScore,
        experience: emp.experience,
        skills: emp.skills,
        recommendation: suggestion
      };
    });

    res.status(200).json({
      success: true,
      message: "AI recommendations generated successfully",
      recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getRecommendation
};