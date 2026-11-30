/* ============ CLASS ROUTINE — easy to edit ============
   Each slot = [time, room, course code, course name, teacher]. Leave teacher "" when the routine does not name one.
   To add or change a semester, copy a {code:...} block. Semester codes: 1-1 … 4-2. Days: Sunday … Thursday. ============ */
const ROUTINE = {
  university: "Shahjalal University of Science and Technology, Sylhet",
  dept: "Department of Statistics",
  effective: "1 December 2026",
  semesters: [
    { code: "1-2", label: "1st Year · 2nd Semester", short: "1st Yr · 2nd Sem", days: [
      { day: "Sunday", slots: [
        ["9:00 – 10:35", "R312", "STA1254", "Sampling Techniques- I Lab", "Md. Sadakin Islam"],
        ["10:40 – 11:25", "R312", "SPS1205", "Financial Mathematics", "Sumaiya Tasnim"],
        ["11:30 – 12:15", "R312", "ENG1209", "Academic Writing", ""],
        ["12:20 – 1:05", "R312", "MAT1207", "Linear Algebra", ""],
      ] },
      { day: "Monday", slots: [
        ["1:35 – 2:20", "R312", "MAT1207", "Linear Algebra", ""],
        ["2:25 – 3:10", "R312", "STA1251", "Introduction to Probability", "Abdullah Al Islam"],
        ["3:15 – 4:00", "R312", "STA1253", "Sampling Techniques- I", "Md. Sadakin Islam"],
      ] },
      { day: "Tuesday", slots: [
        ["9:00 – 9:45", "R314", "STA1253", "Sampling Techniques- I", "Md. Sadakin Islam"],
        ["9:50 – 10:35", "R314", "SPS1205", "Financial Mathematics", "Sumaiya Tasnim"],
        ["10:40 – 11:25", "R314", "STA1251", "Introduction to Probability", "Abdullah Al Islam"],
        ["11:30 – 1:05", "R314", "STA1256", "Introduction to Computer and SPSS", "Md. Ahmed Kabir Chowdhury"],
      ] },
      { day: "Wednesday", slots: [
        ["1:35 – 2:20", "R312", "STA1253", "Sampling Techniques- I", "Md. Sadakin Islam"],
        ["2:25 – 3:10", "R312", "STA1251", "Introduction to Probability", "Abdullah Al Islam"],
        ["3:15 – 4:00", "R312", "MAT1207", "Linear Algebra", ""],
      ] },
      { day: "Thursday", slots: [
        ["9:00 – 9:45", "R314", "SPS1205", "Financial Mathematics", "Sumaiya Tasnim"],
        ["9:50 – 11:25", "R314", "STA1254", "Sampling Techniques- I Lab", "Md. Sadakin Islam"],
        ["11:30 – 12:15", "R314", "ENG1209", "Academic Writing", ""],
        ["12:20 – 1:05", "R314", "STA1256", "Introduction to Computer and SPSS", "Md. Ahmed Kabir Chowdhury"],
      ] },
    ] },
    { code: "2-2", label: "2nd Year · 2nd Semester", short: "2nd Yr · 2nd Sem", days: [
      { day: "Sunday", slots: [
        ["1:35 – 4:00", "R314", "CSE2211", "Database Management & Programming Lab", ""],
      ] },
      { day: "Monday", slots: [
        ["9:00 – 10:35", "R314", "STA2252", "Regression Analysis – I Lab", "Dr. Khalidur Rahman"],
        ["10:40 – 11:25", "R314", "ECO2207", "Principles of Macroeconomics", ""],
        ["11:30 – 12:15", "R314", "CSE2209", "Database Management & Programming", ""],
        ["12:20 – 1:05", "R314", "MAT2203", "Numerical Methods", ""],
        ["1:35 – 2:20", "R318", "MAT2203", "Numerical Methods", ""],
        ["2:25 – 3:10", "R318", "CSE2209", "Database Management & Programming", ""],
        ["3:15 – 4:00", "R318", "MAT2205", "Real Analysis", ""],
      ] },
      { day: "Tuesday", slots: [
        ["1:35 – 2:20", "R314", "MAT2205", "Real Analysis", ""],
        ["2:25 – 3:10", "R314", "STA2252", "Regression Analysis – I Lab", "Dr. Khalidur Rahman"],
        ["3:15 – 4:00", "R314", "MAT2203", "Numerical Methods", ""],
      ] },
      { day: "Wednesday", slots: [
        ["9:00 – 10:35", "R314", "STA2251", "Regression Analysis – I", "Dr. Khalidur Rahman"],
        ["10:40 – 11:25", "R314", "MAT2205", "Real Analysis", ""],
        ["11:30 – 1:05", "R314", "CSE2211", "Database Management & Programming Lab", ""],
      ] },
      { day: "Thursday", slots: [
        ["1:35 – 2:20", "R318", "STA2251", "Regression Analysis – I", "Dr. Khalidur Rahman"],
        ["2:25 – 4:00", "R318", "ECO2207", "Principles of Macroeconomics", ""],
      ] },
    ] },
    { code: "3-1", label: "3rd Year · 1st Semester", short: "3rd Yr · 1st Sem", days: [
      { day: "Sunday", slots: [
        ["9:00 – 10:35", "R314", "STA3151", "Design & Analysis of Experiments- I", "Dr. Mohammad Romel Bhuia"],
        ["10:40 – 12:15", "R314", "STA3157", "Linear Programming", "Israt Jahan"],
        ["12:20 – 1:05", "R314", "STA3153", "Statistical Inference", "Dr. Mohammad Anamul Haque"],
      ] },
      { day: "Monday", slots: [
        ["1:35 – 3:10", "R314", "STA3154", "Statistical Inference Lab", "Dr. Mohammad Anamul Haque"],
        ["3:15 – 4:00", "R314", "STA3151", "Design & Analysis of Experiments- I", "Dr. Mohammad Romel Bhuia"],
      ] },
      { day: "Tuesday", slots: [
        ["9:00 – 9:45", "R312", "STA3155", "Statistical Simulation and Data Analysis with R & Python", "Abdul Mazed"],
        ["9:50 – 10:35", "R312", "STA3156", "Statistical Simulation and Data Analysis with R & Python Lab", "Abdul Mazed"],
        ["10:40 – 11:25", "R312", "STA3157", "Linear Programming", "Israt Jahan"],
        ["11:30 – 1:05", "R312", "STA3154", "Statistical Inference Lab", "Dr. Mohammad Anamul Haque"],
      ] },
      { day: "Wednesday", slots: [
        ["1:35 – 2:20", "R314", "STA3155", "Statistical Simulation and Data Analysis with R & Python", "Abdul Mazed"],
        ["2:25 – 4:00", "R314", "STA3152", "Design & Analysis of Experiments- I Lab", "Dr. Mohammad Romel Bhuia"],
      ] },
      { day: "Thursday", slots: [
        ["9:00 – 10:35", "R312", "STA3152", "Design & Analysis of Experiments- I Lab", "Dr. Mohammad Romel Bhuia"],
        ["10:40 – 11:25", "R312", "STA3157", "Linear Programming", "Israt Jahan"],
        ["11:30 – 1:05", "R312", "STA3153", "Statistical Inference", "Dr. Mohammad Anamul Haque"],
        ["1:35 – 4:00", "R314", "STA3156", "Statistical Simulation and Data Analysis with R & Python Lab", "Abdul Mazed"],
      ] },
    ] },
    { code: "4-1", label: "4th Year · 1st Semester", short: "4th Yr · 1st Sem", days: [
      { day: "Sunday", slots: [
        ["1:35 – 2:20", "R312", "STA4154", "Applied Statistics Lab", "Dr. Ahmad Kabir"],
        ["2:25 – 4:00", "R312", "STA4158", "Sampling Techniques- II Lab", "Dr. Kanis Fatama Ferdushi"],
      ] },
      { day: "Monday", slots: [
        ["9:00 – 10:35", "R312", "STA4156", "Design & Analysis of Experiments- II Lab", "Dr. Mirza Nazmul Hasan"],
        ["10:40 – 12:15", "R312", "STA4154", "Applied Statistics Lab", "Dr. Ahmad Kabir"],
        ["12:20 – 1:05", "R312", "STA4151", "Economic Statistics", "Dr. Mohammad Ohid Ullah"],
      ] },
      { day: "Tuesday", slots: [
        ["9:00 – 9:45", "R318", "STA4153", "Applied Statistics", "Dr. Ahmad Kabir"],
        ["9:50 – 11:25", "R318", "STA4158", "Sampling Techniques- II Lab", "Dr. Kanis Fatama Ferdushi"],
        ["11:30 – 1:05", "R318", "STA4151", "Economic Statistics", "Dr. Mohammad Ohid Ullah"],
        ["1:35 – 4:00", "R312", "STA4155", "Design & Analysis of Experiments- II", "Dr. Mirza Nazmul Hasan"],
      ] },
      { day: "Wednesday", slots: [
        ["9:00 – 10:35", "R312", "STA4156", "Design & Analysis of Experiments- II Lab", "Dr. Mirza Nazmul Hasan"],
        ["10:40 – 12:15", "R312", "STA4152", "Economic Statistics Lab", "Dr. Mohammad Ohid Ullah"],
        ["12:20 – 1:05", "R312", "STA4157", "Sampling Techniques- II", "Dr. Kanis Fatama Ferdushi"],
        ["1:35 – 3:10", "R318", "STA4153", "Applied Statistics", "Dr. Ahmad Kabir"],
        ["3:15 – 4:00", "R318", "STA4157", "Sampling Techniques- II", "Dr. Kanis Fatama Ferdushi"],
      ] },
      { day: "Thursday", slots: [
        ["1:35 – 3:10", "R312", "STA4152", "Economic Statistics Lab", "Dr. Mohammad Ohid Ullah"],
        ["3:15 – 4:00", "R312", "STA4157", "Sampling Techniques- II", "Dr. Kanis Fatama Ferdushi"],
      ] },
    ] },
    { code: "4-2", label: "4th Year · 2nd Semester", short: "4th Yr · 2nd Sem", days: [
      { day: "Sunday", slots: [
        ["9:00 – 10:35", "R318", "STA452", "Multivariate Analysis", "Dr. Luthful Alahi Kawsar"],
        ["10:40 – 12:15", "R318", "STA454L", "Biostatistics and Epidemiology Lab", "Dr. Md Zakir Hossain"],
        ["12:20 – 1:05", "R318", "STA456", "Generalized Linear Models", "Dr. Nahid Sultana"],
        ["2:25 – 3:10", "R318", "STA491", "Comprehensive (optional)", "Dr Md Nazrul Islam"],
      ] },
      { day: "Monday", slots: [
        ["9:00 – 10:35", "R318", "STA452L", "Multivariate Analysis Lab", "Dr. Luthful Alahi Kawsar"],
        ["10:40 – 12:15", "R318", "STA454L", "Biostatistics and Epidemiology Lab", "Dr. Md Zakir Hossain"],
        ["12:20 – 1:05", "R318", "STA458", "Research Methodology", "Dr. Md. Azizul Baten"],
        ["2:25 – 3:10", "R309", "STA491", "Comprehensive (optional)", "Dr Md Nazrul Islam"],
      ] },
      { day: "Tuesday", slots: [
        ["1:35 – 2:20", "R318", "STA452", "Multivariate Analysis", "Dr. Luthful Alahi Kawsar"],
        ["2:25 – 4:00", "R318", "STA456L", "Generalized Linear Models Lab", "Dr. Nahid Sultana"],
      ] },
      { day: "Wednesday", slots: [
        ["9:00 – 10:35", "R318", "STA454", "Biostatistics and Epidemiology", "Dr. Md Zakir Hossain"],
        ["10:40 – 11:25", "R318", "STA458", "Research Methodology", "Dr. Md. Azizul Baten"],
        ["11:30 – 1:05", "R318", "STA456", "Generalized Linear Models", "Dr. Nahid Sultana"],
        ["2:25 – 3:10", "R309", "STA491", "Comprehensive (optional)", "Dr Md Nazrul Islam"],
      ] },
      { day: "Thursday", slots: [
        ["9:00 – 10:35", "R318", "STA456L", "Generalized Linear Models Lab", "Dr. Nahid Sultana"],
        ["10:40 – 11:25", "R318", "STA454", "Biostatistics and Epidemiology", "Dr. Md Zakir Hossain"],
        ["11:30 – 1:05", "R318", "STA452L", "Multivariate Analysis Lab", "Dr. Luthful Alahi Kawsar"],
      ] },
    ] }
  ]
};
