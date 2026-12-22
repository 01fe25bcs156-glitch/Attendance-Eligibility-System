function calculateAttendance(totalClasses, attendedClasses) {

    // Calculate attendance percentage
    var percentage = (attendedClasses / totalClasses) * 100;

    // Determine eligibility
    var eligibility;

    if (percentage >= 75) {
        eligibility = "Eligible";
    }
    else if (percentage >= 65) {
        eligibility = "Condition required";
    }
    else {
        eligibility = "Not eligible";
    }

    // Calculate additional consecutive classes required
    var additionalClasses = 0;

    if (percentage < 75) {
        additionalClasses = Math.ceil(
            (75 * totalClasses - 100 * attendedClasses) / 25
        );
    }

    // Return all calculated values
    return {
        percentage: percentage,
        eligibility: eligibility,
        additionalClasses: additionalClasses
    };
}

// Export the function
module.exports = calculateAttendance;