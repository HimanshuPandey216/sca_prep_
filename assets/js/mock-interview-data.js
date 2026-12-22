(function () {
  "use strict";

  window.MOCK_INTERVIEW_SECTIONS = [
    {
      id: "section-a",
      code: "A",
      title: "Section A: Introduction and HR (Q1–Q8)",
      range: "Q1–Q8",
      count: 8
    },
    {
      id: "section-b",
      code: "B",
      title: "Section B: Supply Chain Knowledge (Q9–Q38)",
      range: "Q9–Q38",
      count: 30
    },
    {
      id: "section-c",
      code: "C",
      title: "Section C: Excel (Q39–Q65)",
      range: "Q39–Q65",
      count: 27
    },
    {
      id: "section-d",
      code: "D",
      title: "Section D: Real-Case Scenarios – Warehouse and Supply Chain (Q66–Q88)",
      range: "Q66–Q88",
      count: 23
    },
    {
      id: "section-e",
      code: "E",
      title: "Section E: Real-Case Scenarios – Excel and MIS Reporting (Q89–Q100)",
      range: "Q89–Q100",
      count: 12
    }
  ];

  window.MOCK_INTERVIEW_QUESTIONS = [
    /* ================= SECTION A: Q1–Q8 ================= */
    {
      num: 1,
      section: "section-a",
      q: "Tell me about yourself and why you want to work as a Supply Chain Associate.",
      a: "Use a present–past–future structure in under one minute: who you are now (your training, e.g. loading, unloading, picking, packing), what you have done (projects, internship, part-time work), and why this role suits you (you are organised, accurate, safety-minded and keen to learn WMS and Excel)."
    },
    {
      num: 2,
      section: "section-a",
      q: "In your own words, what does a Supply Chain Associate do in an in-plant warehouse?",
      a: "A Supply Chain Associate supports the smooth movement of raw materials, components and finished goods inside the plant or warehouse. The job covers unloading and loading with the right MHE, sorting and storage, stock counting, line feeding as per the BOM, picking, packing and dispatch, all while following SOPs, safety rules and ethics."
    },
    {
      num: 3,
      section: "section-a",
      q: "Which supply chain activity do you enjoy most – receiving, storage, line feeding, picking or packing – and why?",
      a: "Pick one honestly and give a reason. Example: “I enjoy picking and packing because accuracy matters – I check the picklist, quantity and condition of every item, and I like seeing an order leave correct and on time.”"
    },
    {
      num: 4,
      section: "section-a",
      q: "What are your main strengths, and what is one area you are working to improve?",
      a: "Give real strengths with proof (accuracy, punctuality, teamwork, willingness to learn). For improvement, choose something genuine that you are fixing, e.g. “I am practising Excel PivotTables so I can prepare stock reports faster.”"
    },
    {
      num: 5,
      section: "section-a",
      q: "How do you stay calm and accurate when dispatch deadlines are tight?",
      a: "I follow the picklist priority, plan my route, and double-check quantity before moving on. Accuracy comes before speed, because a wrong dispatch costs more time later. If I see a delay coming, I tell my supervisor early."
    },
    {
      num: 6,
      section: "section-a",
      q: "Why are SOPs and safety rules important, and how do you make sure you follow them when you are in a hurry?",
      a: "SOPs give one correct, safe and consistent way to do each task. Shortcuts cause damage, injuries and wrong shipments. Even in a hurry I wear the right PPE, use the checklist, and ask my supervisor if I am unsure."
    },
    {
      num: 7,
      section: "section-a",
      q: "Tell me about a time you made a mistake. What did you do about it?",
      a: "Use the STAR method: Situation, Task, Action, Result. Own the mistake, say how you reported it quickly, how you fixed it, and what you changed afterwards (for example, using a checklist). Never blame others."
    },
    {
      num: 8,
      section: "section-a",
      q: "Where do you see yourself in the next three to five years? Do you have any questions for us?",
      a: "Aim for growth: senior associate, inventory controller or warehouse supervisor, while building WMS and Excel skills. Good questions to ask: what training is given, what the shift pattern is, how safety is managed, and what the growth path looks like."
    },

    /* ================= SECTION B: Q9–Q38 ================= */
    {
      num: 9,
      section: "section-b",
      q: "What is the logistics sector and why is it important for a country’s economy?",
      a: "The logistics sector covers the collection, storage and delivery of goods to the required locations, and it monitors how well suppliers and distributors perform. The handbook notes that over 2.2 crore people depend on it, that it contributes around 15% of GDP, and that it strongly influences exports. Government steps include the National Logistics Policy, the (proposed) National Logistics Law, the Logistics Master Plan, national multimodal facilities and warehousing, and a National Logistics Workforce Strategy."
    },
    {
      num: 10,
      section: "section-b",
      q: "Name the five main components of the supply chain and logistics sector.",
      a: "(1) Storing, goods handling and warehouse management; (2) goods packaging and merging; (3) stock management; (4) transportation; (5) data management and control."
    },
    {
      num: 11,
      section: "section-b",
      q: "Name any six sub-sectors of the logistics sector.",
      a: "Any six of: warehouse management; land transport (about 60% of transport in India, rail about 33%, water about 7%); express and courier services; port terminals, ICD and CFS operations; export and import logistics; e-commerce (B2B, B2C, C2C, C2B); air cargo; cold chain; railway logistics; inland waterways and shipping; multimodal transportation."
    },
    {
      num: 12,
      section: "section-b",
      q: "What is cold chain logistics, and what is multimodal transportation?",
      a: "Cold chain logistics stores and moves perishable goods such as fruits, vegetables and farm produce in a controlled environment with humidity control; refrigerated vehicles used for this are called “reefer vehicles”. Multimodal transportation means one transport operator moves goods from point A to point B using more than one mode (road, rail, air, water)."
    },
    {
      num: 13,
      section: "section-b",
      q: "What are the main roles and responsibilities of a Supply Chain Associate?",
      a: "Loading and unloading with suitable MHE (checking damage and documents); handling in-plant stock (sorting, segregation, storage in cold or ambient areas); inventory counting and stock updates; line feeding as per the BOM and production schedule; order picking, kitting and packing; following safety, hygiene and PPE rules; operating pallet trucks, barcode scanners and the WMS; and acting with integrity and confidentiality."
    },
    {
      num: 14,
      section: "section-b",
      q: "Which other job roles does a Supply Chain Associate work with, and how?",
      a: "Warehouse supervisors (work plans, reporting problems); quality inspectors (inspection and segregating non-conforming items); production or assembly line operators (timely delivery and return of unused material); MHE operators (moving heavy loads safely); inventory and stock controllers (counts and reconciliation); dispatch and logistics teams (packing, labelling, loading); and health, safety and compliance officers (briefings and drills)."
    },
    {
      num: 15,
      section: "section-b",
      q: "What are the four categories of material handling equipment (MHE)? Give one example of each.",
      a: "(1) Storage and handling equipment – racks, bins, mezzanines; (2) bulk material handling – conveyor belts, hoppers, stackers and reclaimers; (3) industrial trucks – pallet trucks, forklifts, hand trucks, order pickers; (4) engineered systems – AGVs, AS/RS, robotic delivery systems."
    },
    {
      num: 16,
      section: "section-b",
      q: "What is the difference between a pallet truck, a walkie stacker and a forklift?",
      a: "A pallet truck is a hand-operated or electric machine that slides under a pallet to move it. A walkie stacker lifts and moves pallets like a forklift but has no seat – the operator walks with it (manual or powered). A forklift is a vehicle with a seated operator used to lift and carry heavy loads."
    },
    {
      num: 17,
      section: "section-b",
      q: "What is a GRN? Which other documents are used in in-plant operations?",
      a: "A Goods Receipt Note (GRN) is created when goods are received. It records supplier name, date, item description, quantity received, condition and remarks on damage or shortage, and it is the proof for stock updating and vendor communication. Other documents: material issue slip, inventory count sheets, packing list, shipping labels and dispatch slips, damage or discrepancy reports, daily activity reports, and quarantine and rejection logs."
    },
    {
      num: 18,
      section: "section-b",
      q: "Explain the commercial invoice, packing list and bill of lading.",
      a: "The commercial invoice is the seller’s invoice to the buyer and is needed to clear customs. The packing list describes the cargo and its packing, including marks and numbers on the boxes. The bill of lading is the transport contract and proof that the carrier received the goods in good condition; the holder controls the shipment."
    },
    {
      num: 19,
      section: "section-b",
      q: "Explain the unloading process step by step.",
      a: "Get the day’s vehicle unload plan; check the bay duty; arrange the right MHE and PPE; park the vehicle at the dock with stoppers; make an entry in the Gate Inward Register; open the vehicle in front of the driver and check for visible damage; unload using the right MHE into the staging area; do a blind count and tally it with the documents; have the supervisor fill the Goods Receipt Check List; inspect for damage, leaks or spillage; then scan, put away to the right location and update the system to generate the GRN."
    },
    {
      num: 20,
      section: "section-b",
      q: "What is a “blind count”, and why is cargo first kept in the staging area?",
      a: "A blind count means counting the cartons without looking at the documents, so the count is unbiased; it is then tallied with the documented quantity and must match. Cargo is kept in the staging area first so it can be counted and inspected before it enters the warehouse, which stops wrong or damaged goods from entering stock."
    },
    {
      num: 21,
      section: "section-b",
      q: "How is loading different from unloading, and why is loading so critical?",
      a: "Loading is the reverse of unloading: dispatching material to the customer or production. It is critical because it defines the customer service level and protects the cargo in transit. There must be no excess or short dispatch, so you check the vehicle with a vehicle checklist, record it in the Gate Outward Register and make sure count, packaging and labels are correct before loading."
    },
    {
      num: 22,
      section: "section-b",
      q: "Which exceptions can occur during unloading and loading, and how should you handle them?",
      a: "Examples: tampered carton – inform the supervisor and check contents and count; damaged goods – handle carefully, segregate, inform the supervisor; leak – confine it, keep the unit separate, refer to the MSDS for chemicals and inform the warehouse manager; count mismatch – recount, then inform the supervisor; damaged barcode – inform the supervisor and keep units separate; occupied put-away location – pause and wait for new instructions; incomplete labelling or count not matching the invoice at loading – do not load until it is corrected; unfit vehicle – refuse loading and inform supervisors."
    },
    {
      num: 23,
      section: "section-b",
      q: "What is an in-plant warehouse? List its fundamental tasks and the other types of warehouses.",
      a: "An in-plant warehouse is a facility with storage, handling equipment and people that manages processes from receipt of material to distribution. Fundamental tasks: goods receipt, verification and inspection, in-house transportation, storage and safe keeping, order management and load planning, goods dispatch, and information and goods flow management. Other types: field warehouses (central facility serving wholesalers and retailers) and bonded warehouses (licensed to store imported goods before customs duty is paid)."
    },
    {
      num: 24,
      section: "section-b",
      q: "What are the types of inventory, and what are ordering cost and carrying cost?",
      a: "The three types are raw material, work in progress and finished goods. Ordering cost is the total cost of placing orders for material or product; carrying (holding) cost is the cost of storing and handling inventory in the warehouse. The handbook notes inventory can be 50–80% of an organisation’s current assets, so it must be managed carefully, with regular counts checked against records."
    },
    {
      num: 25,
      section: "section-b",
      q: "How do you sort and segregate goods as per SOP?",
      a: "Refer to the receiving document or picklist (SKU, batch, quantity, storage conditions, special handling); prepare a clean, clear and marked sorting area; sort by the defined criteria such as type, batch and storage condition; label; move to the designated location; and update the records, always following the SOP."
    },
    {
      num: 26,
      section: "section-b",
      q: "What is kitting, and how is it different from a sub-assembly?",
      a: "Kitting groups all parts needed for an assembly into one kit so they reach the line together. It reduces turnaround time and complexity and is mostly made to order for customised assemblies. A sub-assembly is a partial section of the final assembly and is more common in mass production. Good kitting practice: define contents, group logically, pack suitably, label the kit and store kits separately."
    },
    {
      num: 27,
      section: "section-b",
      q: "What is line feeding, and how does Just-in-Time (JIT) help it?",
      a: "Line feeding is delivering the right parts to the production line at the right time as per the BOM and production schedule. The aim is to cut total operating cost (preparation, picking, transport and storage). JIT supplies parts only when needed, which reduces inventory. Good line feeding needs production-schedule awareness, efficient handling, quality control, clear communication and continuous improvement, plus returning unused or rejected material to the warehouse."
    },
    {
      num: 28,
      section: "section-b",
      q: "Which factors decide order priority, and which picking methods do you know?",
      a: "Priority depends on urgency (same-day or next-day), customer requirements and commitments, and inventory availability; follow the supervisor’s picklist or the WMS. Picking methods: single order picking, batch picking, zone picking and wave picking, chosen by layout, product type, equipment and order details."
    },
    {
      num: 29,
      section: "section-b",
      q: "How do you pack an order safely, and what details go on a shipping label?",
      a: "Use a clean packing table and a box of the right size; put heavy items at the bottom and light or delicate items on top; add cushioning or separators; seal all seams with strong tape. The shipping label carries recipient name, address and contact; sender details; order number or tracking reference; shipping method and service level; package weight and dimensions; and special handling notes. Then do final checks and move the package to the shipping area."
    },
    {
      num: 30,
      section: "section-b",
      q: "What do ethics and integrity mean at the workplace, and what is an escalation matrix?",
      a: "Ethics are principles of right conduct; integrity means being honest and consistent in following them, even when no one is watching. An escalation matrix shows whom to report an integrity or ethics violation to and in what order (line manager, compliance, HR, higher management). Reports are handled confidentially, and many organisations allow anonymous reporting where the law permits."
    },
    {
      num: 31,
      section: "section-b",
      q: "Which safety practices, PPE and 5S rules do you follow in a warehouse?",
      a: "Wear the right PPE for the task, keep aisles, exits, fire extinguishers and first-aid areas clear, store hazardous items in approved places, use correct lifting and ergonomic practice, and report unsafe conditions. 5S means Sort, Set in order, Shine, Standardise and Sustain, which keeps the workplace clean, organised and safe."
    },
    {
      num: 32,
      section: "section-b",
      q: "What is special about an FMCG warehouse, and what is a physical inventory count deviation?",
      a: "FMCG goods are fast-selling, low-cost, have a short shelf life, are widely distributed and are standardised, so stock turns quickly. A physical inventory count deviation is a difference between the physical count and the quantity in the WMS or records. It is handled by recounting, investigating, correcting, and reporting or escalating."
    },
    {
      num: 33,
      section: "section-b",
      q: "How are automotive components handled, and what is sequencing?",
      a: "Handling flow: receiving and inspection, storage, transportation to the line, assembly and installation, testing and quality control, then documentation. Sequencing is deciding the order in which components are assembled and installed so the line has no delays. It follows 7 SOP steps: define requirements, review line layout, determine resource constraints, develop the plan, implement, monitor and update, and document."
    },
    {
      num: 34,
      section: "section-b",
      q: "How do you segregate and protect electronic components?",
      a: "Identify, classify, label, package, store and then transport components. Use clear labels or colour coding to avoid mix-ups and anti-static or vacuum-sealed packaging to protect against damage and electrostatic discharge (ESD). Handle them carefully because they are sensitive to temperature, humidity and static."
    },
    {
      num: 35,
      section: "section-b",
      q: "What are the key points of handling pharmaceutical raw materials (de-dusting, storage, labelling)?",
      a: "De-dusting removes dust from tablets using compressed air with vibration (brush, rotary vibrating, uphill and horizontal de-dusters). Storage is controlled for temperature and humidity with 24×7 monitoring and measurement error below 0.2 °C and 3%; use FIFO and check expiry dates; approved material gets an “Approved” sticker and rejected material is quarantined. Labels must stay legible, carry product name, drug facts, active ingredients, warnings and directions, and use serialised, barcoded labels for traceability."
    },
    {
      num: 36,
      section: "section-b",
      q: "What is an MIS report and how do you prepare one?",
      a: "An MIS report turns raw data into information for management decisions. Steps: gather raw data from departments; decide the report structure; decide row and column headings; sort data under headings; filter out irrelevant data; build a dashboard template with Excel formulas and pivot tables; extract final results. Common types: summary reports, budgets, cash flow statements, inventory reports and predictive data."
    },
    {
      num: 37,
      section: "section-b",
      q: "Explain ABC, VED and FSN analysis.",
      a: "ABC ranks items by value: annual usage value = annual units sold × cost per unit; Class A items are the most valuable (about 70–80% of revenue). VED ranks by importance to operations: Vital (shortage stops production), Essential (shortage causes temporary loss) and Desirable (optional). FSN ranks by movement: Fast (turnover above 3), Slow (1 to 3) and Non-moving (below 1)."
    },
    {
      num: 38,
      section: "section-b",
      q: "What is inventory forecasting? Explain the Delphi method, time series and exponential smoothing.",
      a: "Forecasting (demand planning) estimates the inventory needed for a future period from history, trends and known events. Delphi: a panel of experts, run by a facilitator, gives forecasts in repeated rounds with feedback until they reach agreement. Time series: uses past data with four components – secular trend, seasonal, cyclical and irregular. Exponential smoothing: a weighted average where recent data gets the most weight and older data less."
    },

    /* ================= SECTION C: Q39–Q65 ================= */
    {
      num: 39,
      section: "section-c",
      subGroup: "Home tab",
      q: "What is the Home tab in Excel, and which groups does it contain?",
      aHtml: "<p>The Home tab is the primary tab in Excel used for basic formatting, editing, and data organization. Its main groups are <strong>Clipboard</strong>, <strong>Font</strong>, <strong>Alignment</strong>, <strong>Number</strong>, <strong>Styles</strong>, <strong>Cells</strong>, and <strong>Editing</strong>.</p>"
    },
    {
      num: 40,
      section: "section-c",
      subGroup: "Home tab",
      q: "What is Format Painter, and how do you use it on many cells?",
      aHtml: "<p>Format Painter copies all formatting (font, color, borders, number format) from one cell and applies it to another. To apply it to many separate cells or ranges, <strong>double-click</strong> the Format Painter icon, click or drag over all target cells, and press <strong>Esc</strong> when finished.</p>"
    },
    {
      num: 41,
      section: "section-c",
      subGroup: "Home tab",
      q: "What is the difference between Wrap Text and Merge & Center? When should you avoid merging cells?",
      aHtml: "<p><strong>Wrap Text</strong> displays long text on multiple lines inside a single cell without changing column width. <strong>Merge &amp; Center</strong> combines multiple selected cells into one large cell and centers the text. You should avoid merging cells inside raw data tables because it breaks sorting, filtering, formulas, and PivotTables.</p>"
    },
    {
      num: 42,
      section: "section-c",
      subGroup: "Home tab",
      q: "How do number formats work? Why might item codes such as 1, 2, 3 suddenly appear as dates like 01-01-1900?",
      aHtml: "<p>Number formats change how a value looks without changing the underlying data. Excel stores dates as serial numbers (where 1 equals 01-01-1900). If cells containing 1, 2, 3 were previously formatted as <strong>Date</strong>, Excel converts those numbers into calendar dates. Fix this by changing the format back to <strong>General</strong> or <strong>Number</strong>.</p>"
    },
    {
      num: 43,
      section: "section-c",
      subGroup: "Home tab",
      q: "How do you use Conditional Formatting to highlight stock below the reorder level?",
      aHtml: "<p>Select the stock quantity column → <strong>Home</strong> → <strong>Conditional Formatting</strong> → <strong>Highlight Cells Rules</strong> → <strong>Less Than...</strong> → enter the reorder level (or select the reorder level cell) → choose <strong>Light Red Fill with Dark Red Text</strong> → click <strong>OK</strong>.</p>"
    },
    {
      num: 44,
      section: "section-c",
      subGroup: "Home tab",
      q: "How do you sort and filter a stock list from the Home tab?",
      aHtml: "<p>Click any cell inside the stock list → <strong>Home</strong> → <strong>Editing group</strong> → <strong>Sort &amp; Filter</strong>. Choose <strong>Sort A to Z / Smallest to Largest</strong> to organize data, or click <strong>Filter</strong> to add drop-down arrows to column headers to isolate specific items, statuses, or warehouses.</p>"
    },
    {
      num: 45,
      section: "section-c",
      subGroup: "Home tab",
      q: "Which tools in the Editing group (AutoSum, Fill, Find & Select) do you use regularly?",
      aHtml: "<p><strong>AutoSum</strong> quickly inserts SUM, AVERAGE, COUNT, MAX, or MIN functions; <strong>Fill</strong> copies formulas or continues series (dates, item codes) down or across cells; <strong>Find &amp; Select</strong> locates specific SKUs, replaces spelling errors (Ctrl + H), or selects blank cells via <em>Go To Special</em>.</p>"
    },
    {
      num: 46,
      section: "section-c",
      subGroup: "Home tab",
      q: "What is Format as Table, and why is it useful?",
      aHtml: "<p><strong>Format as Table</strong> (Ctrl + T) converts a standard range into a structured Excel Table. It is useful because it adds automatic filter buttons, alternating row colors, easy total rows, and <strong>auto-expanding ranges</strong>—meaning any charts, formulas, or PivotTables linked to it automatically include newly added rows.</p>"
    },
    {
      num: 47,
      section: "section-c",
      subGroup: "Freeze Panes (View tab)",
      q: "Where is Freeze Panes in Excel, and why do we use it?",
      aHtml: "<p>Freeze Panes is located on the <strong>View</strong> tab in the <strong>Window</strong> group. We use it to lock specific header rows or ID columns in place so they remain visible while scrolling through large datasets.</p>"
    },
    {
      num: 48,
      section: "section-c",
      subGroup: "Freeze Panes (View tab)",
      q: "How do you freeze the top row and the first two columns together?",
      aHtml: "<p>To freeze Row 1 and Columns A &amp; B simultaneously, select cell <strong>C2</strong> (the cell immediately below the row and to the right of the columns you want frozen), go to <strong>View</strong> → <strong>Freeze Panes</strong> → <strong>Freeze Panes</strong>.</p>"
    },
    {
      num: 49,
      section: "section-c",
      subGroup: "Freeze Panes (View tab)",
      q: "How do you unfreeze panes? What is the difference between Freeze and Split, and does freezing repeat headings when printing?",
      aHtml: "<p>Go to <strong>View</strong> → <strong>Freeze Panes</strong> → <strong>Unfreeze Panes</strong>. <strong>Freeze</strong> locks rows/columns in place while scrolling smoothly, whereas <strong>Split</strong> divides the worksheet into separate scrollable windows. Freezing panes <strong>does not</strong> repeat headings when printing; for printing, use <strong>Page Layout</strong> → <strong>Print Titles</strong>.</p>"
    },
    {
      num: 50,
      section: "section-c",
      subGroup: "Insert tab",
      q: "What are the main groups of the Insert tab, and which do you use for reports?",
      aHtml: "<p>The main groups on the Insert tab are <strong>Tables, Illustrations, Add-ins, Charts, Tours, Sparklines, Filters, Links, Text</strong>, and <strong>Symbols</strong>. For warehouse and MIS reports, <strong>Tables</strong> (PivotTables), <strong>Charts</strong>, <strong>Sparklines</strong>, and <strong>Filters</strong> (Slicers/Timelines) are used most frequently.</p>"
    },
    {
      num: 51,
      section: "section-c",
      subGroup: "Insert tab",
      q: "How do you choose the right chart type (column, line, pie, combo)?",
      aHtml: "<ul><li><strong>Column/Bar Chart:</strong> Compare quantities across categories (e.g., stock by warehouse).</li><li><strong>Line Chart:</strong> Show trends over time (e.g., monthly dispatches).</li><li><strong>Pie Chart:</strong> Show percentage share of a whole (best for 5 or fewer categories).</li><li><strong>Combo Chart:</strong> Plot two different data scales together (e.g., units sold as columns and revenue or target % as a line).</li></ul>"
    },
    {
      num: 52,
      section: "section-c",
      subGroup: "Insert tab",
      q: "What are Sparklines and Slicers?",
      aHtml: "<p><strong>Sparklines</strong> are mini trend charts placed inside a single cell next to a row of data. <strong>Slicers</strong> are visual, clickable filter buttons connected to Excel Tables, PivotTables, or PivotCharts that let users filter reports interactively.</p>"
    },
    {
      num: 53,
      section: "section-c",
      subGroup: "Insert tab",
      q: "How do you make a chart clear and professional (title, axis, labels)?",
      aHtml: "<p>Give the chart a clear, descriptive <strong>Chart Title</strong>; add <strong>Axis Titles</strong> showing units (e.g., <em>Quantity in Units</em>); turn on <strong>Data Labels</strong> where helpful so readers don't have to guess bar heights; remove clutter like unnecessary gridlines; and keep colors consistent.</p>"
    },
    {
      num: 54,
      section: "section-c",
      subGroup: "PivotTable",
      q: "What is a PivotTable and why do we use it?",
      aHtml: "<p>A PivotTable is an interactive summary tool used to quickly group, count, sum, and compare thousands of rows of raw data without writing complex formulas.</p>"
    },
    {
      num: 55,
      section: "section-c",
      subGroup: "PivotTable",
      q: "What are the steps to create a PivotTable from a stock data sheet?",
      aHtml: "<p>Click any cell inside the clean stock dataset → <strong>Insert</strong> → <strong>PivotTable</strong> → verify the table/range → select <strong>New Worksheet</strong> → click <strong>OK</strong> → drag fields into Rows, Columns, Values, and Filters.</p>"
    },
    {
      num: 56,
      section: "section-c",
      subGroup: "PivotTable",
      q: "Explain the four areas of the PivotTable field list.",
      aHtml: "<ul><li><strong>Filters:</strong> Filters the entire PivotTable report by a high-level category (e.g., Warehouse or Year).</li><li><strong>Columns:</strong> Displays categories horizontally across the top.</li><li><strong>Rows:</strong> Displays categories vertically down the left side.</li><li><strong>Values:</strong> Performs calculations (Sum, Count, Average) on numeric fields.</li></ul>"
    },
    {
      num: 57,
      section: "section-c",
      subGroup: "PivotTable",
      q: "What are Value Field Settings and Show Values As?",
      aHtml: "<p><strong>Value Field Settings</strong> changes the calculation type (e.g., switching from <em>Count</em> to <em>Sum</em> or <em>Average</em>) and number formatting. <strong>Show Values As</strong> displays numbers as percentages or comparisons (such as <em>% of Grand Total</em>, <em>% of Column Total</em>, or <em>Difference From</em>).</p>"
    },
    {
      num: 58,
      section: "section-c",
      subGroup: "PivotTable",
      q: "How do you group dates or numbers in a PivotTable?",
      aHtml: "<p>Right-click any date or number inside the PivotTable row/column → select <strong>Group</strong> → for dates, select <strong>Months, Quarters</strong>, or <strong>Years</strong>; for numbers (like order quantities or stock age), set the starting value, ending value, and interval size → click <strong>OK</strong>.</p>"
    },
    {
      num: 59,
      section: "section-c",
      subGroup: "PivotTable",
      q: "How do you refresh a PivotTable, what is a calculated field, and what common errors can happen?",
      aHtml: "<p>Right-click the PivotTable and click <strong>Refresh</strong> (or go to <strong>PivotTable Analyze</strong> → <strong>Refresh All</strong>). A <strong>Calculated Field</strong> is a custom formula created inside a PivotTable using existing fields (e.g., <code>= 'Received Qty' - 'Issued Qty'</code>). Common errors include blank headers in source data, merged cells, text/blanks causing <em>Count</em> instead of <em>Sum</em>, and forgetting to refresh after updating data.</p>"
    },
    {
      num: 60,
      section: "section-c",
      subGroup: "PivotChart",
      q: "What is a PivotChart, and how is it different from a normal chart?",
      aHtml: "<p>A PivotChart is a visual chart linked directly to a PivotTable. Unlike a normal chart, rearranging, grouping, or filtering fields in the PivotTable immediately updates the PivotChart (and vice versa).</p>"
    },
    {
      num: 61,
      section: "section-c",
      subGroup: "PivotChart",
      q: "Which chart types are not available for PivotCharts, and how do you filter a PivotChart?",
      aHtml: "<p><strong>XY (Scatter)</strong>, <strong>Bubble</strong>, and <strong>Stock</strong> charts cannot be created as PivotCharts. You can filter a PivotChart using the interactive <strong>Field Buttons</strong> directly on the chart, through the linked PivotTable, or by connecting <strong>Slicers</strong> and <strong>Timelines</strong>.</p>"
    },
    {
      num: 62,
      section: "section-c",
      subGroup: "Data tab",
      q: "What are the main groups on the Data tab?",
      aHtml: "<p>The main groups on the Data tab are <strong>Get &amp; Transform Data, Queries &amp; Connections, Data Types, Sort &amp; Filter, Data Tools, Forecast</strong>, and <strong>Outline</strong>.</p>"
    },
    {
      num: 63,
      section: "section-c",
      subGroup: "Data tab",
      q: "How do Remove Duplicates, Text to Columns and Flash Fill work?",
      aHtml: "<ul><li><strong>Remove Duplicates:</strong> Deletes repeated rows based on selected columns (e.g., duplicate GRN numbers).</li><li><strong>Text to Columns:</strong> Splits text from one column into multiple columns using a delimiter (comma, hyphen, space) or fixed width.</li><li><strong>Flash Fill (Ctrl + E):</strong> Automatically detects a pattern from an example you type (such as extracting batch numbers from an SKU string) and fills the rest of the column.</li></ul>"
    },
    {
      num: 64,
      section: "section-c",
      subGroup: "Data tab",
      q: "What is Data Validation, and how do you create a drop-down list?",
      aHtml: "<p><strong>Data Validation</strong> restricts what users can enter into a cell to prevent errors. To create a drop-down list: select the target cells → <strong>Data</strong> → <strong>Data Validation</strong> → under <em>Allow</em>, select <strong>List</strong> → in <em>Source</em>, type options separated by commas (e.g., <code>Pending,Approved,Rejected</code>) or select a range → click <strong>OK</strong>.</p>"
    },
    {
      num: 65,
      section: "section-c",
      subGroup: "Data tab",
      q: "What is What-If Analysis (Goal Seek, Scenario Manager, Data Table), and what is Forecast Sheet?",
      aHtml: "<p><strong>What-If Analysis</strong> tests how changing inputs affects formula outcomes: <strong>Goal Seek</strong> finds the exact input needed to hit a target result; <strong>Scenario Manager</strong> saves and compares multiple input scenarios (e.g., Best, Expected, Worst demand); <strong>Data Table</strong> shows how changing one or two variables affects a formula across a grid. <strong>Forecast Sheet</strong> uses historical time-series data to automatically generate a future demand forecast chart with confidence bounds.</p>"
    },

    /* ================= SECTION D: Q66–Q88 ================= */
    {
      num: 66,
      section: "section-d",
      q: "During unloading you find a carton that is already open and looks tampered with. What will you do?",
      a: "Stop handling the carton immediately, keep it separate in the staging/quarantine area, do not put it into stock, inform the supervisor immediately, record the issue in the Goods Receipt Checklist / Discrepancy Report, and verify the contents and count in the presence of the supervisor and driver."
    },
    {
      num: 67,
      section: "section-d",
      q: "Your blind count shows 95 cartons but the invoice says 100. What do you do?",
      a: "Recount the cartons carefully (perform a second blind count) to confirm there is no counting error. Once confirmed at 95, keep the shipment in the staging area, inform the supervisor, note the 5-carton shortage on the delivery challan/POD and GRN, and raise a Discrepancy Report for vendor follow-up."
    },
    {
      num: 68,
      section: "section-d",
      q: "You accidentally drop a carton while unloading and it gets damaged. What will you do?",
      a: "Stop and inform the supervisor immediately—never hide damaged goods. Move the carton to the damaged/quarantine area, inspect the inside contents with the supervisor/quality team to check usability, and record it in the Damage Report."
    },
    {
      num: 69,
      section: "section-d",
      q: "A drum of liquid chemical starts leaking during unloading. What are your first actions?",
      aHtml: "<p>Prioritize safety: stop work in that area, keep people away, wear appropriate chemical-resistant PPE, check the <strong>MSDS (Material Safety Data Sheet)</strong> for spill control instructions, contain the leak using a spill kit/absorbent material if safe to do so, isolate the leaking drum, and alert the warehouse manager and safety officer immediately.</p>"
    },
    {
      num: 70,
      section: "section-d",
      q: "The put-away location given to you is already full of other cargo. What do you do?",
      a: "Do not leave the cargo in the aisle or force it into a random rack. Pause put-away, inform the supervisor or inventory controller, verify system bin availability, and wait for a newly assigned location before updating the WMS."
    },
    {
      num: 71,
      section: "section-d",
      q: "A heavy pallet arrives, no proper MHE is available, and the driver is pressing you to hurry. What do you do?",
      a: "Refuse to lift or move the heavy pallet manually or with unsafe equipment—safety always overrides driver pressure. Inform the driver politely that unloading will proceed once the proper MHE (such as a forklift or powered stacker) is free, and notify the supervisor if there is a dock delay."
    },
    {
      num: 72,
      section: "section-d",
      q: "The outbound truck fails the vehicle checklist, but the customer needs the delivery today. What do you do?",
      a: "Do not load the vehicle. An unfit truck risks cargo damage, theft, moisture exposure, or road accidents. Inform the dispatch supervisor so they can either get the issue fixed on the spot (if minor) or arrange a replacement vehicle and update the customer."
    },
    {
      num: 73,
      section: "section-d",
      q: "Dispatch time is near, the count does not tally with the invoice and labelling is incomplete. A colleague says “just load it”. What do you do?",
      a: "Refuse the shortcut and explain calmly that loading mismatched quantities or unlabelled goods leads to customer rejection, billing disputes, and lost stock. Hold loading, reconcile the physical count against the invoice, complete all shipping labels, and get supervisor sign-off before loading."
    },
    {
      num: 74,
      section: "section-d",
      q: "You have two urgent orders at the same time and only one picker is free. How do you decide?",
      a: "Check delivery cut-off times, customer SLA commitments, and production line urgency first (e.g., a line-stoppage order or same-day dispatch cutoff takes priority). If both are equally urgent, escalate to the supervisor to assign priority or temporarily pull support from another task."
    },
    {
      num: 75,
      section: "section-d",
      q: "The picklist says 50 units but the bin has only 42. What do you do?",
      a: "Pick the 42 available units, check nearby overflow/staging locations just in case stock was misplaced, do not confirm 50 in the system, and report the 8-unit shortage immediately to the inventory controller and supervisor so they can adjust the picklist or trigger an urgent replenishment/cycle count."
    },
    {
      num: 76,
      section: "section-d",
      q: "The line operator says a component is missing but the system shows stock. How do you handle it?",
      a: "Check the bin and adjacent locations physically first; if empty, check recent put-away staging areas, pending GRNs, or unposted issue slips. Report the discrepancy immediately to the inventory controller so physical stock is located or adjusted and line feeding is not delayed."
    },
    {
      num: 77,
      section: "section-d",
      q: "The production line returns unused and defective materials to the warehouse. What is your process?",
      aHtml: "<p>Segregate the returns immediately into two distinct areas: <strong>good/unused material</strong> and <strong>defective/rejected material</strong>. Inspect and count both with quality/line documentation, label the defective stock clearly for quarantine, return good stock to its designated storage bin (following FIFO/FEFO), and update the WMS/return log.</p>"
    },
    {
      num: 78,
      section: "section-d",
      q: "In a cycle count in an automotive warehouse, you find 20 units more than the system shows. What steps do you follow?",
      a: "Do not silently add the extra 20 units to the system. Recount the bin to confirm the physical number, check recent GRNs, unposted put-aways, or unbilled/unissued picklists for that SKU, quarantine/tag the variance if needed, and report the excess to the inventory controller for formal reconciliation."
    },
    {
      num: 79,
      section: "section-d",
      q: "A cycle count shows 15 units fewer than the system and you suspect theft. How do you report it?",
      aHtml: "<p>Recount the bin and verify all recent issue slips, returns, and nearby bins to rule out clerical or put-away errors. Once unrecorded movement is ruled out and theft is suspected, do not confront colleagues—report the exact findings discreetly and factually to the warehouse manager and follow the company's <strong>escalation matrix</strong> (security/compliance/HR).</p>"
    },
    {
      num: 80,
      section: "section-d",
      q: "During scanning you find that the barcodes on some cartons are damaged. What do you do?",
      a: "Do not guess or force a manual override without verification. Keep those cartons aside, verify the SKU and batch details from the packing list or printed box text, inform the supervisor, and reprint and apply fresh, scannable barcode labels before putting them away or dispatching."
    },
    {
      num: 81,
      section: "section-d",
      q: "In a pharmaceutical store, the temperature record shows readings outside the set range overnight. What do you do?",
      a: "Quarantine the affected stock immediately so it cannot be issued to production, preserve the temperature log, and report the excursion immediately to the warehouse manager and Quality Assurance (QA) team for stability evaluation before any further movement."
    },
    {
      num: 82,
      section: "section-d",
      q: "A pharmaceutical raw material batch fails quality checks and is marked Out of Specification (OOS). What happens next?",
      aHtml: "<p>Affix a clear <strong>\"Rejected / OOS\"</strong> label, move the entire batch into the locked/restricted quarantine zone so it cannot mix with approved stock, record it in the rejection log, and await QA/supplier disposition instructions (return to vendor or approved destruction).</p>"
    },
    {
      num: 83,
      section: "section-d",
      q: "You receive electronic components packed without anti-static protection. What do you do?",
      aHtml: "<p>Stop standard handling, keep the components separate in the staging area, avoid touching bare pins/boards directly, inform the supervisor and quality inspector immediately, and transfer/repack them only in an <strong>ESD-safe</strong> environment using proper anti-static bags/containers if approved by QA.</p>"
    },
    {
      num: 84,
      section: "section-d",
      q: "The wrong component reaches the automotive assembly line and the sequence is disturbed. How do you respond?",
      a: "Alert the line supervisor and assembly operator immediately to pause installation of that part, retrieve the wrong component from the line, rush the correct sequenced component to the line to prevent stoppage, and investigate where the picking/sequencing error occurred."
    },
    {
      num: 85,
      section: "section-d",
      q: "A transport driver offers you money to skip the inspection and accept a short delivery. What do you do?",
      a: "Firmly refuse the bribe immediately, accept only the actual verified physical count, document the exact shortage on the POD/GRN, and report the bribery attempt immediately to the warehouse manager and compliance/HR team as per the workplace ethics policy and escalation matrix."
    },
    {
      num: 86,
      section: "section-d",
      q: "You see oil spilt in an aisle and a pallet blocking the fire exit. What do you do?",
      a: "Take immediate action: move the pallet blocking the fire exit to an approved storage location right away (never leave an emergency exit blocked), place caution signs around the oil spill, clean/contain it using absorbent material or call housekeeping/maintenance immediately, and report both hazards to the supervisor."
    },
    {
      num: 87,
      section: "section-d",
      q: "Slow-moving stock is filling your warehouse space. How would you decide what to keep, reduce or remove?",
      aHtml: "<p>Run an <strong>FSN (Fast, Slow, Non-moving)</strong> and <strong>ABC</strong> analysis on stock aging and movement data. Keep <strong>Vital/Fast</strong> items in prime accessible zones; reduce reorder quantities for <strong>Slow-moving</strong> items; and flag <strong>Non-moving/obsolete</strong> stock to management for clearance sales, return to vendor, scrap, or relocation to high/low-priority bulk racks.</p>"
    },
    {
      num: 88,
      section: "section-d",
      q: "A festival season is coming and demand is expected to rise sharply. How would you prepare your stock plan?",
      aHtml: "<p>Review historical sales data from previous festival seasons and apply forecasting methods (like exponential smoothing or seasonal trend analysis) alongside sales team inputs; classify high-demand items using <strong>ABC/FSN</strong>; increase safety stock and reorder levels early; pre-plan storage space, MHE, and extra manpower; and coordinate closely with suppliers on lead times.</p>"
    },

    /* ================= SECTION E: Q89–Q100 ================= */
    {
      num: 89,
      section: "section-e",
      q: "You receive a stock sheet with 5,000 rows and lose the column headings when scrolling. How do you fix it?",
      aHtml: "<p>Select cell <strong>A2</strong> (just below the header row), go to the <strong>View</strong> tab → <strong>Window</strong> group → <strong>Freeze Panes</strong> → <strong>Freeze Top Row</strong>. Now Row 1 stays locked at the top while you scroll through all 5,000 rows.</p>"
    },
    {
      num: 90,
      section: "section-e",
      q: "Your manager asks for total quantity issued per item category per month by evening. How do you produce it quickly?",
      aHtml: "<p>Convert the data into a <strong>PivotTable</strong> (<strong>Insert</strong> → <strong>PivotTable</strong>). Drag <strong>Item Category</strong> to <strong>Rows</strong>, <strong>Issue Date</strong> to <strong>Columns</strong> (right-click a date and <strong>Group</strong> by <strong>Months</strong>), and <strong>Issued Quantity</strong> to <strong>Values</strong> (set to <strong>Sum</strong>). Format cleanly and export or share before evening.</p>"
    },
    {
      num: 91,
      section: "section-e",
      q: "Your manager wants a chart that changes when a warehouse is selected. What do you build?",
      aHtml: "<p>Build a <strong>PivotTable</strong> summarizing the warehouse data, create a <strong>PivotChart</strong> from it (<strong>PivotTable Analyze</strong> → <strong>PivotChart</strong>), and insert a <strong>Slicer</strong> for the <strong>Warehouse</strong> field (<strong>Insert</strong> → <strong>Slicer</strong>). Clicking any warehouse name on the slicer dynamically updates the chart.</p>"
    },
    {
      num: 92,
      section: "section-e",
      q: "A stock file from three suppliers has duplicate rows, extra spaces and mixed spellings. How do you clean it?",
      aHtml: "<ol><li>Combine all three sheets into one master sheet.</li><li>Use <code>=TRIM(PROPER(cell))</code> (or <code>UPPER</code>) in helper columns to strip extra spaces and standardize text casing, then paste values back.</li><li>Use <strong>Find &amp; Replace</strong> (Ctrl + H) to standardize inconsistent spellings (e.g., changing \"Pcs.\" and \"pieces\" to \"PCS\").</li><li>Select the dataset and go to <strong>Data</strong> → <strong>Remove Duplicates</strong> to delete repeated rows.</li></ol>"
    },
    {
      num: 93,
      section: "section-e",
      q: "You must highlight in red every item below its reorder level in the daily report. How do you do it?",
      aHtml: "<p>Select the current stock column → <strong>Home</strong> → <strong>Conditional Formatting</strong> → <strong>New Rule</strong> → <strong>Use a formula to determine which cells to format</strong> → enter <code>=$C2&lt;$D2</code> (assuming Column C is Current Stock and Column D is Reorder Level) → click <strong>Format</strong> → choose red fill/font → click <strong>OK</strong>.</p>"
    },
    {
      num: 94,
      section: "section-e",
      q: "Team members keep typing different spellings in the GRN “Status” column. How do you stop this?",
      aHtml: "<p>Apply <strong>Data Validation</strong> to the Status column: select the Status cells → <strong>Data</strong> → <strong>Data Validation</strong> → select <strong>List</strong> → enter the exact approved statuses (e.g., <code>Open,Verified,GRN Posted,Discrepancy</code>) → click <strong>OK</strong>. Users can now only pick from the drop-down list.</p>"
    },
    {
      num: 95,
      section: "section-e",
      q: "You added new rows to the data but the PivotTable still shows old numbers. Why, and how do you fix it?",
      aHtml: "<p>A PivotTable stores a snapshot in its cache and does not update automatically when rows are added—especially if the new rows fell outside the original cell range. First, convert the source data into an <strong>Excel Table (Ctrl + T)</strong> (or update the range via <strong>PivotTable Analyze</strong> → <strong>Change Data Source</strong>), then right-click the PivotTable and click <strong>Refresh</strong>.</p>"
    },
    {
      num: 96,
      section: "section-e",
      q: "Your PivotTable shows “Count of Quantity” instead of the total. What went wrong?",
      aHtml: "<p>Excel defaults to <strong>Count</strong> instead of <strong>Sum</strong> whenever the Quantity column contains even a single <strong>blank cell</strong> or <strong>text entry</strong> (such as \"N/A\" or a space). Clean any text/blanks in the source column, then right-click the PivotTable value → <strong>Summarize Values By</strong> → <strong>Sum</strong>.</p>"
    },
    {
      num: 97,
      section: "section-e",
      q: "The PivotTable shows each date separately, but the manager wants monthly totals. What do you do?",
      aHtml: "<p>Right-click any date in the PivotTable → select <strong>Group</strong> → highlight <strong>Months</strong> (and <strong>Years</strong> if the data spans multiple years) → click <strong>OK</strong>. Excel will automatically roll daily dates into monthly totals.</p>"
    },
    {
      num: 98,
      section: "section-e",
      q: "How would you perform an ABC analysis of 300 items in Excel?",
      aHtml: "<ol><li>Calculate <strong>Annual Usage Value</strong> for each of the 300 items (<code>= Annual Quantity * Unit Cost</code>).</li><li><strong>Sort</strong> the table from <strong>Largest to Smallest</strong> by Annual Usage Value.</li><li>Add a <strong>Cumulative Value</strong> column and a <strong>Cumulative %</strong> column (<code>= Cumulative Value / Total Value</code>).</li><li>Use an IF formula to classify items: <code>=IF(Cumulative%&lt;=0.70,\"A\",IF(Cumulative%&lt;=0.90,\"B\",\"C\"))</code> (where top ~70–80% value is <strong>A</strong>, next ~15–20% is <strong>B</strong>, and remaining ~5–10% is <strong>C</strong>).</li></ol>"
    },
    {
      num: 99,
      section: "section-e",
      q: "You are asked to prepare a weekly MIS dashboard for the warehouse. How would you build it with PivotTables, PivotCharts and slicers?",
      aHtml: "<ol><li>Clean raw warehouse data and format it as an <strong>Excel Table</strong> (Ctrl + T).</li><li>Create separate <strong>PivotTables</strong> on a working sheet for key KPIs (e.g., Stock by Category, Daily/Weekly Receipts vs. Dispatches, Order Accuracy/Pending GRNs).</li><li>Insert <strong>PivotCharts</strong> (column, line, and bar charts) for each PivotTable and move them onto a clean <strong>Dashboard</strong> sheet.</li><li>Add <strong>Slicers</strong> (for Warehouse, Category, Status) and a <strong>Timeline</strong> (for Date), then use <strong>Report Connections</strong> to link those slicers to all PivotTables so the entire dashboard updates with one click.</li></ol>"
    },
    {
      num: 100,
      section: "section-e",
      q: "After pasting item codes from another file, they show as dates such as 01-01-1900. How do you fix it and prevent it?",
      aHtml: "<p>Select the pasted column, go to <strong>Home</strong> → <strong>Number</strong> group, and change the format from <em>Date</em> to <strong>General</strong> or <strong>Number</strong> (if leading zeros are needed, use <strong>Text</strong> or a custom format like <code>0000</code>). To prevent this in the future, format the destination column as <strong>Text</strong> <em>before</em> pasting, or use <strong>Paste Special</strong> → <strong>Match Destination Formatting / Values</strong>.</p>"
    }
  ];
})();
