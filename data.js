/* ==========================================================================
   SIDIBAY ENGINEERING & ROBOTICS — LIVING ARCHIVE DATABASE (data.js)
   Edit this file directly on GitHub to add records or update statuses.
   Allowed Statuses: "CONCEPT", "IN PROGRESS", "TESTING", "COMPLETED"
   ========================================================================== */

const SIDIBAY_DATA = {

  // ------------------------------------------------------------------------
  // 1. LIVE ENGINEERING ACTIVITY (Section 7)
  // ------------------------------------------------------------------------
  activity: [
    {
      area: "SCIENCE EXPERIMENTS",
      status: "IN PROGRESS",
      updated: "Active Archive",
      description: "Documenting practical scientific investigations across Part 1 (Exp 1–10) and Part 2 (Exp 11–25), preparing Experiment 26+.",
      targetSection: "#book-1"
    },
    {
      area: "ENGINEERING PROJECTS",
      status: "IN PROGRESS",
      updated: "29 Catalogued Systems",
      description: "Developing mechanical linkages, hydraulic prototypes, and Arduino control architectures (SE-001 through SE-029).",
      targetSection: "#book-2"
    },
    {
      area: "FAILURES & IMPROVEMENTS",
      status: "TESTING",
      updated: "Continuous Log",
      description: "Recording wiring mistakes, power-supply drops, mechanical tolerances, and iterative design fixes.",
      targetSection: "#book-3"
    },
    {
      area: "IDEAS & DISCOVERIES",
      status: "CONCEPT",
      updated: "Growing Notebook",
      description: "Preserving early invention concepts, sketches, and engineering research notes until components are sourced.",
      targetSection: "#book-4"
    }
  ],

    // ------------------------------------------------------------------------
  // 2. BOOK 1 — SCIENCE EXPERIMENT PORTFOLIO (3 CLEAN CARDS + INNER RECORDS)
  // ------------------------------------------------------------------------
  book1: [
    {
      id: "EXP-PART-1",
      part: "PART 1 • EXPERIMENTS 01–10",
      title: "Foundational Physics & Mechanics Investigations",
      status: "COMPLETED",
      summary: "Structured laboratory records covering optics, refraction, infrared detection, electrostatics, electromagnetism, and magnetic fields.",
      pdfUrl: "assets/pdfs/Book_1_Science_Experiment_Portfolio.pdf",
      experiments: [
        { num: "01", title: "Refraction and Dispersion of Light", status: "COMPLETED", aim: "To observe light bending and separating into its color spectrum through a prism.", theory: "Snell's Law & wavelength-dependent refractive index.", materials: "Light source, prism, white screen.", procedure: "Directed a narrow light beam through a prism onto a screen.", observations: "Documented in Part 01 PDF.", conclusion: "Different wavelengths refract at different angles." },
        { num: "02", title: "Apparent Rising of a Coin in Water", status: "COMPLETED", aim: "To observe apparent depth vs. real depth at a water-air boundary.", theory: "Light bending away from the normal when exiting water into air.", materials: "Opaque cup, coin, water.", procedure: "Poured water into cup until hidden coin became visible.", observations: "Documented in Part 01 PDF.", conclusion: "Refraction shifts the apparent image upward." },
        { num: "03", title: "Broken Pencil Experiment", status: "COMPLETED", aim: "To demonstrate optical displacement of a partially submerged object.", theory: "Differential refraction across air and water interfaces.", materials: "Clear glass, water, pencil.", procedure: "Placed pencil obliquely in half-filled glass of water.", observations: "Documented in Part 01 PDF.", conclusion: "Submerged section appears bent at the waterline." },
        { num: "04", title: "Infrared Detection Using a Smartphone Camera", status: "COMPLETED", aim: "To detect invisible near-infrared LED emissions using a CMOS sensor.", theory: "Silicon camera sensors detect ~700–1000 nm near-IR.", materials: "IR remote control, smartphone camera.", procedure: "Pointed IR remote at camera lens while pressing buttons.", observations: "Documented in Part 01 PDF.", conclusion: "Camera sensor reveals flashing violet-white IR pulses." },
        { num: "05", title: "Electroscope", status: "COMPLETED", aim: "To detect static electric charge using conductive foil leaves.", theory: "Like charges repel, causing conductive leaves to diverge.", materials: "Insulated jar, metal rod, foil leaves.", procedure: "Brought a statically charged rod to the top terminal.", observations: "Documented in Part 01 PDF.", conclusion: "Leaves separate upon charge transfer and collapse when grounded." },
        { num: "06", title: "Faraday’s Electromagnetic Induction", status: "COMPLETED", aim: "To induce electric current by moving a magnet through a copper coil.", theory: "Faraday's Law of changing magnetic flux.", materials: "Copper coil, permanent magnet, galvanometer/multimeter.", procedure: "Moved magnet into and out of coil core.", observations: "Documented in Part 01 PDF.", conclusion: "Relative motion between magnet and coil induces EMF." },
        { num: "07", title: "Homemade Electromagnet", status: "COMPLETED", aim: "To build a switchable DC electromagnet using an iron core.", theory: "Ampère's Law & magnetic flux concentration in iron.", materials: "Iron core, insulated copper wire, DC battery, switch.", procedure: "Wrapped copper turns around iron core and energized briefly.", observations: "Documented in Part 01 PDF.", conclusion: "Attracted ferromagnetic objects while current flowed." },
        { num: "08", title: "Homemade Electric Motor", status: "COMPLETED", aim: "To convert DC electrical energy into continuous rotation.", theory: "Lorentz Force acting on a current-carrying armature loop.", materials: "Copper coil armature, permanent magnet, DC cell, supports.", procedure: "Balanced coil above magnet and applied DC power.", observations: "Documented in Part 01 PDF.", conclusion: "Achieved sustained rotational spin." },
        { num: "09", title: "Oersted’s Experiment", status: "COMPLETED", aim: "To show that electric current creates a magnetic field.", theory: "Right-Hand Grip Rule around a current-carrying wire.", materials: "Compass, straight wire, DC power source.", procedure: "Aligned wire over compass needle and closed circuit briefly.", observations: "Documented in Part 01 PDF.", conclusion: "Compass needle deflected perpendicular to current flow." },
        { num: "10", title: "Magnetic Field Lines", status: "COMPLETED", aim: "To map magnetic flux lines around bar magnets.", theory: "Field lines emerge from North pole and enter South pole.", materials: "Bar magnet, stiff white sheet, iron filings.", procedure: "Sprinkled iron filings over magnet-covered sheet.", observations: "Documented in Part 01 PDF.", conclusion: "Filings aligned along dipole magnetic field loops." }
      ]
    },
    {
      id: "EXP-PART-2",
      part: "PART 2 • EXPERIMENTS 11–25",
      title: "Electromagnetism, Circuits & Fluid Principles",
      status: "COMPLETED",
      summary: "Investigations into atomic structure, wave interference, photoelectric effect, optical devices, and hydraulic actuation.",
      pdfUrl: "assets/pdfs/Book_1_Part_2_Science_Experiment_Portfolio.pdf",
      experiments: [
        { num: "11", title: "Rutherford’s Atomic Model", status: "COMPLETED", aim: "To document nuclear atomic structure from alpha-scattering evidence.", theory: "Dense positive nucleus surrounded by empty space.", materials: "Part 02 reference diagrams & notes.", procedure: "Analyzed alpha-particle deflection angles.", observations: "Documented in Part 02 PDF.", conclusion: "Established foundational nuclear atomic model." },
        { num: "12", title: "Young’s Double-Slit Experiment", status: "COMPLETED", aim: "To study coherent wave superposition and interference fringes.", theory: "Path difference Δx = d sinθ creates bright/dark fringes.", materials: "Coherent light source, double-slit barrier, screen.", procedure: "Projected light through dual slits onto screen.", observations: "Documented in Part 02 PDF.", conclusion: "Confirmed wave interference behavior of light." },
        { num: "13", title: "Photoelectric Effect", status: "COMPLETED", aim: "To document photon-driven electron emission principles.", theory: "E = hf − φ; threshold frequency governs emission.", materials: "Part 02 documentation & sensor diagrams.", procedure: "Evaluated frequency, intensity, and photocurrent behavior.", observations: "Documented in Part 02 PDF.", conclusion: "Underpins solar cells, LDRs, and optical sensors." },
        { num: "14", title: "Simple Periscope", status: "COMPLETED", aim: "To redirect line of sight using two parallel 45° mirrors.", theory: "Law of Reflection across dual 45° plane surfaces.", materials: "Housing tube, two plane mirrors, 45° guide.", procedure: "Mounted parallel mirrors at 45° at opposite tube ends.", observations: "Documented in Part 02 PDF.", conclusion: "Produced clear elevated line-of-sight viewing." },
        { num: "15", title: "Pinhole Camera", status: "COMPLETED", aim: "To project an inverted real image through a small aperture.", theory: "Rectilinear propagation of light.", materials: "Light-tight box, foil pinhole, tracing screen.", procedure: "Aimed pinhole aperture at bright scene.", observations: "Documented in Part 02 PDF.", conclusion: "Projected inverted image onto viewing screen." },
        { num: "16", title: "Hydraulic Scissor / X Lifter", status: "IN PROGRESS", aim: "To test vertical platform lift using syringe hydraulics.", theory: "Pascal's Principle coupled with pantograph linkage.", materials: "X-frame links, pivot fasteners, syringes, tubing, water.", procedure: "Purged air from hydraulic line and tested lift cycles.", observations: "Active bench prototype under load evaluation.", conclusion: "In progress — informs Book 2 lifting mechanisms." }
      ]
    },
    {
      id: "EXP-PART-3",
      part: "PART 3 • PLANNED (EXP 26+)",
      title: "Sensor Calibration & Actuator Response Study",
      status: "PLANNED",
      summary: "Planned future investigations into ultrasonic, infrared, and analog sensor accuracy before robotics integration.",
      pdfUrl: "",
      experiments: []
    }
  ],

  // ------------------------------------------------------------------------
  // 3. BOOK 2 — ENGINEERING DESIGN & PRODUCT DEVELOPMENT ARCHIVE
  //    (Includes Active Builds + All 29 Proposed Concepts SE-001 to SE-029)
  // ------------------------------------------------------------------------
  book2: [
    // Active / Featured Studio Prototypes
    {
      id: "PRJ-HYD-01",
      modelCode: "SDB-HYD-ARM",
      revision: "Rev 1.2",
      category: "Hydraulics & Mechanics",
      title: "Hydraulic Robotic Arm Prototype",
      status: "IN PROGRESS",
      summary: "Multi-axis articulated robotic arm driven by syringe-based hydraulic cylinders to study fluid power kinematics.",
      problem: "Understanding multi-joint linkage geometry and fluid force transmission without expensive servo actuators.",
      mechanicalDesign: "4-DOF articulated arm constructed from rigid structural struts, pivot joints, and dual-syringe hydraulic lines.",
      electronics: "Purely mechanical-hydraulic testbed (future revision planned for electro-hydraulic valve control).",
      testing: "Bench-testing range of motion, joint backlash, and cylinder seal integrity under light payload.",
      safetyNotes: "Low-pressure water hydraulic system; inspect tubing joints to prevent leaks near electronics.",
      costing: "Estimated low-cost prototype materials; exact BOM tracked in build log."
    },
    {
      id: "PRJ-HYD-02",
      modelCode: "SDB-X-LIFT",
      revision: "Rev 1.0",
      category: "Hydraulics & Mechanics",
      title: "Hydraulic Scissor / X-Lifter Mechanism",
      status: "TESTING",
      summary: "Pantograph scissor-lift platform actuated by a central hydraulic cylinder to evaluate vertical load stability.",
      problem: "Achieving smooth vertical elevation with uniform platform leveling using a single linear actuator.",
      mechanicalDesign: "Cross-linked X-frame members with sliding base tracks and central hydraulic drive cylinder.",
      electronics: "Manual hydraulic actuation.",
      testing: "Evaluating vertical extension ratio, lateral rigidity, and pivot friction.",
      safetyNotes: "Keep fingers clear of scissor pinch points during extension and retraction cycles.",
      costing: "Structural framing and hydraulic syringes sourced from workshop stock."
    },

    // Complete 29 Proposed Concepts (SE-001 to SE-029)
    { id: "SE-001", modelCode: "SDB-SE001", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Mini Self-Balancing Robot", status: "CONCEPT", summary: "Two-wheeled inverted pendulum robot utilizing IMU sensor feedback and PID motor control." },
    { id: "SE-002", modelCode: "SDB-SE002", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Line-Following Robot", status: "CONCEPT", summary: "Autonomous wheeled chassis using infrared reflectance arrays to track high-contrast paths." },
    { id: "SE-003", modelCode: "SDB-SE003", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Intelligent Desk Companion", status: "CONCEPT", summary: "Interactive desktop robotic assistant combining servo motion, display feedback, and environmental awareness." },
    { id: "SE-004", modelCode: "SDB-SE004", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "STEM Programmable Robotic Arm", status: "CONCEPT", summary: "Educational multi-axis programmable robotic arm designed for repeatable pick-and-place demonstrations." },
    { id: "SE-005", modelCode: "SDB-SE005", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Mini Autonomous Warehouse Robot", status: "CONCEPT", summary: "Compact automated guided vehicle (AGV) concept for grid navigation and miniature payload transport." },
    { id: "SE-006", modelCode: "SDB-SE006", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Programmable Drawing Robot", status: "CONCEPT", summary: "2-axis CNC/plotter mechanism capable of translating geometric coordinates into physical pen drawings." },
    { id: "SE-007", modelCode: "SDB-SE007", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Solar-Powered Rover", status: "CONCEPT", summary: "Lightweight exploration rover powered by photovoltaic panels and rechargeable battery storage." },
    { id: "SE-008", modelCode: "SDB-SE008", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Camera-Equipped Mobile Robot", status: "CONCEPT", summary: "Remote-operated mobile platform featuring a live wireless camera feed for visual inspection." },
    { id: "SE-009", modelCode: "SDB-SE009", revision: "Rev 0.1", category: "Robotics & Autonomous Systems", title: "Expressive Interactive Robot", status: "CONCEPT", summary: "Human-friendly robot concept focused on expressive eye animations, sound cues, and responsive gestures." },
    { id: "SE-010", modelCode: "SDB-SE010", revision: "Rev 0.1", category: "Smart Electronics & Monitoring", title: "Smart Desk Information Station", status: "CONCEPT", summary: "Compact desktop telemetry unit displaying time, ambient temperature, humidity, and study timers." },
    { id: "SE-011", modelCode: "SDB-SE011", revision: "Rev 0.1", category: "Smart Electronics & Monitoring", title: "Smart Smoke Detection System", status: "CONCEPT", summary: "Early-warning gas/smoke sensor prototype with audible alarm. (Specialist safety review required before real deployment)." },
    { id: "SE-012", modelCode: "SDB-SE012", revision: "Rev 0.1", category: "Smart Electronics & Monitoring", title: "Air Quality Monitoring Device", status: "CONCEPT", summary: "Sensor module designed to measure particulate and indoor air quality trends." },
    { id: "SE-013", modelCode: "SDB-SE013", revision: "Rev 0.1", category: "Smart Electronics & Monitoring", title: "Smart Soil Monitoring Device", status: "CONCEPT", summary: "Capacitive moisture and temperature probe for monitoring plant hydration levels." },
    { id: "SE-014", modelCode: "SDB-SE014", revision: "Rev 0.1", category: "Smart Electronics & Monitoring", title: "Temperature & Humidity Monitor", status: "CONCEPT", summary: "Digital environmental logging station using calibrated DHT/BME sensors." },
    { id: "SE-015", modelCode: "SDB-SE015", revision: "Rev 0.1", category: "Smart Electronics & Monitoring", title: "Sound Detection System", status: "CONCEPT", summary: "Acoustic trigger module capable of detecting clap patterns or threshold decibel spikes." },
    { id: "SE-016", modelCode: "SDB-SE016", revision: "Rev 0.1", category: "Smart Electronics & Monitoring", title: "Smart Door Lock Prototype", status: "CONCEPT", summary: "Electronic keypad/RFID servo-actuated locking mechanism for educational access-control study." },
    { id: "SE-017", modelCode: "SDB-SE017", revision: "Rev 0.1", category: "Energy, Audio & Household Systems", title: "Solar Street Lighting System", status: "CONCEPT", summary: "Autonomous dusk-to-dawn LED lighting pole with solar charging and battery protection." },
    { id: "SE-018", modelCode: "SDB-SE018", revision: "Rev 0.1", category: "Energy, Audio & Household Systems", title: "Outdoor Bluetooth Speaker", status: "CONCEPT", summary: "Weather-resistant portable audio enclosure engineered for acoustic clarity and battery endurance." },
    { id: "SE-019", modelCode: "SDB-SE019", revision: "Rev 0.1", category: "Energy, Audio & Household Systems", title: "Compact Bluetooth Speaker", status: "CONCEPT", summary: "Miniaturized desktop wireless speaker focusing on clean enclosure geometry and passive bass response." },
    { id: "SE-020", modelCode: "SDB-SE020", revision: "Rev 0.1", category: "Energy, Audio & Household Systems", title: "Mini Water-Pump Fountain", status: "CONCEPT", summary: "Closed-loop micro-pump circulation system exploring fluid flow regulation." },
    { id: "SE-021", modelCode: "SDB-SE021", revision: "Rev 0.1", category: "Energy, Audio & Household Systems", title: "STEM Circuit-Building Robot Kit", status: "CONCEPT", summary: "Modular snap-together educational kit introducing beginners to circuits, motors, and sensors." },
    { id: "SE-022", modelCode: "SDB-SE022", revision: "Rev 0.1", category: "Advanced Exploration", title: "Mini Educational Drone", status: "CONCEPT", summary: "Lightweight quadcopter frame study focused on thrust-to-weight ratio and flight stabilization. (Supervised testing required)." },
    { id: "SE-023", modelCode: "SDB-SE023", revision: "Rev 0.1", category: "Advanced Exploration", title: "Camera Drone", status: "CONCEPT", summary: "Stabilized aerial imaging platform concept for overhead engineering documentation." },
    { id: "SE-024", modelCode: "SDB-SE024", revision: "Rev 0.1", category: "Advanced Exploration", title: "Underwater Exploration Robot", status: "CONCEPT", summary: "Tethered waterproof ROV concept exploring hull sealing, buoyancy, and thruster propulsion." },
    { id: "SE-025", modelCode: "SDB-SE025", revision: "Rev 0.1", category: "Automation & Agricultural Technology", title: "Mini Smart Conveyor Belt", status: "CONCEPT", summary: "Motorized belt transport system with optical object counting and variable speed control." },
    { id: "SE-026", modelCode: "SDB-SE026", revision: "Rev 0.1", category: "Automation & Agricultural Technology", title: "Automatic Plant Care System", status: "CONCEPT", summary: "Closed-loop irrigation controller combining soil moisture sensing with automated micro-pump watering." },
    { id: "SE-027", modelCode: "SDB-SE027", revision: "Rev 0.1", category: "Automation & Agricultural Technology", title: "Automatic Solar Tracker", status: "CONCEPT", summary: "Dual-LDR servo mount that orients a solar panel toward maximum light intensity." },
    { id: "SE-028", modelCode: "SDB-SE028", revision: "Rev 0.1", category: "Automation & Agricultural Technology", title: "Smart Parking Model", status: "CONCEPT", summary: "Automated gate barrier and slot-occupancy display model using IR sensors and micro-servos." },
    { id: "SE-029", modelCode: "SDB-SE029", revision: "Rev 0.1", category: "Automation & Agricultural Technology", title: "Automatic Object Sorting Machine", status: "CONCEPT", summary: "Color/size sensor conveyor system that diverts items into separate collection bins." }
    
    ],
  
  // ------------------------------------------------------------------------
  // 4. BOOK 3 — FAILURES, CHALLENGES & IMPROVEMENTS
  // ------------------------------------------------------------------------
  book3: [
    {
      id: "FAIL-001",
      ref: "Hydraulic Actuation Testing",
      title: "Air Bubbles & Pressure Loss in Syringe Lines",
      status: "COMPLETED",
      problem: "Spongy actuator movement and delayed response when pushing the master cylinder.",
      cause: "Trapped air pockets inside the flexible tubing compressed instead of transmitting force immediately.",
      action: "Purged the entire fluid circuit submerged in water and secured tubing ends with tight-fitting collars.",
      lesson: "Hydraulic systems depend on complete air evacuation; even small air pockets degrade mechanical precision."
    },
    {
      id: "FAIL-002",
      ref: "Arduino & Servo Prototyping",
      title: "Microcontroller Reset During High-Torque Servo Movement",
      status: "COMPLETED",
      problem: "The Arduino board unexpectedly rebooted whenever multiple motors started simultaneously.",
      cause: "Drawing motor stall current directly from the microcontroller's 5V regulator caused a sudden voltage brownout.",
      action: "Separated logic power from actuator power using an external battery supply with a shared common ground.",
      lesson: "Always isolate high-current actuators from sensitive control electronics and include decoupling capacitors."
    },
    {
      id: "FAIL-003",
      ref: "Structural Linkage Joints",
      title: "Lateral Wobble in Hand-Drilled Pivot Points",
      status: "IN PROGRESS",
      problem: "Noticeable side-to-side play across multi-bar mechanical linkages under load.",
      cause: "Slight drill-bit drift and unbushed fasteners allowed angular deflection at pivot joints.",
      action: "Testing wider bearing washers, tighter fastener tolerances, and jig-guided hole alignment.",
      lesson: "Precision at pivot points determines the accuracy of the entire mechanical assembly."
    }
  ],
  
  // ------------------------------------------------------------------------
  // 5. BOOK 4 — IDEAS & DISCOVERIES
  // ------------------------------------------------------------------------
  book4: [
    {
      id: "IDEA-001",
      title: "Modular Quick-Swap Sensor & Actuator Chassis",
      status: "CONCEPT",
      date: "2026",
      problem: "Rebuilding a new robot frame for every sensor test wastes materials and setup time.",
      solution: "Design a standardized perforated baseplate with uniform mounting hole spacing so sensors, motors, and controllers bolt on in minutes.",
      principles: "Standardized mechanical interfaces, modular design architecture."
    },
    {
      id: "IDEA-002",
      title: "Low-Cost Solar Dehydrator with Airflow Telemetry",
      status: "CONCEPT",
      date: "2026",
      problem: "Preserving agricultural produce efficiently requires controlled temperature and steady airflow.",
      solution: "Combine a passive solar thermal collector with low-power temperature/humidity sensors and solar-driven circulation fans.",
      principles: "Solar thermal convection, psychrometrics, low-power embedded monitoring."
    },
    {
      id: "IDEA-003",
      title: "Hybrid Pneumatic-Hydraulic Gripper Study",
      status: "CONCEPT",
      date: "2026",
      problem: "Rigid robotic grippers can crush delicate objects if force is not cushioned.",
      solution: "Explore controlled compliance in gripper linkages so jaws conform gently around irregular shapes.",
      principles: "Compliant mechanisms, force distribution, Pascal's principle."
    }
  ],
  
  // ------------------------------------------------------------------------
  // 6. FEATURED PROJECTS & ENGINEERING GALLERY
  //    (Replace image paths with your real workshop photos in assets/images/)
  // ------------------------------------------------------------------------
   gallery: [
    {
      title: "SIDIBAY Engineering Identity & Studio Emblem",
      category: "Brand & Studio",
      status: "COMPLETED",
      image: "assets/images/logo.png",
      caption: "Official SIDIBAY Engineering & Robotics emblem representing mechanical precision, electronics, and innovation."
    },
    {
      title: "Hydraulic Robotic Arm & Workshop Bench",
      category: "Hydraulic Mechanisms",
      status: "IN PROGRESS",
      image: "assets/images/bg-1.jpg",
      caption: "Multi-axis hydraulic linkage assembly and scissor lifter mechanism on the studio workbench."
    },
    {
      title: "Circuit Soldering & Hardware Assembly",
      category: "Arduino & Electronics",
      status: "TESTING",
      image: "assets/images/bg-2.jpg",
      caption: "Precision soldering and hardware assembly for embedded control modules."
    },
    {
      title: "Arduino & Relay Breadboard Prototyping",
      category: "Arduino & Electronics",
      status: "TESTING",
      image: "assets/images/bg-3.jpg",
      caption: "Microcontroller wiring, relay switching, and power-rail isolation testing."
    }
  ]
};
