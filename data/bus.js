/* Bus schedule data (source: SUST Combined Bus Schedule, effective 26 July 2026).
   Trip row: [slot, campus departure time, pickup start time, pickup point, route].
   Morning trips start at a pickup point (start + point) and end at Campus; other trips leave Campus at the campus time.
   Times are 12-hour clock without AM/PM: morning = Morning slot, 1-8 in other slots = PM. */
const BUS = {
  effective: "26 July 2026",
  notes: [
    ["ℹ️", "Where a trip has no campus departure time, the bus starts from the pick-up point shown and ends at Campus."],
    ["🕔", "Two buses leave Chowhatta for campus at 5:40 PM and alternately run the 7:10 PM and 8:10 PM trips."],
    ["⚠️", "Roster may be changed at any time by the office."]
  ],
  library: ["Campus", "Ambarkhana", "Chowhatta", "Rikabi Bazar", "Subid Bazar", "Campus"],
  buses: [
  {
    "name": "Double-Decker 1",
    "type": "BRTC Double-Decker (Tata)",
    "trips": [
      [
        "Morning",
        "",
        "8:25",
        "Tilagor",
        "Tilagor → Hatim Ali School → Lamapara Point → Shibganj → Mirabazar → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Londoni Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Morning",
        "8:50",
        "9:25",
        "Tilagor",
        "Tilagor → Hatim Ali School → Lamapara Point → Shibganj → Mirabazar → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Londoni Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus Main Gate → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh → Pathantula → Lovely Road → Subid Bazar → Ambarkhana → Eidgah → T.B Gate → Baluchar → Tilagor → Shibganj → Naiorpul → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus Main Gate → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh → Pathantula → Lovely Road → Subid Bazar → Ambarkhana → Eidgah → T.B Gate → Baluchar → Tilagor → Shibganj → Naiorpul (ends at Naiorpul)"
      ]
    ]
  },
  {
    "name": "Double-Decker 2",
    "type": "BRTC Double-Decker (Tata)",
    "trips": [
      [
        "Morning",
        "",
        "8:30",
        "Naiorpul",
        "Naiorpul → Jail Road → Nayasarak → Chowhatta → Rikabi Bazar → Mirer Moydan → Subid Bazar → Londoni Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Morning",
        "8:50",
        "9:30",
        "Naiorpul",
        "Naiorpul → Jail Road → Nayasarak → Chowhatta → Rikabi Bazar → Mirer Moydan → Subid Bazar → Londoni Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus Main Gate → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh → Pathantula → Lovely Road → Subid Bazar → Mirer Moydan → Rikabi Bazar → Chowhatta → Nayasarak → Kumarpara → Naiorpul → Naiorpul; same route back to Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus Main Gate → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh → Pathantula → Lovely Road → Subid Bazar → Mirer Moydan → Rikabi Bazar → Chowhatta → Nayasarak → Kumarpara → Naiorpul (ends at Naiorpul)"
      ]
    ]
  },
  {
    "name": "Double-Decker 3",
    "type": "BRTC Double-Decker (Tata)",
    "trips": [
      [
        "Morning",
        "",
        "8:35",
        "Eidgah",
        "Eidgah → Ambarkhana → Darshan Deuri → Mia Fazil Chisht → Subid Bazar → Lovely Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Morning",
        "8:50",
        "9:35",
        "Eidgah",
        "Eidgah → Ambarkhana → Darshan Deuri → Mia Fazil Chisht → Subid Bazar → Lovely Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus Main Gate → Topoban → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh (Samad House) → Pathantula → Lovely Road → Subid Bazar → Fazil Chisht → Darshan Deuri → Ambarkhana → Eidgah → same route back to Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus Main Gate → Topoban → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh (Samad House) → Pathantula → Lovely Road → Subid Bazar → Fazil Chisht → Darshan Deuri → Ambarkhana → Eidgah (ends at Eidgah)"
      ]
    ]
  },
  {
    "name": "Double-Decker 4",
    "type": "BRTC Double-Decker (Tata)",
    "trips": [
      [
        "Morning",
        "",
        "9:25",
        "Tilagor",
        "Tilagor → Hatim Ali School → Lamapara Point → Shibganj → Mirabazar → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Londoni Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus Main Gate → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh → Pathantula → Lovely Road → Subid Bazar → Ambarkhana → Eidgah → T.B Gate → Baluchar → Tilagor → Shibganj → Naiorpul → Campus"
      ],
      [
        "Evening",
        "5:10",
        "",
        "",
        "Campus Main Gate → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh → Pathantula → Lovely Road → Subid Bazar → Ambarkhana → Eidgah → T.B Gate → Baluchar → Tilagor → Shibganj → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Modina Market → Campus"
      ]
    ]
  },
  {
    "name": "Double-Decker 5",
    "type": "BRTC Double-Decker (Tata)",
    "trips": [
      [
        "Morning",
        "",
        "9:35",
        "Eidgah",
        "Eidgah → Ambarkhana → Darshan Deuri → Mia Fazil Chisht → Subid Bazar → Lovely Road → Pathantula → Modina Market → Akhalia → Surma A/A → Topoban → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus Main Gate → Topoban → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh (Samad House) → Pathantula → Lovely Road → Subid Bazar → Fazil Chisht → Darshan Deuri → Ambarkhana → Eidgah → same route back to Campus"
      ],
      [
        "Evening",
        "5:10",
        "",
        "",
        "Campus Main Gate → Topoban → Surma A/A → Akhalia → Modina Market → Ragib Ali Rastar Mukh (Samad House) → Pathantula → Lovely Road → Subid Bazar → Fazil Chisht → Darshan Deuri → Ambarkhana → Eidgah → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Tata 1",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:45",
        "8:25",
        "Tilagor",
        "Tilagor → Shibganj → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Ambarkhana → Eidgah → Baluchar → Tilagor → Shibganj → Naiorpul → Kumarpara → Chowhatta → Rikabi Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Ambarkhana → Eidgah → Baluchar → Tilagor → Shibganj → Naiorpul → Kumarpara → Chowhatta → Rikabi Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Tata 2",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:50",
        "8:25",
        "Tilagor",
        "Tilagor → Shibganj → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Ambarkhana → Eidgah → Baluchar → Tilagor → Shibganj → Naiorpul → Kumarpara → Chowhatta → Rikabi Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Ambarkhana → Eidgah → Baluchar → Tilagor → Shibganj → Naiorpul → Kumarpara → Chowhatta → Rikabi Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Tata 3",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:50",
        "8:30",
        "Naiorpul",
        "Naiorpul → Jail Road → Nayasarak Point → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Subid Bazar → Rikabi Bazar → Chowhatta → Kumarpara → Naiorpul → Jail Road → Chowhatta → Rikabi Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Modina Market → Subid Bazar → Rikabi Bazar → Chowhatta → Kumarpara → Naiorpul → Osmani Shishu Udyan → Bandar Point → Court Point → Taltola → Shekhghat Point → Rikabi Bazar → Subid Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Mitsubishi 1",
    "type": "Mitsubishi Bus",
    "trips": [
      [
        "Morning",
        "7:50",
        "8:30",
        "Naiorpul",
        "Naiorpul → Jail Road → Nayasarak Point → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ],
      [
        "Morning",
        "8:50",
        "9:30",
        "Naiorpul",
        "Naiorpul → Jail Road → Nayasarak Point → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Subid Bazar → Ambarkhana → Eidgah → Kumarpara → Naiorpul → Kadamtali → Campus"
      ],
      [
        "Night",
        "7:10",
        "",
        "",
        "Campus → Ambarkhana → Eidgah → Baluchar → Tilagor → Shibganj → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Tata 4",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:45",
        "8:30",
        "Lakkatura",
        "Lakkatura → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Lakkatura → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Lakkatura → Campus"
      ],
      [
        "Night",
        "8:10",
        "",
        "",
        "Campus → Ambarkhana → Chowhatta → Rikabi Bazar → Subid Bazar → Campus (Library trip)"
      ]
    ]
  },
  {
    "name": "Tata 5",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:50",
        "8:30",
        "Kadamtali",
        "Kadamtali → Naiorpul → Kumarpara → Chowhatta → Rikabi Bazar → Subid Bazar → Campus (Staff)"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Eidgah → Campus"
      ],
      [
        "Evening",
        "4:10",
        "",
        "",
        "Campus → Subid Bazar → Rikabi Bazar → Kumarpara → Naiorpul → Kadamtali → Campus (Staff)"
      ],
      [
        "Night",
        "8:10",
        "",
        "",
        "Campus → Ambarkhana → Chowhatta → Rikabi Bazar → Subid Bazar → Campus (Library trip)"
      ]
    ]
  },
  {
    "name": "Tata 6",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:45",
        "8:25",
        "Kadamtali",
        "Kadamtali → Naiorpul → Kumarpara → Chowhatta → Ambarkhana → Subid Bazar → Modina Market → Campus"
      ],
      [
        "Morning",
        "8:50",
        "9:25",
        "Tilagor",
        "Tilagor → Shibganj → Naiorpul → Kumarpara → Eidgah → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Ambarkhana → Chowhatta → Subid Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Tata 7",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:50",
        "8:35",
        "Eidgah",
        "Eidgah → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Ambarkhana → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Eidgah → Campus"
      ]
    ]
  },
  {
    "name": "Tata 8",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "8:50",
        "9:30",
        "Lakkatura",
        "Lakkatura → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Eidgah → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Eidgah → Campus"
      ]
    ]
  },
  {
    "name": "Tata 9",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:50",
        "8:35",
        "Eidgah",
        "Eidgah → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Morning",
        "9:00",
        "9:35",
        "Eidgah",
        "Eidgah → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Tata 10",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:45",
        "8:30",
        "Tilagor",
        "Tilagor → Naiorpul → Kumarpara → Chowhatta → Ambarkhana → Subid Bazar → Campus (Staff)"
      ],
      [
        "Afternoon",
        "1:10",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Eidgah → Campus"
      ],
      [
        "Evening",
        "4:10",
        "",
        "",
        "Campus → Ambarkhana → Eidgah → Naiorpul → Shibganj → Tilagor → Campus (Staff)"
      ],
      [
        "Night",
        "7:10",
        "",
        "",
        "Campus → Modina Market → Ambarkhana → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ]
    ]
  },
  {
    "name": "Tata 11",
    "type": "Tata Bus",
    "trips": [
      [
        "Morning",
        "7:45",
        "8:30",
        "Osmani Shishu Udyan",
        "Osmani Shishu Udyan → Bandar Point → Court Point → Taltola → Shekhghat Point → Rikabi Bazar → Subid Bazar → Campus"
      ],
      [
        "Morning",
        "9:00",
        "9:35",
        "Eidgah",
        "Eidgah → Ambarkhana → Subid Bazar → Campus"
      ],
      [
        "Evening",
        "4:20",
        "",
        "",
        "Campus → Ambarkhana → Chowhatta → Rikabi Bazar → Subid Bazar → Campus"
      ]
    ]
  }
]
};
