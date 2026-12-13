/* ============ CLASS ROUTINE — easy to edit ============
   Each slot = [time, room, course code, course name, teacher]. Leave teacher "" when the routine does not name one.
   To add or change a semester, copy a {code:...} block. Semester codes: 1-1 … 4-2. Days: Sunday … Thursday.
   "dates" = Important Dates block shown at the top of the Class Routine page. ============ */
const ROUTINE = {
  university: "Shahjalal University of Science and Technology, Sylhet",
  dept: "Department of Statistics",
  effective: "15 December 2026",
  dates: [
    ["Class Starts", "1 December 2026"],
    ["1st Term Test", "25 January 2027"],
    ["2nd Term Test", "29 March 2027"],
    ["Class Ends", "15 April 2027"],
    ["PL Starts", "16 April 2027"],
    ["Exam Starts", "27 April 2027 to 24 June 2027"],
  ],
  semesters: [
    { code: "1-2", label: "1st Year · 2nd Semester", short: "1st Yr · 2nd Sem", days: [
      { day: "Sunday", slots: [
        ["8:00 – 9:50", "R312", "STA1254", "Sampling Techniques- I Lab", "Md. Sadakin Islam"],
        ["10:00 – 10:50", "R312", "SPS1205", "Introduction to Financial Mathematics", "Sumaiya Tasnim"],
        ["11:00 – 11:50", "R312", "ENG1209", "Academic Writing", ""],
        ["12:00 – 12:50", "R312", "MAT1207", "Linear Algebra", ""],
      ] },
      { day: "Monday", slots: [
        ["2:00 – 2:50", "R312", "MAT1207", "Linear Algebra", ""],
        ["3:00 – 3:50", "R312", "STA1251", "Introduction to Probability", "Abdullah Al Islam"],
        ["4:00 – 4:50", "R312", "STA1253", "Sampling Techniques- I", "Md. Sadakin Islam"],
      ] },
      { day: "Tuesday", slots: [
        ["8:00 – 8:50", "R314", "STA1253", "Sampling Techniques- I", "Md. Sadakin Islam"],
        ["9:00 – 9:50", "R314", "SPS1205", "Introduction to Financial Mathematics", "Sumaiya Tasnim"],
        ["10:00 – 10:50", "R314", "STA1251", "Introduction to Probability", "Abdullah Al Islam"],
        ["11:00 – 12:50", "R314", "STA1256", "Introduction to Computer and SPSS", "Md. Ahmed Kabir Chowdhury"],
      ] },
      { day: "Wednesday", slots: [
        ["2:00 – 2:50", "R312", "STA1253", "Sampling Techniques- I", "Md. Sadakin Islam"],
        ["3:00 – 3:50", "R312", "STA1251", "Introduction to Probability", "Abdullah Al Islam"],
        ["4:00 – 4:50", "R312", "MAT1207", "Linear Algebra", ""],
      ] },
      { day: "Thursday", slots: [
        ["8:00 – 8:50", "R314", "SPS1205", "Introduction to Financial Mathematics", "Sumaiya Tasnim"],
        ["9:00 – 10:50", "R314", "STA1254", "Sampling Techniques- I Lab", "Md. Sadakin Islam"],
        ["11:00 – 11:50", "R314", "ENG1209", "Academic Writing", ""],
        ["12:00 – 12:50", "R314", "STA1256", "Introduction to Computer and SPSS", "Md. Ahmed Kabir Chowdhury"],
      ] },
    ] },
    { code: "2-2", label: "2nd Year · 2nd Semester", short: "2nd Yr · 2nd Sem", days: [
      { day: "Sunday", slots: [
        ["2:00 – 4:50", "R314", "CSE2211", "Database Management & Programming Lab", ""],
      ] },
      { day: "Monday", slots: [
        ["8:00 – 9:50", "R314", "STA2252", "Regression Analysis – I Lab", "Dr. Khalidur Rahman"],
        ["10:00 – 10:50", "R314", "ECO2207", "Principles of Macroeconomics", ""],
        ["11:00 – 11:50", "R314", "CSE2209", "Database Management & Programming", ""],
        ["12:00 – 12:50", "R314", "MAT2203", "Numerical Methods", ""],
        ["2:00 – 2:50", "R318", "MAT2203", "Numerical Methods", ""],
        ["3:00 – 3:50", "R318", "CSE2209", "Database Management & Programming", ""],
        ["4:00 – 4:50", "R318", "MAT2205", "Real Analysis", ""],
      ] },
      { day: "Tuesday", slots: [
        ["2:00 – 2:50", "R314", "MAT2205", "Real Analysis", ""],
        ["3:00 – 3:50", "R314", "STA2252", "Regression Analysis – I Lab", "Dr. Khalidur Rahman"],
        ["4:00 – 4:50", "R314", "MAT2203", "Numerical Methods", ""],
      ] },
      { day: "Wednesday", slots: [
        ["8:00 – 9:50", "R314", "STA2251", "Regression Analysis – I", "Dr. Khalidur Rahman"],
        ["10:00 – 10:50", "R314", "MAT2205", "Real Analysis", ""],
        ["11:00 – 1:50", "R314", "CSE2211", "Database Management & Programming Lab", ""],
      ] },
      { day: "Thursday", slots: [
        ["2:00 – 2:50", "R318", "STA2251", "Regression Analysis – I", "Dr. Khalidur Rahman"],
        ["3:00 – 4:50", "R318", "ECO2207", "Principles of Macroeconomics", ""],
      ] },
    ] },
    { code: "3-1", label: "3rd Year · 1st Semester", short: "3rd Yr · 1st Sem", days: [
      { day: "Sunday", slots: [
        ["8:00 – 9:50", "R314", "STA3151", "Design & Analysis of Experiments- I", "Dr. Mohammad Romel Bhuia"],
        ["10:00 – 11:50", "R314", "STA3157", "Linear Programming", "Israt Jahan"],
        ["12:00 – 12:50", "R314", "STA3153", "Statistical Inference", "Dr. Mohammad Anamul Haque"],
      ] },
      { day: "Monday", slots: [
        ["2:00 – 3:50", "R314", "STA3154", "Statistical Inference Lab", "Dr. Mohammad Anamul Haque"],
        ["4:00 – 4:50", "R314", "STA3151", "Design & Analysis of Experiments- I", "Dr. Mohammad Romel Bhuia"],
      ] },
      { day: "Tuesday", slots: [
        ["8:00 – 8:50", "R312", "STA3155", "Statistical Simulation and Data Analysis with R & Python", "Abdul Mazed"],
        ["9:00 – 9:50", "R312", "STA3156", "Statistical Simulation and Data Analysis with R & Python Lab", "Abdul Mazed"],
        ["10:00 – 10:50", "R312", "STA3157", "Linear Programming", "Israt Jahan"],
        ["11:00 – 12:50", "R312", "STA3154", "Statistical Inference Lab", "Dr. Mohammad Anamul Haque"],
      ] },
      { day: "Wednesday", slots: [
        ["2:00 – 2:50", "R314", "STA3155", "Statistical Simulation and Data Analysis with R & Python", "Abdul Mazed"],
        ["3:00 – 4:50", "R314", "STA3152", "Design & Analysis of Experiments- I Lab", "Dr. Mohammad Romel Bhuia"],
      ] },
      { day: "Thursday", slots: [
        ["8:00 – 9:50", "R312", "STA3152", "Design & Analysis of Experiments- I Lab", "Dr. Mohammad Romel Bhuia"],
        ["10:00 – 10:50", "R312", "STA3157", "Linear Programming", "Israt Jahan"],
        ["11:00 – 12:50", "R312", "STA3153", "Statistical Inference", "Dr. Mohammad Anamul Haque"],
        ["2:00 – 4:50", "R314", "STA3156", "Statistical Simulation and Data Analysis with R & Python Lab", "Abdul Mazed"],
      ] },
    ] },
    { code: "4-1", label: "4th Year · 1st Semester", short: "4th Yr · 1st Sem", days: [
      { day: "Sunday", slots: [
        ["2:00 – 2:50", "R312", "STA4154", "Applied Statistics Lab", "Dr. Ahmad Kabir"],
        ["3:00 – 4:50", "R312", "STA4158", "Sampling Techniques- II Lab", "Dr. Kanis Fatama Ferdushi"],
      ] },
      { day: "Monday", slots: [
        ["8:00 – 9:50", "R312", "STA4156", "Design & Analysis of Experiments- II Lab", "Dr. Mirza Nazmul Hasan"],
        ["10:00 – 11:50", "R312", "STA4154", "Applied Statistics Lab", "Dr. Ahmad Kabir"],
        ["12:00 – 12:50", "R312", "STA4151", "Economic Statistics", "Dr. Mohammad Ohid Ullah"],
      ] },
      { day: "Tuesday", slots: [
        ["8:00 – 8:50", "R318", "STA4153", "Applied Statistics", "Dr. Ahmad Kabir"],
        ["9:00 – 10:50", "R318", "STA4158", "Sampling Techniques- II Lab", "Dr. Kanis Fatama Ferdushi"],
        ["11:00 – 12:50", "R318", "STA4151", "Economic Statistics", "Dr. Mohammad Ohid Ullah"],
        ["2:00 – 4:50", "R312", "STA4155", "Design & Analysis of Experiments- II", "Dr. Mirza Nazmul Hasan"],
      ] },
      { day: "Wednesday", slots: [
        ["8:00 – 9:50", "R312", "STA4156", "Design & Analysis of Experiments- II Lab", "Dr. Mirza Nazmul Hasan"],
        ["10:00 – 11:50", "R312", "STA4152", "Economic Statistics Lab", "Dr. Mohammad Ohid Ullah"],
        ["12:00 – 12:50", "R312", "STA4157", "Sampling Techniques- II", "Dr. Kanis Fatama Ferdushi"],
        ["2:00 – 3:50", "R318", "STA4153", "Applied Statistics", "Dr. Ahmad Kabir"],
        ["4:00 – 4:50", "R318", "STA4157", "Sampling Techniques- II", "Dr. Kanis Fatama Ferdushi"],
      ] },
      { day: "Thursday", slots: [
        ["2:00 – 3:50", "R312", "STA4152", "Economic Statistics Lab", "Dr. Mohammad Ohid Ullah"],
        ["4:00 – 4:50", "R312", "STA4157", "Sampling Techniques- II", "Dr. Kanis Fatama Ferdushi"],
      ] },
    ] },
    { code: "4-2", label: "4th Year · 2nd Semester", short: "4th Yr · 2nd Sem", days: [
      { day: "Sunday", slots: [
        ["8:00 – 9:50", "R318", "STA452", "Multivariate Analysis", "Dr. Luthful Alahi Kawsar"],
        ["10:00 – 11:50", "R318", "STA454L", "Biostatistics and Epidemiology Lab", "Dr. Md Zakir Hossain"],
        ["12:00 – 12:50", "R318", "STA456", "Generalized Linear Models", "Dr. Nahid Sultana"],
        ["3:00 – 3:50", "R318", "STA491", "Comprehensive (optional)", "Dr Md Nazrul Islam"],
      ] },
      { day: "Monday", slots: [
        ["8:00 – 9:50", "R318", "STA452L", "Multivariate Analysis Lab", "Dr. Luthful Alahi Kawsar"],
        ["10:00 – 11:50", "R318", "STA454L", "Biostatistics and Epidemiology Lab", "Dr. Md Zakir Hossain"],
        ["12:00 – 12:50", "R318", "STA458", "Research Methodology", "Dr. Md. Azizul Baten"],
        ["3:00 – 3:50", "R309", "STA491", "Comprehensive (optional)", "Dr Md Nazrul Islam"],
      ] },
      { day: "Tuesday", slots: [
        ["2:00 – 2:50", "R318", "STA452", "Multivariate Analysis", "Dr. Luthful Alahi Kawsar"],
        ["3:00 – 4:50", "R318", "STA456L", "Generalized Linear Models Lab", "Dr. Nahid Sultana"],
      ] },
      { day: "Wednesday", slots: [
        ["8:00 – 9:50", "R318", "STA454", "Biostatistics and Epidemiology", "Dr. Md Zakir Hossain"],
        ["10:00 – 10:50", "R318", "STA458", "Research Methodology", "Dr. Md. Azizul Baten"],
        ["11:00 – 12:50", "R318", "STA456", "Generalized Linear Models", "Dr. Nahid Sultana"],
        ["3:00 – 3:50", "R309", "STA491", "Comprehensive (optional)", "Dr Md Nazrul Islam"],
      ] },
      { day: "Thursday", slots: [
        ["8:00 – 9:50", "R318", "STA456L", "Generalized Linear Models Lab", "Dr. Nahid Sultana"],
        ["10:00 – 10:50", "R318", "STA454", "Biostatistics and Epidemiology", "Dr. Md Zakir Hossain"],
        ["11:00 – 12:50", "R318", "STA452L", "Multivariate Analysis Lab", "Dr. Luthful Alahi Kawsar"],
      ] },
    ] },
  ]
};
