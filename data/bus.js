/* Bus schedule data (source: SUST Transport Office timetables dated 07/12/2026, effective 08/12/2026 until further notice).
   Two notices: (1) Student & staff buses, (2) BRTC double-decker buses for students.
   Trip row: [slot, campus departure time, pickup start time, pickup point, route].
   Morning trips start at a pickup point (start + point) and end at Campus; if a campus time is given, the bus leaves campus then to reach that pick-up.
   Other trips leave Campus at the campus time. Times are 12-hour clock without AM/PM: morning = Morning slot, 1-8 in other slots = PM. */
const A = " → ";
const r = s => s.split(">").map(x => x.trim()).join(A);
const BUS = {
  effective: "8 December 2026 (until further notice)",
  notes: [
    ["ℹ️", "Where a trip has no campus departure time, the bus starts from the pick-up point shown and ends at Campus."],
    ["🎓", "BRTC double-decker buses are for students only. Trips marked (Staff only) are for staff."],
    ["📅", "On days when the office is open but classes are closed, only one bus runs: from Tilagor at 8:25 AM and 9:25 AM, and from Campus at 1:10 PM and 5:15 PM."],
    ["📚", "At 5:15 PM, the two Naiorpul buses plus one more bus (three in total) run the Library trip, rotating in turn."],
    ["⚠️", "Roster may be changed at any time by the office. Drivers must run any trip as the office directs."]
  ],
  library: [],
  buses: [
    { name: "Sylhet Metro Sa 11-0023", type: "Driver: Rahat Ahmed", trips: [
      ["Morning", "7:40", "8:25", "Tilagor", r("Tilagor > Shibganj > Naiorpul > Kumarpara > Eidgah > Subid Bazar > Campus")],
      ["Afternoon", "1:10", "", "", r("Campus > Ambarkhana > Eidgah > Baluchar > Tilagor > Shibganj > Naiorpul > Kumarpara > Chowhatta > Rikabi Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Ambarkhana > Eidgah > Baluchar > Tilagor > Shibganj > Naiorpul > Kumarpara > Chowhatta > Rikabi Bazar > Campus")]
    ] },
    { name: "Sylhet Sa 11-0004", type: "Driver: Md. Abdul Mia", trips: [
      ["Morning", "7:40", "8:25", "Tilagor", r("Tilagor > Shibganj > Naiorpul > Kumarpara > Eidgah > Ambarkhana > Subid Bazar > Campus")],
      ["Afternoon", "1:10", "", "", r("Campus > Ambarkhana > Eidgah > Baluchar > Tilagor > Shibganj > Naiorpul > Kumarpara > Chowhatta > Rikabi Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Ambarkhana > Eidgah > Baluchar > Tilagor > Shibganj > Naiorpul > Kumarpara > Chowhatta > Rikabi Bazar > Campus")]
    ] },
    { name: "Sylhet Cha 08-0001", type: "Driver: Md. Shahin Mia", trips: [
      ["Morning", "7:50", "8:30", "Naiorpul", r("Naiorpul > Jail Road > Nayasarak Point > Chowhatta > Rikabi Bazar > Subid Bazar > Campus")],
      ["Afternoon", "1:10", "", "", r("Campus > Subid Bazar > Rikabi Bazar > Chowhatta > Kumarpara > Naiorpul > Jail Road > Chowhatta > Rikabi Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Subid Bazar > Rikabi Bazar > Chowhatta > Kumarpara > Naiorpul > Jail Road > Chowhatta; from Chowhatta at 6:30 PM to Ambarkhana")],
      ["Night", "8:10", "", "", r("Campus > Modina Market > Subid Bazar > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Modina Market > Campus")]
    ] },
    { name: "Sylhet Metro Sa 11-0002", type: "Driver: Mohammad Monsur", trips: [
      ["Morning", "7:50", "8:30", "Naiorpul", r("Naiorpul > Jail Road > Nayasarak Point > Chowhatta > Rikabi Bazar > Subid Bazar > Campus")],
      ["Afternoon", "1:10", "", "", r("Campus > Subid Bazar > Rikabi Bazar > Chowhatta > Kumarpara > Naiorpul > Jail Road > Chowhatta > Rikabi Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Subid Bazar > Rikabi Bazar > Chowhatta > Kumarpara > Naiorpul > Jail Road > Chowhatta; from Chowhatta at 6:30 PM to Ambarkhana")],
      ["Night", "8:10", "", "", r("Campus > Modina Market > Subid Bazar > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Modina Market > Campus")]
    ] },
    { name: "Sylhet Cha 08-0003", type: "Driver: Sahed Ahmed", trips: [
      ["Morning", "7:45", "8:30", "Osmani Shishu Udyan", r("Osmani Shishu Udyan > Bandar Point > Court Point > Taltola > Shekhghat Point > Rikabi Bazar > Subid Bazar > Campus")],
      ["Morning", "9:00", "9:35", "Eidgah", r("Eidgah > Ambarkhana > Subid Bazar > Modina Market > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Modina Market > Subid Bazar > Ambarkhana > Lamabazar Point > Shekhghat > Taltola > Court Point (Kin Bridge) > Campus")]
    ] },
    { name: "Sylhet Metro Sa 11-0022", type: "Driver: Md. Ali Hossain", trips: [
      ["Morning", "7:45", "8:35", "Lakkatura", r("Lakkatura > Ambarkhana > Subid Bazar > Campus")],
      ["Afternoon", "1:10", "", "", r("Campus > Modina Market > Ambarkhana > Lakkatura > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Modina Market > Ambarkhana > Lakkatura > Campus")]
    ] },
    { name: "Sylhet Metro Sa 11-0003", type: "Driver: Md. Sayek Ahmed", trips: [
      ["Morning", "7:50", "8:25", "Kadamtali", r("Kadamtali > Naiorpul > Kumarpara > Chowhatta > Rikabi Bazar > Subid Bazar > Modina Market > Campus")],
      ["Morning", "8:50", "9:35", "Eidgah", r("Eidgah > Ambarkhana > Subid Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Subid Bazar > Rikabi Bazar > Chowhatta > Kumarpara Point > Naiorpul > Kadamtali; same route back to Campus")]
    ] },
    { name: "Sylhet Metro Sa 11-0013", type: "Driver: Md. Farhad Hossain", trips: [
      ["Morning", "7:00", "7:30", "Naiorpul", r("Naiorpul > Jail Road > Nayasarak Point > Chowhatta > Rikabi Bazar > Subid Bazar > Campus")],
      ["Morning", "8:50", "9:25", "Tilagor", r("Tilagor > Shibganj > Naiorpul > Kumarpara > Eidgah > Ambarkhana > Subid Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Modina Market > Ambarkhana > Chowhatta > Rikabi Bazar > Campus")],
      ["Night", "8:10", "", "", r("Campus > Modina Market > Subid Bazar > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Modina Market > Campus")]
    ] },
    { name: "Sylhet Metro Sa 11-0014", type: "Driver: Md. Azir Uddin", trips: [
      ["Morning", "7:50", "8:30", "Kadamtali", r("Kadamtali > Naiorpul > Kumarpara > Chowhatta > Rikabi Bazar > Subid Bazar > Campus (Staff only)")],
      ["Afternoon", "1:10", "", "", r("Campus > Modina Market > Ambarkhana > Eidgah")],
      ["Evening", "5:10", "", "", r("Campus > Subid Bazar > Rikabi Bazar > Kumarpara > Naiorpul > Kadamtali; same route back to Campus (Staff only)")]
    ] },
    { name: "Sylhet Metro Sa 11-0001", type: "Driver: Md. Shahidur Rahman", trips: [
      ["Morning", "7:50", "8:35", "Eidgah", r("Eidgah > Ambarkhana > Subid Bazar > Campus")],
      ["Afternoon", "1:10", "", "", r("Campus > Subid Bazar > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Modina Market > Ambarkhana > Eidgah > Campus")]
    ] },
    { name: "Sylhet Sa 11-0011", type: "Driver: Md. Shikkir Ahmed", trips: [
      ["Morning", "7:00", "7:25", "Tilagor", r("Tilagor > Shibganj > Naiorpul > Kumarpara > Eidgah > Ambarkhana > Subid Bazar > Campus")],
      ["Morning", "8:50", "9:35", "Lakkatura", r("Lakkatura > Ambarkhana > Subid Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Subid Bazar > Ambarkhana > Chowhatta > Rikabi Bazar > Modina Market > Campus")]
    ] },
    { name: "Sylhet Sa 11-0009", type: "Driver: Md. Shahed Mia", trips: [
      ["Morning", "7:45", "8:30", "Tilagor", r("Tilagor > Naiorpul > Kumarpara > Chowhatta > Ambarkhana > Subid Bazar > Campus (Staff only)")],
      ["Morning", "9:00", "9:35", "Eidgah", r("Eidgah > Ambarkhana > Subid Bazar > Campus")],
      ["Evening", "5:10", "", "", r("Campus > Ambarkhana > Eidgah > Kumarpara > Naiorpul > Shibganj > Tilagor > Campus (Staff only)")]
    ] },
    { name: "Sylhet Metro Sa 11-0004", type: "Driver: Dhiren Das", trips: [
      ["Morning", "8:00", "8:35", "Eidgah", r("Eidgah > Ambarkhana > Subid Bazar > Campus")],
      ["Morning", "8:50", "9:30", "Naiorpul", r("Naiorpul > Jail Road > Nayasarak Point > Chowhatta > Rikabi Bazar > Subid Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Campus > Subid Bazar > Ambarkhana > Chowhatta > Rikabi Bazar > Modina Market > Campus")]
    ] },
    /* ---- BRTC double-decker buses (students only) ---- */
    { name: "BRTC Dhaka Metro Ba 11-6215", type: "BRTC Double-Decker (students)", trips: [
      ["Morning", "", "8:25", "Tilagor", r("Tilagor > Hatim Ali School > Lamapara Point > Shibganj > Mirabazar > Naiorpul > Kumarpara > Eidgah > Kolabakhani > Sapai > Ambarkhana > Dorshon Deuri > Mia Fazil Chisti > Subid Bazar > Londoni Road > Pathantula > Ragib Ali Rastar Mukh > Modina Market > Mount Adora > Surma A/A > Topoban > Main Gate > Campus")],
      ["Morning", "8:50", "9:25", "Tilagor", r("Tilagor > Hatim Ali School > Lamapara Point > Shibganj > Mirabazar > Naiorpul > Kumarpara > Eidgah > Kolabakhani > Sapai > Ambarkhana > Dorshon Deuri > Mia Fazil Chisti > Subid Bazar > Londoni Road > Pathantula > Ragib Ali Rastar Mukh > Modina Market > Mount Adora > Surma A/A > Topoban > Main Gate > Campus")],
      ["Afternoon", "1:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Mia Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah > T.B Gate > Baluchar > Tilagor > Naiorpul > Campus")],
      ["Evening", "4:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Chowhatta > Rikabi Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Main Gate > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Lovely Road > Subid Bazar > Mia Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah > T.B Gate > Baluchar > Tilagor > Naiorpul")]
    ] },
    { name: "BRTC Dhaka Metro Ba 11-5851", type: "BRTC Double-Decker (students)", trips: [
      ["Morning", "", "8:30", "Naiorpul", r("Naiorpul > Jail Road > Nayasarak > Chowhatta > Rikabi Bazar > Mirer Moydan > Subid Bazar > Londoni Road > Pathantula > Ragib Ali Rastar Mukh > Modina Market > Kalibari Rastar Mukh > Mount Adora > Surma A/A > Topoban > Main Gate > Campus")],
      ["Morning", "8:50", "9:30", "Naiorpul", r("Naiorpul > Jail Road > Nayasarak > Chowhatta > Rikabi Bazar > Mirer Moydan > Subid Bazar > Londoni Road > Pathantula > Ragib Ali Rastar Mukh > Modina Market > Kalibari Rastar Mukh > Mount Adora > Surma A/A > Topoban > Main Gate > Campus")],
      ["Afternoon", "1:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Mirer Moydan > Rikabi Bazar > Chowhatta > Nayasarak > Kumarpara > Naiorpul; same route back to Campus")],
      ["Evening", "4:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Chowhatta > Rikabi Bazar > Campus")],
      ["Evening", "5:15", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Mirer Moydan > Rikabi Bazar > Chowhatta > Kumarpara > Naiorpul")]
    ] },
    { name: "BRTC Dhaka Metro Ba 11-5899", type: "BRTC Double-Decker (students)", trips: [
      ["Morning", "", "9:35", "Eidgah", r("Eidgah > Kolabakhani > Sapai > Ambarkhana > Dorshon Deuri > Mia Fazil Chisti > Subid Bazar > Londoni Road > Pathantula > Ragib Ali Rastar Mukh > Modina Market > Kalibari Rastar Mukh > Mount Adora > Surma A/A > Topoban > Main Gate > Campus")],
      ["Afternoon", "1:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah; same route back to Campus")],
      ["Evening", "4:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah; same route back to Campus")],
      ["Evening", "5:15", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah; same route back to Campus")],
      ["Night", "7:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Pathantula > Modina Market > Akhalia > Campus")]
    ] },
    { name: "BRTC Bus (Naiorpul)", type: "BRTC Double-Decker (students)", trips: [
      ["Morning", "", "9:30", "Naiorpul", r("Naiorpul > Jail Road > Nayasarak > Chowhatta > Rikabi Bazar > Mirer Moydan > Subid Bazar > Londoni Road > Pathantula > Ragib Ali Rastar Mukh > Modina Market > Kalibari Rastar Mukh > Mount Adora > Surma A/A > Topoban > Main Gate > Campus")],
      ["Afternoon", "1:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Mirer Moydan > Rikabi Bazar > Chowhatta > Nayasarak > Kumarpara > Naiorpul; same route back to Campus")],
      ["Evening", "4:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah; same route back to Campus")],
      ["Evening", "5:15", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Campus")],
      ["Night", "7:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Mia Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah > T.B Gate > Baluchar > Tilagor > Naiorpul > Kumarpara > Eidgah > Subid Bazar > Campus")]
    ] },
    { name: "BRTC Bus (Tilagor)", type: "BRTC Double-Decker (students)", trips: [
      ["Morning", "", "9:25", "Tilagor", r("Tilagor > Hatim Ali School > Lamapara Point > Shibganj > Mirabazar > Naiorpul > Kumarpara > Eidgah > Sapai > Ambarkhana > Dorshon Deuri > Mia Fazil Chisti > Subid Bazar > Londoni Road > Pathantula > Ragib Ali Rastar Mukh > Modina Market > Mount Adora > Surma A/A > Topoban > Main Gate > Campus")],
      ["Afternoon", "1:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Mia Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah > T.B Gate > Baluchar > Tilagor > Naiorpul > Campus")],
      ["Evening", "4:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Sapai > Kolabakhani > Eidgah; same route back to Campus")],
      ["Evening", "5:15", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Campus")],
      ["Night", "7:10", "", "", r("Main Gate > Topoban > Surma A/A > Mount Adora > Kalibari Rastar Mukh > Modina Market > Ragib Ali Rastar Mukh > Pathantula > Londoni Road > Subid Bazar > Fazil Chisti > Dorshon Deuri > Ambarkhana > Chowhatta > Rikabi Bazar > Subid Bazar > Pathantula > Modina Market > Akhalia > Campus")]
    ] }
  ]
};
