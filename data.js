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
  // 2. BOOK 1 — SCIENCE EXPERIMENT PORTFOLIO
  // ------------------------------------------------------------------------
  book1: [
    {
      id: "EXP-PART-1",
      part: "PART 1 • EXPERIMENTS 01–10",
      title: "Foundational Physics & Mechanics Investigations",
      status: "COMPLETED",
      summary: "Structured laboratory records covering fundamental forces, motion, simple machines, and energy transfer.",
      aim: "To verify core physical principles through repeatable hands-on setups and accurate measurement.",
      theory: "Classical mechanics, conservation of energy, and mechanical advantage in basic physical systems.",
      materials: "Standard laboratory instruments, weights, pulleys, measuring scales, and timing apparatus.",
      procedure: "Assembled apparatus according to schematic, recorded three trial runs per variable, and calculated averages.",
      observations: "Measured values aligned closely with theoretical predictions once friction losses were accounted for.",
      conclusion: "Established baseline experimental discipline and structured documentation standards for the SIDIBAY archive.",
      pdfUrl: "assets/pdfs/Book1_Part1_Experiments_1_to_10.pdf"
    },
    {
      id: "EXP-PART-2",
      part: "PART 2 • EXPERIMENTS 11–25",
      title: "Electromagnetism, Circuits & Fluid Principles",
      status: "COMPLETED",
      summary: "Investigations into electromagnetic induction, DC circuit behavior, and fluid pressure transmission.",
      aim: "To explore electrical induction, series/parallel resistance behavior, and incompressible fluid force multiplication.",
      theory: "Faraday's Law of Electromagnetic Induction, Ohm's Law, and Pascal's Principle.",
      materials: "Copper coils, permanent magnets, multimeter, DC power supply, syringes, and tubing.",
      procedure: "Tested coil turn ratios, measured voltage/current drops, and tracked hydraulic force ratios.",
      observations: "Higher coil turns and faster magnetic flux changes produced measurable increases in induced voltage.",
      conclusion: "Confirmed core principles directly applied in Book 2 hydraulic mechanisms and electromechanical actuators.",
      pdfUrl: "assets/pdfs/Book1_Part2_Experiments_11_to_25.pdf"
    },
    {
      id: "EXP-026",
      part: "PART 3 • PLANNED (EXP 26+)",
      title: "Sensor Calibration & Actuator Response Study",
      status: "CONCEPT",
      summary: "Upcoming structured investigation into ultrasonic, infrared, and load-cell sensor accuracy under varying conditions.",
      aim: "To quantify sensor noise and response latency before integrating sensors into autonomous robotics builds.",
      theory: "Signal conditioning, analog-to-digital conversion resolution, and environmental interference.",
      materials: "Arduino microcontroller, ultrasonic/IR sensors, digital multimeter, calibration ruler.",
      procedure: "Planned: Collect 50 sample readings across fixed distances and evaluate standard deviation.",
      observations: "Awaiting setup and initial bench testing.",
      conclusion: "Pending experimental execution.",
      pdfUrl: ""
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
