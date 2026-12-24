(function () {
  "use strict";

  window.THEORY_EXIM_SECTIONS = [
    {
      id: "sec-flow",
      group: "Fundamentals",
      navTitle: "1. Export Shipment Flow",
      kicker: "Section 1 · EXIM Fundamentals",
      title: "1. The big picture: how one export shipment flows",
      blocks: [
        {
          type: "ordered",
          items: [
            "Buyer enquiry, then your quotation",
            "Proforma invoice, then the buyer's purchase order",
            "Agree price, Incoterm and payment terms",
            "Produce or source the goods, then pack and label them",
            "Book freight (sea or air) and arrange insurance",
            "Customs clearance (a <strong>shipping bill</strong> is filed)",
            "Goods ship and you receive the <strong>bill of lading</strong> (sea) or <strong>airway bill</strong> (air)",
            "Documents go to the buyer or the bank",
            "Payment is received and the bank certifies it",
            "Claim export incentives (duty drawback, RoDTEP and so on)"
          ]
        },
        {
          type: "callout",
          html: "Imports run the same chain in reverse, ending with customs clearance via a <strong>bill of entry</strong>."
        }
      ]
    },
    {
      id: "sec-whos-who",
      group: "Fundamentals",
      navTitle: "2. Who's Who (EXIM Terminology)",
      kicker: "Section 2 · Key Players & Terminology",
      title: "2. Who's who",
      blocks: [
        {
          type: "table",
          headers: ["Term", "Meaning"],
          rows: [
            ["Exporter / Importer", "The seller sending goods out and the buyer bringing them in"],
            ["CHA (Customs House Agent / Customs Broker)", "Licensed agent who files customs documents and clears cargo"],
            ["Freight forwarder", "Books cargo space and arranges transport"],
            ["Shipping line / Airline", "The carrier that moves the cargo"],
            ["Customs", "Government authority that checks, taxes and clears goods"],
            ["DGFT", "Directorate General of Foreign Trade, which makes and administers trade policy"],
            ["AD Bank", "Authorised Dealer bank that handles foreign-currency payments"],
            ["EPC", "Export Promotion Council, an industry body for a product sector (such as textiles)"],
            ["ECGC", "Government agency that insures exporters against non-payment"]
          ]
        }
      ]
    },
    {
      id: "sec-documents",
      group: "Fundamentals",
      navTitle: "3. Key EXIM Documents",
      kicker: "Section 3 · Export-Import Documentation",
      title: "3. Key documents",
      blocks: [
        {
          type: "list",
          items: [
            "<strong>Proforma invoice:</strong> a preliminary quote showing price and terms",
            "<strong>Commercial invoice:</strong> the official bill of sale, used for customs and payment",
            "<strong>Packing list:</strong> contents, weights and dimensions of each package",
            "<strong>Bill of lading (B/L):</strong> the carrier's receipt and title document for sea cargo",
            "<strong>Airway bill (AWB):</strong> the equivalent for air cargo",
            "<strong>Shipping bill:</strong> the export declaration filed with customs",
            "<strong>Bill of entry:</strong> the import declaration filed with customs",
            "<strong>Certificate of origin (COO):</strong> proves where the goods were made, often needed for duty concessions under trade agreements",
            "<strong>Letter of credit (LC):</strong> a bank's promise to pay the seller if the documents comply"
          ]
        }
      ]
    },
    {
      id: "sec-incoterms",
      group: "Fundamentals",
      navTitle: "4. Incoterms 2020",
      kicker: "Section 4 · Delivery & Risk Rules",
      title: "4. Incoterms (Incoterms 2020)",
      blocks: [
        {
          type: "paragraph",
          html: "Incoterms are standard rules on who pays for what and who bears risk during transport."
        },
        {
          type: "list",
          items: [
            "<strong>EXW (Ex Works):</strong> buyer handles almost everything from your factory door",
            "<strong>FOB (Free On Board):</strong> you deliver goods onto the ship at the port of loading; the buyer takes over from there (sea only)",
            "<strong>CFR (Cost and Freight):</strong> you pay freight to the destination port, but the risk transfers once the goods are on board",
            "<strong>CIF (Cost, Insurance and Freight):</strong> like CFR, plus you buy minimum insurance",
            "<strong>DAP / DDP:</strong> you deliver to the buyer's location; with DDP you also pay the import duties"
          ]
        },
        {
          type: "callout",
          html: "The rest (FCA, FAS, CPT, CIP, DPU) are worth learning later. <strong>FOB and CIF</strong> are the ones you'll see most in Indian trade."
        }
      ]
    },
    {
      id: "sec-payment",
      group: "Fundamentals",
      navTitle: "5. International Payment Terms",
      kicker: "Section 5 · Trade Finance",
      title: "5. Payment terms",
      blocks: [
        {
          type: "list",
          items: [
            "<strong>Advance payment:</strong> the buyer pays before shipment (safest for you)",
            "<strong>Letter of credit:</strong> payment is guaranteed by a bank if the documents match the LC terms",
            "<strong>Documents against payment (D/P):</strong> the buyer pays to receive the shipping documents",
            "<strong>Documents against acceptance (D/A):</strong> the buyer agrees to pay later, which is riskier for you",
            "<strong>Open account:</strong> you ship and trust the buyer to pay on credit terms"
          ]
        }
      ]
    },
    {
      id: "sec-framework",
      group: "Fundamentals",
      navTitle: "6. Indian EXIM Framework",
      kicker: "Section 6 · Policy, GST, FEMA & ICEGATE",
      title: "6. The Indian framework to know",
      blocks: [
        {
          type: "list",
          items: [
            "<strong>IEC (Importer-Exporter Code):</strong> a 10-digit code from DGFT, which you generally need to export or import",
            "<strong>HS code:</strong> the international product classification used to decide duty rates and policy rules (India extends it to 8 digits)",
            "<strong>Foreign Trade Policy (FTP):</strong> the policy document issued by DGFT that sets export and import rules and incentives",
            "<strong>RCMC:</strong> a membership certificate from an EPC, needed for certain incentives",
            "<strong>Duty drawback and RoDTEP:</strong> schemes that refund certain duties and taxes on exported goods",
            "<strong>GST on exports:</strong> exports are zero-rated, so you either ship under a Letter of Undertaking (LUT) without paying IGST or pay IGST and claim a refund",
            "<strong>FEMA / RBI rules:</strong> exporters must realise their foreign payments within prescribed timelines",
            "<strong>ICEGATE:</strong> the customs e-filing portal, where much of the paperwork happens"
          ]
        },
        {
          type: "callout",
          html: "Rules and scheme rates change, so always verify the current details on the <strong>DGFT</strong> and <strong>CBIC</strong> websites before acting on them."
        }
      ]
    },
    {
      id: "case-scenario",
      group: "Sample Export (India to Dubai)",
      navTitle: "Case Study: The Scenario",
      kicker: "Sample Export · Practical Case Study",
      title: "sample export — The scenario",
      blocks: [
        {
          type: "list",
          items: [
            "<strong>Exporter:</strong> ABC Garments Pvt Ltd (India)",
            "<strong>Buyer:</strong> XYZ Trading LLC, Dubai, UAE",
            "<strong>Product:</strong> 5,000 cotton T-shirts",
            "<strong>Price:</strong> USD 4.50 per piece, so <strong>USD 22,500 FOB</strong>",
            "<strong>Packing:</strong> 50 pieces per carton, so 100 cartons, about 1,200 kg gross and 8 CBM",
            "<strong>Transport:</strong> sea freight (LCL, i.e. shared container) from an Indian seaport to Jebel Ali",
            "<strong>Payment:</strong> 30% advance, 70% against shipping documents through the bank (D/P)"
          ]
        }
      ]
    },
    {
      id: "case-step-0",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 0: One-Time Setup",
      kicker: "Sample Export · Step 0",
      title: "Step 0: One-time setup (before your first export)",
      blocks: [
        {
          type: "list",
          items: [
            "<strong>IEC</strong> from DGFT",
            "<strong>GST registration</strong>",
            "<strong>Current bank account</strong> with an Authorised Dealer (AD) bank",
            "<strong>AD code registration</strong> at the customs port you'll use",
            "<strong>Digital signature (DSC)</strong> for the DGFT and ICEGATE portals",
            "<strong>LUT (Letter of Undertaking)</strong> under GST, filed each financial year so you can export without paying IGST",
            "<strong>RCMC</strong> from your EPC if you want to claim certain benefits"
          ]
        }
      ]
    },
    {
      id: "case-step-1",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 1: Enquiry & Quotation",
      kicker: "Sample Export · Step 1",
      title: "Step 1: Enquiry and quotation",
      blocks: [
        {
          type: "paragraph",
          html: "The buyer asks for prices. You send a <strong>proforma invoice</strong> with product description, HS code, quantity, unit price, Incoterm (FOB), payment terms, delivery time and validity."
        }
      ]
    },
    {
      id: "case-step-2",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 2: Order Confirmation",
      kicker: "Sample Export · Step 2",
      title: "Step 2: Order confirmation",
      blocks: [
        {
          type: "paragraph",
          html: "The buyer sends a <strong>purchase order (PO)</strong>. Check it matches your proforma on every point. The 30% advance (<strong>USD 6,750</strong>) arrives, and your bank issues a <strong>foreign inward remittance certificate (FIRC)</strong> or equivalent proof for it. Keep it for the realisation records later."
        }
      ]
    },
    {
      id: "case-step-3",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 3: Production & Packing",
      kicker: "Sample Export · Step 3",
      title: "Step 3: Production, packing and marking",
      blocks: [
        {
          type: "paragraph",
          html: "Manufacture the goods, then pack them to the buyer's specs. Mark cartons as the PO requires (buyer name, carton number, \"Made in India\", and so on). The buyer or a third party may do a pre-shipment quality inspection."
        }
      ]
    },
    {
      id: "case-step-4",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 4: Book the Cargo",
      kicker: "Sample Export · Step 4",
      title: "Step 4: Book the cargo",
      blocks: [
        {
          type: "paragraph",
          html: "Under FOB, the buyer normally nominates the freight forwarder and arranges the sea freight. You coordinate: get the <strong>booking confirmation</strong>, the vessel name and the <strong>cut-off dates</strong> for delivering cargo to the port or CFS (container freight station). Missing a cut-off means missing the ship."
        }
      ]
    },
    {
      id: "case-step-5",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 5: Prepare Documents",
      kicker: "Sample Export · Step 5",
      title: "Step 5: Prepare the documents",
      blocks: [
        {
          type: "paragraph",
          html: "Everything below must agree with each other (names, quantities, values, descriptions)."
        },
        {
          type: "table",
          headers: ["Document", "Prepared by", "Purpose"],
          rows: [
            ["Commercial invoice", "You", "Official bill of sale; basis for customs value and payment"],
            ["Packing list", "You", "Carton-wise contents, weights and dimensions"],
            ["Certificate of origin", "Chamber of commerce or authorised agency", "Proves Indian origin; may allow lower duty in the UAE under the India-UAE trade agreement (verify current rules)"],
            ["Shipping bill", "Your CHA, on ICEGATE", "Export declaration to customs"],
            ["Bill of lading", "Shipping line / forwarder", "Receipt for cargo and title document"]
          ]
        },
        {
          type: "paragraph",
          html: "A minimal commercial invoice contains:"
        },
        {
          type: "list",
          items: [
            "Exporter and buyer names and addresses, invoice number and date",
            "Product description, HS code, quantity, unit price, total (USD 22,500)",
            "Incoterm (FOB, port of loading), port of discharge, country of origin",
            "Payment terms, bank details, IEC and GST numbers, LUT reference"
          ]
        }
      ]
    },
    {
      id: "case-step-6",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 6: Customs Clearance",
      kicker: "Sample Export · Step 6",
      title: "Step 6: Customs clearance in India",
      blocks: [
        {
          type: "ordered",
          items: [
            "Your <strong>CHA files the shipping bill</strong> online with the invoice, packing list and other supporting papers.",
            "Cartons are delivered to the port or CFS (gate-in).",
            "Customs may <strong>examine</strong> the cargo if the system selects it.",
            "Customs grants the <strong>Let Export Order (LEO)</strong>, which is permission to load."
          ]
        }
      ]
    },
    {
      id: "case-step-7",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 7: Shipment",
      kicker: "Sample Export · Step 7",
      title: "Step 7: Shipment",
      blocks: [
        {
          type: "paragraph",
          html: "The cargo is loaded and the vessel sails. The shipping line issues the <strong>bill of lading</strong>. Check the draft carefully before it's finalised, because amending a B/L later is slow and costly. The carrier also files the export manifest, which feeds the processing of your incentive claims."
        }
      ]
    },
    {
      id: "case-step-8",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 8: Documents & Payment",
      kicker: "Sample Export · Step 8",
      title: "Step 8: Send documents and collect payment",
      blocks: [
        {
          type: "paragraph",
          html: "Under D/P, you send the <strong>document set</strong> (invoice, packing list, B/L, certificate of origin) to your bank, which forwards it to the buyer's bank. The buyer pays the remaining <strong>USD 15,750</strong> to receive the documents and take delivery. The money arrives through your bank."
        }
      ]
    },
    {
      id: "case-step-9",
      group: "Sample Export (India to Dubai)",
      navTitle: "Step 9: After the Shipment",
      kicker: "Sample Export · Step 9",
      title: "Step 9: After the shipment",
      blocks: [
        {
          type: "list",
          items: [
            "<strong>Payment realisation:</strong> the bank records the money received against your shipping bill and can issue the <strong>e-BRC</strong> (electronic bank realisation certificate), which you'll use for incentives and compliance. FEMA/RBI rules set a time limit for realising export proceeds, so don't let payments sit unreconciled.",
            "<strong>GST:</strong> show the shipment as a zero-rated export in your returns (under LUT, no IGST was paid). If you paid IGST on inputs, you may claim a refund of input tax credit.",
            "<strong>Incentives:</strong> claim whichever schemes apply to your product, such as duty drawback or RoDTEP. Rates and eligibility change, so check the current notifications on the DGFT and CBIC sites.",
            "<strong>Records:</strong> keep the full file, as audits and refund claims will ask for it."
          ]
        }
      ]
    },
    {
      id: "sec-mistakes",
      group: "Essentials",
      navTitle: "Common Beginner Mistakes",
      kicker: "Checklist · Avoid Costly Delays",
      title: "Common beginner mistakes",
      blocks: [
        {
          type: "list",
          items: [
            "Details that don't match across documents (this is the top cause of delays and bank rejections)",
            "Wrong or vague HS code or product description",
            "Missing the cargo cut-off date",
            "Using an Incoterm without understanding who bears risk and cost",
            "Shipping to a new buyer on open account with no payment security",
            "Forgetting the LUT renewal each year"
          ]
        }
      ]
    }
  ];
})();
