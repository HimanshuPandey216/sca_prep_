(function () {
  "use strict";

  window.EXIM_EXECUTIVE_META = {
    title: "EXIM Executive : Complete Student Notes, MCQs and Interview Prep",
    qualification: "EXIM Executive",
    subSector: "EXIM Logistics, freight forwarding and customs clearance",
    occupations: "freight forwarding operations, customs clearance operation",
    options: "Customs Clearance Supervision, or ERP Data Management",
    totalModules: 10,
    totalMcqs: 120
  };

  window.EXIM_EXECUTIVE_MODULES = [
    {
      id: "map",
      number: "Map",
      shortTitle: "Course Map & Key Corrections",
      title: "Map",
      subtitle: "Qualification overview, scope, and handbook reference notes",
      topics: [
        {
          id: "map-overview",
          title: "Map — Qualification & Handbook Reference Notes",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Qualification:</strong> EXIM Executive",
                "<strong>Sub-sector:</strong> EXIM Logistics, freight forwarding and customs clearance",
                "<strong>Occupations:</strong> freight forwarding operations, customs clearance operation",
                "<strong>Options:</strong> Customs Clearance Supervision, or ERP Data Management",
                "<strong>Customs Act year:</strong> one line of the handbook says 1967, but The Act is the <strong>Customs Act, 1962</strong>.",
                "<strong>Bill of lading:</strong> the handbook says it is issued by importer to exporter. In practice the <strong>carrier (shipping line) or its agent issues it to the shipper</strong>.",
                "<strong>Letter of credit:</strong> the handbook says the issuing bank becomes the beneficiary. In practice the <strong>exporter (seller) is the beneficiary</strong>, and the issuing bank is the importer’s bank giving the payment undertaking.",
                "<strong>Export schemes:</strong> MEIS, SEIS and DEPB are listed in the handbook but have been replaced or discontinued (RoDTEP, and RoSCTL for apparel, are the current remission schemes). Check current DGFT notifications.",
                "<strong>Duties:</strong> Education Cess on customs duty has been replaced by the Social Welfare Surcharge, and after GST, IGST is levied on imports. Check the current tariff before quoting rates.",
                "<strong>HSN digits on GST invoices:</strong> the handbook’s turnover slabs (₹1.5 crore, ₹5 crore) are older than the revised rules. Exports and imports use <strong>8 digits</strong>. Verify the current slab rule.",
                "<strong>IATA DGR:</strong> the handbook cites the 61st edition. IATA releases a new edition every January, so always quote the latest.",
                "<strong>SDF:</strong> the handbook itself says the Statutory Declaration Form is not used now because data moves online.",
                "<strong>Shipping bill colours:</strong> yellow, white, green and blue are in the handbook. With electronic filing, the colours are mostly historical, but they are still examined."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-1",
      number: "1",
      shortTitle: "1: Introduction to EXIM Logistics",
      title: "1: Introduction to EXIM Logistics",
      subtitle: "Basic concepts, organisation objectives, customs clearance, freight forwarding, and role of the EXIM Executive",
      mcqSetId: 1,
      examOneLiners: "Exam one-liners: Logistics = six “rights”. Water = cheapest mode. Air = fastest and costliest. FTWZ = deemed foreign territory under SEZ. Freight forwarder never owns the cargo.",
      topics: [
        {
          id: "m1-1",
          title: "1.1 Basic concepts",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Logistics ★:</strong> planning and execution of the efficient movement and storage of goods from origin to consumption, to meet customer needs. Classic definition: the right thing, at the right time, at the right place, in the right condition, at the right price, to the right consumer.",
                "<strong>EXIM ★:</strong> export-import trade, a foreign trade transaction. <strong>Export</strong> is goods sent from the home country to another country. <strong>Import</strong> is goods received from another country. The handbook deals with goods, not services. EXIM has legal, regulatory, operational and documentation aspects.",
                "<strong>Transhipment ★:</strong> moving goods or containers to an <em>intermediate destination</em> and then to the final destination by the same or a different mode. It can happen within a country or through a third country. The bill of lading shows details of two vessels.",
                "<strong>Role of EXIM logistics:</strong> a service segment that moves cargo and handles the legal side (permissions, licences, documentation). Its job is to deliver cargo to the destination by completing all intermediary formalities.",
                "<strong>Policies and procedures:</strong> compliance is needed at origin, in transit and at destination. Failure causes delays, high cost and penalties. Policy areas: preparing EXIM documents, safety and security, human resources, health and safety, quality control, ISO and AEO activities, record keeping and reporting.",
                "<strong>What an executive’s operations cover:</strong> correct documents, uploading them on portals, planning and arranging cargo movement, from the exporter’s premises until loading on the carrier, and all post-export documentation and formalities."
              ]
            }
          ]
        },
        {
          id: "m1-2",
          title: "1.2 Organisation and course objectives",
          blocks: [
            {
              type: "list",
              items: [
                "Freight forwarding and customs clearance belong to the <strong>service sector</strong>. EXIM players outsource to <strong>freight forwarders and customs brokers</strong> because many things must be complied with: regulators, carriers, packaging, chemical treatment, documentation, measurement, weight, temperature. Outsourcing is easier and cheaper.",
                "A typical firm has senior management, managers and supervisors, with departments for <strong>Sales, Business Development, Customer Service, Documentation, Operations, Accounts and Admin</strong>.",
                "The <strong>EXIM Executive</strong> does the actual work, both <strong>office and field</strong>, in customer service, operations and documentation."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Nine course objectives ★:</strong> (1) prepare import/export documents including EDI filing; (2) plan and arrange cargo movement with correct documents; (3) customs clearance field activities; (4) customs clearance office activities; (5) freight forwarding field activities; (6) freight forwarding office activities; (7) ensure workplace integrity and ethical, regulatory practice; (8) ensure a safe and healthy workplace; (9) inspect invoices for correct GST."
            }
          ]
        },
        {
          id: "m1-3",
          title: "1.3 Customs clearance",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Definition ★:</strong> customs is a barrier every consignment crosses when entering or leaving a country. The process of crossing it is <strong>customs clearance</strong>.",
                "<strong>Work involved:</strong> preparing and submitting documents, representing the client during customs examination, paying assessed duty, and taking delivery of cargo after clearance.",
                "<strong>Why customs clearance is needed ★ (five reasons):</strong> collect the correct tax; control movement of conveyances; check and control goods exported or imported; collect trade statistics and revenue; prevent smuggling (national security and border protection).",
                "<strong>Export documents (handbook list):</strong> purchase order, sales invoice, shipping bill, airway bill or bill of lading, packing list, certificate of origin, plus anything required by banks, LC terms or the importing country.",
                "<strong>Import documents:</strong> purchase order, supplier’s invoice, bill of lading or airway bill, bill of entry, certificate of origin, packing list, plus other required papers."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Modes of transport ★ (LAW = Land, Air, Water).</strong> Clearance happens at entry and exit points called <strong>customs stations</strong>."
            },
            {
              type: "list",
              items: [
                "<strong>Land:</strong> <em>road</em> is the oldest and most popular mode, flexible, door-to-door. <em>Rail</em> has more capacity than road and suits heavy cargo over long distances (gauge conversion in India allows seamless movement). <em>Pipeline</em> is the most cost-effective for oil, refined products and gas.",
                "<strong>Air:</strong> biggest advantage is <strong>speed</strong>, biggest disadvantage is <strong>highest cost</strong>. Suits small, high-value cargo such as electronics, watches, medicines, precious stones, horticultural products. Can be international or domestic.",
                "<strong>Water:</strong> the <strong>cheapest</strong> mode, best for bulky, heavy, low-value commodities over long distances. Can be inland (rivers, canals) or coastal/international.",
                "<strong>FTWZ ★ (Free Trade Warehousing Zone):</strong> comes under the SEZ. It is treated as a <strong>deemed foreign territory within India</strong> for tariff and trade. Goods can be landed, stored, manufactured, assembled and re-exported without customs interference (handbook wording). Companies can work as a <strong>trading unit</strong> (trading, warehousing, authorised operations) or a <strong>service unit</strong> (providing services to units)."
              ]
            }
          ]
        },
        {
          id: "m1-4",
          title: "1.4 Freight forwarding",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Freight</strong> has two meanings: the carriage charge paid to a shipping line or airline, and the cargo itself. <strong>Forwarding</strong> is the movement of cargo.",
                "<strong>Purpose ★:</strong> cargo reaches the destination in the <strong>same condition as sent, at reasonable cost, on time</strong>.",
                "<strong>Modes: Land, Air, Water.</strong> A combination of more than one mode is <strong>multimodal transport</strong>. Customs clearance is mandatory and the same for all modes.",
                "A <strong>freight forwarder</strong> bridges the gap between carrier and cargo owner, provides forwarding and clearing services, and can arrange transport with other providers. It <strong>does not take ownership of the goods</strong> and relies on the owner’s declaration of type, weight, dimension and purpose."
              ]
            }
          ]
        },
        {
          id: "m1-5",
          title: "1.5 Role of the EXIM Executive",
          blocks: [
            {
              type: "list",
              items: [
                "Manage and achieve managerial goals; ensure smooth office operations; do customs clearance and freight forwarding fieldwork; prepare documents; <strong>upload documents on portals on time</strong>; ensure timely clearance and shipment; liaise with stakeholders.",
                "<strong>Stakeholder</strong> = an organisation or person actively involved in customs or freight forwarding whose interests may be affected. Stakeholders can be internal or external.",
                "<strong>Career pointers ★:</strong> with experience, an executive can attempt the <strong>CBLR exam</strong> (Customs Brokers Licensing Regulations) and the organisation can become an <strong>AEO (Authorised Economic Operator)</strong>."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-2",
      number: "2",
      shortTitle: "2: EXIM Documentation",
      title: "2: EXIM Documentation",
      subtitle: "Basic documents, KYC & GST, ICEGATE, HSN & Incoterms, customs clearance & freight forwarding documents",
      mcqSetId: 2,
      examOneLiners: "Exam one-liners: IEC = 10 digits, issued by DGFT. HSN = 6 digits worldwide, 8 digits in India. Incoterms 2020 = 11. B/L has three functions. AWB is non-negotiable. SDF is no longer used. DFIA needs 20% value addition.",
      topics: [
        {
          id: "m2-1",
          title: "2.1 Basic documents ★",
          blocks: [
            { type: "subheading", text: "A. Commercial and transport documents" },
            {
              type: "list",
              items: [
                "<strong>Purchase order (PO):</strong> the buyer’s official document confirming the products ordered. Contains product details, Incoterms, seller and buyer information, price and currency, lead times and shipping details. It is a legally binding agreement. The seller’s <strong>proforma invoice</strong> must match every aspect of the PO.",
                "<strong>Commercial invoice:</strong> the seller’s bill for goods sold. Exporters may adapt their domestic invoice to show what the importer needs under the contract.",
                "<strong>Packing list ★:</strong> tells transport agencies, authorities and customers what is in the package. Contains shipper and consignee details, method of dispatch, <strong>net weight, gross weight and measurements</strong>, vessel and voyage, number of packages and how packed, port of loading and discharge, seal numbers and shipping marks, authorised signatory and special handling instructions.",
                "<strong>Insurance certificate:</strong> supports the importer’s declaration on delivery terms. Customs uses it to check whether the price includes insurance, which affects the <strong>value used to calculate import duty</strong>.",
                "<strong>Letter of credit (LC) ★:</strong> a bank’s guarantee that the correct amount will be paid to the exporter on time. Important in international trade because of distance, differing laws and difficulty knowing the other party. The ICC’s uniform customs and practice rules for documentary credits apply. Types: <em>revolving</em> (any number of draws within a period), <em>traveller’s</em>, <em>confirmed</em> (a second bank, usually the seller’s bank, adds its confirmation), <em>commercial</em> (issuing bank pays beneficiary directly), and <em>standby</em> (a secondary payment method, bank pays only if the buyer cannot).",
                "<strong>Bill of lading and airway bill:</strong> A paper or digital record from a shipping company showing they got your goods, agreed to move them, and—if allowed—who can claim ownership.<br>A paper or digital record from an airline showing they got your cargo and agreed to fly it to the named receiver, without transferring ownership."
              ]
            },
            { type: "subheading", text: "B. Customs and declaration documents" },
            {
              type: "list",
              items: [
                "<strong>Shipping bill ★:</strong> the legal export document filed with customs. The exporter cannot load goods for export by air, sea or road without it. Filed electronically; physical filing only with the commissioner’s permission in exceptional cases.",
                "<strong>Bill of entry ★:</strong> the import declaration with exact quantity, nature and value of goods. Prepared by a qualified customs clerk or broker, examined by customs, shows assigned value and duty charged.",
                "<strong>Statutory Declaration Form (SDF):</strong> confirmed that the amount paid by the buyer equals the full export value on the shipping bill. <strong>Not used nowadays</strong> because data transfers online.",
                "<strong>Export value declaration:</strong> submitted by the exporter giving type, number and value of goods. Customs uses it to control exports and compile trade statistics.",
                "<strong>Drawback declaration:</strong> terms and conditions for refund of duty on imported inputs that are used in goods subsequently exported (drawback under Section 75 and rules, at specified rates).",
                "<strong>GATT:</strong> General Agreement on Tariffs and Trade, a legal agreement between countries to promote trade by reducing barriers like quotas and tariffs. Effective <strong>1 January 1948</strong>. The handbook lists a “GATT and import declaration” among importer documents."
              ]
            },
            { type: "subheading", text: "C. Registration and licences" },
            {
              type: "list",
              items: [
                "<strong>IEC ★: Import Export Code</strong>, a <strong>10-digit</strong> code issued by <strong>DGFT</strong> (Ministry of Commerce and Industry) to Indian entities. Required to import or export.",
                "<strong>Duty-Free Import Authorisation (DFIA):</strong> a variant of the Advance Authorisation scheme for manufacturers who import raw material to make export goods. Minimum value addition <strong>20%</strong> (versus 15% for Advance Authorisation). Popular with exporters who export first and then obtain the authorisation, which can be sold freely.",
                "<strong>Export Promotion Capital Goods (EPCG):</strong> scheme allowing import of capital goods (including machinery and spares) for production at <strong>zero customs duty</strong>, against an export obligation.",
                "<strong>GR waiver letter:</strong> issued by the forex bank for exports under a non-commercial invoice where no foreign exchange transaction takes place."
              ]
            },
            { type: "subheading", text: "D. Origin, quality and product-specific documents" },
            {
              type: "list",
              items: [
                "<strong>Certificate of origin (CoO) ★:</strong> declares the country where goods were made. Shows the product, tariff code, exporter, importer and country of origin. Helps decide whether duty applies or whether goods may enter under trade agreements. Prepared by the exporter and <strong>notarised or certified by a chamber of commerce</strong>. No single standard format.",
                "<strong>Phytosanitary (Phyto) certificate ★:</strong> required for plants, plant products and other regulated articles. Issued by an officer authorised by the <strong>National Plant Protection Organisation (NPPO)</strong> to protect the importing country from pests and disease. Contains consignee and importer details, point of entry, place of origin, import permit number, destination, means of conveyance, shipping marks and container numbers, product and botanical name, commodity code, total mass, and details of treatment (date, type, chemical concentration, duration, temperature).",
                "<strong>Certificate of Analysis:</strong> issued by quality assurance confirming a batch meets its specification, with actual test results.",
                "<strong>Fumigation certificate:</strong> needed for food and many other cargoes. Many countries refuse entry without it.",
                "<strong>APEDA certificate:</strong> APEDA is the <strong>Agricultural and Processed Food Products Export Development Authority</strong>, set up in <strong>1985</strong>, to promote scheduled products.",
                "<strong>FSSAI:</strong> Food Safety and Standards Authority of India. Registration for food products.",
                "<strong>Spices Board certificate:</strong> the Spices Board (formed from the Cardamom Board of 1968 and the Spices Export Promotion Council of 1960) promotes export of <strong>52 spices</strong> in its schedule.",
                "<strong>Drug licence:</strong> manufacturing licence under the <strong>Drugs and Cosmetics Act, 1940</strong>; joint inspection by the State Drug Control and the Central Drugs Standard Control Organisation (CDSCO).",
                "<strong>Coffee Board licence:</strong> exporter registers with the Coffee Board and receives a Registration cum Membership Certificate (<strong>RCMC valid three years</strong>).",
                "<strong>Others:</strong> product permission (licence to make/sell products in a market), cultivation certificate (Fisheries Department in the handbook)."
              ]
            },
            { type: "subheading", text: "Shipping bill types ★" },
            {
              type: "list",
              items: [
                "<strong>Dutiable shipping bill:</strong> export duty payable. <strong>Yellow</strong>.",
                "<strong>Duty-free shipping bill:</strong> no export duty and no drawback. <strong>White</strong>.",
                "<strong>Drawback shipping bill:</strong> duty refund allowed. Mostly <strong>green</strong> (yellow if the claim is paid to a bank).",
                "<strong>DEPB shipping bill:</strong> under the Duty Entitlement Passbook Scheme. <strong>Blue</strong>.",
                "Governed by the <strong>Shipping Bill and Bill of Export (Forms) Amendment Regulations, 2019</strong> (notified 25 March 2019)."
              ]
            }
          ]
        },
        {
          id: "m2-1-2",
          title: "2.1.2 KYC and GST",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>KYC (Know Your Customer)</strong> guidelines by customs and CBIC stop misuse of export schemes, wrongful incentives, unethical imports and duty evasion by <strong>bogus IEC holders</strong>.",
                "The executive verifies the IEC and identifies the customer at the declared address using reliable, independent documents.",
                "<strong>GST-registered companies, firms, trusts:</strong> any two of IEC, GST number, PAN card (give all GSTINs if there are several branches).",
                "<strong>Firms or companies not registered under GST:</strong> any two of articles of association, phone bill in company name, certificate of incorporation, power of attorney, memorandum of association, PAN allotment letter.",
                "<strong>Trusts or foundations not registered under GST:</strong> registration certificate, officially valid documents for settlors, trustees and beneficiaries, power of attorney, phone bill, names and addresses of trustees and signatories, contact details."
              ]
            }
          ]
        },
        {
          id: "m2-1-3",
          title: "2.1.3 ICEGATE ★",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Indian Customs Electronic Gateway:</strong> the national portal of <strong>CBIC</strong> (Central Board of Indirect Taxes and Customs) for e-filing.",
                "<strong>Services:</strong> e-filing of <strong>shipping bills</strong> (export) and <strong>bills of entry</strong> (import); <strong>e-payment of customs duty</strong>; uploading supporting documents (SANCHIT, spelt “Sanchi” in the handbook); a free web-based <strong>common signer</strong> utility for signing customs documents; <strong>end-to-end electronic IGST refund</strong>.",
                "<strong>Linked partners:</strong> banks, RBI, Ministry of Steel, <strong>DGFT</strong>, DGCIS, valuation directorate and other government agencies.",
                "<strong>Handbook figures:</strong> about <strong>50,000 users</strong> serving more than <strong>12.5 lakh</strong> importers and exporters; handles messages from <strong>ICES</strong> (Indian Customs EDI System) running at <strong>245</strong> customs locations.",
                "<strong>Other services:</strong> payment of central excise and service tax, 24x7 helpdesk, IPR registration, online verification of DEPB and EPCG licences, CHA data by PAN, IGST refund links."
              ]
            }
          ]
        },
        {
          id: "m2-1-4",
          title: "2.1.4 HSN code and Incoterms ★",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>HSN:</strong> Harmonized System of Nomenclature, created by the <strong>World Customs Organization (WCO)</strong>, effective <strong>1988</strong>. A <strong>6-digit</strong> international code covering <strong>5,000+</strong> commodity groups. In Indian import and export, <strong>8 digits</strong> are declared.",
                "<strong>Incoterms:</strong> International Commercial Terms, published by the <strong>International Chamber of Commerce (ICC)</strong>. <strong>Incoterms 2020 has 11 rules:</strong> EXW (Ex Works), FCA (Free Carrier), CPT (Carriage Paid To), CIP (Carriage and Insurance Paid To), DAP (Delivered at Place), DPU (Delivered at Place Unloaded), DDP (Delivered Duty Paid), FAS (Free Alongside Ship), FOB (Free on Board), CFR (Cost and Freight), CIF (Cost, Insurance and Freight). FAS, FOB, CFR and CIF are for sea and inland waterway only; the other seven suit any mode."
              ]
            }
          ]
        },
        {
          id: "m2-2",
          title: "2.2 Documents for customs clearance",
          blocks: [
            {
              type: "paragraph",
              html: "<strong>From the importer (12) ★:</strong> bill of lading duly endorsed; invoice copy; packing list; certificate of origin; insurance certificate; copy of PO or proforma invoice; copy of payment proof; catalogue or technical write-up; GATT and import declaration; self-attested copy of IEC; previous cleared bill of entry copy; authority letter in triplicate, stamped and signed on the importer’s letterhead."
            },
            {
              type: "paragraph",
              html: "<strong>From the exporter (21):</strong> KYC documents; invoice; packing list; tax invoice; export value declaration; drawback declaration; DFIA declaration; DFIA licence; EPCG licence; certificate of analysis; fumigation; phyto certificate; APEDA certificate; FSSAI certificate; Spices Board certificate; drug licence copy; product permission; cultivation certificate; country-specific PGA documents; Coffee Board licence; GR waiver letter from the bank."
            },
            {
              type: "paragraph",
              html: "<strong>For transshipment:</strong> same documents as import or export, but the goods must be mentioned in the <strong>customs manifest for transshipment</strong> to the other customs station."
            },
            { type: "subheading", text: "The checklist ★" },
            {
              type: "list",
              items: [
                "After verifying mandatory documents, the executive prepares a <strong>checklist</strong>. It reduces failure caused by limits of human memory and attention and shows completeness.",
                "Import checklists come in two formats: <strong>under a scheme</strong> and <strong>without any scheme</strong>.",
                "Export checklists vary by scheme: <strong>Drawback (DBK), DBK + EPCG, EPCG + DFIA</strong>.",
                "Details are taken from the packing list and invoices."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Transshipment permission ★:</strong> the shipping agent applies to customs with the <strong>sub-manifest, transshipment forms (5 copies)</strong> and a copy of the <strong>IGM</strong> (Import General Manifest) or <strong>EGM</strong> (Export General Manifest). Customs grants permission if documents are in order and there is no alert against the agent. The unloaded goods move to another port, airport, ICD or CFS in India."
            },
            {
              type: "paragraph",
              html: "<strong>Customs bond:</strong> for duty-exempt items, the importer executes a bond with customs and duty is <strong>debited against the bond</strong> instead of being paid."
            },
            {
              type: "paragraph",
              html: "<strong>Record keeping:</strong> update document details on online software for later filing and retrieval."
            }
          ]
        },
        {
          id: "m2-3",
          title: "2.3 Documents for freight forwarding",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>From importer:</strong> invoice, packing list, bill of entry copy, terms and conditions of the contract between shipper and consignee.",
                "<strong>From exporter:</strong> invoice, packing list, shipping bill copy, terms and conditions of the contract.",
                "<strong>Bill of lading (B/L) ★:</strong> three functions: (1) <strong>document of title</strong> to the goods; (2) <strong>receipt</strong> for shipped goods; (3) evidence of the <strong>terms and conditions of carriage</strong>. Signed by the carrier’s representative. Negotiable form gives the holder strong protection.",
                "<strong>Airway bill (AWB) ★:</strong> also called the <strong>air consignment note</strong>; issued in multiple copies; <strong>non-negotiable</strong>; acts as receipt of goods by the airline and as the contract of carriage once signed by shipper and carrier. Contains shipper and consignee details, <strong>three-letter origin and destination airport codes</strong>, declared value for customs, number of pieces, gross weight, description of goods, special instructions (for example, “perishable”), plus the carrier’s liability limits, claims procedure and charges.",
                "Documents for export forwarding are the same as for import forwarding."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-3",
      number: "3",
      shortTitle: "3: EXIM Office Activities",
      title: "3: EXIM Office Activities",
      subtitle: "Customs clearance office activities, freight forwarding office activities, portals, and release orders",
      mcqSetId: 3,
      examOneLiners: "Exam one-liners: OCC = import release. LEO = export release. Sub-manifest filed by forwarder, NVOCC or consolidator. Pre-alert goes to the consignee. DO or NOC releases cargo to the importer.",
      topics: [
        {
          id: "m3-aim",
          title: "Overview — Office vs. Field Aim",
          blocks: [
            {
              type: "paragraph",
              html: "<strong>Aim:</strong> the office executive documents, uploads, tracks, answers queries and invoices. The field executive does the physical work. Both start the day the same way: <strong>take instructions from the supervisor, execute them, and act proactively</strong>."
            }
          ]
        },
        {
          id: "m3-1",
          title: "3.1 Customs clearance office activities",
          blocks: [
            { type: "subheading", text: "Follow-up of an import consignment ★ (6 steps)" },
            {
              type: "ordered",
              items: [
                "Study the documents received from the importer and <strong>register</strong> them in the office.",
                "<strong>Call for missing documents</strong> or information.",
                "Prepare the <strong>checklist</strong> for customs from verified mandatory documents.",
                "Enquire about cargo arrival from the forwarder and arrange release from the carrier or forwarder.",
                "Ensure <strong>customs duty is paid</strong>, or customs bonds are debited in lieu of duty.",
                "After clearance, customs gives <strong>OCC (Out of Customs Charge)</strong>, so the importer can take delivery."
              ]
            },
            { type: "subheading", text: "Follow-up of an export shipment ★ (7 steps)" },
            {
              type: "ordered",
              items: [
                "Study and register documents from the exporter.",
                "Call for missing documents or information.",
                "Prepare the checklist for customs.",
                "Ensure pre- and post-export formalities, refunds and incentives are maintained correctly.",
                "Ask the exporter about <strong>carting: loose cargo, CFS stuffing</strong> or <strong>factory stuffing</strong> of the container.",
                "Deliver documents to the carrier, consolidator or forwarder; ensure duty is paid if applicable.",
                "After clearance, customs gives the <strong>LEO (Let Export Order)</strong>."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Transshipment follow-up:</strong> study documents from the carrier, transporter or importer; call for missing items; prepare the checklist; ensure all operations are completed properly."
            },
            { type: "subheading", text: "Other office duties" },
            {
              type: "list",
              items: [
                "<strong>Internal coordination:</strong> follow up with the field executive; make sure the field executive has all documents and <strong>funds for release from the custodian</strong>; help the client answer customs queries; prepare invoices and process payments.",
                "<strong>Liaison:</strong> arrange suitable MHE (material handling equipment) with the transporter for loading and delivery; share all transport and delivery details.",
                "<strong>Online monitoring and records:</strong> submit documents on <strong>ICEGATE</strong>, track shipments on ICEGATE, check clearances on <strong>PGA</strong> (Participating Government Agencies) websites, and keep records online and offline.",
                "<strong>Reporting:</strong> report all activity to seniors; update importers, exporters and other stakeholders on shipment status."
              ]
            }
          ]
        },
        {
          id: "m3-2",
          title: "3.2 Freight forwarding office activities",
          blocks: [
            { type: "subheading", text: "Import consignment (arrival and release) ★" },
            {
              type: "ordered",
              items: [
                "<strong>File the sub-manifest</strong> if required. When a forwarder, NVOCC or consolidator is the shipper, the manifest shows the main carrier. Customs needs the actual shipper and consignee, so the forwarder files a detailed list called the <strong>sub-manifest</strong>.",
                "Send a <strong>pre-alert or pre-arrival notice</strong> to the consignee, telling them a shipment is on the way so they can prepare.",
                "Liaise with the carrier for cargo release by submitting <strong>original documents</strong> and making payments.",
                "Issue a <strong>Delivery Order (DO)</strong> or <strong>No Objection Certificate (NOC)</strong> to the actual importer or agent.",
                "Interpret and answer queries from exporters, importers, carriers and transporters.",
                "Prepare documentation on portals to track cargo.",
                "Prepare invoices to process payment."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Export (completion and handover to carrier):</strong> complete the documentation, prepare all certificates for the shipment, send the pre-alert, prepare invoices."
            },
            {
              type: "paragraph",
              html: "<strong>Extra duties:</strong> ensure the transporter gets the necessary <strong>GST documents</strong> for compliant transport; monitor cargo arrival and discharge online; keep online and offline records."
            },
            {
              type: "paragraph",
              html: "<strong>Tips:</strong> learn filing on ICEGATE (icegate.gov.in), study the CBIC site (cbic.gov.in), refer to PGA sites such as FSSAI, DGFT and APEDA, check documents carefully, and schedule the day well."
            }
          ]
        }
      ]
    },
    {
      id: "mod-4",
      number: "4",
      shortTitle: "4: EXIM Field Activities",
      title: "4: EXIM Field Activities",
      subtitle: "Customs clearance fieldwork, freight forwarding release & export stuffing, key terms",
      mcqSetId: 4,
      examOneLiners: "Key terms ★: LCL Less than Container Load; FCL Full Container Load; CFS Container Freight Station; ICD Inland Container Depot; CHA Custom House Agent; MHE Material Handling Equipment; DO Delivery Order; NOC No Objection Certificate.",
      topics: [
        {
          id: "m4-1",
          title: "4.1 Customs clearance field activities",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Assessment and examination (import and export):</strong> liaise with the carrier to release cargo by submitting original documents; coordinate with the office executive; issue <strong>DO or NOC</strong> to the importer’s agent; answer queries from importers and exporters; update portals; prepare invoices.",
                "<strong>Checking packaging and movement ★:</strong> the <strong>number and pieces of packages must match the packing list</strong>. Check that packages are properly packed and <strong>palletised</strong>, not turned or damaged after checking, then hand over to the custodian or forwarder. Ask the senior office executive if in doubt.",
                "<strong>Liaison:</strong> arrange suitable MHE with the transporter.",
                "<strong>Online monitoring and records ★:</strong> monitor arrival and discharge; keep <strong>photographs of seals, container number and cargo stuffing</strong>; keep records online and offline.",
                "<strong>Reporting:</strong> report to office and field colleagues and seniors; update importer and exporter."
              ]
            }
          ]
        },
        {
          id: "m4-2",
          title: "4.2 Freight forwarding field activities",
          blocks: [
            { type: "subheading", text: "Import release ★" },
            {
              type: "ordered",
              items: [
                "Fetch documents from <strong>CHA</strong> staff.",
                "Submit documents at the <strong>ICD or CFS</strong>.",
                "Answer ICD staff queries in a <strong>time-bound</strong> way after consulting the supervisor.",
                "Inform customs and ICD staff for further movement once the <strong>container is empty</strong>.",
                "Update the client on cargo movement."
              ]
            },
            { type: "subheading", text: "Export shipment" },
            {
              type: "ordered",
              items: [
                "Take documents from CHA staff.",
                "Submit them at the ICD or CFS.",
                "Communicate with ICD staff and answer queries after consulting superiors.",
                "Inform customs and ICD staff for movement to the <strong>gateway CFS</strong> once <strong>stuffing</strong> of the container is done.",
                "Update the client."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Checking packaging and movement:</strong> follow up with CHA staff about <strong>LCL</strong> cargo being carted at the ICD or CFS; confirm packages match the <strong>packing list or shipping bill</strong>; confirm packing and palletising with no damaged or torn packages; calculate total cargo and quantity available for stuffing; when the <strong>Delivery Order</strong> for the container is received, ask the concerned department to arrange placement at the CFS (the handbook says “vessel”); confirm all packages per the shipping bill are stuffed."
            },
            {
              type: "paragraph",
              html: "<strong>Key terms ★:</strong> LCL Less than Container Load; FCL Full Container Load; CFS Container Freight Station; ICD Inland Container Depot; CHA Custom House Agent; MHE Material Handling Equipment; DO Delivery Order; NOC No Objection Certificate."
            },
            {
              type: "paragraph",
              html: "<strong>Tips:</strong> schedule the day, build communication skills for customs officers, and keep up to date on the Customs Act, Customs Tariff Act, Foreign Trade Policy, Customs manual and GST (CBIC site; IATA site for air cargo)."
            }
          ]
        }
      ]
    },
    {
      id: "mod-5",
      number: "5",
      shortTitle: "5: EXIM Cargo Movement",
      title: "5: EXIM Cargo Movement",
      subtitle: "Import and export planning, dangerous/hazardous cargo (9 classes), cargo consolidation, MHE & transit time",
      mcqSetId: 5,
      examOneLiners: "Exam one-liners: DG classes = 9. IATA DGR = air. IMDG = sea. Consolidation = lower cost for small loads. Forklift lifts and moves. Ship loader = bulk loading, ship unloader = bulk unloading.",
      topics: [
        {
          id: "m5-1",
          title: "5.1 and 5.2 Import and export planning",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Import documents (via any mode) ★:</strong> bill of lading duly endorsed, invoice, packing list, PO or proforma invoice, payment proof, catalogue or technical write-up, GATT and import declaration, self-attested IEC, previous cleared bill of entry, authority letter in triplicate on importer’s letterhead. Verify accuracy, correctness, signatures and prescribed formats.",
                "<strong>Export documents:</strong> the 21-item list in 2 (KYC, invoice, packing list, tax invoice, declarations, licences, product certificates, GR waiver, and so on). Check packaging compliance and accuracy against regulatory and product requirements.",
                "<strong>Transshipment:</strong> same documents as import or export, and goods must appear in the customs manifest for transshipment."
              ]
            }
          ]
        },
        {
          id: "m5-1-2",
          title: "5.1.2 Dangerous or hazardous cargo ★",
          blocks: [
            {
              type: "list",
              items: [
                "Follow <strong>dangerous goods regulations</strong>. For air, the <strong>IATA Dangerous Goods Regulations (DGR)</strong> are the industry standard, updated every January. For sea, the <strong>IMDG Code</strong> applies.",
                "Dangerous goods are articles or substances that can risk health, safety, property or the environment. People must be <strong>trained and tested</strong> before handling them.",
                "<strong>Nine classes:</strong> (1) explosives, (2) gases, (3) flammable liquids, (4) flammable solids, (5) oxidising substances and organic peroxides, (6) toxic and infectious substances, (7) radioactive materials, (8) corrosives, (9) miscellaneous dangerous goods.",
                "Goods are kept in containers with specific <strong>labels and placards</strong>.",
                "<strong>Precautions (import, export, transshipment):</strong> get a declaration from the consignor or shipper that goods are correctly classified and packed; collect the <strong>analysis certificate and storage instructions</strong>; collect handling instructions to avoid damage; ensure all documents, labelling and markings are complete."
              ]
            }
          ]
        },
        {
          id: "m5-4",
          title: "5.4 Cargo handling process",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Cargo consolidation ★:</strong> cargo from one or several shippers is combined in one container, so shippers pay bulk rates instead of individual rates. It suits small shippers and lets one buy from multiple suppliers when a supplier insists on full-container orders.",
                "<strong>MHE (Material Handling Equipment) ★:</strong> used for movement, control, storage and protection of goods. Selection depends on <strong>cargo size, weight and handling instructions</strong>, plus types of trucks, their dimensions and weight limits, and road regulations for the journey.",
                "<strong>Seven MHE types in the handbook:</strong> (1) <strong>container handling crane:</strong> loads and unloads containers between ship and shore (or ship to ship); (2) <strong>stacker-reclaimer:</strong> bulk material handling on rails; (3) <strong>ship loader:</strong> loads bulk solids such as coal, iron ore, fertiliser, grain into vessels; (4) <strong>ship unloader:</strong> unloads bulk cargo with a clamshell bucket; (5) <strong>forklift:</strong> lifts and moves material; (6) <strong>specially designed truck:</strong> heavy cargo and towing dollies and trolleys; (7) <strong>passenger gangway:</strong> safe path for foot passengers during loading.",
                "<strong>Route planning and transit time ★: transit time (TT)</strong> is the planned travelling time from port to port. It is based on collected figures and can change due to unexpected events. While planning, find the frequency of services, calculate transit time, choose the best and most cost-efficient mode, and choose the best route. Prepare a report for clients on transit duration, transfers and regulations affecting the shipment."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-6",
      number: "6",
      shortTitle: "6: Guidelines on Integrity and Ethics",
      title: "6: Guidelines on Integrity and Ethics",
      subtitle: "Regulatory framework, data & information security, corrupt practices, ethical practice & violations",
      mcqSetId: 6,
      examOneLiners: "Exam one-liners: Customs Act = 1962. Customs Tariff Act = 1975. Valuation Rules = 10 Oct 2007. Prevention of Corruption Act = 1988. Five regulatory bodies: Customs, DGFT, Custodian, Carrier, PGA.",
      topics: [
        {
          id: "m6-1",
          title: "6.1 Integrity and regulation",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Integrity:</strong> honesty in dealings and adherence to moral standards. Trust from customers and employees comes from showing integrity. Never compromise customer service integrity or personal integrity.",
                "<strong>Regulatory framework ★</strong>",
              ]
            },
            {
              type: "sublist",
              items: [
                "<strong>Customs Act, 1962:</strong> the primary law governing entry and exit of vessels, aircraft, goods and passengers. Extends to all India.",
                "<strong>Customs Tariff Act, 1975:</strong> sets the rates at which duties are levied under the Customs Act.",
                "<strong>Foreign Trade Act:</strong> development and regulation of foreign trade by facilitating imports and increasing exports.",
                "<strong>Baggage Rules:</strong> what goods may go out of or come into India, with duty guidance.",
                "<strong>Customs Drawback Rules:</strong> refund of customs duty paid on imported inputs.",
                "<strong>Customs Valuation Rules:</strong> valuation of goods; came into force <strong>10 October 2007</strong>.",
                "<strong>Transportation of Goods (Through Foreign Territory) Regulations, 1965:</strong> movement of goods from one part of India to another through foreign territory."
              ]
            },
            {
              type: "list",
              items: [
                "<strong>Regulatory bodies:</strong> Customs, DGFT, Custodian, Carrier, <strong>PGA</strong> (Partner/Participating Government Agencies)."
              ]
            }
          ]
        },
        {
          id: "m6-1-3",
          title: "6.1.3 Data and information security ★",
          blocks: [
            {
              type: "list",
              items: [
                "Protect data from unauthorised access or alteration, in storage and in transfer.",
                "<strong>Organisational measures:</strong> security software and hardware, firewall, secure encrypted Wi-Fi, regular backups (and a <strong>manual backup kept at another location</strong>), a person responsible for security, staff awareness, access control to offices and data centres, cloud services, <strong>NAS</strong> (Network Attached Storage; the handbook writes Software).",
                "<strong>Employee-level four points:</strong> work only on the <strong>prescribed network; never share important passwords</strong>; use proper antivirus; be vigilant while browsing and downloading."
              ]
            }
          ]
        },
        {
          id: "m6-1-4",
          title: "6.1.4 Corrupt practices",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Corruption</strong> = abuse of entrusted power for private gain (bribery, fraud). Causes financial loss and reputation damage.",
                "Prevent by monitoring transactions, anti-corruption programmes, clear policies, transparency, background checks of employees.",
                "<strong>Prevention of Corruption Act, 1988</strong> (No. 49 of 1988) fights corruption in government agencies and public sector businesses.",
                "Also: respect intellectual property, never use pirated software, avoid images and data without legal access, never misuse customer data."
              ]
            }
          ]
        },
        {
          id: "m6-2",
          title: "6.2 Professional and ethical practice",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Ethics</strong> = quality that shapes moral judgement of right and wrong. Ethical standards should centre on customers and on financial honesty and transparency.",
                "<strong>Code of conduct and etiquette:</strong> respect the organisation, be punctual, respect colleagues and customers, never use position for personal gain.",
                "<strong>Ethical issues to spot:</strong> bribery, lack of loyalty, harassment, dishonesty.",
                "<strong>Ethical tips for organisations ★ (6):</strong> treat ethics as a continuous process; develop a code of ethics; educate employees (storytelling); create open lines of communication; value forgiveness; set good examples.",
                "<strong>Benefits of managing ethics (6):</strong> steady course in turbulent and calm times; better industry culture; acts like insurance against uncertainty; better morale, productivity and teamwork; sharper public image; supports quality management, strategic planning and diversity management."
              ]
            }
          ]
        },
        {
          id: "m6-3",
          title: "6.3 Regulatory compliance and violations",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Document integrity:</strong> errors in documents cause delays, penalties or cancelled shipments.",
                "<strong>Ethical violation:</strong> deviating from the firm’s moral code (safety violations, poor service, discrimination, bribery, forgery, theft). Staff should have the courage to question violations they see.",
                "<strong>Causes of unethical behaviour ★ (12):</strong> pressure, convenience, following the boss’s directives, helping the organisation survive, greed, fear, overly aggressive business or financial objectives, schedule pressure, resisting competitive threats, advancing one’s own career, being a team player (group think), rationalising that others do it.",
                "<strong>Common misconduct (8):</strong> employees lying to supervisors, misrepresenting hours worked, lying on reports or falsifying records, sexual harassment, misuse of organisational assets, stealing, management lying to employees or the public, accepting or giving bribes and kickbacks.",
                "<strong>Escalation matrix ★:</strong> a formal structure of levels for resolving critical issues and customer queries; unresolved matters move up to supervisors and managers."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-7",
      number: "7",
      shortTitle: "7: Compliance to Health, Safety and Security Norms",
      title: "7: Compliance to Health, Safety and Security Norms",
      subtitle: "Safe system of work, PPE (10 items), 5S, SOP for dangerous goods, emergencies, retention periods & escalation",
      mcqSetId: 7,
      examOneLiners: "Exam one-liners: 5S = Sort, Set in order, Shine, Standardise, Sustain. Accident book = 3 years. Shipping documents of hazardous goods = 2 years. Welding shield = eye protection from UV.",
      topics: [
        {
          id: "m7-1",
          title: "7.1 Procedures and PPE",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Safe system of work</strong> considers: the workers, plant, equipment and materials, operations, nature of cargo, working environment, location, arrangements and emergency precautions. It should specify the tasks, competencies, hazard controls, equipment (including protective), procedures, and control and supervision. Review it periodically.",
                "<strong>Unsafe working conditions:</strong> safety, biological, physical and chemical hazards, plus organisational hazards (violence, harassment, work intensity). Physical examples: loud noise, radiation, UV rays, temperature extremes. Chemical: flammables, pesticides, carbon monoxide.",
                "<strong>Inspecting the activity area and equipment:</strong> check materials that can cause harm through chemical reaction, heat, corrosion and vibration; check noise, lighting, temperature and ventilation; check equipment can be operated, adjusted and maintained safely; <strong>report issues immediately and fix them immediately</strong>.",
                "<strong>Safety and health at ports: a permanent service</strong> responsible for safety and health in each port. Tasks: prevent accidents and diseases, inspect workplaces, investigate fatal or severe accidents, inform management of non-compliance, make formal reports on legal non-compliance, flag urgent cases, give regular practical safety training."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>PPE (10 items) ★:</strong> protective clothing; <strong>helmet</strong> (with chin strap); <strong>safety shoes; safety hand gloves</strong> (heat-resistant, cotton, welding, chemical); <strong>goggles</strong> (eyes); <strong>ear muff or plug</strong> (engine room noise is about 110 to 120 dB); <strong>safety harness</strong> (high surfaces); <strong>face mask</strong> (particles); <strong>chemical suit; welding shield</strong> (UV from sparks)."
            },
            {
              type: "paragraph",
              html: "<strong>5S ★: Sort, Set in order, Shine, Standardise, Sustain.</strong> Keeps the workplace clean, organised, systematic and safe; reduces waste and shows its causes."
            },
            { type: "subheading", text: "SOP for dangerous goods (3 steps) ★" },
            {
              type: "ordered",
              items: [
                "<strong>Examine package:</strong> look for breaks, leaks and spills; confirm safety marks and labels; do not accept damaged parts.",
                "<strong>Confirm contents:</strong> match goods against shipping papers; report omissions or errors to the carrier; <strong>keep incompatible chemicals apart</strong> (flammables and oxidisers, acids and bases).",
                "<strong>Document retention:</strong> the receiver keeps shipping documents for <strong>at least two years</strong>."
              ]
            }
          ]
        },
        {
          id: "m7-2",
          title: "7.2 Emergencies and records",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Emergency procedure (8):</strong> raise the alarm; on-site response (fire extinguishers); coordinate with emergency services; crowd management and evacuation; move people with disabilities from danger; manage traffic for emergency vehicles; incident control; first aid and medical help. Keep enough medical support and ambulance access.",
                "<strong>Records to keep:</strong> accidents and incidents, plant and machinery maintenance, COSHH (substances hazardous to health), security records, equipment purchases, training, reportable injuries and diseases, fire safety checks, risk assessments, manual handling, waste disposal, noise, asbestos, medical and employment records.",
                "<strong>Retention periods ★:</strong> reportable injuries, diseases and dangerous occurrences <strong>3 years</strong>; accident book <strong>3 years</strong> from last entry; hazardous material exposure records <strong>up to 40 years</strong>; asbestos health surveillance <strong>40 years</strong>; list of employees exposed to group 3 and 4 biological agents <strong>10 years</strong>.",
                "<strong>Escalation for safety issues (4 steps):</strong> follow written procedure; raise it with the health and safety representative; inform management with a union representative; finally report verbally to the supervisor or manager."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-8",
      number: "8",
      shortTitle: "8: Verifying GST Invoice",
      title: "8: Verifying GST Invoice",
      subtitle: "Applicability of GST, RCM, GSTIN/HSN/SAC/UIN/LUT, and 16 mandatory tax invoice particulars",
      mcqSetId: 8,
      examOneLiners: "Exam one-liners: GST passed 29 March 2017, effective 1 July 2017. Inter-state = IGST. Intra-state = CGST + SGST. SAC starts with 98. LUT = nil tax on exports. Cess is the compensation fund levy.",
      topics: [
        {
          id: "m8-1",
          title: "8.1 Applicability of GST",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>GST (Goods and Services Tax) ★:</strong> an indirect tax on the supply of goods and services, charged at every stage of production and on every value addition, and refunded (through input credit) to everyone except the final consumer. It replaced many earlier indirect taxes.",
                "<strong>Dates ★:</strong> passed by Parliament on <strong>29 March 2017</strong>; came into effect on <strong>1 July 2017</strong>. Motto: <strong>One Nation, One Tax</strong>.",
                "<strong>Types ★: CGST</strong> (Central) plus <strong>SGST</strong> (State) for <strong>intra-state</strong> supply; <strong>IGST</strong> (Integrated) for <strong>inter-state</strong> supply; <strong>UTGST</strong> for Union Territories. Centre and States levy GST at the same time.",
                "<strong>Place of supply</strong> (Section 13, IGST Act): decides whether a supply is intra-state or inter-state. If the recipient’s location cannot be identified in the ordinary course of business, the place of supply is the <strong>location of the supplier</strong>."
              ]
            },
            { type: "subheading", text: "Export of services (all five conditions) ★" },
            {
              type: "ordered",
              items: [
                "Supplier is located in India.",
                "Recipient is located outside India.",
                "Place of supply is outside India.",
                "Payment is received in <strong>convertible foreign exchange</strong> (or Indian rupees where RBI permits).",
                "Supplier and recipient are not merely establishments of a distinct person."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Import of services:</strong> supplier outside India, recipient in India, and place of supply in India."
            },
            { type: "subheading", text: "Reverse charge mechanism (RCM) ★" },
            {
              type: "list",
              items: [
                "Normally the <strong>supplier</strong> pays GST. Under reverse charge, the <strong>recipient</strong> pays it directly to the government.",
                "<strong>Handbook cases:</strong> supply from an unregistered dealer to a registered dealer (the recipient raises a <strong>self-invoice</strong> and pays: IGST for inter-state, CGST and SGST for intra-state); services through an <strong>e-commerce operator</strong> (operator is liable, for example a home-services platform); goods and services on the <strong>notified lists</strong>.",
                "<strong>Real world:</strong> reverse charge on supplies from unregistered suppliers now applies only to notified categories. Check current notifications."
              ]
            }
          ]
        },
        {
          id: "m8-2",
          title: "8.2 Verifying the invoice",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>GSTIN:</strong> Goods and Services Tax Identification Number, a unique number for each registered business (15 characters).",
                "<strong>PAN</strong>, email ID and other registration details support the registration.",
                "<strong>HSN (goods):</strong> Harmonized System of Nomenclature, 6-digit worldwide code. Handbook slabs for GST invoices: up to ₹1.5 crore turnover none, ₹1.5 to ₹5 crore two digits, above ₹5 crore four digits (older rule). <strong>Import and export always use 8 digits.</strong> Based on previous year’s turnover; HSN is also summarised in GSTR-1.",
                "<strong>SAC (services): Services Accounting Code</strong>, 6 digits. The first two digits are <strong>98</strong> for all services, the next two show the main nature of the service, the last two the precise nature. Example: <strong>989216</strong> for legal documentation and certification on patents, copyrights and IPR.",
                "<strong>UIN: Unique Identification Number</strong>, a special registration for foreign embassies, UN bodies and specified organisations that are not liable to Indian tax; tax collected from them is refunded.",
                "<strong>LUT ★ (Letter of Undertaking):</strong> services exported under LUT carry <strong>nil tax</strong>, and the <strong>LUT number must appear on the tax invoice</strong>. Without LUT, tax is charged at the applicable rates. For <strong>import of services</strong>, the recipient pays GST under reverse charge."
              ]
            },
            { type: "subheading", text: "Mandatory tax invoice particulars ★ (16)" },
            {
              type: "ordered",
              items: [
                "Name, address and GSTIN of the supplier",
                "Date of issue",
                "Unique invoice number (for the financial year)",
                "Name, address and GSTIN of the recipient, if registered",
                "HSN code of goods or accounting code of services",
                "Description of goods or services",
                "If the invoice value is more than <strong>₹50,000</strong> and the recipient is <strong>unregistered:</strong> recipient’s name and address, delivery address, state name and state code",
                "Total value of supply",
                "Destination state and place of supply for inter-state sales",
                "Delivery address if different from the place of supply",
                "Quantity and unit (metre, kg)",
                "Taxable value after discounts",
                "Applicable GST rate (CGST, SGST, IGST, UTGST, Cess)",
                "Tax amount, with breakup of CGST, SGST, IGST, UTGST and Cess",
                "Whether tax is payable on reverse charge",
                "Signature of the supplier"
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-9",
      number: "9",
      shortTitle: "9: ERP Data Management",
      title: "9: ERP Data Management",
      subtitle: "Enterprise Resource Planning definition, 7 features of ERP, and using ERP in the job",
      mcqSetId: 9,
      examOneLiners: "Exam one-liners: ERP has seven features. CRM is part of ERP. HR module tracks staff productivity. Manufacturing analysis tracks production. Physical data must match ERP data.",
      topics: [
        {
          id: "m9-1",
          title: "ERP Overview & Seven Features ★",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>ERP (Enterprise Resource Planning) ★:</strong> software that keeps one database for business processes from HR to customer relations, automating and integrating them so manual work falls. Used by import-export, transport and shipping, wholesale and retail, service and distribution businesses."
              ]
            },
            { type: "subheading", text: "Seven features of ERP ★" },
            {
              type: "ordered",
              items: [
                "<strong>Integration:</strong> single database across departments; one source of truth reduces errors and costs.",
                "<strong>Automation:</strong> order entry, payroll, accounting, invoicing and reporting are automated, reducing human error and working hours.",
                "<strong>Data analysis:</strong> finds patterns in sales, client, production and other data; supports forecasting and budgeting.",
                "<strong>Reporting:</strong> Gantt charts, pie charts, bar graphs and customisable dashboards; full traceability of errors.",
                "<strong>CRM (Customer Relationship Management):</strong> centralises customer data (addresses, billing, history), contracts, leads, campaigns and satisfaction tracking.",
                "<strong>Accounting:</strong> accounts payable and receivable, fixed assets, tax and risk management, multiple currencies and tax rules.",
                "<strong>Tracking and visibility:</strong> follow products and raw materials; sales tracked in CRM tools, production in <strong>manufacturing analysis</strong> tools, staff productivity in the <strong>HR module</strong>; set alerts and spot delays and stock-outs early."
              ]
            }
          ]
        },
        {
          id: "m9-2",
          title: "Using ERP in the job",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Collecting data:</strong> shipment, loading, unloading, packing and <strong>binning</strong> (placing goods in storage locations). Also completions, priorities, delays, escalations and inventory changes. Each item of stock has a <strong>code</strong> to check availability.",
                "<strong>Feeding ERP: physical data must match ERP data</strong>, or documentation problems follow. Update customers by mail and message. An <strong>inventory counter</strong> helps load, unload and pack without mistakes and gives feedback to customers.",
                "<strong>Analysis and reports:</strong> review daily floor entries, generate reports, run <strong>trend analysis</strong>, prepare <strong>customer fulfilment status</strong>, transporter performance and complaints from internal and external stakeholders.",
                "<strong>Coordination:</strong> tell customers, shippers and transporters about dispatch, order tracking and shipment status; coordinate with senior management and other departments to resolve queries."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mod-10",
      number: "10",
      shortTitle: "10: Supervising Customs Clearance",
      title: "10: Supervising Customs Clearance",
      subtitle: "Rules & escalation, duties & tariffs (8), export schemes (7) & drawback, packaging, assisting customs & coordination",
      mcqSetId: 10,
      examOneLiners: "Exam one-liners: CVD balances subsidy. Anti-dumping duty = Section 9A. NCCD = Section 129, Finance Act, tobacco and pan masala. Drawback has two types: AIR and Brand Rate. EPCG = zero duty on capital goods. OCC = import, LEO = export.",
      topics: [
        {
          id: "m10-1",
          title: "10.1 Rules, changes and escalation",
          blocks: [
            {
              type: "list",
              items: [
                "A supervisor must know the <strong>Customs Act, Customs Tariff Act, Foreign Trade Policy, Customs Manual, Dangerous Goods Code and IMDG Code</strong>, and the regulators: <strong>Customs, DGFT, Carriers, PGAs</strong>.",
                "In India, <strong>CBIC</strong> has the authority to change customs regulations. The supervisor tracks amendments (and rules of foreign countries involved) and applies them.",
                "<strong>Documents to inspect:</strong> commercial invoice, bill of lading, airway bill, packing list, certificate of origin, inspection certificate, export licence. Mismatches cause delay, non-payment or cancelled orders.",
                "<strong>Escalation ★:</strong> a formal route to report cargo movement problems to higher authority. Queries an executive cannot resolve go to supervisors and managers.",
                "<strong>Tracking clearance:</strong> after electronic filing, keep in touch with customs, clients and other agencies."
              ]
            }
          ]
        },
        {
          id: "m10-1-6",
          title: "10.1.6 Duties and tariffs ★",
          blocks: [
            {
              type: "ordered",
              items: [
                "<strong>Basic Customs Duty (BCD):</strong> a specific rate on the value of goods; levied since 1962; regulated today by the <strong>Customs Tariff Act, 1975</strong>. The Central Government can exempt goods.",
                "<strong>Countervailing Duty (CVD):</strong> imposed when an exporting country <strong>subsidises</strong> goods sent to India; equal to the subsidy; <strong>Section 9</strong> of the Customs Tariff Act.",
                "<strong>Additional Customs Duty or Special CVD:</strong> levied to match imports with domestic taxes (VAT, service tax and others) and ensure fair competition.",
                "<strong>Safeguard Duty:</strong> protects domestic industry from damage by surge in imports; based on loss to the industry.",
                "<strong>Anti-Dumping Duty:</strong> on goods sold abroad below their normal value, to stop dumping; <strong>Section 9A</strong>; allowed under WTO agreement.",
                "<strong>National Calamity Contingent Duty (NCCD): Section 129 of the Finance Act</strong>; on goods like tobacco and pan masala; rate <strong>10% to 45%</strong>.",
                "<strong>Education Cess on Customs Duty:</strong> a percentage of total customs duty; not levied if goods are exempt or cleared under bond.",
                "<strong>Protective Duties:</strong> to protect Indian industry on <strong>Tariff Commission recommendation</strong> (Tariff Commission Act, 1951); <strong>Section 6</strong> of the Customs Tariff Act; valid until the date in the notification."
              ]
            }
          ]
        },
        {
          id: "m10-1-7",
          title: "10.1.7 Export schemes and drawback ★",
          blocks: [
            {
              type: "ordered",
              items: [
                "<strong>Market Development Assistance (MDA):</strong> funds for trade fairs and promotion. Up to <strong>90%</strong> of airfare for MSME delegations, up to <strong>25%</strong> of publicity material costs, sector studies up to <strong>₹2 lakh</strong>, and <strong>50% up to ₹1 lakh</strong> for contesting anti-dumping cases.",
                "<strong>Export Oriented Unit (EOU):</strong> duty-free environment for export production; duty-free import of raw material, capital goods, packing material, components, consumables and spares.",
                "<strong>Market Access Initiative (MAI):</strong> product- and country-focused financial support for capacity building, marketing abroad, statutory compliance, studies and project development.",
                "<strong>Software Technology Park (STP):</strong> export-oriented software development with single-window clearance; duty-free import of software and hardware.",
                "<strong>Services Exports from India Scheme (SEIS):</strong> duty credit scrips for notified services exports, freely transferable.",
                "<strong>Merchandise Exports from India Scheme (MEIS):</strong> rewards on notified goods to notified markets as a percentage of realised FOB value.",
                "<strong>Export Promotion Capital Goods (EPCG):</strong> import of capital goods at <strong>zero customs duty</strong>."
              ]
            },
            {
              type: "paragraph",
              html: "<strong>Duty drawback ★:</strong> refund of duty paid on imported or excisable inputs used in goods that are exported. Two types:"
            },
            {
              type: "list",
              items: [
                "<strong>All Industry Rate (AIR):</strong> an average rate for a product based on quantity and value of inputs and the duties and taxes suffered.",
                "<strong>Brand Rate:</strong> allowed when the product has <strong>no AIR</strong>, or when the AIR neutralises <strong>less than 4/5</strong> of the duties paid on inputs."
              ]
            }
          ]
        },
        {
          id: "m10-2",
          title: "10.2 Packaging, documents and cargo",
          blocks: [
            {
              type: "list",
              items: [
                "Supervisor knows <strong>packing, marking and labelling</strong> rules for different countries, products and cargo, and instructs executives. Non-compliance leads to heavy penalties and lost business.",
                "<strong>Four functions of labels ★:</strong> (1) give product information (name, ingredients, net quantity, expiry, grade, country of origin, responsible dealer); (2) give health, safety and nutrition information; (3) give non-use information (environment, ethics); (4) support promotion and marketing.",
                "<strong>Verification:</strong> examine every document prepared by the executive before it goes to customs; ensure correct sequence and format.",
                "<strong>Safe loading and unloading:</strong> inspect goods for quality and storage; check handling; check packaging appearance; check B/L, invoice and packing list; verify <strong>number of cases and marks against contract specifications</strong>; give hazardous goods proper care.",
                "Coordinate with the executive on cargo status and update the portal."
              ]
            }
          ]
        },
        {
          id: "m10-3",
          title: "10.3 Assisting customs",
          blocks: [
            {
              type: "list",
              items: [
                "<strong>Filing:</strong> bill of entry, commercial invoice, bill of lading or airway bill, import licence and insurance certificates. Filed through ICEGATE; manual filing only with customs permission.",
                "<strong>Declarations:</strong> import and export declarations (type, quantity, quality, parties, mode of transport, tariff classification) are made by the importer or exporter, usually electronically; customs uses them to control trade and compile statistics.",
                "<strong>Customs inspection:</strong> customs inspects goods to clear doubts on the declaration and to check quantity, properties and quality, and to watch for <strong>trademark violation and smuggling</strong>.",
                "<strong>OCC and LEO ★: Out of Customs Charge</strong> for imports (needs bill of entry) and <strong>Let Export Order</strong> for exports (needs shipping bill). Follow up efficiently to obtain them.",
                "<strong>Cargo release:</strong> after arrival, goods sit in customs custody (bonded area) and move only with permission. After OCC or LEO, goods can be taken out of the bonded area or exported. Coordinate with custodian and transporter and check mandatory policy compliance."
              ]
            }
          ]
        },
        {
          id: "m10-4",
          title: "10.4 Coordination",
          blocks: [
            {
              type: "paragraph",
              html: "Keep clear communication with <strong>clients, customs and PGAs</strong>; update customers on shipment status; maintain good relations with transporters, customs agents and airlines; follow up with clients on payments."
            }
          ]
        }
      ]
    }
  ];
})();
