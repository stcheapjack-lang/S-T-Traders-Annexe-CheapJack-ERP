const FLOW_STORAGE_KEY = "st_traders_5stage_erp_v1";

    const DEFAULT_FLOW_STATE = {
      deliveryChallans: [],
      clientProductSkus: [],
      quotations: [
        {
          id: "QTN-H/26-27/1041",
          orderRef: "TENDER-YASHODA-2026",
          nameCode: "1080",
          date: "2026-11-20",
          validUntil: "2026-12-05",
          client: "Yashoda & Apollo Nursing Wing (Hyd)",
          address: "SP Road, Secunderabad, Hyderabad 500003, Telangana",
          phone: "9849022110",
          gstin: "36AAACY4912K1Z2",
          gender: "FEMALE",
          style: "NURSE PANT SHIRT (3 TUCKS)",
          items: [
            {
              style: "NURSE PANT SHIRT (3 TUCKS) — YASHODA NURSING WING",
              gender: "FEMALE",
              cloth: "Alaskar",
              colour: "White",
              collar: "Yashoda Collar",
              pattern: "Yashoda Collar • Rama Chest Logo • 3 Tucks Shirt Pattern",
              bottomPattern: "Nada Phyajam",
              sizes: { "34": 15, "36": 25, "38": 30, "40": 15, "42": 5, "44": 0 },
              qty: 90,
              rate: 720,
              taxable: 64800
            }
          ],
          sizes: { "34": 15, "36": 25, "38": 30, "40": 15, "42": 5, "44": 0 },
          totalQty: 90,
          rate: 720,
          gstPct: 5,
          remarks: "Quotation valid for 15 days • Delivery within 8 working days of PO",
          cloth: "Alaskar",
          colour: "White",
          collar: "Yashoda Collar",
          pattern: "Yashoda Collar • Rama Chest Logo • 3 Tucks Shirt Pattern",
          bottomPattern: "Nada Phyajam",
          piping: "Matching White Piping",
          embrDesign: "LOGO on CHEST (Core Magnues)",
          poCode: "STTNP-06",
          hospt: "S T Traders Cheap Jack Musheerabad",
          status: "Open Quotation"
        }
      ],
      saleOrders: [
        {
          id: "SOD-H/26-27/3496",
          orderRef: "ORD-11017 SRI KONDALMATHIWHITES",
          nameCode: "1077",
          date: "2026-11-17",
          client: "S T Traders Annexe Cheap Jack Musheerabad",
          address: "1-5-24, Kubera Complex, Sri Krishna Colony, Musheerabad, Hyderabad 500020",
          phone: "",
          gstin: "36ACQPM0669R1ZM",
          gender: "UNISEX",
          style: "BED SHEETS ROYAL BLUE PLAIN",
          sizes: { "34": 0, "36": 0, "38": 100, "40": 0, "42": 0, "44": 0 },
          totalQty: 100,
          rate: 275,
          gstPct: 5,
          remarks: "",
          cloth: "144 TC Polycotton",
          colour: "Royal Blue",
          collar: "Standard Hem",
          pattern: "60x90 Inch Flat Bedsheet with 1-Inch Double Stitch",
          bottomPattern: "Pillow Cover Included",
          piping: "Self Piping",
          embrDesign: "Standard Woven Label",
          poCode: "STTNP-06",
          hospt: "S T Traders Cheap Jack Musheerabad",
          stage: "New Sale Order"
        },
        {
          id: "AM-H/26-27/2716",
          orderRef: "ORD-11015 YASHODA NURSING",
          nameCode: "1077",
          date: "2026-11-11",
          client: "Yashoda & Apollo Nursing Wing (Hyd)",
          address: "SP Road, Secunderabad, Hyderabad 500003, Telangana",
          phone: "9849022110",
          gstin: "36AAACY4912K1Z2",
          gender: "FEMALE",
          style: "NURSE PANT SHIRT",
          sizes: { "34": 4, "36": 4, "38": 6, "40": 0, "42": 0, "44": 0 },
          totalQty: 14,
          rate: 720,
          gstPct: 5,
          remarks: "Urgent Nursing Batch",
          cloth: "Alaskar",
          colour: "White",
          collar: "Yashoda Collar",
          pattern: "3 Tucks Shirt Pattern Down 2 Pocket Front Open Buttons",
          bottomPattern: "Nada Phyajam",
          piping: "Matching White Piping",
          embrDesign: "LOGO on CHEST (Core Magnues) Rama - Neat Logo Should Come",
          poCode: "STTNP-06",
          hospt: "S T Traders Cheap Jack Musheerabad",
          stage: "Cutting Slip Generated"
        },
        {
          id: "AM-H/26-27/2718",
          orderRef: "ORD-11016 KIMS SCRUBS",
          nameCode: "1082",
          date: "2026-11-19",
          client: "KIMS Hospitals Secunderabad",
          address: "1-8-31/1, Minister Road, Secunderabad, Hyderabad 500003, Telangana",
          phone: "9848033445",
          gstin: "36AAACK6219P1Z9",
          gender: "UNISEX",
          style: "CLASSIC FIT MAROON V-NECK SCRUB SET",
          sizes: { "34": 20, "36": 40, "38": 60, "40": 40, "42": 20, "44": 0 },
          totalQty: 180,
          rate: 685,
          gstPct: 5,
          remarks: "",
          cloth: "Maroon Poly-Viscose Twill",
          colour: "Maroon",
          collar: "V-Neck Scrub Collar",
          pattern: "V-Neck Top 1 Chest Pocket 2 Hip Pockets",
          bottomPattern: "Elastic Drawstring Cargo Trouser",
          piping: "Contrast Navy Piping",
          embrDesign: "KIMS Logo on Left Chest",
          poCode: "STTNP-09",
          hospt: "S T Traders Cheap Jack Musheerabad",
          stage: "New Sale Order"
        },
        {
          id: "AM-H/26-27/2719",
          orderRef: "ORD-11014 CHERLAPALLY PHARMA",
          nameCode: "1085",
          date: "2026-11-18",
          client: "Cherlapally Industrial & Pharma Corp",
          address: "Phase II, IDA Cherlapally, Hyderabad 500051, Telangana",
          phone: "9000177889",
          gstin: "36AABCC8821M1Z4",
          gender: "MALE",
          style: "PACIFICA BLUE WORKWEAR SHIRT & TROUSER",
          sizes: { "34": 0, "36": 25, "38": 50, "40": 45, "42": 20, "44": 10 },
          totalQty: 150,
          rate: 890,
          gstPct: 5,
          remarks: "",
          cloth: "Pacifica Blue Cotton Drill",
          colour: "Pacifica Blue (#1E77B4)",
          collar: "Regular Shirt Collar",
          pattern: "Full Sleeve 2 Flap Pockets Front Button Placket",
          bottomPattern: "5-Pocket Industrial Work Trouser",
          piping: "High-Vis Silver Reflective Tape",
          embrDesign: "Company Emblem on Left Pocket",
          poCode: "STTNP-11",
          hospt: "S T Traders Cheap Jack Musheerabad",
          stage: "Allocated to Tailor"
        }
      ],
      cuttingSlips: [
        {
          slipId: "CS-2716",
          soId: "AM-H/26-27/2716",
          metersIssued: 32,
          fabricReleased: false,
          status: "Ready for Tailor Allocation"
        },
        {
          slipId: "CS-2719",
          soId: "AM-H/26-27/2719",
          metersIssued: 390,
          fabricReleased: true,
          status: "Allocated to Tailor"
        }
      ],
      allocations: [
        {
          allocId: "AL-901",
          slipId: "CS-2719",
          soId: "AM-H/26-27/2719",
          unit: "Cherlapally Unit — Line B (Workwear)",
          tailor: "Kavitha Rani (Uniform Specialist)",
          totalQty: 150,
          stitchedQty: 120,
          pieceRate: 115,
          status: "In Stitching"
        }
      ],
      finishedGoods: [
        {
          fgId: "FG-501",
          allocId: "AL-900",
          soId: "AM-H/26-27/2715",
          client: "Apollo Diagnostics Hyderabad",
          gstin: "36AABCA4812M1Z5",
          style: "144 TC SOLID PURPLE BEDSHEET & PILLOW COVER SET",
          tailor: "Srinivas Rao (Bedsheet & Hemming)",
          passedQty: 200,
          reworkQty: 0,
          cartons: 5,
          rate: 440,
          date: "2026-11-18",
          invoiced: false
        }
      ],
      invoices: [
        {
          invNo: "STC/26-27/0415",
          date: "2026-11-17",
          soId: "AM-H/26-27/2710",
          client: "Care Hospitals Banjara Hills",
          gstin: "36AAACC3910L1Z1",
          style: "Maroon V-Neck Medical Scrub Set",
          hsn: "6211",
          qty: 120,
          rate: 685,
          taxable: 82200,
          gstPct: 5,
          taxAmt: 4110,
          grandTotal: 86310,
          paidAmount: 50000,
          payments: [{ date: "2026-11-20", amount: 50000, ref: "NEFT / UTR48291033" }],
          transport: "Porter Mini-Truck TS09UB4821"
        }
      ],
      fabrics: [
        { name: "Alaskar (Clinical White)", stock: 1240, rate: 138 },
        { name: "Maroon Poly-Viscose Twill", stock: 1480, rate: 142 },
        { name: "Pacifica Blue Cotton Drill", stock: 690, rate: 168 },
        { name: "144 TC Polycotton", stock: 2150, rate: 98 }
      ],
      masterProducts: [
        {
          id: "PRD-01",
          name: "BED SHEETS ROYAL BLUE PLAIN",
          gender: "UNISEX",
          cloth: "144 TC Polycotton",
          colour: "Royal Blue",
          collar: "Standard Hem",
          pattern: "60x90 Inch Flat Bedsheet with 1-Inch Double Stitch",
          bottomPattern: "Pillow Cover Included",
          rate: 275
        },
        {
          id: "PRD-02",
          name: "NURSE PANT SHIRT (3 TUCKS)",
          gender: "FEMALE",
          cloth: "Alaskar",
          colour: "White",
          collar: "Yashoda Collar",
          pattern: "3 Tucks Shirt Pattern Down 2 Pocket Front Open Buttons",
          bottomPattern: "Nada Phyajam",
          rate: 720
        },
        {
          id: "PRD-03",
          name: "CLASSIC FIT MAROON V-NECK SCRUB SET",
          gender: "UNISEX",
          cloth: "Maroon Poly-Viscose Twill",
          colour: "Maroon",
          collar: "V-Neck Scrub Collar",
          pattern: "V-Neck Top 1 Chest Pocket 2 Hip Pockets",
          bottomPattern: "Elastic Drawstring Cargo Trouser",
          rate: 685
        },
        {
          id: "PRD-04",
          name: "PACIFICA BLUE WORKWEAR SHIRT & TROUSER",
          gender: "MALE",
          cloth: "Pacifica Blue Cotton Drill",
          colour: "Pacifica Blue (#1E77B4)",
          collar: "Regular Shirt Collar",
          pattern: "Full Sleeve 2 Flap Pockets Front Button Placket",
          bottomPattern: "5-Pocket Industrial Work Trouser",
          rate: 890
        }
      ],
      masterClients: [
        {
          id: "CLI-01",
          code: "1077",
          name: "S T Traders Annexe Cheap Jack Musheerabad",
          gstin: "36ACQPM0669R1ZM",
          category: "Retail / Wholesale Dealer",
          contact: "Musheerabad Branch • +91 93472 03651",
          city: "1-5-24, Kubera Complex, Sri Krishna Colony, Musheerabad, Hyderabad 500020"
        },
        {
          id: "CLI-02",
          code: "1080",
          name: "Yashoda & Apollo Nursing Wing (Hyd)",
          gstin: "36AAACY4912K1Z2",
          category: "Hospital & Healthcare",
          contact: "Nursing Admin • +91 98490 22110",
          city: "SP Road, Secunderabad, Hyderabad 500003"
        },
        {
          id: "CLI-03",
          code: "1082",
          name: "KIMS Hospitals Secunderabad",
          gstin: "36AAACK6219P1Z9",
          category: "Hospital & Healthcare",
          contact: "Central Stores • +91 98480 33445",
          city: "1-8-31/1, Minister Road, Secunderabad, Hyderabad 500003"
        },
        {
          id: "CLI-04",
          code: "1085",
          name: "Cherlapally Industrial & Pharma Corp",
          gstin: "36AABCC8821M1Z4",
          category: "Industrial & Pharma",
          contact: "HR & Safety • +91 90001 77889",
          city: "Phase II, IDA Cherlapally, Hyderabad 500051"
        }
      ],
      activeUserId: "USR-01",
      users: [
        {
          id: "USR-01",
          name: "admin (Proprietor)",
          login: "admin",
          pin: "0000",
          role: "Admin",
          unit: "All Units (Hyd)",
          active: true,
          rights: {
            saleOrders: true,
            cuttingSlips: true,
            allocation: true,
            receivingFg: true,
            taxInvoice: true,
            mastersReports: true,
            excelExport: true,
            manageUsers: true
          }
        },
        {
          id: "USR-02",
          name: "Mohammed Riyaz",
          login: "riyaz.cut",
          pin: "1111",
          role: "Cutting Master",
          unit: "Cherlapally Unit",
          active: true,
          rights: {
            saleOrders: false,
            cuttingSlips: true,
            allocation: true,
            receivingFg: false,
            taxInvoice: false,
            mastersReports: false,
            excelExport: false,
            manageUsers: false
          }
        },
        {
          id: "USR-03",
          name: "Kavitha Rani",
          login: "kavitha.floor",
          pin: "2222",
          role: "Floor Supervisor",
          unit: "Cherlapally Unit",
          active: true,
          rights: {
            saleOrders: false,
            cuttingSlips: true,
            allocation: true,
            receivingFg: true,
            taxInvoice: false,
            mastersReports: false,
            excelExport: false,
            manageUsers: false
          }
        },
        {
          id: "USR-04",
          name: "Srinivas Accounts",
          login: "srinivas.gst",
          pin: "3333",
          role: "Sales & Billing",
          unit: "Musheerabad Unit",
          active: true,
          rights: {
            saleOrders: true,
            cuttingSlips: false,
            allocation: false,
            receivingFg: true,
            taxInvoice: true,
            mastersReports: true,
            excelExport: true,
            manageUsers: false
          }
        }
      ]
    };

    let state = loadFlowState();
    let currentPrintableText = "";
    let activeCuttingSlipId = "";
    let trackingQuery = "";
    let trackingFilterType = "ALL";
    let activeReportTab = "ORDERS";
    let lastReportExportRows = [];
    let lastReportTitle = "MIS_Report";

    function loadFlowState() {
      try {
        const raw = localStorage.getItem(FLOW_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed.quotations)) parsed.quotations = JSON.parse(JSON.stringify(DEFAULT_FLOW_STATE.quotations));
          if (!Array.isArray(parsed.masterProducts)) parsed.masterProducts = JSON.parse(JSON.stringify(DEFAULT_FLOW_STATE.masterProducts));
          if (!Array.isArray(parsed.masterClients)) parsed.masterClients = JSON.parse(JSON.stringify(DEFAULT_FLOW_STATE.masterClients));
          if (!Array.isArray(parsed.clientProductSkus)) parsed.clientProductSkus = [];
          parsed.masterProducts.forEach((p, i) => { if (!p.sku) p.sku = p.id || `PRD-${String(i + 1).padStart(2, "0")}`; });
          if (!Array.isArray(parsed.deliveryChallans)) parsed.deliveryChallans = [];
          if (!Array.isArray(parsed.users) || parsed.users.length === 0) parsed.users = JSON.parse(JSON.stringify(DEFAULT_FLOW_STATE.users));
          if (!parsed.activeUserId) parsed.activeUserId = parsed.users[0].id;
          if (Array.isArray(parsed.invoices)) {
            parsed.invoices.forEach(inv => {
              if (typeof inv.paidAmount !== "number") inv.paidAmount = 0;
              if (!Array.isArray(inv.payments)) inv.payments = [];
            });
          }
          return parsed;
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(DEFAULT_FLOW_STATE));
    }

    function saveFlowState() {
      try {
        localStorage.setItem(FLOW_STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
      renderAllSteps();
    }

    function resetDemoFlow() {
      state = JSON.parse(JSON.stringify(DEFAULT_FLOW_STATE));
      saveFlowState();
      showToast("Reset to S T Traders Annexe CheapJack 5-step demo flow.", "info");
    }

    function formatINR(n) {
      return "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });
    }

    function formatINR2(n) {
      return "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function formatPlain2(n) {
      return Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    // Indian Rupees Number-to-Words Converter for Sale Order / Invoice
    function numberToIndianWords(amount) {
      const num = Math.round(Number(amount) || 0);
      if (num === 0) return "Indian Rupees Zero Only";
      const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
        "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
      const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

      const twoDigits = (n) => {
        if (n === 0) return "";
        if (n < 20) return ones[n];
        return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
      };

      const threeDigits = (n) => {
        if (n === 0) return "";
        const h = Math.floor(n / 100);
        const rem = n % 100;
        return (h ? ones[h] + " Hundred" + (rem ? " " : "") : "") + twoDigits(rem);
      };

      let n = num;
      const parts = [];
      const crore = Math.floor(n / 10000000);
      n %= 10000000;
      const lakh = Math.floor(n / 100000);
      n %= 100000;
      const thousand = Math.floor(n / 1000);
      n %= 1000;

      if (crore) parts.push(threeDigits(crore) + " Crore");
      if (lakh) parts.push(twoDigits(lakh) + " Lakh");
      if (thousand) parts.push(twoDigits(thousand) + " Thousand");
      if (n) parts.push(threeDigits(n));

      return "Indian Rupees " + parts.join(" ") + " Only";
    }

    function showToast(msg, type = "success") {
      const box = document.getElementById("toast-container");
      const el = document.createElement("div");
      const border = type === "warning" ? "border-amber-500" : type === "info" ? "border-indigo-500" : "border-emerald-500";
      el.className = `pointer-events-auto px-4 py-3 rounded-xl bg-slate-900 text-white border-l-4 ${border} shadow-xl text-xs sm:text-sm font-medium`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }

    // Switch Active Step View
    const STEP_META = {
      "dashboard": { crumb: "Command Center", title: "Dashboard Overview" },
      "tracking": { crumb: "Search & Lifecycle", title: "Order, Cutting Slip & Invoice Tracker" },
      "masters": { crumb: "Catalog Directory", title: "Products & Clients Master" },
      "product-list": { crumb: "Product Catalog", title: "Product List" },
      "delivery-challan": { crumb: "Stock Transfer", title: "Delivery Challans to Units" },
      "reports": { crumb: "Analytics & Export", title: "MIS Reports & Operational Filters" },
      "users": { crumb: "Security & Access", title: "Users & Role-Based Access Rights" },
      "quotations": { crumb: "Pre-Sales", title: "Customer & Hospital Quotations" },
      "sale-orders": { crumb: "Step 1 of 5", title: "Customer & Hospital Sale Orders" },
      "cutting-slips": { crumb: "Step 2 of 5", title: "Cutting Master Slips & Garment Preview" },
      "allocation": { crumb: "Step 3 of 5", title: "Allocation to Tailor & Production Unit" },
      "receiving-fg": { crumb: "Step 4 of 5", title: "Receiving Finished Goods (QC & Packing)" },
      "tax-invoice": { crumb: "Step 5 of 5", title: "GST Tax Invoice & E-Way Bill Dispatch" },
      "due-list": { crumb: "Accounts Receivable", title: "Customer Due List & Payment Receipts" }
    };

    function toggleMobileSidebar(open) {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const shouldOpen = Boolean(open) && isMobile;
      document.body.classList.toggle("mobile-sidebar-open", shouldOpen);
      const menuButton = document.getElementById("mobile-menu-button");
      if (menuButton) menuButton.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
      const backdrop = document.getElementById("mobile-sidebar-backdrop");
      if (backdrop) backdrop.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
    }

    function getActiveUser() {
      if (!state.users || state.users.length === 0) return DEFAULT_FLOW_STATE.users[0];
      return state.users.find(u => u.id === state.activeUserId && u.active) || state.users.find(u => u.active) || state.users[0];
    }

    function hasRight(rightKey) {
      const u = getActiveUser();
      return Boolean(u && u.rights && u.rights[rightKey]);
    }

    const STEP_RIGHT_MAP = {
      "quotations": "saleOrders",
      "sale-orders": "saleOrders",
      "cutting-slips": "cuttingSlips",
      "allocation": "allocation",
      "receiving-fg": "receivingFg",
      "tax-invoice": "taxInvoice",
      "due-list": "taxInvoice",
      "masters": "mastersReports",
      "product-list": "mastersReports",
      "delivery-challan": "receivingFg",
      "reports": "mastersReports",
      "users": "manageUsers"
    };

    function switchStep(stepId) {
      const reqRight = STEP_RIGHT_MAP[stepId];
      if (reqRight && !hasRight(reqRight)) {
        const u = getActiveUser();
        showToast(`Access Denied: ${u.name} (${u.role}) does not have permission for this module.`, "warning");
        return;
      }
      document.querySelectorAll(".step-view").forEach(v => v.classList.add("hidden"));
      const activeView = document.getElementById(`view-${stepId}`);
      if (activeView) activeView.classList.remove("hidden");

      document.querySelectorAll(".step-card").forEach((card, idx) => {
        const isCurrent = card.dataset.step === stepId;
        const badge = document.getElementById(`badge-step-${idx}`);
        if (isCurrent) {
          card.className = "step-card w-full text-left px-3 py-2.5 rounded-xl bg-indigo-600 text-white shadow-sm transition flex items-center justify-between";
          if (badge && idx >= 4) badge.className = "px-2 py-0.5 rounded-full bg-white text-indigo-700 text-xs font-extrabold";
        } else {
          card.className = "step-card w-full text-left px-3 py-2.5 rounded-xl text-slate-300 hover:bg-slate-800/80 hover:text-white transition flex items-center justify-between";
          if (badge && idx >= 4) badge.className = "px-2 py-0.5 rounded-full bg-slate-800 text-slate-200 text-xs font-extrabold";
        }
      });

      const meta = STEP_META[stepId];
      if (meta) {
        const crumbEl = document.getElementById("topbar-breadcrumb");
        const titleEl = document.getElementById("topbar-page-title");
        if (crumbEl) crumbEl.textContent = meta.crumb;
        if (titleEl) titleEl.textContent = meta.title;
      }

      toggleMobileSidebar(false);
      history.replaceState(null, "", `#${stepId}`);
      if (stepId === "tracking") renderTrackingPage();
      if (stepId === "masters") renderMastersPage();
      if (stepId === "product-list") renderProductListPage();
      if (stepId === "delivery-challan") renderDeliveryChallansPage();
      if (stepId === "reports") renderReportsPage();
      if (stepId === "users") renderUsersAndRights();
      if (stepId === "quotations") renderQuotationsPage();
      if (stepId === "due-list") renderDueListPage();
    }

    // =========================================================================
    // RENDER & EXPORT MIS REPORTS WITH MULTI-CRITERIA FILTERS
    // =========================================================================
    function populateReportFilterOptions() {
      const cliSel = document.getElementById("rep-filter-client");
      const tailorSel = document.getElementById("rep-filter-tailor");
      if (!cliSel || !tailorSel) return;

      const curCli = cliSel.value;
      const curTailor = tailorSel.value;

      const clients = Array.from(new Set([
        ...state.masterClients.map(c => c.name),
        ...state.saleOrders.map(o => o.client),
        ...state.invoices.map(i => i.client)
      ]));

      const tailors = Array.from(new Set(state.allocations.map(a => a.tailor)));

      cliSel.innerHTML = `<option value="ALL">All Clients & Hospitals</option>` +
        clients.map(c => `<option value="${c}">${c}</option>`).join("");
      if (clients.includes(curCli)) cliSel.value = curCli;

      tailorSel.innerHTML = `<option value="ALL">All Tailors & Masters</option>` +
        tailors.map(t => `<option value="${t}">${t}</option>`).join("");
      if (tailors.includes(curTailor)) tailorSel.value = curTailor;
    }

    function resetReportFilters() {
      document.getElementById("rep-date-from").value = "";
      document.getElementById("rep-date-to").value = "";
      document.getElementById("rep-filter-client").value = "ALL";
      document.getElementById("rep-filter-unit").value = "ALL";
      document.getElementById("rep-filter-tailor").value = "ALL";
      document.getElementById("rep-filter-stage").value = "ALL";
      renderReportsPage();
      showToast("Reset all report filters.", "info");
    }

    function switchReportTab(tabName) {
      activeReportTab = tabName;
      document.querySelectorAll(".rep-tab-btn").forEach(btn => {
        btn.className = "rep-tab-btn px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold";
      });
      const activeBtn = document.getElementById(`rep-tab-${tabName}`);
      if (activeBtn) activeBtn.className = "rep-tab-btn px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold";
      renderReportsPage();
    }

    function renderReportsPage() {
      populateReportFilterOptions();
      const thead = document.getElementById("rep-table-head");
      const tbody = document.getElementById("rep-table-body");
      if (!thead || !tbody) return;

      const dateFromEl = document.getElementById("rep-date-from");
      const dateToEl = document.getElementById("rep-date-to");
      const clientEl = document.getElementById("rep-filter-client");
      const unitEl = document.getElementById("rep-filter-unit");
      const tailorEl = document.getElementById("rep-filter-tailor");
      const stageEl = document.getElementById("rep-filter-stage");

      const dateFrom = dateFromEl ? dateFromEl.value : "";
      const dateTo = dateToEl ? dateToEl.value : "";
      const clientFilter = clientEl ? clientEl.value : "ALL";
      const unitFilter = unitEl ? unitEl.value : "ALL";
      const tailorFilter = tailorEl ? tailorEl.value : "ALL";
      const stageFilter = stageEl ? stageEl.value : "ALL";

      const inDateRange = (d) => {
        if (!d) return true;
        if (dateFrom && d < dateFrom) return false;
        if (dateTo && d > dateTo) return false;
        return true;
      };

      // Filtered datasets
      const filteredOrders = state.saleOrders.filter(so => {
        if (!inDateRange(so.date)) return false;
        if (clientFilter !== "ALL" && so.client !== clientFilter) return false;
        if (stageFilter !== "ALL" && so.stage !== stageFilter) return false;
        const alloc = state.allocations.find(a => a.soId === so.id);
        if (unitFilter !== "ALL" && (!alloc || !alloc.unit.includes(unitFilter))) return false;
        if (tailorFilter !== "ALL" && (!alloc || alloc.tailor !== tailorFilter)) return false;
        return true;
      });

      const filteredAllocs = state.allocations.filter(al => {
        const so = state.saleOrders.find(x => x.id === al.soId);
        if (so && !inDateRange(so.date)) return false;
        if (clientFilter !== "ALL" && (!so || so.client !== clientFilter)) return false;
        if (unitFilter !== "ALL" && !al.unit.includes(unitFilter)) return false;
        if (tailorFilter !== "ALL" && al.tailor !== tailorFilter) return false;
        return true;
      });

      const filteredInvoices = state.invoices.filter(inv => {
        if (!inDateRange(inv.date)) return false;
        if (clientFilter !== "ALL" && inv.client !== clientFilter) return false;
        return true;
      });

      // Update Summary KPIs
      const ordVal = filteredOrders.reduce((s, o) => s + (o.totalQty * o.rate), 0);
      const ordPcs = filteredOrders.reduce((s, o) => s + o.totalQty, 0);
      document.getElementById("rep-kpi-1").textContent = formatINR(ordVal);
      document.getElementById("rep-kpi-1-sub").textContent = `${filteredOrders.length} orders • ${ordPcs.toLocaleString("en-IN")} pcs`;

      const wageTotal = filteredAllocs.reduce((s, a) => s + (a.stitchedQty * a.pieceRate), 0);
      const stitchedTotal = filteredAllocs.reduce((s, a) => s + a.stitchedQty, 0);
      document.getElementById("rep-kpi-2").textContent = formatINR(wageTotal);
      document.getElementById("rep-kpi-2-sub").textContent = `${stitchedTotal.toLocaleString("en-IN")} stitched pcs logged`;

      const fabVal = state.fabrics.reduce((s, f) => s + (f.stock * f.rate), 0);
      const fabMeters = state.fabrics.reduce((s, f) => s + f.stock, 0);
      document.getElementById("rep-kpi-3").textContent = formatINR(fabVal);
      document.getElementById("rep-kpi-3-sub").textContent = `${fabMeters.toLocaleString("en-IN")} meters in warehouse`;

      const invGrand = filteredInvoices.reduce((s, i) => s + i.grandTotal, 0);
      const invTax = filteredInvoices.reduce((s, i) => s + i.taxAmt, 0);
      document.getElementById("rep-kpi-4").textContent = formatINR(invGrand);
      document.getElementById("rep-kpi-4-sub").textContent = `Includes ${formatINR(invTax)} GST tax`;

      // Render Selected Report Table
      if (activeReportTab === "ORDERS") {
        lastReportTitle = "Sale_Orders_Stage_Report";
        document.getElementById("rep-table-title").textContent = "1. Sale Orders & Stage Register";
        document.getElementById("rep-row-count").textContent = `${filteredOrders.length} orders`;
        thead.innerHTML = `
          <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <th class="py-3 px-4">Order ID & Date</th>
            <th class="py-3 px-4">Client / Hospital</th>
            <th class="py-3 px-4">Style & Cloth</th>
            <th class="py-3 px-4">Tailor & Unit</th>
            <th class="py-3 px-4 text-right">Qty</th>
            <th class="py-3 px-4 text-right">Amount (₹)</th>
            <th class="py-3 px-4">Stage</th>
          </tr>`;
        lastReportExportRows = [
          ["Order ID", "Date", "Client", "GSTIN", "Style", "Cloth", "Qty", "Rate", "Total Amount", "Stage"]
        ];
        tbody.innerHTML = filteredOrders.map(so => {
          const al = state.allocations.find(a => a.soId === so.id);
          const total = so.totalQty * so.rate;
          lastReportExportRows.push([so.id, so.date, `"${so.client}"`, so.gstin, `"${so.style}"`, `"${so.cloth}"`, so.totalQty, so.rate, total, so.stage]);
          return `
            <tr class="hover:bg-slate-50">
              <td class="py-3 px-4 font-bold text-slate-900">${so.id}<div class="text-[11px] font-normal text-slate-500">${so.date}</div></td>
              <td class="py-3 px-4 font-semibold text-slate-800">${so.client}</td>
              <td class="py-3 px-4">${so.style}<div class="text-[11px] text-slate-500">${so.cloth} • ${so.colour}</div></td>
              <td class="py-3 px-4 text-slate-600">${al ? `${al.tailor.split(' (')[0]} (${al.unit.split(' — ')[0]})` : 'Unassigned'}</td>
              <td class="py-3 px-4 text-right font-bold">${so.totalQty}</td>
              <td class="py-3 px-4 text-right font-extrabold text-slate-900">${formatINR(total)}</td>
              <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold text-[11px]">${so.stage}</span></td>
            </tr>`;
        }).join("") || `<tr><td colspan="7" class="py-8 text-center text-slate-400">No sale orders match the selected filters.</td></tr>`;

      } else if (activeReportTab === "TAILOR") {
        lastReportTitle = "Tailor_Piece_Rate_Wages_Report";
        document.getElementById("rep-table-title").textContent = "2. Tailor Piece-Rate Wages & Production Unit Output";
        document.getElementById("rep-row-count").textContent = `${filteredAllocs.length} allocations`;
        thead.innerHTML = `
          <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <th class="py-3 px-4">Tailor / Master</th>
            <th class="py-3 px-4">Production Unit</th>
            <th class="py-3 px-4">Slip & Order Ref</th>
            <th class="py-3 px-4 text-right">Target Pcs</th>
            <th class="py-3 px-4 text-right">Stitched Pcs</th>
            <th class="py-3 px-4 text-right">Piece Rate (₹)</th>
            <th class="py-3 px-4 text-right">Earned Wages (₹)</th>
          </tr>`;
        lastReportExportRows = [
          ["Tailor", "Unit", "Slip ID", "Order ID", "Target Qty", "Stitched Qty", "Piece Rate", "Earned Wages"]
        ];
        tbody.innerHTML = filteredAllocs.map(al => {
          const wages = al.stitchedQty * al.pieceRate;
          lastReportExportRows.push([`"${al.tailor}"`, `"${al.unit}"`, al.slipId, al.soId, al.totalQty, al.stitchedQty, al.pieceRate, wages]);
          return `
            <tr class="hover:bg-slate-50">
              <td class="py-3 px-4 font-bold text-slate-900">${al.tailor}</td>
              <td class="py-3 px-4 text-slate-700">${al.unit}</td>
              <td class="py-3 px-4 font-semibold text-indigo-700">${al.slipId} • ${al.soId}</td>
              <td class="py-3 px-4 text-right font-semibold">${al.totalQty}</td>
              <td class="py-3 px-4 text-right font-bold text-slate-900">${al.stitchedQty}</td>
              <td class="py-3 px-4 text-right">₹${al.pieceRate}</td>
              <td class="py-3 px-4 text-right font-extrabold text-emerald-700">${formatINR(wages)}</td>
            </tr>`;
        }).join("") || `<tr><td colspan="7" class="py-8 text-center text-slate-400">No tailor records match the selected filters.</td></tr>`;

      } else if (activeReportTab === "FABRIC") {
        lastReportTitle = "Fabric_Stock_Consumption_Report";
        document.getElementById("rep-table-title").textContent = "3. Warehouse Fabric Stock & Cutting Consumption";
        document.getElementById("rep-row-count").textContent = `${state.fabrics.length} cloth varieties`;
        thead.innerHTML = `
          <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <th class="py-3 px-4">Cloth Quality</th>
            <th class="py-3 px-4 text-right">Available Stock (m)</th>
            <th class="py-3 px-4 text-right">Rate / Meter (₹)</th>
            <th class="py-3 px-4 text-right">Stock Valuation (₹)</th>
            <th class="py-3 px-4">Reorder Status</th>
          </tr>`;
        lastReportExportRows = [
          ["Cloth Quality", "Available Meters", "Rate per Meter", "Stock Valuation", "Status"]
        ];
        tbody.innerHTML = state.fabrics.map(f => {
          const val = f.stock * f.rate;
          const status = f.stock < 400 ? "Low Stock — Reorder" : "Healthy Stock";
          lastReportExportRows.push([`"${f.name}"`, f.stock, f.rate, val, status]);
          return `
            <tr class="hover:bg-slate-50">
              <td class="py-3 px-4 font-bold text-slate-900">${f.name}</td>
              <td class="py-3 px-4 text-right font-extrabold text-slate-900">${f.stock} m</td>
              <td class="py-3 px-4 text-right">₹${f.rate}</td>
              <td class="py-3 px-4 text-right font-extrabold text-indigo-700">${formatINR(val)}</td>
              <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${f.stock < 400 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}">${status}</span></td>
            </tr>`;
        }).join("");

      } else if (activeReportTab === "GST") {
        lastReportTitle = "GSTR1_Sales_Tax_Register";
        document.getElementById("rep-table-title").textContent = "4. GST Sales & Tax Register (GSTR-1 Ready)";
        document.getElementById("rep-row-count").textContent = `${filteredInvoices.length} tax invoices`;
        thead.innerHTML = `
          <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <th class="py-3 px-4">Invoice No. & Date</th>
            <th class="py-3 px-4">Client & GSTIN</th>
            <th class="py-3 px-4">HSN & Qty</th>
            <th class="py-3 px-4 text-right">Taxable Value (₹)</th>
            <th class="py-3 px-4 text-right">GST Amount (₹)</th>
            <th class="py-3 px-4 text-right">Grand Total (₹)</th>
          </tr>`;
        lastReportExportRows = [
          ["Invoice No", "Date", "Client", "Buyer GSTIN", "HSN", "Qty", "Taxable Value", "GST %", "GST Amount", "Grand Total"]
        ];
        tbody.innerHTML = filteredInvoices.map(inv => {
          lastReportExportRows.push([inv.invNo, inv.date, `"${inv.client}"`, inv.gstin, inv.hsn, inv.qty, inv.taxable.toFixed(2), inv.gstPct, inv.taxAmt.toFixed(2), inv.grandTotal.toFixed(2)]);
          return `
            <tr class="hover:bg-slate-50">
              <td class="py-3 px-4 font-bold text-slate-900">${inv.invNo}<div class="text-[11px] font-normal text-slate-500">${inv.date}</div></td>
              <td class="py-3 px-4 font-semibold text-slate-800">${inv.client}<div class="text-[11px] font-mono text-slate-500">${inv.gstin}</div></td>
              <td class="py-3 px-4">HSN ${inv.hsn} • ${inv.qty} pcs</td>
              <td class="py-3 px-4 text-right font-semibold">${formatINR2(inv.taxable)}</td>
              <td class="py-3 px-4 text-right text-amber-700 font-semibold">${formatINR2(inv.taxAmt)} (${inv.gstPct}%)</td>
              <td class="py-3 px-4 text-right font-extrabold text-emerald-700">${formatINR2(inv.grandTotal)}</td>
            </tr>`;
        }).join("") || `<tr><td colspan="6" class="py-8 text-center text-slate-400">No tax invoices match the selected filters.</td></tr>`;
      }
    }

    function exportCurrentReportCsv() {
      if (!lastReportExportRows || lastReportExportRows.length <= 1) {
        showToast("No rows available to export for current filters.", "warning");
        return;
      }
      const csv = lastReportExportRows.map(r => r.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ST_Traders_${lastReportTitle}_${new Date().toISOString().split("T")[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Exported ${lastReportTitle}.csv for Excel.`, "success");
    }

    function printCurrentReport() {
      const title = document.getElementById("rep-table-title").textContent;
      const headHtml = document.getElementById("rep-table-head").innerHTML;
      const bodyHtml = document.getElementById("rep-table-body").innerHTML;

      document.getElementById("cutting-slip-toolbar").classList.add("hidden");
      document.getElementById("print-modal-title").textContent = `MIS Management Report — ${title}`;
      document.getElementById("print-area").innerHTML = `
        <div class="border-2 border-slate-900 p-5 space-y-4 bg-white text-slate-900">
          <div class="border-b-2 border-slate-900 pb-3 flex justify-between items-center">
            <div>
              <h2 class="text-lg font-extrabold">S T TRADERS ANNEXE CHEAPJACK</h2>
              <p class="text-xs text-slate-600">${title} • Generated on ${new Date().toLocaleDateString("en-IN")}</p>
            </div>
            <span class="px-3 py-1 bg-slate-900 text-white text-xs font-bold">MIS REPORT</span>
          </div>
          <table class="w-full text-left border-collapse border border-slate-300 text-xs">
            <thead>${headHtml}</thead>
            <tbody class="divide-y divide-slate-200">${bodyHtml}</tbody>
          </table>
        </div>
      `;
      currentPrintableText = `${title} — S T Traders Annexe CheapJack`;
      document.getElementById("print-preview-modal").classList.remove("hidden");
      document.getElementById("print-preview-modal").classList.add("flex");
    }

    // =========================================================================
    // RENDER & MANAGE PRODUCTS & CLIENTS MASTER CATALOG
    // =========================================================================
    function renderMastersPage() {
      const prodTbody = document.getElementById("master-products-tbody");
      const cliTbody = document.getElementById("master-clients-tbody");
      if (!prodTbody || !cliTbody) return;

      document.getElementById("master-prod-count").textContent = `${state.masterProducts.length} products`;
      document.getElementById("master-cli-count").textContent = `${state.masterClients.length} clients`;
      populateClientSkuSelectors();
      renderClientProductSkuMatrix();
      renderClientProductCatalogue();

      prodTbody.innerHTML = state.masterProducts.map((p, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="py-3 px-4">
            <div class="flex items-center gap-2.5">
              ${p.image ? `<img src="${p.image}" alt="${p.name}" class="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0">` : `<div class="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[9px] font-bold text-slate-400 shrink-0">IMG</div>`}
              <div>
                <div class="font-bold text-slate-900">${p.name}</div>
                <div class="text-[11px] text-slate-500">${p.gender} • ${p.colour}</div>
              </div>
            </div>
          </td>
          <td class="py-3 px-4">
            <div class="font-semibold text-slate-800">${p.cloth}</div>
            <div class="text-[11px] text-slate-500">${p.collar}</div>
          </td>
          <td class="py-3 px-4 font-extrabold text-emerald-700">${formatINR(p.rate)}</td>
          <td class="py-3 px-4 text-right">
            <div class="inline-flex gap-1.5">
              <button onclick="editMasterProduct(${idx})" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold">
                Edit
              </button>
              <button onclick="bookOrderWithProduct(${idx})" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold">
                + Order
              </button>
              <button onclick="deleteMasterProduct(${idx})" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold">
                ✕
              </button>
            </div>
          </td>
        </tr>
      `).join("");

      cliTbody.innerHTML = state.masterClients.map((c, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="py-3 px-4">
            <div class="font-bold text-slate-900">${c.name}</div>
            <div class="text-[11px] text-slate-500">Code: ${c.code} • ${c.city}</div>
          </td>
          <td class="py-3 px-4">
            <div class="font-mono font-bold text-slate-800">${c.gstin}</div>
            <div class="text-[11px] text-indigo-600 font-semibold">${c.category}</div>
          </td>
          <td class="py-3 px-4 text-slate-600">${c.contact}</td>
          <td class="py-3 px-4 text-right">
            <div class="inline-flex gap-1.5">
              <button onclick="bookOrderWithClient(${idx})" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold">
                + Order
              </button>
              <button onclick="deleteMasterClient(${idx})" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold">
                ✕
              </button>
            </div>
          </td>
        </tr>
      `).join("");
    }

    function populateClientSkuSelectors() {
      const clientSel = document.getElementById("csku-client-select");
      const productSel = document.getElementById("csku-product-select");
      if (!clientSel || !productSel) return;
      const oldClient = clientSel.value, oldProduct = productSel.value;
      clientSel.innerHTML = `<option value="">-- Select Client --</option>` + (state.masterClients || []).map(c => `<option value="${String(c.id)}">${dueEscape(c.name)} (${dueEscape(c.code || "No Code")})</option>`).join("");
      productSel.innerHTML = `<option value="">-- Select Base Product --</option>` + (state.masterProducts || []).map(p => `<option value="${String(p.id)}">${dueEscape(p.name)} (${dueEscape(p.sku || p.id)})</option>`).join("");
      if ([...clientSel.options].some(o => o.value === oldClient)) clientSel.value = oldClient;
      if ([...productSel.options].some(o => o.value === oldProduct)) productSel.value = oldProduct;
    }

    function prefillClientSkuFromProduct(productId) {
      const p = (state.masterProducts || []).find(x => String(x.id) === String(productId));
      if (!p) return;
      const code = document.getElementById("csku-code");
      const rate = document.getElementById("csku-rate");
      const spec = document.getElementById("csku-spec");
      const desc = document.getElementById("csku-desc");
      if (code && !code.value) code.value = p.sku || p.id || "";
      if (rate) rate.value = Number(p.rate) || 0;
      if (spec && !spec.value) spec.value = [p.colour, p.cloth].filter(Boolean).join(" / ");
      if (desc && !desc.value) desc.value = p.name || "";
    }

    function addClientProductSku(e) {
      e.preventDefault();
      const clientId = document.getElementById("csku-client-select").value;
      const productId = document.getElementById("csku-product-select").value;
      const client = (state.masterClients || []).find(c => String(c.id) === String(clientId));
      const product = (state.masterProducts || []).find(p => String(p.id) === String(productId));
      const sku = document.getElementById("csku-code").value.trim().toUpperCase();
      if (!client || !product || !sku) { showToast("Select a client, base product and enter a client SKU code.", "warning"); return; }
      const duplicate = (state.clientProductSkus || []).find(x => x.clientId === clientId && x.productId === productId);
      const skuUsed = (state.clientProductSkus || []).find(x => x.clientId === clientId && String(x.sku || "").toLowerCase() === sku.toLowerCase() && x.productId !== productId);
      if (skuUsed) { showToast("This SKU code is already assigned to another product for this client.", "warning"); return; }
      const record = {
        id: duplicate?.id || `CSKU-${Date.now()}`,
        clientId, clientCode: client.code || "", clientName: client.name,
        productId, productName: product.name, baseSku: product.sku || product.id,
        sku, rate: Number(document.getElementById("csku-rate").value) || Number(product.rate) || 0,
        spec: document.getElementById("csku-spec").value.trim(),
        description: document.getElementById("csku-desc").value.trim()
      };
      if (duplicate) Object.assign(duplicate, record); else state.clientProductSkus.push(record);
      saveFlowState();
      document.getElementById("csku-code").value = "";
      document.getElementById("csku-spec").value = "";
      document.getElementById("csku-desc").value = "";
      const catalogueFilter = document.getElementById("product-client-filter");
      if (catalogueFilter) catalogueFilter.value = clientId;
      renderClientProductCatalogue();
      showToast(duplicate ? "Client SKU mapping updated." : "Client SKU mapping saved.", "success");
    }

    function renderClientProductSkuMatrix() {
      const body = document.getElementById("master-csku-tbody");
      const count = document.getElementById("master-csku-count");
      if (!body) return;
      const rows = state.clientProductSkus || [];
      if (count) count.textContent = `${rows.length} client SKUs`;
      body.innerHTML = rows.map((x, i) => `<tr class="border-b border-slate-100 hover:bg-slate-50">
        <td class="py-3 px-4"><div class="font-bold">${dueEscape(x.clientName || "")}</div><div class="text-[10px] text-slate-500">Code: ${dueEscape(x.clientCode || "")}</div></td>
        <td class="py-3 px-4"><div class="font-semibold">${dueEscape(x.productName || "")}</div><div class="text-[10px] text-slate-500">Base: ${dueEscape(x.baseSku || "")}</div></td>
        <td class="py-3 px-4 font-mono font-extrabold text-indigo-700">${dueEscape(x.sku || "")}</td>
        <td class="py-3 px-4">${dueEscape([x.spec, x.description].filter(Boolean).join(" — ") || "—")}</td>
        <td class="py-3 px-4 text-right font-bold">${formatINR(x.rate)}</td>
        <td class="py-3 px-4 text-right"><button type="button" onclick="editClientProductSku(${i})" class="px-2 py-1 rounded bg-amber-50 text-amber-800 font-bold mr-1">Edit</button><button type="button" onclick="deleteClientProductSku(${i})" class="px-2 py-1 rounded bg-rose-50 text-rose-700 font-bold">Delete</button></td>
      </tr>`).join("") || `<tr><td colspan="6" class="p-6 text-center text-slate-400">No client SKU mappings saved yet.</td></tr>`;
    }

    function editClientProductSku(index) {
      const x = (state.clientProductSkus || [])[index]; if (!x) return;
      populateClientSkuSelectors();
      document.getElementById("csku-client-select").value = x.clientId;
      document.getElementById("csku-product-select").value = x.productId;
      document.getElementById("csku-code").value = x.sku || "";
      document.getElementById("csku-rate").value = x.rate || 0;
      document.getElementById("csku-spec").value = x.spec || "";
      document.getElementById("csku-desc").value = x.description || "";
      document.getElementById("csku-code").focus();
    }

    function deleteClientProductSku(index) {
      if (!confirm("Delete this client-specific SKU mapping?")) return;
      state.clientProductSkus.splice(index, 1); saveFlowState();
      renderClientProductSkuMatrix();
      renderClientProductCatalogue();
      showToast("Client SKU mapping deleted.", "info");
    }

    let activeClientProductSpec = null;

    function escapeClientSpecHtml(value) {
      return String(value ?? "—").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[ch]));
    }

    function renderClientProductCatalogue() {
      const tbody = document.getElementById("master-products-tbody");
      const filter = document.getElementById("product-client-filter");
      if (!tbody || !filter) return;
      const current = filter.value || "";
      filter.innerHTML = `<option value="">Select Client / Hospital</option>` +
        (state.masterClients || []).map(c => `<option value="${escapeClientSpecHtml(c.id)}">${escapeClientSpecHtml(c.name)} — ${escapeClientSpecHtml(c.code || c.id)}</option>`).join("");
      if ([...filter.options].some(o => o.value === current)) filter.value = current;
      const clientId = filter.value;
      if (!clientId) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-slate-500"><div class="text-2xl mb-2">🏥</div><div class="font-bold text-slate-700">Select a client to view its product catalogue</div><div class="text-xs mt-1">Client-specific products appear here after SKU mappings are saved below.</div></td></tr>`;
        const count = document.getElementById("master-prod-count"); if (count) count.textContent = `${(state.masterProducts || []).length} base products`;
        return;
      }
      const client = (state.masterClients || []).find(c => String(c.id) === String(clientId));
      const mappings = (state.clientProductSkus || []).filter(m => String(m.clientId) === String(clientId));
      const products = mappings.map(m => ({ mapping:m, product:(state.masterProducts || []).find(p => String(p.id) === String(m.productId)) })).filter(x => x.product);
      const count = document.getElementById("master-prod-count"); if (count) count.textContent = `${products.length} mapped products`;
      if (!products.length) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-slate-500"><div class="font-bold text-slate-700">No products mapped for ${escapeClientSpecHtml(client?.name || "this client")}</div><div class="text-xs mt-1">Use the Client-Wise Product SKU Matrix below to assign products and client-specific rates.</div></td></tr>`;
        return;
      }
      tbody.innerHTML = products.map(({mapping:m,product:p}) => `
        <tr class="hover:bg-indigo-50/40">
          <td class="py-3 px-4"><div class="flex items-center gap-2.5">${p.image ? `<img src="${p.image}" class="w-12 h-12 rounded-lg object-cover border border-slate-200" alt="${escapeClientSpecHtml(p.name)}">` : `<div class="w-12 h-12 rounded-lg bg-slate-100 border flex items-center justify-center text-[9px] text-slate-400">PHOTO</div>`}<div><div class="font-bold text-slate-900">${escapeClientSpecHtml(m.description || p.name)}</div><div class="text-[11px] text-slate-500">${escapeClientSpecHtml(p.gender || "—")} • ${escapeClientSpecHtml(m.spec || p.colour || "—")}</div></div></div></td>
          <td class="py-3 px-4"><span class="font-mono font-extrabold text-indigo-700">${escapeClientSpecHtml(m.sku)}</span></td>
          <td class="py-3 px-4"><div class="font-semibold">${escapeClientSpecHtml(p.cloth || "—")}</div><div class="text-[11px] text-slate-500">${escapeClientSpecHtml(m.spec || p.colour || "—")}</div></td>
          <td class="py-3 px-4 font-extrabold text-emerald-700">${formatINR(Number(m.rate) || Number(p.rate) || 0)}</td>
          <td class="py-3 px-4 text-right"><button onclick="openClientProductSpec('${String(clientId).replace(/'/g,"\\'")}','${String(p.id).replace(/'/g,"\\'")}')" class="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">View Specs ↗</button></td>
        </tr>`).join("");
    }

    function openClientProductSpec(clientId, productId) {
      const client = state.masterClients.find(c=>c.id===clientId);
      const product = state.masterProducts.find(p=>p.id===productId);
      const mapping = (state.clientProductSkus||[]).find(m=>m.clientId===clientId && m.productId===productId);
      if (!client || !product || !mapping) return;
      activeClientProductSpec = {client,product,mapping};
      const image = mapping.image || product.image;
      const field = (label,value) => `<div class="border-b border-slate-200 py-3"><div class="text-[10px] uppercase tracking-wider text-slate-500 font-bold">${label}</div><div class="text-sm font-semibold text-slate-900 mt-1">${escapeClientSpecHtml(value || "Not specified")}</div></div>`;
      document.getElementById("client-product-spec-content").innerHTML = `<div id="client-product-print-sheet" class="max-w-4xl mx-auto text-slate-900"><div class="flex flex-col sm:flex-row justify-between gap-4 border-b-2 border-slate-800 pb-4"><div><div class="text-2xl font-black tracking-tight">STCHEAPJACK</div><div class="text-xs text-slate-500 mt-1">CLIENT PRODUCT SPECIFICATION SHEET</div></div><div class="text-right text-xs"><div><b>Client:</b> ${escapeClientSpecHtml(client.name)}</div><div><b>Client Code:</b> ${escapeClientSpecHtml(client.code || client.id)}</div><div><b>GSTIN:</b> ${escapeClientSpecHtml(client.gstin)}</div></div></div><div class="grid grid-cols-1 sm:grid-cols-5 gap-6 py-6"><div class="sm:col-span-2">${image ? `<img src="${image}" class="w-full max-h-[360px] object-contain rounded-xl border border-slate-200 p-2" alt="Product photo">` : `<div class="h-64 rounded-xl bg-slate-50 border border-dashed flex items-center justify-center text-slate-400">Product photo not available</div>`}<div class="mt-3 text-center text-xs text-slate-500">Product reference image</div></div><div class="sm:col-span-3"><div class="text-xs text-indigo-700 font-extrabold">CLIENT SKU: ${escapeClientSpecHtml(mapping.sku)}</div><h1 class="text-xl sm:text-2xl font-black mt-2">${escapeClientSpecHtml(mapping.description || product.name)}</h1><div class="text-sm text-slate-500 mt-1">Base Product: ${escapeClientSpecHtml(product.name)}</div><div class="mt-4 grid grid-cols-2 gap-x-5">${field("Client Contract Rate",formatINR(mapping.rate))}${field("Gender / Fit",mapping.gender || product.gender)}${field("Cloth Quality",mapping.cloth || product.cloth)}${field("Colour / Shade",mapping.spec || mapping.colour || product.colour)}${field("Collar Style",mapping.collar || product.collar)}${field("Bottom Pattern",mapping.bottomPattern || product.bottomPattern)}<div class="col-span-2">${field("Top / Shirt Pattern & Construction",mapping.pattern || product.pattern)}</div><div class="col-span-2">${field("Client-Specific Embroidery / Description",mapping.description || "Not specified")}</div></div></div></div><div class="border-t border-slate-300 pt-3 flex justify-between text-[10px] text-slate-500"><span>STCHEAPJACK • Product Specification</span><span>Generated ${new Date().toLocaleDateString("en-IN")}</span></div></div>`;
      document.getElementById("client-product-spec-modal").classList.remove("hidden");
    }

    function closeClientProductSpec() { document.getElementById("client-product-spec-modal")?.classList.add("hidden"); }

    function printClientProductSpec() {
      const data = activeClientProductSpec;
      if (!data) return;
      const { client, product, mapping } = data;
      const esc = escapeClientSpecHtml;
      const image = mapping.image || product.image || "";
      const rows = [
        ["Client Contract Rate", formatINR(mapping.rate)],
        ["Gender / Fit", mapping.gender || product.gender],
        ["Cloth Quality", mapping.cloth || product.cloth],
        ["Colour / Shade", mapping.spec || mapping.colour || product.colour],
        ["Collar Style", mapping.collar || product.collar],
        ["Bottom Pattern", mapping.bottomPattern || product.bottomPattern],
        ["Top / Shirt Pattern & Construction", mapping.pattern || product.pattern],
        ["Client-Specific Embroidery / Description", mapping.description]
      ];
      const fields = rows.map(([label,value]) => `<div class="field"><div class="label">${esc(label)}</div><div class="value">${esc(value || "Not specified")}</div></div>`).join("");
      const w = window.open("", "_blank");
      if (!w) { showToast("Allow pop-ups to print or save as PDF.", "warning"); return; }
      w.document.open();
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Product Specification - ${esc(mapping.sku)}</title><style>
        @page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#172033;margin:0;font-size:11px}.head{display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid #1e3a5f;padding-bottom:12px}.brand{font-size:25px;font-weight:900;letter-spacing:.5px;color:#163b63}.sub{font-size:9px;color:#64748b;margin-top:4px;letter-spacing:1px}.client{text-align:right;line-height:1.7}.title{font-size:19px;font-weight:800;margin:18px 0 4px}.base{color:#64748b;font-size:10px}.content{display:grid;grid-template-columns:38% 1fr;gap:22px;margin:20px 0}.photo{width:100%;max-height:340px;object-fit:contain;border:1px solid #dbe2ea;border-radius:8px;padding:8px}.no-photo{height:220px;border:1px dashed #cbd5e1;display:flex;align-items:center;justify-content:center;color:#94a3b8}.sku{font-weight:800;color:#4338ca;font-size:11px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.field{border-bottom:1px solid #dbe2ea;padding:10px 0;break-inside:avoid}.label{font-size:8px;color:#64748b;font-weight:800;text-transform:uppercase;letter-spacing:.5px}.value{font-size:11px;font-weight:700;margin-top:5px;white-space:pre-wrap}.foot{border-top:1px solid #cbd5e1;padding-top:9px;margin-top:20px;display:flex;justify-content:space-between;color:#64748b;font-size:9px}@media print{*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
      </style></head><body><header class="head"><div><div class="brand">STCHEAPJACK</div><div class="sub">CLIENT PRODUCT SPECIFICATION SHEET</div></div><div class="client"><b>Client:</b> ${esc(client.name)}<br><b>Client Code:</b> ${esc(client.code || client.id)}<br><b>GSTIN:</b> ${esc(client.gstin)}</div></header><div class="content"><div>${image ? `<img class="photo" src="${image}" alt="Product photo">` : `<div class="no-photo">Product photo not available</div>`}</div><div><div class="sku">CLIENT SKU: ${esc(mapping.sku)}</div><div class="title">${esc(mapping.description || product.name)}</div><div class="base">Base Product: ${esc(product.name)}</div><div class="fields">${fields}</div></div></div><footer class="foot"><span>STCHEAPJACK • Product Specification</span><span>Generated ${new Date().toLocaleDateString("en-IN")}</span></footer><script>window.onload=()=>{window.focus();window.print();};<\/script></body></html>`);
      w.document.close();
    }

    function getClientSku(clientId, productId) {
      return (state.clientProductSkus || []).find(x => String(x.clientId) === String(clientId) && String(x.productId) === String(productId));
    }

    function getProductLinkedClients(product) {
      const matches = new Map();
      // Explicit product-to-client fields are supported when assigned in the master record.
      (state.masterClients || []).forEach(c => {
        if ((product.clientId && product.clientId === c.id) ||
            (product.clientCode && String(product.clientCode) === String(c.code)) ||
            (product.clientName && product.clientName.toLowerCase() === String(c.name || "").toLowerCase())) {
          matches.set(c.id || c.code || c.name, c);
        }
      });
      // Explicit client-specific SKU matrix links.
      (state.clientProductSkus || []).filter(x => String(x.productId) === String(product.id)).forEach(x => {
        const c = (state.masterClients || []).find(v => String(v.id) === String(x.clientId));
        if (c) matches.set(c.id || c.code || c.name, c);
      });
      // Also show clients who have previously ordered this product/style.
      (state.saleOrders || []).forEach(so => {
        const lines = Array.isArray(so.items) && so.items.length ? so.items : [{ style: so.style, productId: so.productId, sku: so.sku }];
        const ordered = lines.some(line => {
          const style = String(line.style || line.name || "").toLowerCase();
          return (line.productId && line.productId === product.id) ||
            (line.sku && String(line.sku).toLowerCase() === String(product.sku || product.id || "").toLowerCase()) ||
            (style && (style === String(product.name || "").toLowerCase() || style.includes(String(product.name || "").toLowerCase())));
        });
        if (!ordered) return;
        const client = (state.masterClients || []).find(c =>
          (so.clientCode && String(c.code) === String(so.clientCode)) ||
          (so.clientId && c.id === so.clientId) ||
          String(c.name || "").toLowerCase() === String(so.client || "").toLowerCase()
        );
        if (client) matches.set(client.id || client.code || client.name, client);
        else if (so.client) matches.set(`order-${so.client}`, { name: so.client, code: so.clientCode || "" });
      });
      return Array.from(matches.values());
    }

    function populateProductListClientFilter() {
      const sel = document.getElementById("product-list-client-filter");
      if (!sel) return;
      const current = sel.value || "ALL";
      sel.innerHTML = `<option value="ALL">All Clients</option>` +
        (state.masterClients || []).map(c => `<option value="${String(c.id || c.code || c.name).replace(/\"/g, "&quot;")}">${String(c.name || "")} — ${String(c.code || "No Code")}</option>`).join("");
      if ([...sel.options].some(o => o.value === current)) sel.value = current;
    }

    function resetProductListFilters() {
      ["product-list-search", "product-list-cloth-filter"].forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
      const client = document.getElementById("product-list-client-filter"); if (client) client.value = "ALL";
      const gender = document.getElementById("product-list-gender-filter"); if (gender) gender.value = "ALL";
      renderProductListPage();
    }

    function escapeProductPrintText(value) {
      return String(value ?? "—").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[ch]));
    }

    function getFilteredProductListForPrint() {
      const q = (document.getElementById("product-list-search")?.value || "").toLowerCase().trim();
      const clientFilter = document.getElementById("product-list-client-filter")?.value || "ALL";
      const genderFilter = document.getElementById("product-list-gender-filter")?.value || "ALL";
      const clothFilter = (document.getElementById("product-list-cloth-filter")?.value || "").toLowerCase().trim();
      return (state.masterProducts || []).filter(p => {
        const clients = getProductLinkedClients(p);
        const hay = [p.id, p.sku, p.name, p.gender, p.cloth, p.colour, p.collar, p.pattern, ...clients.flatMap(c => [c.name, c.code])].join(" ").toLowerCase();
        if (q && !hay.includes(q)) return false;
        if (genderFilter !== "ALL" && String(p.gender || "").toUpperCase() !== genderFilter) return false;
        if (clothFilter && !String(p.cloth || "").toLowerCase().includes(clothFilter)) return false;
        if (clientFilter !== "ALL" && !clients.some(c => String(c.id || c.code || c.name) === clientFilter)) return false;
        return true;
      });
    }

    function printProductListPage() {
      const products = getFilteredProductListForPrint();
      if (!products.length) { showToast("No products to print. Change your filters and try again.", "warning"); return; }
      const rows = products.map((p, i) => {
        const clients = getProductLinkedClients(p).map(c => `${escapeProductPrintText(c.name)}${c.code ? ` (${escapeProductPrintText(c.code)})` : ""}`).join(", ") || "—";
        const details = [p.gender, p.colour, p.collar].filter(Boolean).map(escapeProductPrintText).join(" / ") || "—";
        return `<tr><td>${i + 1}</td><td>${escapeProductPrintText(p.sku || p.id)}</td><td><strong>${escapeProductPrintText(p.name)}</strong><small>${details}</small></td><td>${clients}</td><td>${escapeProductPrintText(p.cloth)}</td><td>${escapeProductPrintText(p.pattern)}</td><td class="num">${escapeProductPrintText(formatINR(p.rate))}</td></tr>`;
      }).join("");
      const printedAt = new Date().toLocaleString("en-IN");
      const w = window.open("", "_blank");
      if (!w) { showToast("Please allow pop-ups to print or save the Product List as PDF.", "warning"); return; }
      w.document.open();
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>STCHEAPJACK Product List</title><style>@page{size:A4 landscape;margin:12mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#172033;margin:0;font-size:10px}header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #163b63;padding-bottom:10px;margin-bottom:12px}h1{font-size:21px;margin:0 0 4px;color:#163b63}p{margin:0;color:#64748b}.meta{text-align:right;color:#475569;font-size:9px}table{width:100%;border-collapse:collapse}th{background:#eaf0f7;color:#243b53;text-align:left;font-size:9px;text-transform:uppercase}th,td{border:1px solid #d7dee8;padding:7px;vertical-align:top}tbody tr:nth-child(even){background:#f8fafc}td small{display:block;color:#64748b;margin-top:3px}.num{text-align:right;white-space:nowrap;font-weight:bold}footer{margin-top:10px;text-align:right;color:#64748b;font-size:9px}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style></head><body><header><div><h1>STCHEAPJACK</h1><p>Product List / Master Catalog</p></div><div class="meta">Generated: ${escapeProductPrintText(printedAt)}<br>Products: ${products.length}<br>Filtered register</div></header><table><thead><tr><th>S.No.</th><th>Product Code</th><th>Product / Details</th><th>Client Name / Code</th><th>Cloth</th><th>Pattern</th><th>Rate</th></tr></thead><tbody>${rows}</tbody></table><footer>Total Products: ${products.length}</footer><script>window.onload=()=>{window.focus();window.print();};<\/script></body></html>`);
      w.document.close();
    }

    function openProductDetails(index) {
      const product = (state.masterProducts || [])[Number(index)];
      if (!product) { showToast("Product details could not be found.", "warning"); return; }
      window._stcheapjackCurrentProductDetails = product;
      const modal = document.getElementById("product-details-modal");
      const content = document.getElementById("product-details-content");
      if (!modal || !content) return;
      const esc = escapeProductPrintText;
      const clients = getProductLinkedClients(product);
      const fields = [
        ["Product Code", product.sku || product.id], ["Product Name", product.name],
        ["Gender / Fit", product.gender], ["Cloth Quality", product.cloth],
        ["Default Colour", product.colour], ["Collar Style", product.collar],
        ["Bottom / Male Pattern", product.bottomPattern], ["Top / Shirt Pattern & Embroidery Spec", product.pattern],
        ["Rate", product.rate == null || product.rate === "" ? "—" : formatINR(product.rate)],
        ["Linked Clients", clients.map(c => `${c.name || "—"}${c.code ? ` (${c.code})` : ""}`).join(", ") || "Not linked to a client"]
      ];
      const known = new Set(["id","sku","name","gender","cloth","colour","collar","bottomPattern","pattern","rate","image"]);
      const extras = Object.entries(product).filter(([key,value]) => !known.has(key) && value != null && value !== "" && typeof value !== "function");
      extras.forEach(([key,value]) => fields.push([key.replace(/([A-Z])/g," $1").replace(/^./,c=>c.toUpperCase()), typeof value === "object" ? JSON.stringify(value) : value]));
      content.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-5 gap-6"><div class="md:col-span-2">${product.image ? `<img src="${esc(product.image)}" alt="${esc(product.name)}" class="w-full max-h-[520px] object-contain rounded-xl border border-slate-200 bg-white p-3">` : `<div class="w-full min-h-[280px] rounded-xl border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400">Product image not available</div>`}</div><div class="md:col-span-3"><div class="text-xs font-bold uppercase tracking-wider text-indigo-600">Product Details</div><h2 class="text-2xl font-extrabold text-slate-900 mt-1">${esc(product.name || "Unnamed Product")}</h2><div class="text-sm text-slate-500 mt-1">Code: ${esc(product.sku || product.id || "—")}</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">${fields.map(([label,value])=>`<div class="rounded-xl border border-slate-200 p-3"><div class="text-[10px] font-bold uppercase tracking-wide text-slate-500">${esc(label)}</div><div class="text-sm font-semibold text-slate-800 mt-1 break-words">${esc(value)}</div></div>`).join("")}</div></div></div>`;
      modal.classList.remove("hidden"); modal.classList.add("flex");
    }
    function printProductDetails() {
      const product = window._stcheapjackCurrentProductDetails;
      if (!product) { showToast("Open a product before printing its details.", "warning"); return; }
      const esc = escapeProductPrintText;
      const clients = getProductLinkedClients(product);
      const fields = [
        ["Product Code", product.sku || product.id], ["Product Name", product.name],
        ["Gender / Fit", product.gender], ["Cloth Quality", product.cloth],
        ["Default Colour", product.colour], ["Collar Style", product.collar],
        ["Bottom / Male Pattern", product.bottomPattern], ["Top / Shirt Pattern & Embroidery Spec", product.pattern],
        ["Rate", product.rate == null || product.rate === "" ? "—" : formatINR(product.rate)],
        ["Linked Clients", clients.map(c => `${c.name || "—"}${c.code ? ` (${c.code})` : ""}`).join(", ") || "Not linked to a client"]
      ];
      const known = new Set(["id","sku","name","gender","cloth","colour","collar","bottomPattern","pattern","rate","image"]);
      Object.entries(product).filter(([key,value]) => !known.has(key) && value != null && value !== "" && typeof value !== "function")
        .forEach(([key,value]) => fields.push([key.replace(/([A-Z])/g," $1").replace(/^./,c=>c.toUpperCase()), typeof value === "object" ? JSON.stringify(value) : value]));
      const rows = fields.map(([label,value]) => `<div class="field"><div class="label">${esc(label)}</div><div class="value">${esc(value == null || value === "" ? "—" : value)}</div></div>`).join("");
      const image = product.image ? `<img class="photo" src="${esc(product.image)}" alt="${esc(product.name || "Product")}">` : `<div class="no-photo">Product image not available</div>`;
      const w = window.open("", "_blank");
      if (!w) { showToast("Please allow pop-ups to print or save product details as PDF.", "warning"); return; }
      w.document.open();
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(product.name || "Product Details")} - STCHEAPJACK</title><style>@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#172033;margin:0;font-size:11px}.head{border-bottom:2px solid #173d63;padding-bottom:10px;margin-bottom:18px}.brand{font-size:22px;font-weight:800;color:#173d63}.sub{font-size:10px;color:#64748b;margin-top:3px}.layout{display:grid;grid-template-columns:38% 1fr;gap:20px;align-items:start}.photo{width:100%;max-height:390px;object-fit:contain;border:1px solid #d8e0e9;border-radius:8px;padding:8px}.no-photo{height:220px;border:1px dashed #cbd5e1;display:flex;align-items:center;justify-content:center;color:#64748b}.title{font-size:19px;font-weight:800;margin:0 0 4px}.code{color:#64748b;margin-bottom:14px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:8px}.field{border:1px solid #dbe2ea;border-radius:6px;padding:8px;break-inside:avoid}.label{font-size:8px;text-transform:uppercase;font-weight:bold;color:#64748b;margin-bottom:4px}.value{font-size:10px;font-weight:600;overflow-wrap:anywhere}.foot{margin-top:18px;padding-top:8px;border-top:1px solid #cbd5e1;color:#64748b;font-size:9px;text-align:right}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}@media(max-width:650px){.layout{grid-template-columns:1fr}.fields{grid-template-columns:1fr 1fr}}</style></head><body><header class="head"><div class="brand">STCHEAPJACK</div><div class="sub">PRODUCT MASTER DETAILS</div></header><div class="layout"><div>${image}</div><div><h1 class="title">${esc(product.name || "Unnamed Product")}</h1><div class="code">Product Code: ${esc(product.sku || product.id || "—")}</div><div class="fields">${rows}</div></div></div><footer class="foot">Generated ${new Date().toLocaleDateString("en-IN")} • STCHEAPJACK</footer><script>window.onload=()=>{const imgs=[...document.images];Promise.all(imgs.map(i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=r;i.onerror=r;}))).then(()=>{window.focus();window.print();});};<\/script></body></html>`);
      w.document.close();
    }

    function closeProductDetails() {
      const modal = document.getElementById("product-details-modal");
      if (modal) { modal.classList.add("hidden"); modal.classList.remove("flex"); }
    }

    function renderProductListPage() {
      const body = document.getElementById("product-list-tbody");
      if (!body) return;
      populateProductListClientFilter();
      const q = (document.getElementById("product-list-search")?.value || "").toLowerCase().trim();
      const clientFilter = document.getElementById("product-list-client-filter")?.value || "ALL";
      const genderFilter = document.getElementById("product-list-gender-filter")?.value || "ALL";
      const clothFilter = (document.getElementById("product-list-cloth-filter")?.value || "").toLowerCase().trim();
      const products = (state.masterProducts || []).filter(p => {
        const clients = getProductLinkedClients(p);
        const hay = [p.id, p.sku, p.name, p.gender, p.cloth, p.colour, p.collar, p.pattern,
          ...clients.flatMap(c => [c.name, c.code])].join(" ").toLowerCase();
        if (q && !hay.includes(q)) return false;
        if (genderFilter !== "ALL" && String(p.gender || "").toUpperCase() !== genderFilter) return false;
        if (clothFilter && !String(p.cloth || "").toLowerCase().includes(clothFilter)) return false;
        if (clientFilter !== "ALL" && !clients.some(c => String(c.id || c.code || c.name) === clientFilter)) return false;
        return true;
      });
      document.getElementById("product-list-count").textContent = `${products.length} of ${(state.masterProducts || []).length} products`;
      body.innerHTML = products.map(p => {
        const idx = state.masterProducts.indexOf(p);
        const clients = getProductLinkedClients(p);
        const clientHtml = clients.length ? clients.map(c => `<div class="font-semibold">${escapeProductPrintText(c.name || "—")}</div><div class="text-[10px] text-slate-500">Code: ${escapeProductPrintText(c.code || "—")}</div>`).join("") : `<span class="text-slate-400">Not linked to a client</span>`;
        const imageHtml = p.image
          ? `<button type="button" onclick="openProductDetails(${idx})" class="group block w-16 h-16 rounded-xl border border-slate-200 bg-white p-1 overflow-hidden shadow-sm hover:border-blue-400 hover:shadow-md" title="Preview ${escapeProductPrintText(p.name || "product")}"><img src="${escapeProductPrintText(p.image)}" alt="${escapeProductPrintText(p.name || "Product image")}" loading="lazy" class="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform"></button>`
          : `<button type="button" onclick="openProductDetails(${idx})" class="w-16 h-16 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center gap-1 text-slate-400 hover:border-blue-300 hover:text-blue-600" title="No image saved — open product details"><span class="text-xl leading-none">▧</span><span class="text-[9px] font-semibold">No image</span></button>`;
        return `<tr class="border-b border-slate-100 hover:bg-blue-50/40"><td class="p-2 align-middle">${imageHtml}</td><td class="p-3 font-mono text-xs"><button type="button" onclick="openProductDetails(${idx})" class="text-indigo-700 hover:underline font-bold">${escapeProductPrintText(p.sku || p.id || "—")}</button></td><td class="p-3"><button type="button" onclick="openProductDetails(${idx})" class="text-left"><div class="font-bold text-indigo-700 hover:underline">${escapeProductPrintText(p.name || "—")}</div><div class="text-[11px] text-slate-500">${escapeProductPrintText(p.gender || "")} • ${escapeProductPrintText(p.colour || "")}</div></button></td><td class="p-3 min-w-[190px]">${clientHtml}</td><td class="p-3">${escapeProductPrintText(p.cloth || "—")}</td><td class="p-3">${escapeProductPrintText(p.pattern || "—")}</td><td class="p-3 text-right font-bold">${formatINR(p.rate)}</td><td class="p-3 text-right"><button onclick="editMasterProduct(${idx});switchStep('masters')" class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 text-xs font-bold">Edit</button></td></tr>`;
      }).join("") || `<tr><td colspan="8" class="p-8 text-center text-slate-400">No products match the selected filters.</td></tr>`;
    }

    let dcDraftItems = [];
    function addDCLine() {
      const sel = document.getElementById("dc-product");
      const qty = Number(document.getElementById("dc-qty").value);
      const p = state.masterProducts[Number(sel.value)];
      if (!p || !Number.isFinite(qty) || qty <= 0) { showToast("Select a product and enter a valid quantity.", "warning"); return; }
      dcDraftItems.push({ productId:p.id, name:p.name, description:[p.cloth,p.colour,p.pattern].filter(Boolean).join(" • "), qty });
      document.getElementById("dc-qty").value = 1;
      renderDCDraftItems();
    }
    function renderDCDraftItems() {
      const body = document.getElementById("dc-draft-tbody"); if (!body) return;
      body.innerHTML = dcDraftItems.map((it,i)=>`<tr class="border-b"><td class="p-2">${it.name}<div class="text-[10px] text-slate-500">${it.description}</div></td><td class="p-2 text-right font-bold">${it.qty}</td><td class="p-2 text-right"><button onclick="dcDraftItems.splice(${i},1);renderDCDraftItems()" class="text-rose-600 font-bold">Remove</button></td></tr>`).join("") || `<tr><td colspan="3" class="p-4 text-center text-slate-400">Add products to this challan.</td></tr>`;
      document.getElementById("dc-draft-total").textContent = dcDraftItems.reduce((s,x)=>s+x.qty,0);
    }
    function saveDeliveryChallan(e) {
      e.preventDefault();
      if (!dcDraftItems.length) { showToast("Add at least one product.", "warning"); return; }
      const date = document.getElementById("dc-date").value || new Date().toISOString().slice(0,10);
      const dc = { id:`DC/${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,"0")}/${String((state.deliveryChallans||[]).length+1).padStart(4,"0")}`, date, fromUnit:document.getElementById("dc-from").value, toUnit:document.getElementById("dc-to").value, vehicle:document.getElementById("dc-vehicle").value.trim(), purpose:document.getElementById("dc-purpose").value.trim(), remarks:document.getElementById("dc-remarks").value.trim(), items:dcDraftItems.map(x=>({...x})), totalQty:dcDraftItems.reduce((s,x)=>s+x.qty,0) };
      state.deliveryChallans = state.deliveryChallans || []; state.deliveryChallans.unshift(dc); dcDraftItems=[]; saveFlowState(); renderDCDraftItems(); document.getElementById("dc-form").reset(); document.getElementById("dc-date").value=new Date().toISOString().slice(0,10); renderDeliveryChallansPage(); openDeliveryChallanPrint(dc.id);
    }
    function renderDeliveryChallansPage() {
      const body=document.getElementById("dc-list-tbody"); if(!body)return;
      body.innerHTML=(state.deliveryChallans||[]).map(dc=>`<tr class="border-b border-slate-100"><td class="p-3 font-bold">${dc.id}</td><td class="p-3">${(dc.date||"").split("-").reverse().join("/")}</td><td class="p-3">${dc.fromUnit}</td><td class="p-3">${dc.toUnit}</td><td class="p-3 text-right font-bold">${dc.totalQty}</td><td class="p-3 text-right"><button onclick="openDeliveryChallanPrint('${dc.id}')" class="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">Print</button></td></tr>`).join("") || `<tr><td colspan="6" class="p-8 text-center text-slate-400">No delivery challans created yet.</td></tr>`;
      const sel=document.getElementById("dc-product"); if(sel && !sel.options.length) sel.innerHTML=state.masterProducts.map((p,i)=>`<option value="${i}">${p.name}</option>`).join("");
    }
    function openDeliveryChallanPrint(id) {
      const dc=(state.deliveryChallans||[]).find(x=>x.id===id); if(!dc)return;
      document.getElementById("cutting-slip-toolbar").classList.add("hidden");
      document.getElementById("print-modal-title").textContent=`Delivery Challan — ${dc.id}`;
      const rows=dc.items.map((it,i)=>`<tr class="border-b border-black"><td class="p-2 text-center border-r border-black">${i+1}</td><td class="p-2 border-r border-black"><b>${it.name}</b><div class="text-[10px]">${it.description||""}</div></td><td class="p-2 text-right">${it.qty}</td></tr>`).join("");
      document.getElementById("print-area").innerHTML=`<div class="so-a4-sheet border border-black bg-white text-black font-sans text-[11px] leading-snug"><div><div class="px-3 pt-2 pb-3 border-b border-black text-center"><div class="text-right text-[10px] font-semibold">ORIGINAL</div><h1 class="text-[20px] font-extrabold uppercase">ST TRADERS ANNEXE CHEAP JACK</h1><p>10-5-348/A, Tukaram Gate, Buddha Nagar, Secunderabad, 500017</p><p>Phone: 9347203651 • GST No: 36AAIPF1095L1ZJ</p><div class="text-[15px] font-extrabold uppercase mt-1">DELIVERY CHALLAN</div><div class="text-[10px]">Stock Transfer Between Units — Not a Tax Invoice</div></div><div class="grid grid-cols-2 border-b border-black"><div class="p-2 border-r border-black"><b>Challan No:</b> ${dc.id}</div><div class="p-2 text-right"><b>Date:</b> ${(dc.date||"").split("-").reverse().join("/")}</div></div><div class="grid grid-cols-2 border-b border-black"><div class="p-3 border-r border-black min-h-[95px]"><b>Dispatch From</b><div class="font-bold mt-2">${dc.fromUnit}</div></div><div class="p-3 min-h-[95px]"><b>Deliver To</b><div class="font-bold mt-2">${dc.toUnit}</div></div></div><table class="w-full border-collapse border-b border-black"><thead><tr class="border-b border-black font-bold text-center"><th class="p-2 border-r border-black w-12">S.No.</th><th class="p-2 border-r border-black">Product / Description</th><th class="p-2 w-24">Quantity</th></tr></thead><tbody>${rows}</tbody></table><div class="p-2 border-b border-black text-right font-extrabold">Total Quantity: ${dc.totalQty}</div><div class="grid grid-cols-2 border-b border-black"><div class="p-3 border-r border-black min-h-[85px]"><b>Purpose / Remarks</b><div class="mt-2">${dc.purpose||dc.remarks||"Stock transfer"}</div></div><div class="p-3"><b>Vehicle / Transport</b><div class="mt-2">${dc.vehicle||"—"}</div></div></div><div class="grid grid-cols-2 p-3 pt-12"><div>Received By: ____________________</div><div class="text-right">For, ST TRADERS ANNEXE CHEAP JACK<br><br>Authorised Signatory</div></div></div><div class="text-center text-[10px] py-1 border-t border-black/20">Page 1 of 1</div></div>`;
      currentPrintableText=`DELIVERY CHALLAN ${dc.id} | Date ${dc.date} | From ${dc.fromUnit} | To ${dc.toUnit} | ${dc.items.map(x=>x.name+" x "+x.qty).join(", ")} | Total ${dc.totalQty}`;
      document.getElementById("print-preview-modal").classList.remove("hidden"); document.getElementById("print-preview-modal").classList.add("flex");
    }

    let draftMasterProductImage = "";
    let draftMasterProductImageName = "";

    function handleMasterProductImageUpload(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        draftMasterProductImage = evt.target.result;
        draftMasterProductImageName = file.name;
        const box = document.getElementById("prod-img-preview-box");
        const fn = document.getElementById("prod-img-filename");
        const clr = document.getElementById("prod-img-clear-btn");
        if (box) box.innerHTML = `<img src="${draftMasterProductImage}" alt="Preview" class="w-full h-full object-cover">`;
        if (fn) fn.textContent = file.name;
        if (clr) clr.classList.remove("hidden");
        showToast(`Attached garment image "${file.name}".`, "success");
      };
      reader.readAsDataURL(file);
    }

    function clearMasterProductDraftImage() {
      draftMasterProductImage = "";
      draftMasterProductImageName = "";
      const inp = document.getElementById("prod-image-file");
      const box = document.getElementById("prod-img-preview-box");
      const fn = document.getElementById("prod-img-filename");
      const clr = document.getElementById("prod-img-clear-btn");
      if (inp) inp.value = "";
      if (box) box.innerHTML = "NO PHOTO";
      if (fn) fn.textContent = "Optional — auto-fills Cutting Slip preview";
      if (clr) clr.classList.add("hidden");
    }

    let editingMasterProductIndex = -1;

    function editMasterProduct(idx) {
      const p = state.masterProducts[idx];
      if (!p) return;
      editingMasterProductIndex = idx;
      document.getElementById("prod-name").value = p.name || "";
      const skuEl = document.getElementById("prod-sku"); if (skuEl) skuEl.value = p.sku || p.id || "";
      document.getElementById("prod-rate").value = p.rate || 650;
      document.getElementById("prod-gender").value = p.gender || "UNISEX";
      document.getElementById("prod-cloth").value = p.cloth || "";
      document.getElementById("prod-colour").value = p.colour || "";
      document.getElementById("prod-collar").value = p.collar || "";
      document.getElementById("prod-bottom").value = p.bottomPattern || "";
      document.getElementById("prod-pattern").value = p.pattern || "";

      if (p.image) {
        draftMasterProductImage = p.image;
        document.getElementById("prod-img-preview-box").innerHTML = `<img src="${p.image}" alt="Preview" class="w-full h-full object-cover">`;
        document.getElementById("prod-img-filename").textContent = "Saved garment photo attached";
        document.getElementById("prod-img-clear-btn").classList.remove("hidden");
      } else {
        clearMasterProductDraftImage();
      }

      document.getElementById("prod-form-title").textContent = `Edit Product: ${p.name}`;
      document.getElementById("prod-submit-btn").textContent = "Update Product in Catalog ✓";
      document.getElementById("prod-cancel-edit-btn").classList.remove("hidden");
      document.getElementById("prod-name").scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function cancelEditMasterProduct() {
      editingMasterProductIndex = -1;
      document.getElementById("prod-name").value = "";
      const skuEl = document.getElementById("prod-sku"); if (skuEl) skuEl.value = "";
      document.getElementById("prod-rate").value = "720";
      document.getElementById("prod-gender").value = "FEMALE";
      document.getElementById("prod-cloth").value = "Alaskar";
      document.getElementById("prod-colour").value = "White";
      document.getElementById("prod-collar").value = "Yashoda Collar";
      document.getElementById("prod-bottom").value = "Nada Phyajam";
      document.getElementById("prod-pattern").value = "3 Tucks Shirt Pattern Down 2 Pocket Front Open Buttons";
      clearMasterProductDraftImage();
      document.getElementById("prod-form-title").textContent = "Add New Garment / Uniform Product";
      document.getElementById("prod-submit-btn").textContent = "+ Save Product to Catalog";
      document.getElementById("prod-cancel-edit-btn").classList.add("hidden");
    }

    function addMasterProduct(e) {
      e.preventDefault();
      const updatedFields = {
        name: document.getElementById("prod-name").value.trim().toUpperCase(),
        sku: (document.getElementById("prod-sku")?.value || "").trim().toUpperCase(),
        gender: document.getElementById("prod-gender").value,
        cloth: document.getElementById("prod-cloth").value.trim(),
        colour: document.getElementById("prod-colour").value.trim(),
        collar: document.getElementById("prod-collar").value.trim(),
        bottomPattern: document.getElementById("prod-bottom").value.trim(),
        pattern: document.getElementById("prod-pattern").value.trim(),
        rate: parseFloat(document.getElementById("prod-rate").value) || 650,
        image: draftMasterProductImage || ""
      };

      if (editingMasterProductIndex >= 0 && state.masterProducts[editingMasterProductIndex]) {
        const existing = state.masterProducts[editingMasterProductIndex];
        state.masterProducts[editingMasterProductIndex] = { ...existing, ...updatedFields };
        saveFlowState();
        cancelEditMasterProduct();
        showToast(`Updated product "${updatedFields.name}".`, "success");
        return;
      }

      const prod = {
        id: `PRD-${String(state.masterProducts.length + 1).padStart(2, "0")}`,
        sku: updatedFields.sku || `PRD-${String(state.masterProducts.length + 1).padStart(2, "0")}`,
        ...updatedFields
      };
      state.masterProducts.unshift(prod);
      saveFlowState();
      cancelEditMasterProduct();
      showToast(`Added product "${prod.name}" to catalog.`, "success");
    }

    function deleteMasterProduct(idx) {
      state.masterProducts.splice(idx, 1);
      saveFlowState();
      showToast("Removed product from catalog.", "info");
    }

    function addMasterClient(e) {
      e.preventDefault();
      const cli = {
        id: `CLI-${String(state.masterClients.length + 1).padStart(2, "0")}`,
        code: document.getElementById("cli-code").value.trim(),
        name: document.getElementById("cli-name").value.trim(),
        gstin: document.getElementById("cli-gstin").value.trim().toUpperCase(),
        category: document.getElementById("cli-category").value,
        contact: document.getElementById("cli-contact").value.trim(),
        city: document.getElementById("cli-city").value.trim()
      };
      state.masterClients.unshift(cli);
      saveFlowState();
      document.getElementById("cli-name").value = "";
      document.getElementById("cli-gstin").value = "";
      showToast(`Added client "${cli.name}" to directory.`, "success");
    }

    function deleteMasterClient(idx) {
      state.masterClients.splice(idx, 1);
      saveFlowState();
      showToast("Removed client from directory.", "info");
    }

    function toggleInlineSoCreator(mode) {
      const cliBox = document.getElementById("inline-new-client-box");
      const prodBox = document.getElementById("inline-new-product-box");
      if (cliBox) cliBox.classList.toggle("hidden", mode !== "client");
      if (prodBox) prodBox.classList.toggle("hidden", mode !== "product");
    }

    function populateSaleOrderPresets() {
      const cliSel = document.getElementById("so-client-preset");
      const prodSel = document.getElementById("so-product-preset");
      if (cliSel) {
        cliSel.innerHTML = `<option value="">-- Choose Saved Client / Company --</option>` +
          `<option value="__NEW_CLIENT__">+ Create New Client / Company...</option>` +
          state.masterClients.map((c, idx) => `<option value="${idx}">${c.name} (${c.gstin})</option>`).join("");
      }
      if (prodSel) {
        prodSel.innerHTML = `<option value="">-- Choose Saved Product / Garment --</option>` +
          `<option value="__NEW_PRODUCT__">+ Create New Product / Garment...</option>` +
          state.masterProducts.map((p, idx) => `<option value="${idx}">${p.name} — ₹${p.rate}</option>`).join("");
      }
    }

    function handleSoClientDropdown(val) {
      if (val === "__NEW_CLIENT__") {
        toggleInlineSoCreator("client");
        document.getElementById("so-client-preset").value = "";
        return;
      }
      toggleInlineSoCreator("none");
      applyClientPreset(val);
    }

    function handleSoProductDropdown(val) {
      if (val === "__NEW_PRODUCT__") {
        toggleInlineSoCreator("product");
        document.getElementById("so-product-preset").value = "";
        return;
      }
      toggleInlineSoCreator("none");
      applyProductPreset(val);
    }

    function saveQuickClientFromSo() {
      const name = document.getElementById("quick-cli-name").value.trim();
      const gstin = document.getElementById("quick-cli-gstin").value.trim().toUpperCase();
      const phone = document.getElementById("quick-cli-phone").value.trim();
      const address = document.getElementById("quick-cli-address").value.trim() || "Hyderabad, Telangana";
      if (!name || !gstin) {
        showToast("Please enter Company/Hospital Name and GSTIN.", "warning");
        return;
      }
      const newCli = {
        id: `CLI-${String(state.masterClients.length + 1).padStart(2, "0")}`,
        code: String(1077 + state.masterClients.length + 1),
        name,
        gstin,
        category: "Hospital & Healthcare",
        contact: phone ? `Contact • ${phone}` : "Purchase Dept",
        city: address,
        phone
      };
      state.masterClients.unshift(newCli);
      saveFlowState();
      populateSaleOrderPresets();
      document.getElementById("so-client-preset").value = "0";
      applyClientPreset("0");
      if (phone) {
        document.getElementById("so-phone").value = phone;
        syncSoShippingPreview();
      }
      document.getElementById("quick-cli-name").value = "";
      document.getElementById("quick-cli-gstin").value = "";
      document.getElementById("quick-cli-phone").value = "";
      document.getElementById("quick-cli-address").value = "";
      toggleInlineSoCreator("none");
      showToast(`Created & auto-filled client "${name}".`, "success");
    }

    let soDraftItems = [];
    let activeSoItemIndex = 0;

    function createDefaultSoLineItem(prod = null) {
      if (prod) {
        return {
          style: prod.name,
          gender: prod.gender || "UNISEX",
          cloth: prod.cloth || "Alaskar",
          colour: prod.colour || "White",
          collar: prod.collar || "Standard Collar",
          pattern: prod.pattern || "",
          bottomPattern: prod.bottomPattern || "Standard Bottom",
          embrDesign: "LOGO on CHEST - Neat Logo Should Come",
          sizes: { "34": 0, "36": 0, "38": 10, "40": 0, "42": 0, "44": 0 },
          rate: Number(prod.rate) || 650
        };
      }
      return {
        style: "NURSE PANT SHIRT (3 TUCKS)",
        gender: "FEMALE",
        cloth: "Alaskar",
        colour: "White",
        collar: "Yashoda Collar",
        pattern: "3 Tucks Shirt Pattern Down 2 Pocket Front Open Buttons",
        bottomPattern: "Nada Phyajam",
        embrDesign: "LOGO on CHEST - Neat Logo Should Come",
        sizes: { "34": 4, "36": 4, "38": 6, "40": 0, "42": 0, "44": 0 },
        rate: 720
      };
    }

    function renderSoDraftItemsTable() {
      const tbody = document.getElementById("so-items-tbody");
      if (!tbody) return;
      if (!Array.isArray(soDraftItems) || soDraftItems.length === 0) {
        soDraftItems = [createDefaultSoLineItem(state.masterProducts[0] || null)];
      }
      if (activeSoItemIndex >= soDraftItems.length) activeSoItemIndex = soDraftItems.length - 1;

      tbody.innerHTML = soDraftItems.map((item, idx) => {
        const rowQty = Object.values(item.sizes || {}).reduce((a, b) => a + (Number(b) || 0), 0);
        const rowTaxable = rowQty * (Number(item.rate) || 0);
        const isSelected = idx === activeSoItemIndex;
        return `
          <tr onclick="setActiveSoItemRow(${idx})" class="align-top cursor-pointer ${isSelected ? 'bg-indigo-50/40' : 'bg-white'}">
            <td class="py-2.5 px-1 text-center border-r border-black font-bold">
              <div>${idx + 1}</div>
              ${isSelected ? '<span class="inline-block mt-1 px-1 rounded bg-indigo-600 text-white text-[8px] font-bold">ACTIVE</span>' : ''}
            </td>
            <td class="py-2 px-2 border-r border-black space-y-1.5">
              <div class="flex gap-1">
                <select onchange="applyProductToRow(${idx}, this.value)" class="w-full px-1.5 py-0.5 border border-indigo-200 rounded text-[10px] font-bold bg-indigo-50/60 text-indigo-950">
                  <option value="">-- Quick-Fill Product for Row ${idx + 1} --</option>
                  ${state.masterProducts.map((p, pIdx) => `<option value="${pIdx}">${p.name} (₹${p.rate})</option>`).join("")}
                </select>
              </div>
              <input type="text" value="${(item.style || '').replace(/"/g, '&quot;')}" oninput="updateSoItemField(${idx}, 'style', this.value)" placeholder="Item / Garment Description *" required class="w-full px-2 py-1 border border-slate-300 rounded font-extrabold uppercase text-[11px] bg-yellow-50/40 focus:bg-white focus:border-indigo-600 focus:outline-none">
              <div class="grid grid-cols-3 gap-1">
                <select onchange="updateSoItemField(${idx}, 'gender', this.value)" class="px-1.5 py-0.5 border border-slate-300 rounded text-[10px] font-bold bg-white">
                  <option value="UNISEX" ${item.gender === 'UNISEX' ? 'selected' : ''}>UNISEX</option>
                  <option value="FEMALE" ${item.gender === 'FEMALE' ? 'selected' : ''}>FEMALE</option>
                  <option value="MALE" ${item.gender === 'MALE' ? 'selected' : ''}>MALE</option>
                </select>
                <input type="text" value="${(item.cloth || '').replace(/"/g, '&quot;')}" oninput="updateSoItemField(${idx}, 'cloth', this.value)" placeholder="Cloth" class="px-1.5 py-0.5 border border-slate-300 rounded text-[10px] font-semibold">
                <input type="text" value="${(item.colour || '').replace(/"/g, '&quot;')}" oninput="updateSoItemField(${idx}, 'colour', this.value)" placeholder="Colour" class="px-1.5 py-0.5 border border-slate-300 rounded text-[10px] font-semibold">
              </div>
            </td>
            <td class="py-2 px-2 border-r border-black space-y-1.5">
              <input type="text" value="${(item.collar || '').replace(/"/g, '&quot;')}" oninput="updateSoItemField(${idx}, 'collar', this.value)" placeholder="Collar / Sub-Name" class="w-full px-1.5 py-0.5 border border-slate-300 rounded text-[10.5px] font-semibold">
              <textarea rows="2" oninput="updateSoItemField(${idx}, 'pattern', this.value)" placeholder="Pattern & Embroidery Details" class="w-full px-1.5 py-0.5 border border-slate-300 rounded text-[10px]">${item.pattern || ''}</textarea>
            </td>
            <td class="py-2 px-1.5 border-r border-black">
              <div class="text-[9.5px] font-bold text-slate-600 mb-1 text-center">Size Breakdown:</div>
              <div class="grid grid-cols-3 gap-1 text-center">
                ${["34", "36", "38", "40", "42", "44"].map(sz => `
                  <div>
                    <span class="block text-[8.5px] font-bold text-slate-500">${sz}</span>
                    <input type="number" value="${(item.sizes && item.sizes[sz]) || 0}" min="0" oninput="updateSoItemSize(${idx}, '${sz}', this.value)" class="w-full px-0.5 py-0.5 border border-slate-300 rounded text-center text-[10px] font-bold">
                  </div>
                `).join("")}
              </div>
            </td>
            <td class="py-2 px-1.5 text-right border-r border-black">
              <div id="so-row-qty-${idx}" class="font-extrabold text-[11.5px] py-1 px-1 bg-slate-100 rounded text-right">${formatPlain2(rowQty)}</div>
            </td>
            <td class="py-2 px-1.5 text-right border-r border-black">
              <input type="number" value="${item.rate}" min="0" step="0.01" oninput="updateSoItemRate(${idx}, this.value)" required class="w-full px-1.5 py-1 border border-slate-300 rounded text-right font-extrabold text-[11px] bg-yellow-50/40 focus:bg-white focus:border-indigo-600 focus:outline-none">
            </td>
            <td class="py-2 px-2 text-right font-extrabold text-[11.5px] border-r border-black">
              <div id="so-row-taxable-${idx}" class="py-1">${formatPlain2(rowTaxable)}</div>
            </td>
            <td class="py-2 px-1 text-center">
              <button type="button" onclick="event.stopPropagation(); removeSoLineItemRow(${idx})" title="Remove Item Row" class="px-1.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 font-extrabold text-xs ${soDraftItems.length <= 1 ? 'opacity-30 cursor-not-allowed' : ''}">
                ✕
              </button>
            </td>
          </tr>
        `;
      }).join("");
      recalcSoDocumentTotals();
    }

    function setActiveSoItemRow(idx) {
      if (activeSoItemIndex === idx) return;
      activeSoItemIndex = idx;
      renderSoDraftItemsTable();
    }

    function addSoLineItemRow() {
      const nextProd = state.masterProducts[soDraftItems.length % Math.max(1, state.masterProducts.length)] || null;
      soDraftItems.push(createDefaultSoLineItem(nextProd));
      activeSoItemIndex = soDraftItems.length - 1;
      renderSoDraftItemsTable();
      showToast(`Added Item Row #${soDraftItems.length}.`, "info");
    }

    function removeSoLineItemRow(idx) {
      if (soDraftItems.length <= 1) {
        showToast("At least 1 item row is required on a Sale Order.", "warning");
        return;
      }
      soDraftItems.splice(idx, 1);
      if (activeSoItemIndex >= soDraftItems.length) activeSoItemIndex = soDraftItems.length - 1;
      renderSoDraftItemsTable();
    }

    function updateSoItemField(idx, field, val) {
      if (!soDraftItems[idx]) return;
      soDraftItems[idx][field] = field === "style" ? val.toUpperCase() : val;
    }

    function updateSoItemSize(idx, sz, val) {
      if (!soDraftItems[idx]) return;
      soDraftItems[idx].sizes[sz] = parseInt(val) || 0;
      const rowQty = Object.values(soDraftItems[idx].sizes).reduce((a, b) => a + (Number(b) || 0), 0);
      const rowTaxable = rowQty * (Number(soDraftItems[idx].rate) || 0);
      const qEl = document.getElementById(`so-row-qty-${idx}`);
      const tEl = document.getElementById(`so-row-taxable-${idx}`);
      if (qEl) qEl.textContent = formatPlain2(rowQty);
      if (tEl) tEl.textContent = formatPlain2(rowTaxable);
      recalcSoDocumentTotals();
    }

    function updateSoItemRate(idx, val) {
      if (!soDraftItems[idx]) return;
      soDraftItems[idx].rate = parseFloat(val) || 0;
      const rowQty = Object.values(soDraftItems[idx].sizes).reduce((a, b) => a + (Number(b) || 0), 0);
      const rowTaxable = rowQty * soDraftItems[idx].rate;
      const tEl = document.getElementById(`so-row-taxable-${idx}`);
      if (tEl) tEl.textContent = formatPlain2(rowTaxable);
      recalcSoDocumentTotals();
    }

    function applyProductToRow(rowIdx, prodIdxStr) {
      if (prodIdxStr === "") return;
      const p = state.masterProducts[parseInt(prodIdxStr)];
      if (!p || !soDraftItems[rowIdx]) return;
      soDraftItems[rowIdx].style = p.name;
      soDraftItems[rowIdx].gender = p.gender || "UNISEX";
      soDraftItems[rowIdx].cloth = p.cloth || "Alaskar";
      soDraftItems[rowIdx].colour = p.colour || "White";
      soDraftItems[rowIdx].collar = p.collar || "Standard Collar";
      soDraftItems[rowIdx].pattern = p.pattern || "";
      soDraftItems[rowIdx].bottomPattern = p.bottomPattern || "Standard Bottom";
      soDraftItems[rowIdx].rate = Number(p.rate) || 650;
      const selectedClientIndex = document.getElementById("so-client-preset")?.value;
      const selectedClient = selectedClientIndex !== "" && selectedClientIndex !== "__NEW_CLIENT__" ? state.masterClients[Number(selectedClientIndex)] : null;
      const clientSku = selectedClient ? getClientSku(selectedClient.id, p.id) : null;
      if (clientSku) {
        soDraftItems[rowIdx].style = clientSku.description || p.name;
        soDraftItems[rowIdx].rate = Number(clientSku.rate) || soDraftItems[rowIdx].rate;
        if (clientSku.spec) soDraftItems[rowIdx].colour = clientSku.spec;
        soDraftItems[rowIdx].clientSku = clientSku.sku;
      }
      if (p.image) soDraftItems[rowIdx].image = p.image;
      activeSoItemIndex = rowIdx;
      renderSoDraftItemsTable();
    }

    function saveQuickProductFromSo() {
      const name = document.getElementById("quick-prod-name").value.trim().toUpperCase();
      const rate = parseFloat(document.getElementById("quick-prod-rate").value) || 650;
      const gender = document.getElementById("quick-prod-gender").value;
      const cloth = document.getElementById("quick-prod-cloth").value.trim() || "Alaskar";
      const colour = document.getElementById("quick-prod-colour").value.trim() || "White";
      const collar = document.getElementById("quick-prod-collar").value.trim() || "Standard Collar";
      if (!name) {
        showToast("Please enter Product / Garment Description.", "warning");
        return;
      }
      const newProd = {
        id: `PRD-${String(state.masterProducts.length + 1).padStart(2, "0")}`,
        name,
        gender,
        cloth,
        colour,
        collar,
        pattern: `${collar} • ${cloth} (${colour})`,
        bottomPattern: "Standard Bottom",
        rate
      };
      state.masterProducts.unshift(newProd);
      saveFlowState();
      populateSaleOrderPresets();
      document.getElementById("so-product-preset").value = "0";
      applyProductToRow(activeSoItemIndex, "0");
      document.getElementById("quick-prod-name").value = "";
      toggleInlineSoCreator("none");
      showToast(`Created & applied product "${name}" to Row #${activeSoItemIndex + 1}.`, "success");
    }

    function syncSoShippingPreview() {
      const c = document.getElementById("so-client");
      const a = document.getElementById("so-address");
      const p = document.getElementById("so-phone");
      if (c && document.getElementById("so-ship-client")) document.getElementById("so-ship-client").value = c.value;
      if (a && document.getElementById("so-ship-address")) document.getElementById("so-ship-address").value = a.value;
      if (p && document.getElementById("so-ship-phone")) document.getElementById("so-ship-phone").value = p.value;
    }

    function recalcSoDocumentTotals() {
      let total = 0;
      let taxable = 0;
      soDraftItems.forEach(item => {
        const q = Object.values(item.sizes || {}).reduce((a, b) => a + (Number(b) || 0), 0);
        total += q;
        taxable += q * (Number(item.rate) || 0);
      });

      const gstPct = parseFloat(document.getElementById("so-gst-pct")?.value) || 0;
      const totalTax = taxable * (gstPct / 100);
      const halfTax = totalTax / 2;
      const afterTax = taxable + totalTax;

      const qBar = document.getElementById("so-doc-totalqty-bar");
      if (qBar) qBar.textContent = total;
      const bTax = document.getElementById("so-doc-before-tax");
      if (bTax) bTax.textContent = formatPlain2(taxable);
      const cgstEl = document.getElementById("so-doc-cgst");
      if (cgstEl) cgstEl.textContent = formatPlain2(halfTax);
      const sgstEl = document.getElementById("so-doc-sgst");
      if (sgstEl) sgstEl.textContent = formatPlain2(halfTax);
      const aTax = document.getElementById("so-doc-after-tax");
      if (aTax) aTax.textContent = formatPlain2(afterTax);
      const wordsEl = document.getElementById("so-doc-words");
      if (wordsEl) wordsEl.textContent = numberToIndianWords(afterTax);
      return total;
    }

    const GST_STATE_CODES = {
      "01": "Jammu & Kashmir", "02": "Himachal Pradesh", "03": "Punjab", "04": "Chandigarh",
      "05": "Uttarakhand", "06": "Haryana", "07": "Delhi", "08": "Rajasthan",
      "09": "Uttar Pradesh", "10": "Bihar", "11": "Sikkim", "12": "Arunachal Pradesh",
      "13": "Nagaland", "14": "Manipur", "15": "Mizoram", "16": "Tripura",
      "17": "Meghalaya", "18": "Assam", "19": "West Bengal", "20": "Jharkhand",
      "21": "Odisha", "22": "Chhattisgarh", "23": "Madhya Pradesh", "24": "Gujarat",
      "26": "Dadra & Nagar Haveli and Daman & Diu", "27": "Maharashtra", "29": "Karnataka",
      "30": "Goa", "31": "Lakshadweep", "32": "Kerala", "33": "Tamil Nadu",
      "34": "Puducherry", "35": "Andaman & Nicobar Islands", "36": "Telangana",
      "37": "Andhra Pradesh", "38": "Ladakh"
    };

    const GST_ENTITY_TYPES = {
      "C": "Private / Public Limited Company",
      "P": "Proprietorship Firm",
      "F": "Partnership Firm / LLP",
      "H": "Hindu Undivided Family (HUF)",
      "T": "Trust / Hospital Institution",
      "A": "Association of Persons (AOP)",
      "B": "Body of Individuals (BOI)",
      "G": "Government Department",
      "L": "Local Authority"
    };

    const KNOWN_GSTIN_DIRECTORY = {
      "36ACQPM0669R1ZM": {
        name: "S T Traders Annexe Cheap Jack Musheerabad",
        address: "1-5-24, Kubera Complex, Sri Krishna Colony, Musheerabad, Hyderabad 500020, Telangana",
        phone: "9347203651",
        category: "Retail / Wholesale Dealer"
      },
      "36AAIPF1095L1ZJ": {
        name: "ST TRADERS ANNEXE CHEAP JACK",
        address: "10-5-348/A, Tukaram Gate, Buddha Nagar, Lalaguda Gate, Secunderabad, Hyderabad 500017, Telangana",
        phone: "9347203651",
        category: "Retail / Wholesale Dealer"
      },
      "36AAACY4912K1Z2": {
        name: "Yashoda Healthcare Services Pvt Ltd (Yashoda Hospitals)",
        address: "Alexander Road, SP Road, Secunderabad, Hyderabad 500003, Telangana",
        phone: "9849022110",
        category: "Hospital & Healthcare"
      },
      "36AAACK6219P1Z9": {
        name: "Krishna Institute of Medical Sciences Ltd (KIMS Hospitals)",
        address: "1-8-31/1, Minister Road, Secunderabad, Hyderabad 500003, Telangana",
        phone: "9848033445",
        category: "Hospital & Healthcare"
      },
      "36AABCC8821M1Z4": {
        name: "Cherlapally Industrial & Pharma Corp",
        address: "Phase II, IDA Cherlapally, Hyderabad 500051, Telangana",
        phone: "9000177889",
        category: "Industrial & Pharma"
      },
      "36AAACC3910L1Z1": {
        name: "Quality Care India Ltd (CARE Hospitals Banjara Hills)",
        address: "Road No. 1, Banjara Hills, Hyderabad 500034, Telangana",
        phone: "9849155667",
        category: "Hospital & Healthcare"
      },
      "36AABCA4812M1Z5": {
        name: "Apollo Health and Lifestyle Ltd (Apollo Diagnostics)",
        address: "Jubilee Hills, Road No. 72, Hyderabad 500033, Telangana",
        phone: "9849044556",
        category: "Hospital & Healthcare"
      },
      "36AAACR7412N1Z8": {
        name: "Rainbow Children's Medicare Ltd (Rainbow Hospitals)",
        address: "Road No. 2, Banjara Hills, Hyderabad 500034, Telangana",
        phone: "9849066778",
        category: "Hospital & Healthcare"
      },
      "36AAACA8915D1Z3": {
        name: "Asian Institute of Gastroenterology Pvt Ltd (AIG Hospitals)",
        address: "Mindspace Road, Gachibowli, Hyderabad 500032, Telangana",
        phone: "9849088990",
        category: "Hospital & Healthcare"
      },
      "36AAACH3210F1Z6": {
        name: "Hetero Labs Limited",
        address: "7-2-A2, Hetero Corporate, Industrial Estates, Sanathnagar, Hyderabad 500018, Telangana",
        phone: "9848011223",
        category: "Industrial & Pharma"
      }
    };

    // Official Indian GSTIN Mod-36 Check-Digit Verification
    function verifyGstinCheckDigit(gstin) {
      const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (!gstin || gstin.length !== 15) return false;
      let sum = 0;
      for (let i = 0; i < 14; i++) {
        const codeVal = chars.indexOf(gstin[i]);
        if (codeVal === -1) return false;
        const factor = (i % 2 === 0) ? 1 : 2;
        const product = codeVal * factor;
        const quotient = Math.floor(product / 36);
        const remainder = product % 36;
        sum += quotient + remainder;
      }
      const checkCode = (36 - (sum % 36)) % 36;
      return chars[checkCode] === gstin[14];
    }

    function parseIndianGstinMetadata(gstin) {
      const clean = (gstin || "").trim().toUpperCase();
      const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
      const stateCode = clean.slice(0, 2);
      const pan = clean.slice(2, 12);
      const entityChar = clean.charAt(5);
      const stateName = GST_STATE_CODES[stateCode] || `State Code ${stateCode}`;
      const entityType = GST_ENTITY_TYPES[entityChar] || "Registered Business Entity";
      const isFormatOk = gstRegex.test(clean);
      const isChecksumOk = isFormatOk && verifyGstinCheckDigit(clean);
      return {
        gstin: clean,
        isValidFormat: isFormatOk,
        isChecksumValid: isChecksumOk,
        stateCode,
        stateName,
        pan,
        entityType
      };
    }

    function handleGstinAutoFetch(rawVal, targetContext) {
      if (targetContext === "so") recalcSoDocumentTotals();
      const clean = (rawVal || "").trim().toUpperCase();
      if (clean.length === 15) {
        fetchGstinDetails(clean, targetContext, false);
      }
    }

    function openOfficialGstTaxpayerSearch(cleanGstin) {
      const url = "https://services.gst.gov.in/services/searchtp";
      // Open the official GST portal in a separate tab. The portal requires its own CAPTCHA;
      // this ERP intentionally does not scrape or bypass that verification step.
      window.open(url, "_blank", "noopener,noreferrer");
      showToast(`Official GST search opened. Enter GSTIN ${cleanGstin} and complete the portal CAPTCHA; then enter the verified details here.`, "info");
    }

    function applyGstinResolvedDetails(clean, meta, resolved, targetContext) {
      if (targetContext === "so") {
        const gstEl = document.getElementById("so-gstin");
        const cliEl = document.getElementById("so-client");
        const addrEl = document.getElementById("so-address");
        const phoneEl = document.getElementById("so-phone");
        if (gstEl) gstEl.value = clean;
        if (cliEl) { cliEl.value = resolved.name || ""; cliEl.dispatchEvent(new Event("input", { bubbles: true })); }
        if (addrEl && resolved.address) { addrEl.value = resolved.address; addrEl.dispatchEvent(new Event("input", { bubbles: true })); }
        if (phoneEl && resolved.phone) { phoneEl.value = resolved.phone; phoneEl.dispatchEvent(new Event("input", { bubbles: true })); }
        syncSoShippingPreview();
        recalcSoDocumentTotals();
      } else if (targetContext === "quick") {
        const qGst = document.getElementById("quick-cli-gstin");
        const qName = document.getElementById("quick-cli-name");
        const qAddr = document.getElementById("quick-cli-address");
        const qPhone = document.getElementById("quick-cli-phone");
        if (qGst) qGst.value = clean;
        if (qName) qName.value = resolved.name || "";
        if (qAddr && resolved.address) qAddr.value = resolved.address;
        if (qPhone && resolved.phone) qPhone.value = resolved.phone;
      } else {
        const mGst = document.getElementById("cli-gstin");
        const mName = document.getElementById("cli-name");
        const mCity = document.getElementById("cli-city");
        const catSel = document.getElementById("cli-category");
        const mContact = document.getElementById("cli-contact");
        if (mGst) mGst.value = clean;
        if (mName) mName.value = resolved.name || "";
        if (mCity && resolved.address) mCity.value = resolved.address;
        if (catSel && resolved.category) catSel.value = resolved.category;
        if (mContact && resolved.phone) mContact.value = resolved.phone;
      }
    }

    function fetchGstinDetails(rawGstin, targetContext, manualClick = false) {
      const clean = (rawGstin || "").trim().toUpperCase();
      const gstEl = document.getElementById(targetContext === "so" ? "so-gstin" : targetContext === "quick" ? "quick-cli-gstin" : "cli-gstin");
      if (gstEl) gstEl.value = clean;
      if (clean.length !== 15) {
        if (manualClick) showToast("Enter all 15 GSTIN characters before verification.", "warning");
        return;
      }

      const meta = parseIndianGstinMetadata(clean);
      if (!meta.isValidFormat) {
        showToast("Invalid GSTIN format. Check the 15-character GSTIN and try again.", "warning");
        return;
      }
      if (!meta.isChecksumValid) {
        showToast("GSTIN checksum does not match. Please recheck the GSTIN before proceeding.", "warning");
        return;
      }

      // First use trusted records already stored in this ERP; no third-party API calls.
      const savedCli = (state.masterClients || []).find(c => (c.gstin || "").trim().toUpperCase() === clean);
      let resolved = savedCli ? {
        name: savedCli.name || "",
        address: savedCli.city || "",
        phone: savedCli.phone || savedCli.contact || "",
        category: savedCli.category || "Hospital & Healthcare",
        source: "Saved Client Master"
      } : null;

      if (!resolved) {
        const pastSo = (state.saleOrders || []).find(o => (o.gstin || "").trim().toUpperCase() === clean);
        if (pastSo) resolved = { name: pastSo.client || "", address: pastSo.address || "", phone: pastSo.phone || "", category: "Hospital & Healthcare", source: "Previous Sale Order" };
      }
      if (!resolved) {
        const pastQuote = (state.quotations || []).find(o => (o.gstin || "").trim().toUpperCase() === clean);
        if (pastQuote) resolved = { name: pastQuote.client || pastQuote.name || "", address: pastQuote.address || "", phone: pastQuote.phone || "", category: "Hospital & Healthcare", source: "Previous Quotation" };
      }

      if (resolved && resolved.name) {
        applyGstinResolvedDetails(clean, meta, resolved, targetContext);
        showToast(`Prefilled from ${resolved.source}: ${resolved.name}`, "success");
        return;
      }

      openOfficialGstTaxpayerSearch(clean);
    }

    function applyClientPreset(idxStr) {
      if (idxStr === "" || idxStr === "__NEW_CLIENT__") return;
      const c = state.masterClients[parseInt(idxStr)];
      if (!c) return;
      document.getElementById("so-client").value = c.name;
      document.getElementById("so-gstin").value = c.gstin;
      const addrEl = document.getElementById("so-address");
      if (addrEl && c.city) addrEl.value = c.city;
      const phoneEl = document.getElementById("so-phone");
      if (phoneEl) phoneEl.value = c.phone || (c.contact && c.contact.includes("+") ? c.contact.split("•").pop().trim() : "");
      syncSoShippingPreview();
      recalcSoDocumentTotals();
    }

    function applyProductPreset(idxStr) {
      if (idxStr === "" || idxStr === "__NEW_PRODUCT__") return;
      applyProductToRow(activeSoItemIndex, idxStr);
    }

    function bookOrderWithProduct(idx) {
      openNewSaleOrderModal();
      document.getElementById("so-product-preset").value = String(idx);
      applyProductPreset(String(idx));
    }

    function bookOrderWithClient(idx) {
      openNewSaleOrderModal();
      document.getElementById("so-client-preset").value = String(idx);
      applyClientPreset(String(idx));
    }

    function handleGlobalSearch(val) {
      trackingQuery = (val || "").trim();
      const topInput = document.getElementById("global-search-input");
      const pageInput = document.getElementById("tracking-search-box");
      const clearBtn = document.getElementById("global-search-clear");
      if (topInput && topInput.value !== val) topInput.value = val;
      if (pageInput && pageInput.value !== val) pageInput.value = val;
      if (clearBtn) {
        if (trackingQuery.length > 0) clearBtn.classList.remove("hidden");
        else clearBtn.classList.add("hidden");
      }
      if (trackingQuery.length > 0) {
        switchStep("tracking");
      } else {
        renderTrackingPage();
      }
    }

    function syncTrackingSearch(val) {
      trackingQuery = (val || "").trim();
      const topInput = document.getElementById("global-search-input");
      const clearBtn = document.getElementById("global-search-clear");
      if (topInput) topInput.value = val;
      if (clearBtn) {
        if (trackingQuery.length > 0) clearBtn.classList.remove("hidden");
        else clearBtn.classList.add("hidden");
      }
      renderTrackingPage();
    }

    function clearGlobalSearch() {
      trackingQuery = "";
      const topInput = document.getElementById("global-search-input");
      const pageInput = document.getElementById("tracking-search-box");
      const clearBtn = document.getElementById("global-search-clear");
      if (topInput) topInput.value = "";
      if (pageInput) pageInput.value = "";
      if (clearBtn) clearBtn.classList.add("hidden");
      renderTrackingPage();
    }

    function filterTrackingCategory(cat) {
      trackingFilterType = cat;
      document.querySelectorAll(".track-pill").forEach(btn => {
        btn.className = "track-pill px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold";
      });
      const active = document.getElementById(`track-pill-${cat}`);
      if (active) active.className = "track-pill px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold";
      renderTrackingPage();
    }

    function renderTrackingPage() {
      const grid = document.getElementById("tracking-results-grid");
      const summary = document.getElementById("tracking-summary-bar");
      if (!grid) return;

      const q = trackingQuery.toLowerCase();

      // Build unified lifecycle records anchored on Sale Orders + standalone Invoices
      const trackedSoIds = new Set();
      const records = [];

      state.saleOrders.forEach(so => {
        trackedSoIds.add(so.id);
        const slip = state.cuttingSlips.find(c => c.soId === so.id) || null;
        const alloc = state.allocations.find(a => a.soId === so.id) || null;
        const fg = state.finishedGoods.find(f => f.soId === so.id) || null;
        const invIndex = state.invoices.findIndex(i => i.soId === so.id);
        const inv = invIndex >= 0 ? state.invoices[invIndex] : null;

        records.push({
          type: "ORDER_FLOW",
          soId: so.id,
          nameCode: so.nameCode || "",
          date: so.date,
          client: so.client,
          gstin: so.gstin,
          style: so.style,
          qty: so.totalQty,
          cloth: so.cloth,
          colour: so.colour,
          stage: so.stage,
          slip,
          alloc,
          fg,
          inv,
          invIndex
        });
      });

      state.invoices.forEach((inv, idx) => {
        if (!trackedSoIds.has(inv.soId)) {
          const fg = state.finishedGoods.find(f => f.soId === inv.soId) || null;
          records.push({
            type: "INVOICE_FLOW",
            soId: inv.soId,
            nameCode: "",
            date: inv.date,
            client: inv.client,
            gstin: inv.gstin,
            style: inv.style,
            qty: inv.qty,
            cloth: "Finished Lot",
            colour: "-",
            stage: "Tax Invoice Raised",
            slip: null,
            alloc: null,
            fg,
            inv,
            invIndex: idx
          });
        }
      });

      const filtered = records.filter(r => {
        if (trackingFilterType === "SLIP" && !r.slip) return false;
        if (trackingFilterType === "INV" && !r.inv) return false;
        if (!q) return true;

        const haystack = [
          r.soId,
          r.nameCode,
          r.client,
          r.gstin,
          r.style,
          r.cloth,
          r.colour,
          r.stage,
          r.slip ? r.slip.slipId : "",
          r.alloc ? `${r.alloc.allocId} ${r.alloc.tailor} ${r.alloc.unit}` : "",
          r.fg ? r.fg.fgId : "",
          r.inv ? `${r.inv.invNo} ${r.inv.transport}` : ""
        ].join(" ").toLowerCase();

        return haystack.includes(q);
      });

      if (summary) {
        summary.textContent = q
          ? `Found ${filtered.length} matching record(s) for "${trackingQuery}"`
          : `Showing ${filtered.length} end-to-end order, slip & invoice records`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
            <div class="text-base font-bold text-slate-800">No matching Sale Order, Cutting Slip, Invoice, or Company found</div>
            <p class="text-xs text-slate-500">Try searching by Order ID (e.g. <code>3496</code> or <code>2716</code>), Slip ID (<code>CS-2716</code>), Invoice (<code>0415</code>), or Hospital Name (<code>Yashoda</code>, <code>KIMS</code>, <code>Care</code>).</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(r => {
        const s1Done = true;
        const s2Done = Boolean(r.slip);
        const s3Done = Boolean(r.alloc);
        const s4Done = Boolean(r.fg);
        const s5Done = Boolean(r.inv);

        const stepBadge = (done, label, detail) => `
          <div class="p-3 rounded-xl border ${done ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-slate-50/70 opacity-70'}">
            <div class="flex items-center justify-between text-[11px] font-extrabold ${done ? 'text-emerald-700' : 'text-slate-400'}">
              <span>${label}</span>
              <span>${done ? '✓' : 'Pending'}</span>
            </div>
            <div class="text-xs font-bold text-slate-800 mt-1 truncate">${detail}</div>
          </div>
        `;

        return `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-extrabold">${r.soId}</span>
                  ${r.slip ? `<span class="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">Slip: ${r.slip.slipId}</span>` : ''}
                  ${r.inv ? `<span class="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">Invoice: ${r.inv.invNo}</span>` : ''}
                  <span class="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-bold">${r.stage}</span>
                </div>
                <h3 class="text-base font-extrabold text-slate-900 mt-1.5">${r.client} <span class="text-xs font-mono font-normal text-slate-500">(${r.gstin})</span></h3>
                <p class="text-xs text-slate-600 mt-0.5"><strong>${r.style}</strong> • ${r.qty} Pairs/Pcs • Cloth: ${r.cloth} (${r.colour}) • Date: ${r.date}</p>
              </div>

              <div class="flex flex-wrap gap-2">
                <button onclick="openSaleOrderPrint('${r.soId}')" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition">
                  Print SO
                </button>
                ${r.slip ? `
                  <button onclick="openCuttingSlipPreview('${r.slip.slipId}')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition">
                    Print Cutting Slip
                  </button>
                ` : `
                  <button onclick="generateCuttingSlipFromSo('${r.soId}')" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
                    Generate Cutting Slip →
                  </button>
                `}
                ${r.inv ? `
                  <button onclick="openTaxInvoicePrint(${r.invIndex})" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
                    Print Tax Invoice
                  </button>
                ` : ''}
              </div>
            </div>

            <!-- 5-Stage Visual Progress Strip -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              ${stepBadge(s1Done, "1. Sale Order", `${r.soId} (${r.qty} pcs)`)}
              ${stepBadge(s2Done, "2. Cutting Slip", r.slip ? `${r.slip.slipId} • ${r.slip.metersIssued}m` : "Not generated yet")}
              ${stepBadge(s3Done, "3. Tailor & Unit", r.alloc ? `${r.alloc.tailor.split(' (')[0]} (${r.alloc.stitchedQty}/${r.alloc.totalQty})` : "Awaiting allocation")}
              ${stepBadge(s4Done, "4. Finished Goods", r.fg ? `${r.fg.fgId} • ${r.fg.passedQty} Passed (${r.fg.cartons} Ctn)` : "In production")}
              ${stepBadge(s5Done, "5. Tax Invoice", r.inv ? `${r.inv.invNo} • ${formatINR(r.inv.grandTotal)}` : "Not billed yet")}
            </div>
          </div>
        `;
      }).join("");
    }

    function formatSizeRatio(sizes) {
      return Object.entries(sizes || {})
        .filter(([, qty]) => qty > 0)
        .map(([sz, qty]) => `${sz}/${qty}`)
        .join("+");
    }

    // =========================================================================
    // RENDER DASHBOARD OVERVIEW
    // =========================================================================
    function renderDashboardOverview() {
      const totalSoValue = state.saleOrders.reduce((s, o) => s + (o.totalQty * o.rate), 0);
      const totalSoPairs = state.saleOrders.reduce((s, o) => s + o.totalQty, 0);
      document.getElementById("dash-kpi-so-val").textContent = formatINR(totalSoValue);
      document.getElementById("dash-kpi-so-sub").textContent = `${state.saleOrders.length} active orders • ${totalSoPairs.toLocaleString("en-IN")} pairs/pcs`;

      const wipPcs = state.allocations.reduce((s, a) => s + a.totalQty, 0);
      const wipWages = state.allocations.reduce((s, a) => s + (a.stitchedQty * a.pieceRate), 0);
      document.getElementById("dash-kpi-wip-pcs").textContent = `${wipPcs.toLocaleString("en-IN")} pcs`;
      document.getElementById("dash-kpi-wip-wages").textContent = `Accrued Tailor Wages: ${formatINR(wipWages)}`;

      const fgPcs = state.finishedGoods.reduce((s, f) => s + f.passedQty, 0);
      const fgCartons = state.finishedGoods.reduce((s, f) => s + f.cartons, 0);
      document.getElementById("dash-kpi-fg-pcs").textContent = `${fgPcs.toLocaleString("en-IN")} pcs`;
      document.getElementById("dash-kpi-fg-cartons").textContent = `${fgCartons} packed cartons ready to bill`;

      const invVal = state.invoices.reduce((s, i) => s + i.grandTotal, 0);
      document.getElementById("dash-kpi-inv-val").textContent = formatINR(invVal);
      document.getElementById("dash-kpi-inv-sub").textContent = `${state.invoices.length} GST Tax Invoices issued`;

      const pipelineStages = [
        { step: "sale-orders", title: "1. Sale Orders", count: state.saleOrders.length, unit: "Orders Booked", tone: "border-indigo-200 bg-indigo-50/40 text-indigo-700" },
        { step: "cutting-slips", title: "2. Cutting Slips", count: state.cuttingSlips.length, unit: "Slips Ready", tone: "border-amber-200 bg-amber-50/40 text-amber-800" },
        { step: "allocation", title: "3. Tailor & Unit", count: state.allocations.length, unit: "Floor Runs", tone: "border-sky-200 bg-sky-50/40 text-sky-800" },
        { step: "receiving-fg", title: "4. Receive FG", count: fgPcs, unit: "Good Pcs in Store", tone: "border-emerald-200 bg-emerald-50/40 text-emerald-800" },
        { step: "tax-invoice", title: "5. Tax Invoice", count: state.invoices.length, unit: "GST Bills Raised", tone: "border-slate-300 bg-slate-100/60 text-slate-900" }
      ];

      document.getElementById("dash-pipeline-grid").innerHTML = pipelineStages.map(st => `
        <button onclick="switchStep('${st.step}')" class="text-left p-4 rounded-xl border ${st.tone} hover:shadow-xs transition">
          <div class="text-xs font-extrabold">${st.title}</div>
          <div class="text-2xl font-extrabold mt-1.5">${st.count}</div>
          <div class="text-[11px] font-medium opacity-80 mt-0.5">${st.unit} →</div>
        </button>
      `).join("");

      document.getElementById("dash-orders-tbody").innerHTML = state.saleOrders.map(so => {
        const hasSlip = state.cuttingSlips.find(c => c.soId === so.id);
        return `
          <tr class="hover:bg-slate-50">
            <td class="py-3 px-2">
              <div class="font-bold text-slate-900">${so.id}</div>
              <div class="text-[11px] text-slate-500">${so.client}</div>
            </td>
            <td class="py-3 px-2">
              <div class="font-semibold text-slate-800">${so.style}</div>
              <div class="text-[11px] text-slate-500">${so.totalQty} Pairs • ${so.cloth}</div>
            </td>
            <td class="py-3 px-2">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">${so.stage}</span>
            </td>
            <td class="py-3 px-2 text-right">
              ${hasSlip ? `
                <button onclick="openCuttingSlipPreview('${hasSlip.slipId}')" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-[11px] font-bold transition">
                  Print Cutting Slip
                </button>
              ` : `
                <button onclick="generateCuttingSlipFromSo('${so.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition">
                  Generate Slip →
                </button>
              `}
            </td>
          </tr>
        `;
      }).join("");

      document.getElementById("dash-tailor-list").innerHTML = state.allocations.map(al => {
        const pct = Math.min(100, Math.round((al.stitchedQty / al.totalQty) * 100));
        return `
          <div class="p-3 rounded-xl border border-slate-100 bg-slate-50">
            <div class="flex justify-between text-xs font-bold text-slate-800">
              <span>${al.tailor}</span>
              <span>${al.stitchedQty}/${al.totalQty} pcs (${pct}%)</span>
            </div>
            <div class="text-[11px] text-slate-500 mb-1.5">${al.unit} • ${al.slipId}</div>
            <div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
              <div class="h-full bg-indigo-600 rounded-full" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join("");

      document.getElementById("dash-fabric-list").innerHTML = state.fabrics.map(f => `
        <div class="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-100">
          <span class="font-semibold text-slate-800">${f.name}</span>
          <span class="font-extrabold ${f.stock < 400 ? 'text-rose-600' : 'text-emerald-700'}">${f.stock} m</span>
        </div>
      `).join("");
    }

    // =========================================================================
    // RENDER STEP 1: SALE ORDERS
    // =========================================================================

    function escapeSoStatusText(value) {
      return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[ch]));
    }

    function openSaleOrderItemStatus(soId) {
      const so = state.saleOrders.find(x => x.id === soId);
      if (!so) {
        showToast("Sale Order not found.", "warning");
        return;
      }

      const items = Array.isArray(so.items) && so.items.length
        ? so.items
        : [{ style: so.style || "Sale Order Item", cloth: so.cloth || "", colour: so.colour || "",
             qty: Number(so.totalQty) || 0, rate: Number(so.rate) || 0 }];

      const allocations = (state.allocations || []).filter(a => a.soId === so.id);
      const finished = (state.finishedGoods || []).filter(f => f.soId === so.id);
      const orderFgPassed = finished.reduce((sum, f) => sum + (Number(f.passedQty) || 0), 0);
      const orderStitched = allocations.reduce((sum, a) => sum + (Number(a.stitchedQty) || 0), 0);
      const orderAllocated = allocations.reduce((sum, a) => sum + (Number(a.totalQty) || 0), 0);
      const orderQty = Number(so.totalQty) || items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
      const orderPending = Math.max(0, orderQty - orderFgPassed);

      const slip = (state.cuttingSlips || []).find(c => c.soId === so.id);
      const currentStage = so.stage || (slip ? slip.status : "New Sale Order");
      const units = [...new Set(allocations.map(a => a.unit).filter(Boolean))];
      const tailors = [...new Set(allocations.map(a => a.tailor).filter(Boolean))];

      const title = document.getElementById("so-item-status-title");
      const subtitle = document.getElementById("so-item-status-subtitle");
      const summary = document.getElementById("so-item-status-summary");
      const tbody = document.getElementById("so-item-status-tbody");
      const note = document.getElementById("so-item-status-note");

      title.textContent = `Item-wise Pending — ${so.id}`;
      subtitle.textContent = `${so.client || ""} • ${so.date || ""} • ${currentStage}`;

      const kpis = [
        ["Order Qty", orderQty],
        ["FG Passed", orderFgPassed],
        ["Pending Qty", orderPending],
        ["Stitched WIP", Math.max(0, orderStitched - orderFgPassed)]
      ];
      summary.innerHTML = kpis.map(([label, value]) => `
        <div class="bg-white border border-slate-200 rounded-xl p-3">
          <div class="text-[10px] uppercase font-bold text-slate-500">${label}</div>
          <div class="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">${Number(value).toLocaleString("en-IN")} <span class="text-[10px] font-semibold text-slate-400">pcs</span></div>
        </div>`).join("");

      tbody.innerHTML = items.map((item, index) => {
        const itemQty = Number(item.qty) || Object.values(item.sizes || {}).reduce((s, q) => s + (Number(q) || 0), 0);
        // FG records are item-attributed only when their stored style matches the item style.
        const matchedFg = finished.filter(f => String(f.style || "").trim().toLowerCase() === String(item.style || "").trim().toLowerCase());
        const itemFg = matchedFg.reduce((s, f) => s + (Number(f.passedQty) || 0), 0);
        const singleItemFallback = items.length === 1 && matchedFg.length === 0;
        const doneQty = Math.min(itemQty, singleItemFallback ? orderFgPassed : itemFg);
        const pendingQty = Math.max(0, itemQty - doneQty);
        const itemStatus = pendingQty === 0 ? "Completed" : (slip ? currentStage : "Awaiting Cutting Slip");
        const statusClass = pendingQty === 0 ? "text-emerald-700 bg-emerald-50" : "text-amber-800 bg-amber-50";
        const itemText = [item.cloth, item.colour].filter(Boolean).join(" • ");
        return `
          <tr>
            <td class="p-3">
              <div class="font-bold text-slate-900">${index + 1}. ${escapeSoStatusText(item.style || "Item")}</div>
              <div class="text-[10px] text-slate-500">${escapeSoStatusText(itemText)}</div>
            </td>
            <td class="p-3 text-right font-bold">${itemQty.toLocaleString("en-IN")}</td>
            <td class="p-3 text-right font-bold text-emerald-700">${doneQty.toLocaleString("en-IN")}</td>
            <td class="p-3 text-right font-extrabold ${pendingQty ? "text-rose-700" : "text-emerald-700"}">${pendingQty.toLocaleString("en-IN")}</td>
            <td class="p-3"><span class="inline-flex px-2 py-1 rounded-full text-[10px] font-bold ${statusClass}">${escapeSoStatusText(itemStatus)}</span></td>
            <td class="p-3">
              <div class="font-semibold text-slate-800">${escapeSoStatusText(tailors.join(", ") || "Not allocated")}</div>
              <div class="text-[10px] text-slate-500">${escapeSoStatusText(units.join(", ") || "Unit not assigned")}</div>
            </td>
          </tr>`;
      }).join("");

      const allItemsHaveItemWiseFg = items.every(item =>
        finished.some(f => String(f.style || "").trim().toLowerCase() === String(item.style || "").trim().toLowerCase())
      );
      note.textContent = items.length > 1 && finished.length && !allItemsHaveItemWiseFg
        ? "Note: Existing Finished Goods receipts are stored against the whole Sale Order, not individual item lines. Item-wise FG Passed/Pending is shown only where the Finished Goods style matches the item. To get exact item-wise progress for every line, the FG receiving and tailor allocation forms must also capture the selected item."
        : `Cutting slip: ${slip ? slip.slipId + " (" + (slip.status || "Generated") + ")" : "Not generated"} • Allocated: ${orderAllocated} pcs • Stitched logged: ${orderStitched} pcs. Allocation and stitched quantities are currently tracked at Sale Order level.`;

      const modal = document.getElementById("so-item-status-modal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }

    function renderSaleOrders() {
      const tbody = document.getElementById("sale-orders-tbody");
      tbody.innerHTML = state.saleOrders.map(so => {
        const hasSlip = state.cuttingSlips.some(cs => cs.soId === so.id);
        const ratio = formatSizeRatio(so.sizes);
        return `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-3.5 px-4">
              <div class="font-bold text-slate-900 text-xs">${so.id}</div>
              <div class="text-[11px] text-slate-500">NAME: ${so.nameCode} • ${so.date}</div>
            </td>
            <td class="py-3.5 px-4">
              <div class="font-semibold text-slate-800 text-xs">${so.client}</div>
              <div class="text-[11px] font-mono text-slate-500">${so.gstin}</div>
            </td>
            <td class="py-3.5 px-4">
              <div class="font-bold text-slate-900 text-xs">${so.style} (${so.gender})</div>
              <div class="text-[11px] text-slate-500">Cloth: ${so.cloth} • Colour: ${so.colour}</div>
            </td>
            <td class="py-3.5 px-4 text-xs">
              <div class="font-extrabold text-indigo-700">${so.totalQty} Pairs/Pcs</div>
              <div class="text-[11px] text-slate-500">SIZE: ${ratio}</div>
            </td>
            <td class="py-3.5 px-4 text-xs font-extrabold text-slate-900">${formatINR(so.totalQty * so.rate)}</td>
            <td class="py-3.5 px-4">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">${so.stage}</span>
            </td>
            <td class="py-3.5 px-4 text-right">
              <div class="inline-flex flex-wrap justify-end gap-1.5">
                <button onclick="openSaleOrderItemStatus('${so.id}')" class="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition">
                  Item-wise Pending
                </button>
                <button onclick="openSaleOrderPrint('${so.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
                  Print SO
                </button>
                ${!hasSlip ? `
                  <button onclick="generateCuttingSlipFromSo('${so.id}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
                    Generate Cutting Slip →
                  </button>
                ` : `
                  <button onclick="switchStep('cutting-slips')" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                    View Cutting Slip →
                  </button>
                `}
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }

    // =========================================================================
    // PRINT SALE ORDER / ESTIMATE IN EXACT ST TRADERS ANNEXE CHEAP JACK FORMAT
    // =========================================================================
    function openSaleOrderPrint(soId) {
      const so = state.saleOrders.find(x => x.id === soId);
      if (!so) return;

      const lineItems = (Array.isArray(so.items) && so.items.length > 0)
        ? so.items
        : [{
            style: so.style,
            gender: so.gender,
            cloth: so.cloth,
            colour: so.colour,
            collar: so.collar,
            pattern: so.pattern,
            sizes: so.sizes,
            qty: so.totalQty,
            rate: so.rate,
            taxable: so.totalQty * so.rate
          }];

      const taxableAmt = lineItems.reduce((sum, it) => sum + (Number(it.taxable) || (Number(it.qty) * Number(it.rate))), 0);
      const totalQtySum = lineItems.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
      const gstPct = Number(so.gstPct) || 5;
      const isIntra = (so.gstin || "36").startsWith("36");
      const halfTax = (taxableAmt * (gstPct / 100)) / 2;
      const totalTax = taxableAmt * (gstPct / 100);
      const afterTaxTotal = taxableAmt + totalTax;

      const dispDate = (so.date || "").split("-").reverse().join("/");
      const custAddress = so.address || "1-5-24, Kubera Complex, Sri Krishna Colony, Musheerabad, Hyderabad 500020";
      const shipClient = so.shipClient || so.client;
      const shipAddress = so.shipAddress || custAddress;
      const shipPhone = so.shipPhone || so.phone || "";
      const orderRef = so.orderRef || `ORD-${so.nameCode || "11017"}`;
      const amountWords = numberToIndianWords(afterTaxTotal);

      const minBodyHeight = Math.max(80, 295 - (lineItems.length - 1) * 34);
      const rowsHtml = lineItems.map((it, idx) => {
        const ratio = formatSizeRatio(it.sizes);
        const sizeSummary = ratio ? `SIZE: ${ratio}` : "Size";
        const rowTaxable = Number(it.taxable) || (Number(it.qty) * Number(it.rate));
        const isLast = idx === lineItems.length - 1;
        return `
          <tr class="align-top ${!isLast ? 'border-b border-black/30' : ''}">
            <td class="py-2 px-1 text-center border-r border-black ${isLast ? `h-[${minBodyHeight}px]` : ''}">${idx + 1}</td>
            <td class="py-2 px-2 border-r border-black">
              <div contenteditable="true" class="font-semibold uppercase outline-none focus:bg-yellow-50">${it.style}</div>
              <div contenteditable="true" class="text-[10px] text-slate-700 mt-0.5 outline-none focus:bg-yellow-50">${it.cloth || ''} • Colour: ${it.colour || ''} • Collar: ${it.collar || ''}</div>
            </td>
            <td class="py-2 px-2 border-r border-black">
              <div contenteditable="true" class="outline-none focus:bg-yellow-50">${it.pattern || "-"}</div>
            </td>
            <td class="py-2 px-1.5 border-r border-black font-bold text-center">
              <div contenteditable="true" class="outline-none focus:bg-yellow-50">${sizeSummary}</div>
            </td>
            <td class="py-2 px-2 text-right border-r border-black font-extrabold">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${formatPlain2(it.qty)}</span>
            </td>
            <td class="py-2 px-2 text-right border-r border-black">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${formatPlain2(it.rate)}</span>
            </td>
            <td class="py-2 px-2 text-right font-semibold">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${formatPlain2(rowTaxable)}</span>
            </td>
          </tr>
        `;
      }).join("");

      document.getElementById("cutting-slip-toolbar").classList.add("hidden");
      document.getElementById("print-modal-title").textContent = `Sale Order / Estimate — ${so.id}`;

      document.getElementById("print-area").innerHTML = `
        <div class="so-a4-sheet border border-black bg-white text-black font-sans text-[11px] leading-snug select-text">
          <div>
            <!-- Top Right ORIGINAL + Main Company Header -->
            <div class="px-3 pt-1.5 pb-2 border-b border-black relative">
              <div class="text-right text-[10px] font-semibold tracking-wide">ORIGINAL</div>
              <div class="text-center -mt-1">
                <h1 class="text-[20px] font-extrabold tracking-wide uppercase">ST TRADERS ANNEXE CHEAP JACK</h1>
                <p class="text-[10.5px] font-medium">10-5-348/A, Tukaram Gate, Buddha Nagar, Lalaguda gate,, Secundrabad, 500017, Ph</p>
                <p class="text-[10.5px] font-medium">No:9347203651,, GST No: 36AAIPF1095L1ZJ</p>
                <p class="text-[10.5px] font-medium">sttradersannexecheapjack@gmail.com</p>
                <div class="text-[15px] font-extrabold uppercase tracking-wide mt-0.5">SALE ORDER/ESTIMATE</div>
              </div>
            </div>

            <!-- SO No. | Order Ref | SO Date Row -->
            <div class="grid grid-cols-12 px-2.5 py-1 border-b border-black text-[11px] items-center">
              <div class="col-span-4"><span class="font-bold">SO No. :</span> <span contenteditable="true" class="font-extrabold outline-none focus:bg-yellow-50">${so.id}</span></div>
              <div class="col-span-4 text-center"><span contenteditable="true" class="font-extrabold uppercase outline-none focus:bg-yellow-50">${orderRef}</span></div>
              <div class="col-span-4 text-right"><span class="font-bold">SO Date :</span> <span contenteditable="true" class="font-extrabold outline-none focus:bg-yellow-50">${dispDate}</span></div>
            </div>

            <!-- Customer Details & Shipping Address Split Box -->
            <div class="grid grid-cols-12 border-b border-black text-[11px]">
              <div class="col-span-6 border-r border-black">
                <div class="px-2.5 py-0.5 border-b border-black font-bold">Customer Details :</div>
                <div class="p-2.5 space-y-1 min-h-[104px]">
                  <div contenteditable="true" class="font-semibold outline-none focus:bg-yellow-50">${so.client}</div>
                  <div contenteditable="true" class="whitespace-pre-line outline-none focus:bg-yellow-50">${custAddress}</div>
                  <div class="pt-1"><span class="font-semibold">GST No :</span> <span contenteditable="true" class="font-bold uppercase outline-none focus:bg-yellow-50">${so.gstin}</span></div>
                  <div><span class="font-semibold">Phone :</span> <span contenteditable="true" class="outline-none focus:bg-yellow-50">${so.phone || ""}</span></div>
                </div>
              </div>
              <div class="col-span-6">
                <div class="px-2.5 py-0.5 border-b border-black font-bold">Shipping Address</div>
                <div class="p-2.5 space-y-1 min-h-[104px]">
                  <div contenteditable="true" class="font-semibold outline-none focus:bg-yellow-50">${shipClient}</div>
                  <div contenteditable="true" class="whitespace-pre-line outline-none focus:bg-yellow-50">${shipAddress}</div>
                  <div class="pt-1"><span class="font-semibold">Phone :</span> <span contenteditable="true" class="outline-none focus:bg-yellow-50">${shipPhone}</span></div>
                </div>
              </div>
            </div>

            <!-- Item Line Grid: sno | Description | Name | Code | QTY | Rate | Taxable Amt -->
            <table class="w-full border-collapse border-b border-black text-[11px]">
              <thead>
                <tr class="border-b border-black text-center font-bold">
                  <th class="w-[34px] py-1 px-1 border-r border-black leading-tight">sn<br>o</th>
                  <th class="py-1 px-2 border-r border-black">Description</th>
                  <th class="w-[26%] py-1 px-2 border-r border-black">Name</th>
                  <th class="w-[62px] py-1 px-1 border-r border-black">Code</th>
                  <th class="w-[74px] py-1 px-2 border-r border-black">QTY</th>
                  <th class="w-[74px] py-1 px-2 border-r border-black">Rate</th>
                  <th class="w-[96px] py-1 px-2">Taxable Amt</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>

            <!-- Total Qty Bar -->
            <div class="py-1 px-3 border-b border-black text-center font-bold text-[11.5px]">
              Total Qty : <span class="ml-3 font-extrabold">${totalQtySum}</span>
            </div>

            <!-- Remarks, Words, Terms & Tax Totals Box -->
            <div class="grid grid-cols-12 border-b border-black text-[10.5px]">
              <div class="col-span-8 border-r border-black flex flex-col justify-between">
                <div class="px-2.5 py-1.5 border-b border-black">
                  <span class="font-bold">Remarks :</span> <span contenteditable="true" class="outline-none focus:bg-yellow-50">${so.remarks || ""}</span>
                </div>
                <div class="px-2.5 py-1.5 border-b border-black">
                  <div class="font-semibold">Invoice Value (In Words)</div>
                  <div contenteditable="true" class="font-bold mt-0.5 outline-none focus:bg-yellow-50">${amountWords}</div>
                </div>
                <div class="px-2.5 py-1.5 space-y-0.5">
                  <div class="font-bold">Terms and Conditions :</div>
                  <div>1. 100 % Advance , Delivery Of Goods Within 8 days</div>
                  <div>2. Goods once sold can not be returned back or exchanged.</div>
                  <div>3. Our responsiblities ceases as soon as goods leave our premses.</div>
                  <div>4. Subject to 36-Telangana Jurisdiction</div>
                </div>
              </div>

              <div class="col-span-4 flex flex-col justify-between">
                <div class="p-2.5 space-y-1.5">
                  <div class="flex justify-between items-start gap-1">
                    <span class="font-semibold leading-tight">Total Amount Before<br>Tax</span>
                    <span class="font-extrabold">${formatPlain2(taxableAmt)}</span>
                  </div>
                  ${isIntra ? `
                    <div class="flex justify-between items-center pt-1">
                      <span class="font-semibold">Tax Amount : CGST</span>
                      <span class="font-extrabold">${formatPlain2(halfTax)}</span>
                    </div>
                    <div class="flex justify-between items-center pt-1">
                      <span class="font-semibold">Tax Amount : SGST</span>
                      <span class="font-extrabold">${formatPlain2(halfTax)}</span>
                    </div>
                  ` : `
                    <div class="flex justify-between items-center pt-1">
                      <span class="font-semibold">Tax Amount : IGST</span>
                      <span class="font-extrabold">${formatPlain2(totalTax)}</span>
                    </div>
                  `}
                </div>
                <div class="px-2.5 py-2 border-t border-black flex justify-between items-center bg-slate-50">
                  <span class="font-bold">Total Amount After Tax</span>
                  <span class="font-extrabold text-[12px]">${formatPlain2(afterTaxTotal)}</span>
                </div>
              </div>
            </div>

            <!-- Bank Details & Authorised Signatory Footer -->
            <div class="grid grid-cols-12 px-2.5 py-2 text-[10.5px] items-end">
              <div class="col-span-6 space-y-0.5">
                <div><span class="font-semibold">Our Bankers:</span> <span class="font-bold">BANK OF BARODA</span></div>
                <div><span class="font-semibold">A/C No. :</span> <span class="font-bold">71700200000140</span></div>
                <div><span class="font-semibold">IFSC CODE:</span> <span class="font-bold">BARBODBSECE</span></div>
                <div><span class="font-semibold">Branch :</span> <span class="font-bold">East Marredpally</span></div>
              </div>
              <div class="col-span-6 text-right flex flex-col justify-between h-full space-y-8">
                <div class="font-bold">For, ST TRADERS ANNEXE CHEAP JACK</div>
                <div class="font-semibold">Authorised Signatory</div>
              </div>
            </div>
          </div>
          <div class="text-center text-[10px] py-1 border-t border-black/20">Page 1 of 1</div>
        </div>
      `;

      currentPrintableText = `ST TRADERS ANNEXE CHEAP JACK — SALE ORDER/ESTIMATE | SO No.: ${so.id} | SO Date: ${dispDate} | Customer: ${so.client} (GST: ${so.gstin}) | Items: ${lineItems.map(i => `${i.style} (${i.qty} @ ₹${i.rate})`).join(", ")} | Taxable Amt: ${formatPlain2(taxableAmt)} | Total After Tax: ${formatPlain2(afterTaxTotal)} (${amountWords})`;

      document.getElementById("print-preview-modal").classList.remove("hidden");
      document.getElementById("print-preview-modal").classList.add("flex");
    }

    function openNewSaleOrderModal() {
      if (!hasRight("saleOrders")) {
        showToast("Access Denied: Your role does not have Sale Order creation rights.", "warning");
        return;
      }
      const num = 3496 + state.saleOrders.length + 1;
      document.getElementById("so-id").value = `SOD-H/26-27/${num}`;
      document.getElementById("so-date").value = new Date().toISOString().split("T")[0];
      toggleInlineSoCreator("none");
      populateSaleOrderPresets();

      soDraftItems = [createDefaultSoLineItem(state.masterProducts[0] || null)];
      activeSoItemIndex = 0;

      if (state.masterClients.length > 0) {
        document.getElementById("so-client-preset").value = "0";
        applyClientPreset("0");
      }
      if (state.masterProducts.length > 0) {
        document.getElementById("so-product-preset").value = "0";
      }
      renderSoDraftItemsTable();
      document.getElementById("new-so-modal").classList.remove("hidden");
      document.getElementById("new-so-modal").classList.add("flex");
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.add("hidden");
      el.classList.remove("flex");
      if (id === "print-preview-modal") {
        document.getElementById("cutting-slip-toolbar").classList.add("hidden");
      }
    }

    function updateSoTotal() {
      return recalcSoDocumentTotals();
    }

    function createSaleOrder(e) {
      e.preventDefault();
      const totalQty = recalcSoDocumentTotals();
      if (totalQty <= 0) {
        showToast("Enter at least 1 pair/pc across the item rows.", "warning");
        return;
      }

      const normalizedItems = soDraftItems.map(item => {
        const qty = Object.values(item.sizes || {}).reduce((a, b) => a + (Number(b) || 0), 0);
        return {
          style: (item.style || "GARMENT ITEM").trim().toUpperCase(),
          gender: item.gender || "UNISEX",
          cloth: (item.cloth || "Alaskar").trim(),
          colour: (item.colour || "White").trim(),
          collar: (item.collar || "Standard Collar").trim(),
          pattern: (item.pattern || "").trim(),
          bottomPattern: item.bottomPattern || "Nada Phyajam",
          embrDesign: item.embrDesign || "LOGO on CHEST",
          sizes: { ...item.sizes },
          qty,
          rate: Number(item.rate) || 0,
          taxable: qty * (Number(item.rate) || 0)
        };
      }).filter(x => x.qty > 0);

      const primary = normalizedItems[0];
      const mergedSizes = { "34": 0, "36": 0, "38": 0, "40": 0, "42": 0, "44": 0 };
      let totalTaxable = 0;
      normalizedItems.forEach(it => {
        totalTaxable += it.taxable;
        ["34", "36", "38", "40", "42", "44"].forEach(sz => {
          mergedSizes[sz] += Number(it.sizes[sz]) || 0;
        });
      });
      const weightedRate = totalQty > 0 ? (totalTaxable / totalQty) : primary.rate;
      const summaryStyle = normalizedItems.length > 1
        ? `${primary.style} (+${normalizedItems.length - 1} more item${normalizedItems.length > 2 ? 's' : ''})`
        : primary.style;

      const so = {
        id: document.getElementById("so-id").value.trim(),
        orderRef: (document.getElementById("so-order-ref") ? document.getElementById("so-order-ref").value.trim() : ""),
        nameCode: String(1077 + state.saleOrders.length),
        date: document.getElementById("so-date").value,
        client: document.getElementById("so-client").value.trim(),
        address: (document.getElementById("so-address") ? document.getElementById("so-address").value.trim() : "Hyderabad, Telangana"),
        shipClient: (document.getElementById("so-ship-client") ? document.getElementById("so-ship-client").value.trim() : ""),
        shipAddress: (document.getElementById("so-ship-address") ? document.getElementById("so-ship-address").value.trim() : ""),
        shipPhone: (document.getElementById("so-ship-phone") ? document.getElementById("so-ship-phone").value.trim() : ""),
        phone: (document.getElementById("so-phone") ? document.getElementById("so-phone").value.trim() : ""),
        gstin: document.getElementById("so-gstin").value.trim().toUpperCase(),
        gender: primary.gender,
        style: summaryStyle,
        items: normalizedItems,
        sizes: mergedSizes,
        totalQty,
        rate: weightedRate,
        gstPct: parseFloat(document.getElementById("so-gst-pct")?.value) || 5,
        remarks: (document.getElementById("so-remarks") ? document.getElementById("so-remarks").value.trim() : ""),
        cloth: primary.cloth,
        colour: primary.colour,
        collar: primary.collar,
        pattern: primary.pattern,
        bottomPattern: primary.bottomPattern,
        piping: "Standard Piping",
        embrDesign: primary.embrDesign,
        poCode: "STTNP-06",
        hospt: "S T Traders Cheap Jack Musheerabad",
        stage: "New Sale Order"
      };
      if (so.id.toUpperCase().startsWith("QTN-")) {
        if (!Array.isArray(state.quotations)) state.quotations = [];
        state.quotations.unshift({
          ...so,
          validUntil: new Date(Date.now() + 15 * 86400000).toISOString().split("T")[0],
          status: "Open Quotation"
        });
        saveFlowState();
        closeModal("new-so-modal");
        switchStep("quotations");
        showToast(`Quotation ${so.id} saved (${normalizedItems.length} item row(s), ${totalQty} pcs).`, "success");
        openQuotationPrint(so.id);
        return;
      }
      state.saleOrders.unshift(so);
      // Auto-learn new GSTIN -> Firm Name mapping in Master Clients if not already saved
      if (so.gstin && so.client && !so.client.startsWith("M/s Registered")) {
        const existsCli = state.masterClients.some(c => (c.gstin || "").trim().toUpperCase() === so.gstin);
        if (!existsCli) {
          state.masterClients.unshift({
            id: `CLI-${String(state.masterClients.length + 1).padStart(2, "0")}`,
            code: so.nameCode,
            name: so.client,
            gstin: so.gstin,
            category: "Hospital & Healthcare",
            contact: so.phone ? `Contact • ${so.phone}` : "Purchase Dept",
            city: so.address || "Hyderabad, Telangana",
            phone: so.phone || ""
          });
        }
      }
      saveFlowState();
      closeModal("new-so-modal");
      switchStep("sale-orders");
      showToast(`Sale Order ${so.id} booked (${normalizedItems.length} item row(s), ${totalQty} pcs).`, "success");
      openSaleOrderPrint(so.id);
    }

    function generateCuttingSlipFromSo(soId) {
      const so = state.saleOrders.find(x => x.id === soId);
      if (!so) return;
      const slipId = `CS-${so.id.split("/").pop()}`;
      const meters = Math.ceil(so.totalQty * 2.25);
      state.cuttingSlips.unshift({
        slipId,
        soId: so.id,
        metersIssued: meters,
        fabricReleased: false,
        status: "Ready for Tailor Allocation"
      });
      so.stage = "Cutting Slip Generated";
      saveFlowState();
      switchStep("cutting-slips");
      showToast(`Cutting Slip ${slipId} generated for ${so.id}.`, "success");
    }

    // =========================================================================
    // RENDER STEP 2: CUTTING SLIPS (EXACT TWO-COLUMN SLIP + GARMENT PREVIEW)
    // =========================================================================
    function renderCuttingSlips() {
      const tbody = document.getElementById("cutting-slips-tbody");
      tbody.innerHTML = state.cuttingSlips.map(cs => {
        const so = state.saleOrders.find(x => x.id === cs.soId) || {};
        const ratio = formatSizeRatio(so.sizes);
        return `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-3.5 px-4">
              <div class="font-extrabold text-slate-900 text-xs">${cs.slipId}</div>
              <div class="text-[11px] text-indigo-700 font-semibold">SNo: ${cs.soId}</div>
            </td>
            <td class="py-3.5 px-4">
              <div class="font-bold text-slate-900 text-xs">${so.style || ''} (${so.gender || ''})</div>
              <div class="text-[11px] text-slate-500">Collar: ${so.collar || ''} • ${so.pattern || ''}</div>
            </td>
            <td class="py-3.5 px-4 text-xs">
              <div class="font-bold text-slate-800">${so.cloth || ''} (${so.colour || ''})</div>
              <div class="text-[11px] text-slate-500">Req: <strong>${cs.metersIssued} m</strong> ${cs.fabricReleased ? '(Fabric Deducted ✓)' : ''}</div>
            </td>
            <td class="py-3.5 px-4 text-xs">
              <div class="font-bold text-slate-900">${so.totalQty || 0} Pairs</div>
              <div class="text-[11px] text-slate-500">SIZE: ${ratio}</div>
            </td>
            <td class="py-3.5 px-4">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">${cs.status}</span>
            </td>
            <td class="py-3.5 px-4 text-right">
              <div class="flex flex-wrap justify-end gap-1.5">
                <button onclick="openCuttingSlipPreview('${cs.slipId}')" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
                  Print Cutting Slip + Photo
                </button>
                ${!cs.fabricReleased ? `
                  <button onclick="issueFabricForSlip('${cs.slipId}')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold">
                    Issue ${cs.metersIssued}m Cloth
                  </button>
                ` : ''}
                <button onclick="goToAllocateSlip('${cs.slipId}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
                  Allocate to Tailor →
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join("");

      document.getElementById("fabric-mini-grid").innerHTML = state.fabrics.map(f => `
        <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <div class="text-xs font-bold text-slate-800">${f.name}</div>
            <div class="text-[11px] text-slate-500">Rate: ₹${f.rate}/m</div>
          </div>
          <span class="text-sm font-extrabold ${f.stock < 400 ? 'text-rose-600' : 'text-emerald-700'}">${f.stock} m</span>
        </div>
      `).join("");
    }

    function issueFabricForSlip(slipId) {
      const cs = state.cuttingSlips.find(x => x.slipId === slipId);
      if (!cs || cs.fabricReleased) return;
      const so = state.saleOrders.find(x => x.id === cs.soId);
      const fab = state.fabrics.find(f => so && f.name.toLowerCase().includes(so.cloth.toLowerCase().split(" ")[0])) || state.fabrics[0];
      if (fab.stock < cs.metersIssued) {
        showToast(`Low stock on ${fab.name}!`, "warning");
        return;
      }
      fab.stock -= cs.metersIssued;
      cs.fabricReleased = true;
      saveFlowState();
      showToast(`Issued ${cs.metersIssued}m of ${fab.name} to Cutting Table.`, "success");
    }

    function goToAllocateSlip(slipId) {
      switchStep("allocation");
      const sel = document.getElementById("alloc-slip-select");
      if (sel) sel.value = slipId;
    }

    function getGarmentIllustrationSvg(style) {
      const s = (style || "").toLowerCase();
      if (s.includes("bedsheet") || s.includes("pillow") || s.includes("bed sheet")) {
        return `
          <svg viewBox="0 0 260 360" class="w-full max-h-[360px] mx-auto">
            <rect x="20" y="30" width="220" height="300" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
            <rect x="38" y="48" width="184" height="58" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
            <rect x="38" y="118" width="184" height="192" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
            <text x="130" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">PILLOW COVER</text>
            <text x="130" y="218" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">ROYAL BLUE BEDSHEET</text>
          </svg>`;
      }
      const isBlue = s.includes("pacifica") || s.includes("blue");
      const fillMain = isBlue ? "#dbeafe" : "#ffffff";
      const strokeMain = isBlue ? "#1E77B4" : "#1e293b";
      return `
        <svg viewBox="0 0 260 390" class="w-full max-h-[380px] mx-auto">
          <path d="M104 36 L130 56 L156 36 L146 26 L130 38 L114 26 Z" fill="${fillMain}" stroke="${strokeMain}" stroke-width="2.2"/>
          <path d="M104 36 L58 58 L46 112 L78 120 L84 86 L84 205 L176 205 L176 86 L182 120 L214 112 L202 58 L156 36 L130 56 Z" fill="${fillMain}" stroke="${strokeMain}" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="130" y1="56" x2="130" y2="205" stroke="${strokeMain}" stroke-width="1.8"/>
          <circle cx="130" cy="76" r="2.5" fill="${strokeMain}"/>
          <circle cx="130" cy="102" r="2.5" fill="${strokeMain}"/>
          <circle cx="130" cy="128" r="2.5" fill="${strokeMain}"/>
          <circle cx="130" cy="154" r="2.5" fill="${strokeMain}"/>
          <line x1="104" y1="44" x2="104" y2="145" stroke="${strokeMain}" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="110" y1="48" x2="110" y2="145" stroke="${strokeMain}" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="150" y1="48" x2="150" y2="145" stroke="${strokeMain}" stroke-width="1.1" stroke-dasharray="3 2"/>
          <line x1="156" y1="44" x2="156" y2="145" stroke="${strokeMain}" stroke-width="1.1" stroke-dasharray="3 2"/>
          <rect x="91" y="152" width="30" height="36" rx="4" fill="${fillMain}" stroke="${strokeMain}" stroke-width="1.8"/>
          <rect x="139" y="152" width="30" height="36" rx="4" fill="${fillMain}" stroke="${strokeMain}" stroke-width="1.8"/>
          <rect x="143" y="76" width="22" height="12" rx="2" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.2"/>
          <text x="154" y="84" text-anchor="middle" font-size="6.5" font-weight="800" fill="#312e81">LOGO</text>
          <path d="M88 205 L172 205 L178 368 L142 368 L130 256 L118 368 L82 368 Z" fill="${fillMain}" stroke="${strokeMain}" stroke-width="2.2" stroke-linejoin="round"/>
        </svg>`;
    }

    function uploadCuttingSlipImage(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        document.querySelectorAll(".cutting-slip-image-box").forEach(box => {
          box.innerHTML = `<img src="${evt.target.result}" alt="Garment Preview" class="max-h-[240px] w-auto mx-auto object-contain">`;
        });
        showToast("Garment photo updated on both Up & Down slips of this single A4 sheet.", "success");
      };
      reader.readAsDataURL(file);
    }

    function syncDualSlipField(fieldClass, value) {
      document.querySelectorAll(`.${fieldClass}`).forEach(el => {
        if (document.activeElement !== el) {
          el.textContent = value;
        }
      });
    }

    function updateSlipUnitMaster() {
      const unitVal = document.getElementById("slip-unit-quick").value;
      const masterVal = document.getElementById("slip-master-quick").value;
      syncDualSlipField("slip-field-unit", unitVal);
      syncDualSlipField("slip-field-master", masterVal);
    }

    function saveEditedCuttingSlip() {
      const cs = state.cuttingSlips.find(x => x.slipId === activeCuttingSlipId);
      if (!cs) return;
      const so = state.saleOrders.find(x => x.id === cs.soId);
      if (!so) return;

      const getVal = (cls, fallback) => {
        const el = document.querySelector(`.${cls}`);
        return el ? el.textContent.trim() : fallback;
      };

      so.nameCode = getVal("slip-field-namecode", so.nameCode);
      so.gender = getVal("slip-field-gender", so.gender);
      so.style = getVal("slip-field-style", so.style);
      so.cloth = getVal("slip-field-cloth", so.cloth);
      so.colour = getVal("slip-field-colour", so.colour);
      so.collar = getVal("slip-field-collar", so.collar);
      so.pattern = getVal("slip-field-pattern", so.pattern);
      so.bottomPattern = getVal("slip-field-bottom", so.bottomPattern);
      so.piping = getVal("slip-field-piping", so.piping);
      so.embrDesign = getVal("slip-field-embr", so.embrDesign);
      so.poCode = getVal("slip-field-po", so.poCode);
      so.hospt = getVal("slip-field-hospt", so.hospt);

      cs.unitName = getVal("slip-field-unit", cs.unitName || "Cherlapally Unit — Line A");
      cs.masterName = getVal("slip-field-master", cs.masterName || "Mohammed Riyaz (Cutting & Master)");

      saveFlowState();
      showToast(`Saved manual edits for both copies of Cutting Slip ${cs.slipId}.`, "success");
    }

    function buildSingleCuttingSlipCopyHtml(slotLabel, so, cs, dispDate, sizeRatio, unitName, masterName) {
      return `
        <div class="cutting-copy-block">
          <div class="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1">
            <span>${slotLabel}</span>
            <span>SLIP NO: ${cs.slipId}</span>
          </div>
          <div class="cutting-slip-grid grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch font-sans text-black">
            <div class="cutting-slip-left md:col-span-7 border-2 border-black p-3 flex flex-col justify-between bg-white text-[13.5px] leading-snug">
              <div class="space-y-1.5">
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-5"><span class="font-bold">Date</span> <span contenteditable="true" oninput="syncDualSlipField('slip-field-date', this.textContent)" class="slip-field-date font-extrabold ml-1.5 outline-none focus:bg-yellow-50">${dispDate}</span></div>
                  <div class="col-span-3 font-bold">SNo.</div>
                  <div class="slip-field-sno col-span-4 text-right font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-sno', this.textContent)">${so.id}</div>
                </div>
                <div class="grid grid-cols-12 items-baseline bg-slate-100 px-2 py-1 border border-black/30">
                  <div class="col-span-6"><span class="font-bold">Unit:</span> <span contenteditable="true" oninput="syncDualSlipField('slip-field-unit', this.textContent)" class="slip-field-unit font-extrabold outline-none focus:bg-yellow-50">${unitName}</span></div>
                  <div class="col-span-6 text-right"><span class="font-bold">Master:</span> <span contenteditable="true" oninput="syncDualSlipField('slip-field-master', this.textContent)" class="slip-field-master font-extrabold outline-none focus:bg-yellow-50">${masterName}</span></div>
                </div>
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-5"><span class="font-bold">NAME:</span> <span contenteditable="true" oninput="syncDualSlipField('slip-field-namecode', this.textContent)" class="slip-field-namecode font-extrabold ml-1 outline-none focus:bg-yellow-50">${so.nameCode || '1077'}</span></div>
                  <div class="slip-field-gender col-span-3 font-extrabold uppercase outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-gender', this.textContent)">${so.gender || 'FEMALE'}</div>
                  <div class="slip-field-qty col-span-4 text-right font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-qty', this.textContent)">(${so.totalQty}-PAIRS)</div>
                </div>
                <div class="slip-field-style font-extrabold uppercase text-[15px] tracking-wide outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-style', this.textContent)">${so.style}</div>
                <div class="grid grid-cols-12 items-start">
                  <div class="col-span-2 font-bold leading-tight">Measur:</div>
                  <div class="slip-field-size col-span-10 font-extrabold text-[15px] outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-size', this.textContent)">SIZE: ${sizeRatio}</div>
                </div>
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-2 font-bold">Spec:</div>
                  <div class="slip-field-spec col-span-10 font-bold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-spec', this.textContent)">${cs.slipId} • Client: ${so.client || ''} • Cloth Est: ${cs.metersIssued}m</div>
                </div>
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-2 font-bold">Cloth:</div>
                  <div class="slip-field-cloth col-span-4 font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-cloth', this.textContent)">${so.cloth}</div>
                  <div class="col-span-2 font-bold">Colour:</div>
                  <div class="slip-field-colour col-span-4 font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-colour', this.textContent)">${so.colour}</div>
                </div>
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-3 font-bold">Collar:</div>
                  <div class="slip-field-collar col-span-9 font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-collar', this.textContent)">${so.collar}</div>
                </div>
                <div class="grid grid-cols-12 items-start">
                  <div class="col-span-3 font-bold">Pattern:</div>
                  <div class="slip-field-pattern col-span-9 font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-pattern', this.textContent)">${so.pattern}</div>
                </div>
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-3 font-bold">Male Pattern:</div>
                  <div class="slip-field-bottom col-span-9 font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-bottom', this.textContent)">${so.bottomPattern || 'Nada Phyajam'}</div>
                </div>
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-3 font-bold">Piping:</div>
                  <div class="slip-field-piping col-span-9 font-bold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-piping', this.textContent)">${so.piping || ''}</div>
                </div>
                <div class="grid grid-cols-12 items-start">
                  <div class="col-span-2 font-bold leading-tight">Embr Desgn:</div>
                  <div class="slip-field-embr col-span-10 font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-embr', this.textContent)">${so.embrDesign}</div>
                </div>
              </div>
              <div class="pt-2 mt-2 border-t border-black/20 space-y-1">
                <div class="grid grid-cols-12 items-baseline">
                  <div class="col-span-8"><span class="font-bold">PO:</span> <span class="slip-field-po font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-po', this.textContent)">${so.poCode || 'STTNP-06'}</span></div>
                  <div class="col-span-4 text-right font-semibold text-slate-800">Master Sign: _______</div>
                </div>
                <div class="flex items-baseline gap-2">
                  <span class="font-bold">Hospt:</span>
                  <span class="slip-field-hospt font-extrabold outline-none focus:bg-yellow-50" contenteditable="true" oninput="syncDualSlipField('slip-field-hospt', this.textContent)">${so.hospt || 'S T Traders Cheap Jack Musheerabad'}</span>
                </div>
              </div>
            </div>
            <div class="cutting-slip-right md:col-span-5 border-2 border-black p-2 flex flex-col items-center justify-center bg-white min-h-[260px]">
              <div class="cutting-slip-image-box w-full flex items-center justify-center">
                ${((so.items && so.items[0] && so.items[0].image) || (state.masterProducts.find(mp => (so.style || "").toUpperCase().includes(mp.name))?.image))
                  ? `<img src="${(so.items && so.items[0] && so.items[0].image) || state.masterProducts.find(mp => (so.style || "").toUpperCase().includes(mp.name)).image}" alt="${so.style || 'Garment'}" class="max-h-[240px] w-auto mx-auto object-contain">`
                  : getGarmentIllustrationSvg(so.style)}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function openCuttingSlipPreview(slipId) {
      const cs = state.cuttingSlips.find(x => x.slipId === slipId);
      if (!cs) return;
      activeCuttingSlipId = slipId;
      const so = state.saleOrders.find(x => x.id === cs.soId) || {};
      const alloc = state.allocations.find(a => a.slipId === slipId || a.soId === cs.soId);
      const unitName = cs.unitName || (alloc ? alloc.unit : "Cherlapally Unit — Line A");
      const masterName = cs.masterName || (alloc ? alloc.tailor : "Mohammed Riyaz (Cutting & Master)");
      const sizeRatio = formatSizeRatio(so.sizes);
      const dispDate = (so.date || "").split("-").reverse().join("/");

      const unitSel = document.getElementById("slip-unit-quick");
      const masterSel = document.getElementById("slip-master-quick");
      if (unitSel) {
        if (!Array.from(unitSel.options).some(o => o.value === unitName)) {
          const opt = document.createElement("option");
          opt.value = unitName;
          opt.textContent = unitName;
          unitSel.appendChild(opt);
        }
        unitSel.value = unitName;
      }
      if (masterSel) {
        if (!Array.from(masterSel.options).some(o => o.value === masterName)) {
          const opt = document.createElement("option");
          opt.value = masterName;
          opt.textContent = masterName;
          masterSel.appendChild(opt);
        }
        masterSel.value = masterName;
      }

      document.getElementById("cutting-slip-toolbar").classList.remove("hidden");
      document.getElementById("print-modal-title").textContent = `1 A4 Sheet (2 Full Slips Stacked Up & Down) — ${cs.slipId}`;

      const topSlip = buildSingleCuttingSlipCopyHtml("UPPER SLIP — CUTTING & MASTER FLOOR", so, cs, dispDate, sizeRatio, unitName, masterName);
      const bottomSlip = buildSingleCuttingSlipCopyHtml("LOWER SLIP — TAILOR & UNIT BUNDLE", so, cs, dispDate, sizeRatio, unitName, masterName);

      document.getElementById("print-area").innerHTML = `
        <div class="cutting-a4-sheet space-y-2.5">
          ${topSlip}
          <div class="border-t-2 border-dashed border-slate-500 my-0.5 relative text-center">
            <span class="bg-white px-3 text-[9px] font-bold uppercase tracking-widest text-slate-600 -top-2 relative">✂ Cut / Tear Here (1 A4 Page Only — Upper & Lower Slips)</span>
          </div>
          ${bottomSlip}
        </div>
      `;

      currentPrintableText = `Date ${dispDate} | SNo. ${so.id} | Unit: ${unitName} | Master: ${masterName} | NAME: ${so.nameCode} ${so.gender} (${so.totalQty}-PAIRS) | ${so.style} | SIZE: ${sizeRatio} | Cloth: ${so.cloth} | Colour: ${so.colour} | Collar: ${so.collar} | Pattern: ${so.pattern} | Embr Desgn: ${so.embrDesign} | Hospt: ${so.hospt}`;

      document.getElementById("print-preview-modal").classList.remove("hidden");
      document.getElementById("print-preview-modal").classList.add("flex");
    }

    // =========================================================================
    // RENDER STEP 3: ALLOCATION OF SLIPS TO TAILOR & UNIT
    // =========================================================================
    function renderAllocations() {
      const slipSel = document.getElementById("alloc-slip-select");
      slipSel.innerHTML = state.cuttingSlips.map(cs => {
        const so = state.saleOrders.find(x => x.id === cs.soId) || {};
        return `<option value="${cs.slipId}">${cs.slipId} — ${so.style || cs.soId} (${so.totalQty || 0} pcs)</option>`;
      }).join("");

      const tbody = document.getElementById("allocation-tbody");
      tbody.innerHTML = state.allocations.map(al => {
        const so = state.saleOrders.find(x => x.id === al.soId) || {};
        const pct = Math.min(100, Math.round((al.stitchedQty / al.totalQty) * 100));
        const earnedWage = al.stitchedQty * al.pieceRate;
        return `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-3.5 px-4">
              <div class="font-extrabold text-slate-900 text-xs">${al.allocId} • ${al.slipId}</div>
              <div class="text-[11px] text-indigo-700 font-semibold">${al.soId}</div>
            </td>
            <td class="py-3.5 px-4">
              <div class="font-bold text-slate-800 text-xs">${al.tailor}</div>
              <div class="text-[11px] text-slate-500">${al.unit}</div>
            </td>
            <td class="py-3.5 px-4 text-xs font-semibold text-slate-800">${so.style || 'Uniform Batch'}</td>
            <td class="py-3.5 px-4 min-w-[160px]">
              <div class="flex justify-between text-xs mb-1">
                <span class="font-bold text-slate-800">${al.stitchedQty} / ${al.totalQty} pcs</span>
                <span class="text-slate-500 font-semibold">${pct}%</span>
              </div>
              <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div class="h-full bg-indigo-600 rounded-full" style="width:${pct}%"></div>
              </div>
            </td>
            <td class="py-3.5 px-4 text-xs">
              <div class="font-extrabold text-emerald-700">${formatINR(earnedWage)}</div>
              <div class="text-[11px] text-slate-400">@ ₹${al.pieceRate}/pc</div>
            </td>
            <td class="py-3.5 px-4 text-right">
              <div class="flex flex-wrap justify-end gap-1.5">
                <button onclick="logStitchedProgress('${al.allocId}')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold">
                  + Log Stitched
                </button>
                <button onclick="sendToFinishedGoods('${al.allocId}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
                  Send to Receive FG →
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }

    function allocateSlipToTailor(e) {
      e.preventDefault();
      const slipId = document.getElementById("alloc-slip-select").value;
      const cs = state.cuttingSlips.find(x => x.slipId === slipId);
      if (!cs) return;
      const so = state.saleOrders.find(x => x.id === cs.soId) || { totalQty: 50 };

      const allocId = `AL-${901 + state.allocations.length}`;
      state.allocations.unshift({
        allocId,
        slipId,
        soId: cs.soId,
        unit: document.getElementById("alloc-unit-select").value,
        tailor: document.getElementById("alloc-tailor-select").value,
        totalQty: so.totalQty,
        stitchedQty: 0,
        pieceRate: parseFloat(document.getElementById("alloc-piece-rate").value) || 85,
        status: "In Stitching"
      });
      cs.status = "Allocated to Tailor";
      so.stage = "Allocated to Tailor";
      saveFlowState();
      showToast(`Allocated ${slipId} to ${document.getElementById("alloc-tailor-select").value}.`, "success");
    }

    function logStitchedProgress(allocId) {
      const al = state.allocations.find(x => x.allocId === allocId);
      if (!al) return;
      const step = Math.max(5, Math.ceil(al.totalQty * 0.25));
      al.stitchedQty = Math.min(al.totalQty, al.stitchedQty + step);
      saveFlowState();
      showToast(`Logged +${step} stitched pcs (${al.stitchedQty}/${al.totalQty}).`, "info");
    }

    function sendToFinishedGoods(allocId) {
      const al = state.allocations.find(x => x.allocId === allocId);
      if (!al) return;
      al.stitchedQty = al.totalQty;
      switchStep("receiving-fg");
      const fgSel = document.getElementById("fg-alloc-select");
      if (fgSel) fgSel.value = allocId;
      document.getElementById("fg-passed-qty").value = al.totalQty;
      document.getElementById("fg-cartons").value = Math.max(1, Math.ceil(al.totalQty / 25));
    }

    // =========================================================================
    // RENDER STEP 4: RECEIVING FINISHED GOODS
    // =========================================================================
    function renderFinishedGoods() {
      const fgSel = document.getElementById("fg-alloc-select");
      fgSel.innerHTML = state.allocations.map(al => {
        const so = state.saleOrders.find(x => x.id === al.soId) || {};
        return `<option value="${al.allocId}">${al.allocId} (${al.soId}) — ${so.style || ''} • ${al.tailor}</option>`;
      }).join("");

      const tbody = document.getElementById("fg-tbody");
      tbody.innerHTML = state.finishedGoods.map(fg => `
        <tr class="hover:bg-slate-50 transition">
          <td class="py-3.5 px-4">
            <div class="font-extrabold text-slate-900 text-xs">${fg.fgId}</div>
            <div class="text-[11px] text-slate-500">${fg.date}</div>
          </td>
          <td class="py-3.5 px-4">
            <div class="font-bold text-indigo-700 text-xs">${fg.soId}</div>
            <div class="text-xs text-slate-700">${fg.client}</div>
          </td>
          <td class="py-3.5 px-4">
            <div class="font-bold text-slate-900 text-xs">${fg.style}</div>
            <div class="text-[11px] text-slate-500">Tailor: ${fg.tailor}</div>
          </td>
          <td class="py-3.5 px-4 text-xs">
            <span class="font-extrabold text-emerald-700">${fg.passedQty} Passed</span>
            ${fg.reworkQty > 0 ? `<span class="text-rose-600 font-bold ml-1">(${fg.reworkQty} Rework)</span>` : ''}
          </td>
          <td class="py-3.5 px-4 text-xs font-bold text-slate-800">${fg.cartons} Cartons</td>
          <td class="py-3.5 px-4 text-right">
            ${!fg.invoiced ? `
              <button onclick="goToTaxInvoice('${fg.fgId}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
                Generate Tax Invoice →
              </button>
            ` : `
              <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">Invoiced ✓</span>
            `}
          </td>
        </tr>
      `).join("");
    }

    function receiveFinishedGoods(e) {
      e.preventDefault();
      const allocId = document.getElementById("fg-alloc-select").value;
      const al = state.allocations.find(x => x.allocId === allocId);
      if (!al) return;
      const so = state.saleOrders.find(x => x.id === al.soId) || {};

      const passedQty = parseInt(document.getElementById("fg-passed-qty").value) || 0;
      const reworkQty = parseInt(document.getElementById("fg-rework-qty").value) || 0;
      const cartons = parseInt(document.getElementById("fg-cartons").value) || 1;

      const fgId = `FG-${501 + state.finishedGoods.length}`;
      state.finishedGoods.unshift({
        fgId,
        allocId: al.allocId,
        soId: al.soId,
        client: so.client || "Hospital Client",
        gstin: so.gstin || "36AAACY4912K1Z2",
        style: so.style || "Finished Garment Batch",
        tailor: al.tailor,
        passedQty,
        reworkQty,
        cartons,
        rate: so.rate || 685,
        date: new Date().toISOString().split("T")[0],
        invoiced: false
      });

      al.status = "Received in FG";
      if (so.id) so.stage = "Finished Goods Received";
      saveFlowState();
      showToast(`Received ${passedQty} passed pcs into Finished Goods (${fgId}).`, "success");
    }

    function goToTaxInvoice(fgId) {
      switchStep("tax-invoice");
      const sel = document.getElementById("inv-fg-select");
      if (sel) sel.value = fgId;
      previewInvoiceTotals();
    }

    // =========================================================================
    // RENDER STEP 5: TAX INVOICE (GST & TALLYPRIME EXPORT)
    // =========================================================================
    function renderTaxInvoices() {
      const invSel = document.getElementById("inv-fg-select");
      invSel.innerHTML = state.finishedGoods.map(fg => {
        return `<option value="${fg.fgId}">${fg.fgId} (${fg.soId}) — ${fg.client} • ${fg.passedQty} pcs @ ₹${fg.rate}</option>`;
      }).join("");

      previewInvoiceTotals();

      const tbody = document.getElementById("invoices-tbody");
      tbody.innerHTML = state.invoices.map((inv, idx) => `
        <tr class="hover:bg-slate-50 transition">
          <td class="py-3.5 px-4">
            <div class="font-extrabold text-slate-900 text-xs">${inv.invNo}</div>
            <div class="text-[11px] text-slate-500">${inv.date} • SO: ${inv.soId}</div>
          </td>
          <td class="py-3.5 px-4">
            <div class="font-bold text-slate-800 text-xs">${inv.client}</div>
            <div class="text-[11px] font-mono text-slate-500">${inv.gstin}</div>
          </td>
          <td class="py-3.5 px-4 text-xs">
            <div class="font-semibold text-slate-800">${inv.style}</div>
            <div class="text-[11px] text-slate-500">HSN ${inv.hsn} • ${inv.qty} pcs @ ₹${inv.rate}</div>
          </td>
          <td class="py-3.5 px-4 text-xs">
            <div class="font-semibold text-slate-700">Taxable: ${formatINR2(inv.taxable)}</div>
            <div class="text-[11px] text-amber-700 font-semibold">GST (${inv.gstPct}%): ${formatINR2(inv.taxAmt)}</div>
          </td>
          <td class="py-3.5 px-4 text-xs font-extrabold text-emerald-700">${formatINR2(inv.grandTotal)}</td>
          <td class="py-3.5 px-4 text-right">
            <div class="inline-flex gap-1.5">
              <button onclick="openTaxInvoicePrint(${idx})" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition">
                Print Tax Invoice
              </button>
              <button onclick="downloadInvoiceCsv(${idx})" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                Tally CSV
              </button>
            </div>
          </td>
        </tr>
      `).join("");
    }

    function previewInvoiceTotals() {
      const fgId = document.getElementById("inv-fg-select").value;
      const fg = state.finishedGoods.find(x => x.fgId === fgId);
      if (!fg) {
        document.getElementById("inv-live-grand").textContent = "₹0.00";
        return;
      }
      const [, gstStr] = document.getElementById("inv-hsn-gst").value.split("|");
      const gstPct = parseFloat(gstStr) || 5;
      const taxable = fg.passedQty * fg.rate;
      const grand = taxable * (1 + gstPct / 100);
      document.getElementById("inv-live-grand").textContent = formatINR2(grand);
    }

    function createTaxInvoice(e) {
      e.preventDefault();
      const fgId = document.getElementById("inv-fg-select").value;
      const fg = state.finishedGoods.find(x => x.fgId === fgId);
      if (!fg) return;

      const [hsn, gstStr] = document.getElementById("inv-hsn-gst").value.split("|");
      const gstPct = parseFloat(gstStr) || 5;
      const taxable = fg.passedQty * fg.rate;
      const taxAmt = taxable * (gstPct / 100);
      const grandTotal = taxable + taxAmt;

      const invNo = `STC/26-27/0${416 + state.invoices.length}`;
      state.invoices.unshift({
        invNo,
        date: new Date().toISOString().split("T")[0],
        soId: fg.soId,
        client: fg.client,
        gstin: fg.gstin,
        style: fg.style,
        hsn,
        qty: fg.passedQty,
        rate: fg.rate,
        taxable,
        gstPct,
        taxAmt,
        grandTotal,
        paidAmount: 0,
        payments: [],
        transport: document.getElementById("inv-transport").value.trim()
      });

      fg.invoiced = true;
      const so = state.saleOrders.find(x => x.id === fg.soId);
      if (so) so.stage = "Tax Invoice Raised";

      saveFlowState();
      showToast(`GST Tax Invoice ${invNo} raised (${formatINR2(grandTotal)}).`, "success");
    }

    function openTaxInvoicePrint(idx) {
      const inv = state.invoices[idx];
      if (!inv) return;

      const linkedSo = state.saleOrders.find(x => x.id === inv.soId) || {};
      const cliMaster = state.masterClients.find(c => c.name === inv.client || c.gstin === inv.gstin) || {};
      const cfg = state.companyConfig || {
        firmName: "ST TRADERS ANNEXE CHEAP JACK",
        shortTag: "ST",
        address: "10-5-348/A, Tukaram Gate, Buddha Nagar, Lalaguda gate,, Secundrabad, 500017, Telangana",
        phone: "9347203651",
        gstin: "36AAIPF1095L1ZJ",
        email: "sttradersannexecheapjack@gmail.com",
        tan: "HYDJ06442C",
        pan: "AAIPF1095L",
        msme: "TS02B0042046",
        bankName: "Bank Of Baroda",
        bankAc: "71700200000140",
        bankIfsc: "BARBODBSECE",
        bankBranch: "East Marredpally, 500026"
      };

      const lineItems = (Array.isArray(inv.items) && inv.items.length > 0)
        ? inv.items
        : [{
            hsn: inv.hsn || "621010",
            style: inv.style,
            gstPct: Number(inv.gstPct) || 5,
            qty: inv.qty,
            rate: inv.rate,
            taxable: inv.taxable
          }];

      const taxableAmt = lineItems.reduce((sum, it) => sum + (Number(it.taxable) || (Number(it.qty) * Number(it.rate))), 0);
      const totalQtySum = lineItems.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
      const gstPct = Number(inv.gstPct) || 5;
      const isIntra = (inv.gstin || "36").startsWith("36");
      const totalTax = taxableAmt * (gstPct / 100);
      const sgstAmt = isIntra ? totalTax / 2 : 0;
      const cgstAmt = isIntra ? totalTax / 2 : 0;
      const igstAmt = isIntra ? 0 : totalTax;
      const subTotal = taxableAmt + totalTax;
      const discountAmt = Number(inv.discount) || 0;
      const afterDisc = subTotal - discountAmt;
      const roundedGrand = Math.round(afterDisc);
      const roundOff = roundedGrand - afterDisc;

      const dispDate = (inv.date || "").split("-").reverse().join("/");
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const dParts = (inv.date || "").split("-");
      const dcDateDisp = dParts.length === 3 ? `${dParts[2]}/${months[parseInt(dParts[1], 10) - 1] || dParts[1]}/${dParts[0]}` : dispDate;
      const dcNo = inv.dcNo || inv.invNo.replace(/^SIV-|^STC\//i, "DLC-");

      const custAddress = inv.address || linkedSo.address || cliMaster.city || "1-5-24, Kubera Complex, Sri Krishna Colony, Musheerabad, Hyderabad 500020";
      const shipClient = linkedSo.shipClient || inv.client;
      const shipAddress = linkedSo.shipAddress || custAddress;
      const shipPhone = linkedSo.shipPhone || inv.phone || linkedSo.phone || "";
      const contactPerson = inv.contactPerson || cliMaster.contactPerson || "Hyder Nawaz";
      const buyerEmail = inv.email || cliMaster.email || "cheapjacksttraders@gmail.com";
      const buyerPan = (inv.gstin && inv.gstin.length >= 12) ? inv.gstin.slice(2, 12) : "";
      const stateCodeLabel = (inv.gstin || "").startsWith("36") ? "36-Telangana" : `${(inv.gstin || "36").slice(0, 2)}-State`;

      const amountWords = numberToIndianWords(roundedGrand);

      const minBodyHeight = Math.max(85, 240 - (lineItems.length - 1) * 28);
      const rowsHtml = lineItems.map((it, rIdx) => {
        const rowTaxable = Number(it.taxable) || (Number(it.qty) * Number(it.rate));
        const isLast = rIdx === lineItems.length - 1;
        return `
          <tr class="align-top ${!isLast ? 'border-b border-black/30' : ''}">
            <td class="py-1.5 px-1.5 text-center border-r border-black ${isLast ? `h-[${minBodyHeight}px]` : ''}">${rIdx + 1}</td>
            <td class="py-1.5 px-2 border-r border-black font-bold uppercase">
              <div contenteditable="true" class="outline-none focus:bg-yellow-50">${it.style}</div>
            </td>
            <td class="py-1.5 px-2 text-center border-r border-black">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${it.hsn || inv.hsn || "621010"}</span>
            </td>
            <td class="py-1.5 px-2 text-right border-r border-black">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${formatPlain2(it.gstPct || gstPct)}</span>
            </td>
            <td class="py-1.5 px-2 text-right border-r border-black">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${formatPlain2(it.qty)}</span>
            </td>
            <td class="py-1.5 px-2 text-right border-r border-black">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${formatPlain2(it.rate)}</span>
            </td>
            <td class="py-1.5 px-2 text-right font-semibold">
              <span contenteditable="true" class="outline-none focus:bg-yellow-50">${formatPlain2(rowTaxable)}</span>
            </td>
          </tr>
        `;
      }).join("");

      const toolbarEl = document.getElementById("cutting-slip-toolbar");
      if (toolbarEl) toolbarEl.classList.add("hidden");
      document.getElementById("print-modal-title").textContent = `Tax Invoice — ${inv.invNo}`;

      document.getElementById("print-area").innerHTML = `
        <div class="so-a4-sheet border border-black bg-white text-black font-sans text-[10.5px] leading-snug select-text">
          <div>
            <!-- Top Brand Header (Exact BIILL.pdf Layout) -->
            <div class="grid grid-cols-12 px-3 py-2 border-b border-black items-center">
              <div class="col-span-2 flex flex-col items-start justify-center">
                <div class="w-14 h-12 rounded-md border-2 border-sky-900 bg-sky-50 flex flex-col items-center justify-center leading-none">
                  <span class="text-[21px] font-black text-sky-900 tracking-tighter">${cfg.shortTag || "ST"}</span>
                  <span class="text-[5.5px] font-extrabold text-sky-800 tracking-tight uppercase mt-0.5">ST TRADERS ANNEXE</span>
                </div>
              </div>
              <div class="col-span-8 text-center">
                <h1 class="text-[19px] font-extrabold tracking-wide uppercase leading-tight">${cfg.firmName}</h1>
                <p class="text-[10px] font-medium mt-0.5">${cfg.address},</p>
                <p class="text-[10px] font-medium">Ph No:${cfg.phone},, GST No.: ${cfg.gstin},</p>
                <p class="text-[10px] font-medium">E-Mail:${cfg.email}</p>
              </div>
              <div class="col-span-2"></div>
            </div>

            <!-- Tax Invoice Banner + TAN / PAN / MSME Strip -->
            <div class="px-2.5 py-1 border-b border-black">
              <div class="text-center font-extrabold text-[13px] tracking-wide">Tax Invoice</div>
              <div class="grid grid-cols-3 text-[10px] font-bold mt-0.5">
                <div class="text-left">TAN.: <span contenteditable="true" class="font-semibold">${cfg.tan || "HYDJ06442C"}</span></div>
                <div class="text-center">PAN.: <span contenteditable="true" class="font-semibold">${cfg.pan || "AAIPF1095L"}</span></div>
                <div class="text-right">MSME.: <span contenteditable="true" class="font-semibold">${cfg.msme || "TS02B0042046"}</span></div>
              </div>
            </div>

            <!-- Metadata Grid (2-Column Split: GST/State/Reverse Charge/Invoice No/Date | E-Way/Ack/Vehicle/LR/Transporter) -->
            <div class="grid grid-cols-12 border-b border-black text-[10px]">
              <!-- Left 6 Cols -->
              <div class="col-span-6 border-r border-black p-2 space-y-1">
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">GST No.</div>
                  <div class="col-span-7 font-bold">: <span contenteditable="true">${cfg.gstin}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">State:</div>
                  <div class="col-span-7 font-bold">: 36-Telangana</div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Reverse Charge</div>
                  <div class="col-span-7 font-bold">: <span contenteditable="true">N</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Invoice Number</div>
                  <div class="col-span-7 font-extrabold">: <span contenteditable="true">${inv.invNo}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Invoice Date</div>
                  <div class="col-span-7 font-bold">: <span contenteditable="true">${dispDate}</span></div>
                </div>
              </div>

              <!-- Right 6 Cols -->
              <div class="col-span-6 p-2 space-y-1">
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">E-Way Bill No. :</div>
                  <div class="col-span-7 font-bold"><span contenteditable="true">${inv.ewayNo || "0"}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Ack No.:</div>
                  <div class="col-span-7 font-bold"><span contenteditable="true">${inv.ackNo || "0"}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Ack Date :</div>
                  <div class="col-span-7"><span contenteditable="true">${inv.ackDate || ""}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Ack IRN :</div>
                  <div class="col-span-7"><span contenteditable="true">${inv.ackIrn || ""}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Vehicle No:</div>
                  <div class="col-span-7 font-semibold"><span contenteditable="true">${inv.transport || ""}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">LR No:</div>
                  <div class="col-span-7"><span contenteditable="true">${inv.lrNo || ""}</span></div>
                </div>
                <div class="grid grid-cols-12">
                  <div class="col-span-5 font-semibold">Transporter:</div>
                  <div class="col-span-7"><span contenteditable="true">${inv.transporterName || ""}</span></div>
                </div>
              </div>
            </div>

            <!-- Bill To & Consignee (Shipped to) Split Box -->
            <div class="grid grid-cols-12 border-b border-black text-[10px]">
              <!-- Left: Bill To -->
              <div class="col-span-6 border-r border-black">
                <div class="px-2 py-0.5 border-b border-black font-bold text-center">Bill To</div>
                <div class="p-2 space-y-1 min-h-[145px]">
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">Name</div>
                    <div class="col-span-8 font-bold" contenteditable="true">${inv.client}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">Address:</div>
                    <div class="col-span-8 whitespace-pre-line" contenteditable="true">${custAddress}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">State C/N:</div>
                    <div class="col-span-8 font-bold">${stateCodeLabel}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">GST No</div>
                    <div class="col-span-8 font-bold">: <span contenteditable="true">${inv.gstin}</span></div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">DC No</div>
                    <div class="col-span-8 font-bold">: <span contenteditable="true">${dcNo}</span></div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">DC Date</div>
                    <div class="col-span-8 font-bold">: <span contenteditable="true">${dcDateDisp}</span></div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">P.O. Ref. & Dt:</div>
                    <div class="col-span-8 font-semibold" contenteditable="true">${inv.soId || ""}</div>
                  </div>
                </div>
              </div>

              <!-- Right: Consignee (Shipped to) -->
              <div class="col-span-6">
                <div class="px-2 py-0.5 border-b border-black font-bold text-center">Consignee (Shipped to)</div>
                <div class="p-2 space-y-1 min-h-[145px]">
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">Name</div>
                    <div class="col-span-8 font-bold" contenteditable="true">${shipClient}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">Address</div>
                    <div class="col-span-8 whitespace-pre-line" contenteditable="true">${shipAddress}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">Phone:</div>
                    <div class="col-span-8" contenteditable="true">${shipPhone}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">Contact Person:</div>
                    <div class="col-span-8 font-semibold" contenteditable="true">${contactPerson}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">E-Mail:</div>
                    <div class="col-span-8" contenteditable="true">${buyerEmail}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">GST State</div>
                    <div class="col-span-8 font-bold">${stateCodeLabel}</div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">GST No</div>
                    <div class="col-span-8 font-bold">: <span contenteditable="true">${inv.gstin}</span></div>
                  </div>
                  <div class="grid grid-cols-12">
                    <div class="col-span-4 font-semibold">PAN No</div>
                    <div class="col-span-8 font-semibold">: <span contenteditable="true">${buyerPan}</span></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 7-Column Items Table: Sn | Description | HSN Code | Tax % | Qty | Unit Price | Taxable Amount -->
            <table class="w-full border-collapse border-b border-black text-[10.5px]">
              <thead>
                <tr class="border-b border-black text-center font-bold">
                  <th class="w-[36px] py-1 px-1 border-r border-black">Sn</th>
                  <th class="py-1 px-2 border-r border-black">Description</th>
                  <th class="w-[82px] py-1 px-1 border-r border-black">HSN Code</th>
                  <th class="w-[54px] py-1 px-1 border-r border-black leading-tight">Tax<br>%</th>
                  <th class="w-[68px] py-1 px-1.5 border-r border-black">Qty</th>
                  <th class="w-[78px] py-1 px-1.5 border-r border-black">Unit Price</th>
                  <th class="w-[96px] py-1 px-2 leading-tight">Taxable<br>Amount</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
                <!-- Total Quantity Row -->
                <tr class="border-t border-black font-bold">
                  <td class="py-1 px-1 border-r border-black"></td>
                  <td class="py-1 px-2 border-r border-black text-center">Total</td>
                  <td class="py-1 px-1 border-r border-black"></td>
                  <td class="py-1 px-1 border-r border-black"></td>
                  <td class="py-1 px-1.5 border-r border-black text-right font-extrabold">${formatPlain2(totalQtySum)}</td>
                  <td class="py-1 px-1.5 border-r border-black"></td>
                  <td class="py-1 px-2 text-right font-extrabold">${formatPlain2(taxableAmt)}</td>
                </tr>
              </tbody>
            </table>

            <!-- Invoice Value in Words + Right-Side Tax Breakdown (SGST, CGST, IGST, Total Tax, Sub Total, DSC @, Round Off, Grand Total) -->
            <div class="grid grid-cols-12 border-b border-black text-[10px]">
              <!-- Left 7 Cols -->
              <div class="col-span-7 border-r border-black flex flex-col justify-between">
                <div class="px-2.5 py-2 border-b border-black">
                  <span class="font-semibold">Invoice Value in Words</span>
                  <div contenteditable="true" class="font-extrabold mt-0.5 text-[10.5px] outline-none focus:bg-yellow-50">${amountWords}</div>
                </div>
                <div class="p-2.5 space-y-1 flex-1 flex flex-col justify-center">
                  <div><span class="font-semibold">Bank Name:</span> <span class="font-bold ml-1">${cfg.bankName}</span></div>
                  <div><span class="font-semibold">Bank A/c No.:</span> <span class="font-bold ml-1">A/C No: ${cfg.bankAc}</span></div>
                  <div class="pl-[76px] font-bold">IFSC CODE: ${cfg.bankIfsc}</div>
                  <div class="pl-[76px] font-bold">Branch: ${cfg.bankBranch}</div>
                </div>
              </div>

              <!-- Right 5 Cols -->
              <div class="col-span-5 divide-y divide-black">
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-bold">Taxable Amount</div>
                  <div class="col-span-5 text-right font-extrabold">${formatPlain2(taxableAmt)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-semibold">Add: SGST</div>
                  <div class="col-span-5 text-right font-bold">${formatPlain2(sgstAmt)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-semibold">Add: CGST</div>
                  <div class="col-span-5 text-right font-bold">${formatPlain2(cgstAmt)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-semibold">Add: IGST</div>
                  <div class="col-span-5 text-right font-bold">${formatPlain2(igstAmt)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-bold">Total Tax Amount</div>
                  <div class="col-span-5 text-right font-extrabold">${formatPlain2(totalTax)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-bold">Sub Total</div>
                  <div class="col-span-5 text-right font-extrabold">${formatPlain2(subTotal)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-semibold">DSC @</div>
                  <div class="col-span-5 text-right font-bold">${formatPlain2(discountAmt)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1">
                  <div class="col-span-7 font-semibold">Round Off</div>
                  <div class="col-span-5 text-right font-bold">${roundOff.toFixed(2)}</div>
                </div>
                <div class="grid grid-cols-12 px-2 py-1.5 bg-slate-50">
                  <div class="col-span-7 font-extrabold text-[11px]">Grand Total</div>
                  <div class="col-span-5 text-right font-extrabold text-[11px]">${formatPlain2(roundedGrand)}</div>
                </div>
              </div>
            </div>

            <!-- Terms of Conditions & Signatory Box -->
            <div class="grid grid-cols-12 px-2.5 py-2 text-[9.5px] items-stretch">
              <div class="col-span-8 pr-2 space-y-0.5">
                <div class="font-bold text-[10px]">Terms of Conditions :</div>
                <div>1. Goods once sold can not be returned back or exchanged.</div>
                <div>2. Our responsibilities ceases as soon as goods leave our premises.</div>
                <div>3. Subject to 36-Telangana Jurisdiction.</div>
                <div>4. If any regarding this invoice must be informed with in 2 days</div>
                <div>5. Payments should be done as per Terms and conditions By Cheque Of RTGS/NEFT</div>
              </div>
              <div class="col-span-4 text-right flex flex-col justify-between">
                <div class="font-extrabold text-[10px] leading-tight">For ${cfg.firmName}</div>
                <div class="font-bold text-[10px] pt-8">Authorised Signatory</div>
              </div>
            </div>
          </div>
          <div class="text-center text-[9.5px] py-1 border-t border-black/30">Page 1 of 1</div>
        </div>
      `;

      const taxLine = isIntra
        ? `SGST (${gstPct / 2}%): ${formatINR2(sgstAmt)} | CGST (${gstPct / 2}%): ${formatINR2(cgstAmt)}`
        : `IGST (${gstPct}%): ${formatINR2(igstAmt)}`;
      currentPrintableText = `${cfg.firmName} — TAX INVOICE ${inv.invNo} | Date: ${dispDate} | Bill To: ${inv.client} (${inv.gstin}) | Item: ${inv.style} | HSN: ${inv.hsn || "621010"} | Qty: ${totalQtySum} @ ₹${inv.rate} | Taxable: ${formatINR2(taxableAmt)} | ${taxLine} | Round Off: ${roundOff.toFixed(2)} | Grand Total: ${formatINR2(roundedGrand)} (${amountWords})`;

      document.getElementById("print-preview-modal").classList.remove("hidden");
      document.getElementById("print-preview-modal").classList.add("flex");
    }

    function downloadInvoiceCsv(idx) {
      const inv = state.invoices[idx];
      if (!inv) return;
      const rows = [
        ["Voucher Type", "Invoice No", "Date", "Party Name", "Buyer GSTIN", "HSN", "Qty", "Rate", "Taxable Value", "GST %", "GST Amount", "Grand Total"],
        ["Sales", inv.invNo, inv.date, `"${inv.client}"`, inv.gstin, inv.hsn, inv.qty, inv.rate, inv.taxable.toFixed(2), inv.gstPct, inv.taxAmt.toFixed(2), inv.grandTotal.toFixed(2)]
      ];
      const csv = rows.map(r => r.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `TallyPrime_${inv.invNo.replace(/\//g, "-")}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Exported TallyPrime CSV for ${inv.invNo}.`, "success");
    }

    function copyPrintText() {
      const ta = document.createElement("textarea");
      ta.value = currentPrintableText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("Copied document text to clipboard.", "success");
    }

    function exportBackupExcel() {
      if (!hasRight("excelExport")) {
        showToast("Access Denied: Your role does not have Excel Export rights.", "warning");
        return;
      }
      if (typeof XLSX === "undefined") {
        showToast("Excel engine loading—please try again in a moment.", "warning");
        return;
      }
      const wb = XLSX.utils.book_new();

      // Sheet 1: SaleOrders (flattening size ratio columns for clean Excel editing)
      const soRows = state.saleOrders.map(so => ({
        id: so.id,
        orderRef: so.orderRef || "",
        nameCode: so.nameCode || "",
        date: so.date,
        client: so.client,
        address: so.address || "",
        phone: so.phone || "",
        gstin: so.gstin,
        gender: so.gender,
        style: so.style,
        sz_34: (so.sizes && so.sizes["34"]) || 0,
        sz_36: (so.sizes && so.sizes["36"]) || 0,
        sz_38: (so.sizes && so.sizes["38"]) || 0,
        sz_40: (so.sizes && so.sizes["40"]) || 0,
        sz_42: (so.sizes && so.sizes["42"]) || 0,
        sz_44: (so.sizes && so.sizes["44"]) || 0,
        totalQty: so.totalQty,
        rate: so.rate,
        gstPct: so.gstPct || 5,
        remarks: so.remarks || "",
        cloth: so.cloth,
        colour: so.colour,
        collar: so.collar,
        pattern: so.pattern,
        bottomPattern: so.bottomPattern || "",
        piping: so.piping || "",
        embrDesign: so.embrDesign || "",
        poCode: so.poCode || "",
        hospt: so.hospt || "",
        stage: so.stage
      }));
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.quotations || []), "Quotations");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(soRows), "SaleOrders");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.cuttingSlips), "CuttingSlips");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.allocations), "Allocations");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.finishedGoods), "FinishedGoods");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.invoices), "TaxInvoices");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.fabrics), "Fabrics");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.masterProducts), "Products");
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.masterClients), "Clients");
      const usrRows = state.users.map(u => ({
        id: u.id, name: u.name, login: u.login, pin: u.pin, role: u.role, unit: u.unit, active: u.active,
        ...u.rights
      }));
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(usrRows), "UsersAndRights");

      const fileName = `ST_Traders_ERP_Backup_${new Date().toISOString().split("T")[0]}.xlsx`;
      XLSX.writeFile(wb, fileName);
      showToast(`Exported multi-sheet Excel workbook (${fileName}).`, "success");
    }

    function importBackupExcel(e) {
      const file = e.target.files[0];
      if (!file) return;
      if (typeof XLSX === "undefined") {
        showToast("Excel library not loaded yet.", "warning");
        return;
      }
      const reader = new FileReader();
      reader.onload = function(evt) {
        try {
          const data = new Uint8Array(evt.target.result);
          const wb = XLSX.read(data, { type: "array" });

          const readSheet = (name) => wb.Sheets[name] ? XLSX.utils.sheet_to_json(wb.Sheets[name]) : null;

          const rawSo = readSheet("SaleOrders");
          if (rawSo && rawSo.length > 0) {
            state.saleOrders = rawSo.map(r => {
              const sizes = {
                "34": Number(r.sz_34) || 0,
                "36": Number(r.sz_36) || 0,
                "38": Number(r.sz_38) || 0,
                "40": Number(r.sz_40) || 0,
                "42": Number(r.sz_42) || 0,
                "44": Number(r.sz_44) || 0
              };
              const calcTotal = Object.values(sizes).reduce((a, b) => a + b, 0);
              return {
                id: String(r.id || ""),
                orderRef: String(r.orderRef || ""),
                nameCode: String(r.nameCode || ""),
                date: String(r.date || ""),
                client: String(r.client || ""),
                address: String(r.address || ""),
                phone: String(r.phone || ""),
                gstin: String(r.gstin || ""),
                gender: String(r.gender || "UNISEX"),
                style: String(r.style || ""),
                sizes,
                totalQty: Number(r.totalQty) || calcTotal,
                rate: Number(r.rate) || 0,
                gstPct: Number(r.gstPct) || 5,
                remarks: String(r.remarks || ""),
                cloth: String(r.cloth || ""),
                colour: String(r.colour || ""),
                collar: String(r.collar || ""),
                pattern: String(r.pattern || ""),
                bottomPattern: String(r.bottomPattern || "Nada Phyajam"),
                piping: String(r.piping || ""),
                embrDesign: String(r.embrDesign || ""),
                poCode: String(r.poCode || "STTNP-06"),
                hospt: String(r.hospt || "S T Traders Cheap Jack Musheerabad"),
                stage: String(r.stage || "New Sale Order")
              };
            });
          }

          const rawCut = readSheet("CuttingSlips");
          if (rawCut) state.cuttingSlips = rawCut.map(r => ({ ...r, metersIssued: Number(r.metersIssued) || 0, fabricReleased: Boolean(r.fabricReleased) }));

          const rawAlloc = readSheet("Allocations");
          if (rawAlloc) state.allocations = rawAlloc.map(r => ({ ...r, totalQty: Number(r.totalQty) || 0, stitchedQty: Number(r.stitchedQty) || 0, pieceRate: Number(r.pieceRate) || 0 }));

          const rawFg = readSheet("FinishedGoods");
          if (rawFg) state.finishedGoods = rawFg.map(r => ({ ...r, passedQty: Number(r.passedQty) || 0, reworkQty: Number(r.reworkQty) || 0, cartons: Number(r.cartons) || 1, rate: Number(r.rate) || 0, invoiced: Boolean(r.invoiced) }));

          const rawInv = readSheet("TaxInvoices");
          if (rawInv) state.invoices = rawInv.map(r => ({ ...r, qty: Number(r.qty) || 0, rate: Number(r.rate) || 0, taxable: Number(r.taxable) || 0, gstPct: Number(r.gstPct) || 5, taxAmt: Number(r.taxAmt) || 0, grandTotal: Number(r.grandTotal) || 0 }));

          const rawFab = readSheet("Fabrics");
          if (rawFab && rawFab.length > 0) state.fabrics = rawFab.map(r => ({ name: String(r.name || ""), stock: Number(r.stock) || 0, rate: Number(r.rate) || 0 }));

          const rawProd = readSheet("Products");
          if (rawProd && rawProd.length > 0) state.masterProducts = rawProd.map(r => ({ ...r, rate: Number(r.rate) || 0 }));

          const rawCli = readSheet("Clients");
          if (rawCli && rawCli.length > 0) state.masterClients = rawCli;

          saveFlowState();
          showToast("Excel (.xlsx) workbook imported & synced across all modules!", "success");
        } catch (err) {
          showToast("Could not read Excel file. Please use an exported .xlsx template.", "warning");
        }
        e.target.value = "";
      };
      reader.readAsArrayBuffer(file);
    }

    const ROLE_PRESETS = {
      "Admin": { saleOrders: true, cuttingSlips: true, allocation: true, receivingFg: true, taxInvoice: true, mastersReports: true, excelExport: true, manageUsers: true },
      "Sales & Billing": { saleOrders: true, cuttingSlips: false, allocation: false, receivingFg: true, taxInvoice: true, mastersReports: true, excelExport: true, manageUsers: false },
      "Cutting Master": { saleOrders: false, cuttingSlips: true, allocation: true, receivingFg: false, taxInvoice: false, mastersReports: false, excelExport: false, manageUsers: false },
      "Floor Supervisor": { saleOrders: false, cuttingSlips: true, allocation: true, receivingFg: true, taxInvoice: false, mastersReports: false, excelExport: false, manageUsers: false },
      "Accounts & MIS": { saleOrders: false, cuttingSlips: false, allocation: false, receivingFg: false, taxInvoice: true, mastersReports: true, excelExport: true, manageUsers: false }
    };

    function applyRbacUiRestrictions() {
      const u = getActiveUser();
      const switcher = document.getElementById("active-user-switcher");
      if (switcher) {
        switcher.innerHTML = state.users.filter(x => x.active).map(usr =>
          `<option value="${usr.id}" ${usr.id === u.id ? "selected" : ""}>${usr.name} (${usr.role})</option>`
        ).join("");
      }
      const subUsers = document.getElementById("step-sub-users");
      if (subUsers) subUsers.textContent = `${u.name.split(" ")[0]} • ${u.role}`;

      const banner = document.getElementById("users-active-banner");
      if (banner) banner.textContent = `Active Session: ${u.name} • ${u.role} (${u.unit})`;

      // Dim restricted sidebar items visually so staff immediately see permitted vs locked modules
      document.querySelectorAll(".step-card").forEach(card => {
        const step = card.dataset.step;
        const reqRight = STEP_RIGHT_MAP[step];
        if (reqRight && !hasRight(reqRight)) {
          card.classList.add("opacity-45");
          card.title = "Restricted by Role Rights";
        } else {
          card.classList.remove("opacity-45");
          card.title = "";
        }
      });

      // Disable Book New Sale Order CTA if user lacks saleOrders right
      document.querySelectorAll("button[onclick*='openNewSaleOrderModal']").forEach(btn => {
        if (!hasRight("saleOrders")) {
          btn.classList.add("opacity-50", "cursor-not-allowed");
        } else {
          btn.classList.remove("opacity-50", "cursor-not-allowed");
        }
      });
    }

    function switchActiveUser(userId) {
      const target = state.users.find(u => u.id === userId);
      if (!target) return;
      state.activeUserId = target.id;
      saveFlowState();
      showToast(`Switched active session to ${target.name} (${target.role}).`, "info");
      const currentHash = window.location.hash.replace("#", "").trim() || "dashboard";
      const reqRight = STEP_RIGHT_MAP[currentHash];
      if (reqRight && !hasRight(reqRight)) {
        switchStep("dashboard");
      }
    }

    function openPinUnlockModal() {
      const sel = document.getElementById("pin-modal-user-select");
      if (sel) {
        sel.innerHTML = state.users.filter(u => u.active).map(u =>
          `<option value="${u.id}" ${u.id === state.activeUserId ? "selected" : ""}>${u.name} — ${u.role}</option>`
        ).join("");
      }
      document.getElementById("pin-modal-input").value = "";
      document.getElementById("pin-modal").classList.remove("hidden");
      document.getElementById("pin-modal").classList.add("flex");
    }

    function verifyAndActivateUserPin(e) {
      e.preventDefault();
      const userId = document.getElementById("pin-modal-user-select").value;
      const pinVal = document.getElementById("pin-modal-input").value.trim();
      const target = state.users.find(u => u.id === userId);
      if (!target) return;
      if (target.pin !== pinVal) {
        showToast("Invalid 4-digit PIN. Please try again.", "warning");
        return;
      }
      state.activeUserId = target.id;
      saveFlowState();
      closeModal("pin-modal");
      showToast(`PIN verified! Logged in as ${target.name} (${target.role}).`, "success");
    }

    function renderUsersAndRights() {
      const tbody = document.getElementById("users-list-tbody");
      const matrixBody = document.getElementById("rights-matrix-tbody");
      const countBadge = document.getElementById("users-count-badge");
      if (!tbody || !matrixBody) return;

      if (countBadge) countBadge.textContent = `${state.users.length} users`;

      tbody.innerHTML = state.users.map((u, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="py-3 px-4">
            <div class="font-bold text-slate-900">${u.name} ${u.id === state.activeUserId ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">Current</span>' : ''}</div>
            <div class="text-[11px] font-mono text-slate-500">@${u.login}</div>
          </td>
          <td class="py-3 px-4">
            <div class="font-bold text-indigo-700">${u.role}</div>
            <div class="text-[11px] text-slate-500">${u.unit}</div>
          </td>
          <td class="py-3 px-4 font-mono font-bold text-slate-700">${u.pin}</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${u.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}">${u.active ? 'Active' : 'Disabled'}</span>
          </td>
          <td class="py-3 px-4 text-right">
            <div class="inline-flex gap-1.5">
              <button onclick="switchActiveUser('${u.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold">
                Use Login
              </button>
              ${u.id !== "USR-01" ? `
                <button onclick="toggleUserActive(${idx})" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">
                  ${u.active ? 'Disable' : 'Enable'}
                </button>
                <button onclick="deleteSystemUser(${idx})" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold">
                  ✕
                </button>
              ` : ''}
            </div>
          </td>
        </tr>
      `).join("");

      const rightKeys = ["saleOrders", "cuttingSlips", "allocation", "receivingFg", "taxInvoice", "mastersReports", "excelExport", "manageUsers"];
      matrixBody.innerHTML = state.users.map((u, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="py-2.5 px-3 text-left">
            <div class="font-bold text-slate-900">${u.name}</div>
            <div class="text-[10px] font-semibold text-slate-500">${u.role}</div>
          </td>
          ${rightKeys.map(rk => `
            <td class="py-2.5 px-2">
              <input type="checkbox" ${u.rights[rk] ? "checked" : ""} ${u.id === "USR-01" && rk === "manageUsers" ? "disabled" : ""} onchange="toggleUserRight(${idx}, '${rk}', this.checked)" class="w-4 h-4 rounded accent-indigo-600 cursor-pointer">
            </td>
          `).join("")}
        </tr>
      `).join("");
    }

    function addSystemUser(e) {
      e.preventDefault();
      if (!hasRight("manageUsers")) {
        showToast("Only Admin / Users Manager can add staff accounts.", "warning");
        return;
      }
      const role = document.getElementById("usr-role").value;
      const preset = ROLE_PRESETS[role] || ROLE_PRESETS["Floor Supervisor"];
      const newUsr = {
        id: `USR-${String(state.users.length + 1).padStart(2, "0")}`,
        name: document.getElementById("usr-name").value.trim(),
        login: document.getElementById("usr-login").value.trim().toLowerCase(),
        pin: document.getElementById("usr-pin").value.trim() || "1234",
        role,
        unit: document.getElementById("usr-unit").value,
        active: true,
        rights: JSON.parse(JSON.stringify(preset))
      };
      state.users.push(newUsr);
      saveFlowState();
      document.getElementById("usr-name").value = "";
      document.getElementById("usr-login").value = "";
      showToast(`Created user "${newUsr.name}" with ${role} rights.`, "success");
    }

    function toggleUserRight(userIdx, rightKey, checked) {
      if (!hasRight("manageUsers")) {
        showToast("Permission denied to modify rights.", "warning");
        renderUsersAndRights();
        return;
      }
      if (state.users[userIdx]) {
        state.users[userIdx].rights[rightKey] = checked;
        saveFlowState();
      }
    }

    function toggleUserActive(userIdx) {
      if (!hasRight("manageUsers")) return;
      state.users[userIdx].active = !state.users[userIdx].active;
      saveFlowState();
    }

    function deleteSystemUser(userIdx) {
      if (!hasRight("manageUsers")) return;
      state.users.splice(userIdx, 1);
      saveFlowState();
      showToast("Removed staff user account.", "info");
    }

    function updateStepperBadges() {
      const fgTotalPcs = state.finishedGoods.reduce((s, f) => s + f.passedQty, 0);
      const qtnList = state.quotations || [];
      document.getElementById("step-sub-masters").textContent = `${state.masterProducts.length} items • ${state.masterClients.length} clients`;

      if (document.getElementById("badge-step-quot")) document.getElementById("badge-step-quot").textContent = qtnList.length;
      if (document.getElementById("step-sub-quot")) document.getElementById("step-sub-quot").textContent = `${qtnList.length} quotations`;

      document.getElementById("badge-step-4").textContent = state.saleOrders.length;
      document.getElementById("step-sub-so").textContent = `${state.saleOrders.length} active orders`;

      document.getElementById("badge-step-5").textContent = state.cuttingSlips.length;
      document.getElementById("step-sub-cut").textContent = `${state.cuttingSlips.length} slips`;

      document.getElementById("badge-step-6").textContent = state.allocations.length;
      document.getElementById("step-sub-alloc").textContent = `${state.allocations.length} tailor runs`;

      document.getElementById("badge-step-7").textContent = state.finishedGoods.length;
      document.getElementById("step-sub-fg").textContent = `${fgTotalPcs} pcs in store`;

      document.getElementById("badge-step-8").textContent = state.invoices.length;
      document.getElementById("step-sub-inv").textContent = `${state.invoices.length} invoices`;
    }

    function openQuotationPageOrModal() {
      if (typeof openNewSaleOrderModal === "function") {
        openNewSaleOrderModal();
        const soIdInput = document.getElementById("so-id");
        if (soIdInput) soIdInput.value = `QTN-H/26-27/${1041 + ((state.quotations && state.quotations.length) || 0)}`;
        const refInput = document.getElementById("so-order-ref");
        if (refInput) refInput.value = "QUOTATION • VALID 15 DAYS";
        const modalTitle = document.querySelector("#new-so-modal h3");
        if (modalTitle) modalTitle.textContent = "Pre-Sales: Create New Quotation (Sale Order Print Format)";
      }
    }

    function openQuotationPrint(qtnId) {
      const qtn = (state.quotations || []).find(x => x.id === qtnId);
      if (!qtn) return;
      state.saleOrders.unshift({ ...qtn, orderRef: qtn.orderRef || `QUOTATION • VALID ${qtn.validUntil || "15D"}` });
      openSaleOrderPrint(qtn.id);
      state.saleOrders.shift();
      document.getElementById("print-modal-title").textContent = `Quotation (Sale Order Format) — ${qtn.id}`;
      const docBanner = document.querySelector("#print-area .text-\\[15px\\]");
      if (docBanner) docBanner.textContent = "QUOTATION / PROFORMA ESTIMATE";
    }

    function renderQuotationsPage() {
      const tbody = document.getElementById("quotations-tbody");
      if (!tbody) return;
      if (!Array.isArray(state.quotations)) state.quotations = [];

      const subEl = document.getElementById("step-sub-quot");
      const badgeEl = document.getElementById("badge-step-quot");
      if (subEl) subEl.textContent = `${state.quotations.length} quotations`;
      if (badgeEl) badgeEl.textContent = state.quotations.length;

      tbody.innerHTML = state.quotations.map((qtn, idx) => {
        const taxable = (Number(qtn.totalQty) || 0) * (Number(qtn.rate) || 0);
        const grand = taxable * (1 + (Number(qtn.gstPct) || 5) / 100);
        const done = qtn.status === "Converted to SO";
        return `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-3.5 px-4 font-bold text-xs text-slate-900">
              ${qtn.id}
              <div class="text-[11px] font-normal text-slate-500">${qtn.date || ""}</div>
            </td>
            <td class="py-3.5 px-4 text-xs">
              <div class="font-bold text-slate-800">${qtn.client || ""}</div>
              <div class="font-mono text-[11px] text-slate-500">${qtn.gstin || ""}</div>
            </td>
            <td class="py-3.5 px-4 text-xs">
              <div class="font-bold text-slate-900">${qtn.style || ""}</div>
              <div class="text-[11px] text-slate-500">${qtn.cloth || ""} ${qtn.colour ? "• " + qtn.colour : ""}</div>
            </td>
            <td class="py-3.5 px-4 text-xs font-extrabold text-indigo-700">${qtn.totalQty || 0} pcs</td>
            <td class="py-3.5 px-4 text-xs font-extrabold text-slate-900">${formatINR2(grand)}</td>
            <td class="py-3.5 px-4">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${done ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-teal-50 text-teal-800 border border-teal-200"}">
                ${qtn.status || "Open Quotation"}
              </span>
            </td>
            <td class="py-3.5 px-4 text-right">
              <div class="inline-flex flex-wrap justify-end gap-1.5">
                <button onclick="openQuotationPrint('${qtn.id}')" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
                  Print Quotation
                </button>
                ${!done ? `
                  <button onclick="convertQuotationToSaleOrder(${idx})" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
                    Convert to SO →
                  </button>
                ` : `
                  <button onclick="switchStep('sale-orders')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                    View SO (${qtn.convertedSoId || "Booked"})
                  </button>
                `}
              </div>
            </td>
          </tr>
        `;
      }).join("") || `<tr><td colspan="7" class="py-8 text-center text-slate-400">No quotations yet. Click "+ Create Quotation" above.</td></tr>`;
    }

    function convertQuotationToSaleOrder(idx) {
      const qtn = state.quotations[idx];
      if (!qtn) return;
      const newSoId = `SOD-H/26-27/${3496 + state.saleOrders.length + 1}`;
      state.saleOrders.unshift({
        ...JSON.parse(JSON.stringify(qtn)),
        id: newSoId,
        orderRef: `FROM ${qtn.id}`,
        date: new Date().toISOString().split("T")[0],
        stage: "New Sale Order"
      });
      qtn.status = "Converted to SO";
      qtn.convertedSoId = newSoId;
      saveFlowState();
      switchStep("sale-orders");
      showToast(`Converted ${qtn.id} into Sale Order ${newSoId}.`, "success");
    }

    function getInvoiceAgeDays(dateStr) {
      if (!dateStr) return 0;
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return 0;
      return Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000));
    }


    function dueEscape(value) {
      return String(value == null ? "" : value).replace(/[&<>"']/g, c => ({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      }[c]));
    }

    function openManufacturingDueOrder(soId) {
      const so = (state.saleOrders || []).find(x => String(x.id) === String(soId));
      if (!so) { showToast("Sale Order not found.", "warning"); return; }

      const items = Array.isArray(so.items) && so.items.length ? so.items : [{
        style: so.style || "Garment Item", cloth: so.cloth || "", colour: so.colour || "",
        qty: Number(so.totalQty) || 0, sizes: so.sizes || {}
      }];
      const slips = (state.cuttingSlips || []).filter(x => x.soId === so.id);
      const allocations = (state.allocations || []).filter(x => x.soId === so.id);
      const fgRows = (state.finishedGoods || []).filter(x => x.soId === so.id);
      const fgTotal = fgRows.reduce((s, x) => s + (Number(x.passedQty) || 0), 0);
      const orderQty = Number(so.totalQty) || items.reduce((s, x) => s + (Number(x.qty) || 0), 0);
      const pending = Math.max(0, orderQty - fgTotal);
      const stitched = allocations.reduce((s, x) => s + (Number(x.stitchedQty) || 0), 0);
      const allocated = allocations.reduce((s, x) => s + (Number(x.totalQty) || 0), 0);

      document.getElementById("due-so-detail-title").textContent = so.id;
      document.getElementById("due-so-detail-sub").textContent =
        `${so.client || ""} • ${so.date || ""} • ${so.stage || "New Sale Order"}`;

      const kpis = [["Order Qty", orderQty], ["FG Received", fgTotal],
        ["Pending Qty", pending], ["Stitched WIP", Math.max(0, stitched - fgTotal)]];
      document.getElementById("due-so-detail-kpis").innerHTML = kpis.map(([label, value]) => `
        <div class="bg-white border border-slate-200 rounded-xl p-3">
          <div class="text-[10px] uppercase font-bold text-slate-500">${label}</div>
          <div class="text-xl font-extrabold text-slate-900 mt-1">${Number(value).toLocaleString("en-IN")} <span class="text-[10px] text-slate-400">pcs</span></div>
        </div>`).join("");

      document.getElementById("due-so-detail-items").innerHTML = items.map((it, idx) => {
        const qty = Number(it.qty) || Object.values(it.sizes || {}).reduce((s, v) => s + (Number(v) || 0), 0);
        const itemStyle = String(it.style || "").trim().toLowerCase();
        const matchingFG = fgRows.filter(f => String(f.style || "").trim().toLowerCase() === itemStyle);
        let received = matchingFG.reduce((s, f) => s + (Number(f.passedQty) || 0), 0);
        let statusText = "Not yet received";
        if (items.length === 1 && matchingFG.length === 0) {
          received = fgTotal;
        } else if (matchingFG.length) {
          statusText = "Partly / fully received";
        } else if (items.length > 1 && fgRows.length) {
          statusText = "FG received — item not identified";
        }
        received = Math.min(qty, received);
        const bal = Math.max(0, qty - received);
        if (bal === 0) statusText = "Received / completed";
        const sizeText = Object.entries(it.sizes || {}).filter(([,v]) => Number(v) > 0)
          .map(([s,v]) => `${s}: ${v}`).join(" • ");
        const unitNames = [...new Set(allocations.map(a => a.unit).filter(Boolean))].join(", ") || "Not allocated";
        const tailorNames = [...new Set(allocations.map(a => a.tailor).filter(Boolean))].join(", ") || "Not assigned";
        return `<tr>
          <td class="p-3"><div class="font-bold text-slate-900">${idx+1}. ${dueEscape(it.style || "Item")}</div>
            <div class="text-[10px] text-slate-500">${dueEscape([it.cloth,it.colour].filter(Boolean).join(" • "))}</div>
            <div class="text-[10px] text-slate-400">${dueEscape(sizeText)}</div></td>
          <td class="p-3 text-right font-bold">${qty}</td>
          <td class="p-3 text-right font-bold text-emerald-700">${received}</td>
          <td class="p-3 text-right font-extrabold ${bal ? "text-rose-700" : "text-emerald-700"}">${bal}</td>
          <td class="p-3">${dueEscape(statusText)}</td>
          <td class="p-3"><div class="font-semibold">${dueEscape(unitNames)}</div><div class="text-[10px] text-slate-500">${dueEscape(tailorNames)}</div></td>
        </tr>`;
      }).join("");

      const prod = document.getElementById("due-so-detail-production");
      prod.innerHTML = `
        <div><b>Cutting Slip:</b> ${slips.length ? slips.map(s => dueEscape(s.slipId) + " — " + dueEscape(s.status || "Generated")).join(", ") : "Not generated"}</div>
        <div><b>Allocated:</b> ${allocated} pcs</div>
        <div><b>Stitched logged:</b> ${stitched} pcs</div>
        <div><b>Production stage:</b> ${dueEscape(so.stage || "New Sale Order")}</div>
      `;
      document.getElementById("due-so-detail-note").textContent =
        items.length > 1 && fgRows.length
          ? "This Sale Order has multiple item lines, but existing Finished Goods entries are linked to the order/style summary, not to a specific item line. The popup marks unidentifiable receipts rather than assigning them to the wrong item. For exact item-wise received quantities, FG receiving must record the selected Sale Order item."
          : "Pending = item ordered quantity minus QC-passed Finished Goods received. WIP is shown separately and is already included within pending quantity.";
      const modalEl = document.getElementById("due-so-detail-modal");
      modalEl.classList.remove("hidden"); modalEl.classList.add("flex");
    }


    function renderDueListPage() {
      const tbody = document.getElementById("due-list-tbody");
      if (!tbody) return;
      const setTxt = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
      const orders = (state.saleOrders || []).map(so => {
        const items = Array.isArray(so.items) && so.items.length ? so.items : [];
        const slips = (state.cuttingSlips || []).filter(x => x.soId === so.id);
        const allocs = (state.allocations || []).filter(x => x.soId === so.id);
        const fg = (state.finishedGoods || []).filter(x => x.soId === so.id);
        const qty = Number(so.totalQty) || items.reduce((s,x) => s + (Number(x.qty)||0), 0);
        const passed = fg.reduce((s,x) => s + (Number(x.passedQty)||0), 0);
        const pending = Math.max(0, qty - passed);
        const stitched = allocs.reduce((s,x) => s + (Number(x.stitchedQty)||0), 0);
        const wip = Math.max(0, Math.min(pending, stitched - passed));
        const unit = [...new Set(allocs.map(x => x.unit).filter(Boolean))].join(", ");
        const tailor = [...new Set(allocs.map(x => x.tailor).filter(Boolean))].join(", ");
        const due = so.deliveryDate || so.deliveryDue || so.dueDate || so.expectedDelivery || "";
        const overdue = due && new Date(due) < new Date(new Date().toDateString()) && pending > 0;
        const style = so.style || items.map(x => x.style).filter(Boolean).join(", ");
        const colour = so.colour || items.map(x => x.colour).filter(Boolean).join(", ");
        const sizeText = items.length
          ? items.map(x => `${x.style || "Item"}: ${Object.entries(x.sizes || {}).filter(([,v]) => Number(v)>0).map(([s,v]) => `${s}/${v}`).join("+")}`).join(" | ")
          : Object.entries(so.sizes || {}).filter(([,v]) => Number(v)>0).map(([s,v]) => `${s}/${v}`).join("+");
        const stage = pending === 0 ? "Completed / FG Received" :
          allocs.length ? "Tailor / Stitching" : slips.length ? "Cutting Slip Generated" : (so.stage || "Awaiting Cutting");
        return {so, qty, passed, pending, stitched, wip, slips, allocs, unit, tailor, due, overdue, style, colour, sizeText, stage};
      });

      const search = (document.getElementById("due-search")?.value || "").toLowerCase().trim();
      const mode = document.getElementById("due-status-filter")?.value || "PENDING";
      const unitFilter = document.getElementById("due-unit-filter")?.value || "ALL";
      const from = document.getElementById("due-from-date")?.value || "";
      const to = document.getElementById("due-to-date")?.value || "";
      const rows = orders.filter(r => {
        const hay = [r.so.id,r.so.client,r.style,r.colour,r.unit,r.tailor].join(" ").toLowerCase();
        if (search && !hay.includes(search)) return false;
        if (unitFilter !== "ALL" && ![r.unit, r.tailor].join(" ").includes(unitFilter)) return false;
        if (from && (!r.due || r.due < from)) return false;
        if (to && (!r.due || r.due > to)) return false;
        if (mode === "PENDING" && r.pending <= 0) return false;
        if (mode === "OVERDUE" && !r.overdue) return false;
        if (mode === "WIP" && r.wip <= 0) return false;
        if (mode === "CUTTING" && (r.slips.length || r.pending <= 0)) return false;
        if (mode === "STITCHING" && !r.allocs.length) return false;
        if (mode === "FG" && (r.pending <= 0 || r.stitched <= r.passed)) return false;
        return true;
      });

      const openOrders = orders.filter(x => x.pending > 0);
      setTxt("due-kpi-billed", openOrders.length);
      setTxt("due-kpi-billed-sub", `${orders.length} total sale orders`);
      setTxt("due-kpi-paid", `${openOrders.reduce((s,x)=>s+x.pending,0).toLocaleString("en-IN")} pcs`);
      setTxt("due-kpi-balance", `${openOrders.reduce((s,x)=>s+x.wip,0).toLocaleString("en-IN")} pcs`);
      setTxt("due-kpi-balance-sub", "Stitched WIP within pending quantity");
      setTxt("due-kpi-overdue", orders.filter(x=>x.overdue).length);
      setTxt("due-kpi-overdue-sub", "Orders past promised delivery date");
      setTxt("due-table-count", `${rows.length} order(s)`);

      tbody.innerHTML = rows.map(r => `
        <tr class="hover:bg-indigo-50/50 border-b border-slate-100">
          <td class="py-3 px-3">
            <button type="button" onclick="openManufacturingDueOrder('${dueEscape(r.so.id)}')" class="font-extrabold text-indigo-700 hover:underline text-left">${dueEscape(r.so.id)}</button>
            <div class="text-[10px] text-slate-500">${dueEscape(r.so.date || "")}</div>
          </td>
          <td class="py-3 px-3"><div class="font-bold">${dueEscape(r.so.client || "")}</div><div class="text-[10px] text-slate-500">${dueEscape(r.so.gstin || "")}</div></td>
          <td class="py-3 px-3"><div class="font-semibold">${dueEscape(r.style)}</div><div class="text-[10px] text-slate-500">${dueEscape(r.colour)}</div></td>
          <td class="py-3 px-3 text-[10px]">${dueEscape(r.sizeText)}</td>
          <td class="py-3 px-3 text-right font-extrabold">${r.qty}</td>
          <td class="py-3 px-3 text-center">${r.slips.length ? dueEscape(r.slips.map(x=>x.slipId).join(", ")) : "—"}</td>
          <td class="py-3 px-3 text-right text-amber-700 font-bold">${r.wip}</td>
          <td class="py-3 px-3 text-right">${r.stitched}</td>
          <td class="py-3 px-3 text-right text-emerald-700 font-bold">${r.passed}</td>
          <td class="py-3 px-3 text-right text-rose-700 font-extrabold">${r.pending}</td>
          <td class="py-3 px-3">${dueEscape([r.unit,r.tailor].filter(Boolean).join(" / ") || "Not assigned")}</td>
          <td class="py-3 px-3">${dueEscape(r.due || "—")}</td>
          <td class="py-3 px-3"><span class="px-2 py-1 rounded-full text-[10px] font-bold ${r.pending===0?"bg-emerald-50 text-emerald-700":r.overdue?"bg-rose-50 text-rose-700":"bg-amber-50 text-amber-800"}">${dueEscape(r.overdue ? "Overdue • " + r.stage : r.stage)}</span></td>
          <td class="py-3 px-3"><button onclick="openManufacturingDueOrder('${dueEscape(r.so.id)}')" class="px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white text-[10px] font-bold">View Items</button></td>
        </tr>`).join("") || `<tr><td colspan="14" class="px-4 py-10 text-center text-slate-500">No sale orders match the selected filters.</td></tr>`;
    }


    function exportDueListCsv() {
      const rows = [["Sale Order","Date","Client","Item","Order Qty","FG Passed","Pending Qty","Stitched Qty","Cutting Slip","Unit","Tailor","Stage"]];
      (state.saleOrders || []).forEach(so => {
        const fg = (state.finishedGoods || []).filter(x=>x.soId===so.id).reduce((s,x)=>s+(Number(x.passedQty)||0),0);
        const alloc = (state.allocations || []).filter(x=>x.soId===so.id);
        const slip = (state.cuttingSlips || []).filter(x=>x.soId===so.id).map(x=>x.slipId).join("; ");
        const items = Array.isArray(so.items) && so.items.length ? so.items : [{style:so.style,qty:so.totalQty}];
        items.forEach(it => rows.push([so.id,so.date,so.client,it.style,it.qty,fg,Math.max(0,(Number(so.totalQty)||0)-fg),
          alloc.reduce((s,x)=>s+(Number(x.stitchedQty)||0),0),slip,
          [...new Set(alloc.map(x=>x.unit).filter(Boolean))].join("; "),
          [...new Set(alloc.map(x=>x.tailor).filter(Boolean))].join("; "),so.stage]));
      });
      const csv = rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g,'""')}"`).join(",")).join("\n");
      const url = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));
      const a=document.createElement("a"); a.href=url; a.download=`ST_Traders_Manufacturing_Due_${new Date().toISOString().split("T")[0]}.csv`; a.click(); URL.revokeObjectURL(url);
      showToast("Exported Manufacturing Due CSV.","success");
    }

    function renderAllSteps() {
      applyRbacUiRestrictions();
      updateStepperBadges();
      renderUsersAndRights();
      renderDashboardOverview();
      renderTrackingPage();
      renderMastersPage();
      renderProductListPage();
      renderDeliveryChallansPage();
      renderReportsPage();
      renderQuotationsPage();
      renderSaleOrders();
      renderCuttingSlips();
      renderAllocations();
      renderFinishedGoods();
      renderTaxInvoices();
      renderDueListPage();
    }

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") toggleMobileSidebar(false);
    });
    window.addEventListener("resize", () => {
      if (!window.matchMedia("(max-width: 767px)").matches) toggleMobileSidebar(false);
    });

    window.addEventListener("DOMContentLoaded", () => {
      renderAllSteps();
      const dcDate=document.getElementById("dc-date"); if(dcDate) dcDate.value=new Date().toISOString().slice(0,10);
      const hash = window.location.hash.replace("#", "").trim();
      if (["dashboard", "tracking", "masters", "product-list", "delivery-challan", "reports", "users", "quotations", "sale-orders", "cutting-slips", "allocation", "receiving-fg", "tax-invoice", "due-list"].includes(hash)) {
        switchStep(hash);
      } else {
        switchStep("dashboard");
      }
    });
