document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("header");
    const scrollProgress = document.getElementById("scrollProgress");
    const burger = document.getElementById("burger");
    const nav = document.getElementById("nav");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = `${pct}%`;
        header.classList.toggle("scrolled", scrollTop > 20);
    });

    burger.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => nav.classList.remove("open"));
    });

    const revealItems = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((el) => revealObserver.observe(el));

    const counters = document.querySelectorAll(".counter");
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = Number(el.dataset.target);
            const suffix = el.dataset.suffix || "";
            const duration = 1200;
            const start = performance.now();

            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const val = Math.round(target * eased);
                el.textContent = `${val}${suffix}`;
                if (progress < 1) requestAnimationFrame(tick);
            }

            requestAnimationFrame(tick);
            counterObserver.unobserve(el);
        });
    }, { threshold: 0.4 });

    counters.forEach((c) => counterObserver.observe(c));

    const translations = {
        en: {
            nav_catalog: "Catalog",
            nav_logistics: "Cold-Chain",
            nav_calc: "Calculator",
            nav_compliance: "Compliance",
            nav_faq: "FAQ",
            nav_cta: "Request Quote",
            hero_eyebrow: "EU ORGANIC CERTIFIED • HS 0811 • DIRECT B2B EXPORT",
            hero_title: "Pure Carpathian Organic Berries, <em>Shock-Frozen</em> for the Netherlands",
            hero_lead: "Direct wholesale IQF supply of wild bilberries, red raspberries, and blackberries to Dutch importers, food manufacturers, and European distribution hubs via Rotterdam.",
            hero_btn_1: "Request Commercial Offer",
            hero_btn_2: "Estimate Contract Value",
            kpi_1: "EUR NL Annual Berry Import",
            kpi_2: "Whole Intact Berry Grade",
            kpi_3: "EU Customs Duty Rate",
            cat_kicker: "EXPORT ASSORTMENT",
            cat_title: "Industrial IQF Berry Specifications",
            cat_sub: "Optical laser-sorted, metal-detected, and packed in 10 kg food-grade blue-liner cartons or 500 kg octabins.",
            log_kicker: "COLD-CHAIN LOGISTICS",
            log_title: "Interactive Export Corridor to the Netherlands",
            log_sub: "Click each checkpoint to inspect temperature protocols, transit times, and customs documentation.",
            calc_kicker: "WHOLESALE ESTIMATOR",
            calc_title: "B2B Shipment & Contract Calculator",
            calc_sub: "Configure tonnage, packaging format, and Incoterms 2020 to calculate indicative EUR pricing.",
            comp_kicker: "QUALITY & REGULATORY ASSURANCE",
            comp_title: "Built for European Food Safety Standards",
            rfq_title: "Request a Tailored EUR Commercial Offer",
            rfq_sub: "Submit your tonnage and delivery preferences to receive seasonal pricing, Eurofins specifications, and sample dispatch options within 24 hours."
        },
        nl: {
            nav_catalog: "Assortiment",
            nav_logistics: "Koelketen",
            nav_calc: "Calculator",
            nav_compliance: "Certificering",
            nav_faq: "FAQ",
            nav_cta: "Offerte Aanvragen",
            hero_eyebrow: "EU BIOLOGISCH GECERTIFICEERD • HS 0811 • DIRECTE B2B EXPORT",
            hero_title: "Pure Biologische Karpatenbessen, <em>IQF Gevroren</em> voor Nederland",
            hero_lead: "Directe groothandelslevering van wilde bosbessen, frambozen en bramen aan Nederlandse importeurs, voedselproducenten en distributiecentra via Rotterdam.",
            hero_btn_1: "Vraag Offerte Aan",
            hero_btn_2: "Bereken Contractwaarde",
            kpi_1: "EUR NL Jaarlijkse Bessenimport",
            kpi_2: "Hele Intacte Bessenkwaliteit",
            kpi_3: "EU Invoerrechten Tarief",
            cat_kicker: "EXPORTASSORTIMENT",
            cat_title: "Industriële IQF Bessenspecificaties",
            cat_sub: "Optisch lasergesorteerd, metaalgedetecteerd en verpakt in 10 kg dozen of 500 kg octabins voor de EU-voedingsindustrie.",
            log_kicker: "KOELKETEN LOGISTIEK",
            log_title: "Interactieve Exportcorridor naar Nederland",
            log_sub: "Klik op elk controlepunt voor temperatuurprotocollen, transittijden en douanedocumentatie.",
            calc_kicker: "GROOTHANDEL CALCULATOR",
            calc_title: "B2B Zending & Contractcalculator",
            calc_sub: "Stel tonnage, verpakking en Incoterms 2020 in voor een indicatieve prijsberekening in EUR.",
            comp_kicker: "KWALITEIT & REGELGEVING",
            comp_title: "Gebouwd voor Europese Voedselveiligheid",
            rfq_title: "Vraag een EUR-Offerte op Maat Aan",
            rfq_sub: "Geef uw gewenste tonnage en leveringsvoorwaarden door en ontvang binnen 24 uur actuele prijzen en Eurofins-specificaties."
        }
    };

    const langBtns = document.querySelectorAll(".lang-btn");
    langBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const lang = btn.dataset.lang;
            langBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            document.documentElement.lang = lang;

            document.querySelectorAll("[data-i18n]").forEach((node) => {
                const key = node.dataset.i18n;
                if (translations[lang][key]) {
                    node.innerHTML = translations[lang][key];
                }
            });
        });
    });

    const filterTabs = document.querySelectorAll(".filter-tab");
    const productCards = document.querySelectorAll(".product-card");

    filterTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            filterTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            const category = tab.dataset.filter;

            productCards.forEach((card) => {
                const show = category === "all" || card.dataset.category === category;
                card.classList.toggle("hidden", !show);
            });
        });
    });

    const corridorStages = [
        {
            tag: "STAGE 01 • HOUR 0",
            temp: "-35°C → -20°C",
            title: "Shock Freezing, Laser Sorting & Reefer Pre-Cooling",
            desc: "Freshly harvested organic berries are frozen within 4 hours in fluidised-bed IQF tunnels at -35°C, passed through optical sorters and metal detectors, packed into 10 kg blue-liner cartons, and loaded into pre-cooled -20°C reefer trailers.",
            docs: ["Eurofins Lab Report", "Batch Traceability QR", "Packing List & Invoice"]
        },
        {
            tag: "STAGE 02 • HOURS 6–14",
            temp: "-18.6°C LIVE",
            title: "EU Customs & TRACES NT Electronic Clearance",
            desc: "At the Ukraine–EU border, shipments clear under 0% tariff preference using EUR.1 origin certification and pre-validated TRACES NT Electronic Certificates of Inspection (COI) linked to our accredited EU organic certifier.",
            docs: ["TRACES NT COI", "EUR.1 / REX Origin", "Phytosanitary Certificate"]
        },
        {
            tag: "STAGE 03 • HOURS 42–56",
            temp: "-18.4°C LIVE",
            title: "Venlo Agro Distribution Hub (Netherlands)",
            desc: "Direct corridor entry into the Netherlands via the Venlo logistics cluster, enabling rapid cross-docking to Dutch dairy, smoothie, and bakery facilities across Gelderland, Noord-Brabant, and Limburg.",
            docs: ["CMR Waybill", "IoT Thermal Log PDF", "Pallet Hygiene Check"]
        },
        {
            tag: "STAGE 04 • HOURS 48–72",
            temp: "-18.2°C HANDOVER",
            title: "Port of Rotterdam Cold Storage & Final DAP Handover",
            desc: "Unloading at buyer-designated Rotterdam deep-freeze facilities or European re-export terminals with full temperature continuity verification and digital delivery confirmation.",
            docs: ["Signed POD / CMR", "Final Temperature Audit", "SEPA EUR Settlement"]
        }
    ];

    const corridorBtns = document.querySelectorAll(".corridor-btn");
    const stageTag = document.getElementById("stageTag");
    const stageTemp = document.getElementById("stageTemp");
    const stageTitle = document.getElementById("stageTitle");
    const stageDesc = document.getElementById("stageDesc");
    const stageDocs = document.getElementById("stageDocs");

    corridorBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            corridorBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const data = corridorStages[Number(btn.dataset.stage)];
            stageTag.textContent = data.tag;
            stageTemp.textContent = data.temp;
            stageTitle.textContent = data.title;
            stageDesc.textContent = data.desc;
            stageDocs.innerHTML = data.docs.map((d) => `<span>${d}</span>`).join("");
        });
    });

    const calcProduct = document.getElementById("calcProduct");
    const calcVolume = document.getElementById("calcVolume");
    const calcVolumeLabel = document.getElementById("calcVolumeLabel");
    const calcIncoterms = document.getElementById("calcIncoterms");
    const calcPack = document.getElementById("calcPack");
    const estTotal = document.getElementById("estTotal");
    const estUnitRate = document.getElementById("estUnitRate");
    const estTrucks = document.getElementById("estTrucks");
    const estPallets = document.getElementById("estPallets");
    const estTransit = document.getElementById("estTransit");
    const transferQuote = document.getElementById("transferQuote");
    const rfqSummaryInput = document.getElementById("rfqSummaryInput");

    function recalc() {
        const base = Number(calcProduct.value);
        const volume = Number(calcVolume.value);
        const freight = Number(calcIncoterms.value);
        const packDelta = Number(calcPack.value);
        const perTon = base + freight + packDelta;
        const total = perTon * volume;
        const perKg = (perTon / 1000).toFixed(2);
        const trucks = Math.ceil(volume / 20);
        const pallets = trucks * 33;

        calcVolumeLabel.textContent = `${volume} MT`;
        estTotal.textContent = `€${total.toLocaleString("en-US")}`;
        estUnitRate.textContent = `€${perKg} / kg (${freight === 0 ? "FCA" : "DAP NL"})`;
        estTrucks.textContent = `${trucks} FTL`;
        estPallets.textContent = `${pallets} pallets`;
        estTransit.textContent = freight === 0 ? "24h Loading" : "48–72 hours";
    }

    [calcProduct, calcVolume, calcIncoterms, calcPack].forEach((input) => {
        input.addEventListener("input", recalc);
        input.addEventListener("change", recalc);
    });

    function buildSummaryString() {
        const prod = calcProduct.options[calcProduct.selectedIndex].dataset.name;
        const vol = calcVolume.value;
        const pack = calcPack.options[calcPack.selectedIndex].dataset.label;
        const terms = calcIncoterms.options[calcIncoterms.selectedIndex].dataset.label;
        return `${prod} — ${vol} MT | ${pack} | ${terms}`;
    }

    transferQuote.addEventListener("click", () => {
        rfqSummaryInput.value = buildSummaryString();
        document.getElementById("rfq").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll(".quote-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
            calcProduct.value = btn.dataset.price;
            recalc();
            document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
        });
    });

    const labSpecs = {
        bilberry: {
            hs: "HS 0811 90 50",
            title: "Organic Wild Bilberry (Vaccinium myrtillus)",
            price: "2950",
            items: [
                ["Berry Size", "5 – 11 mm wild forest"],
                ["Whole Berries", "Min. 98% intact"],
                ["Brix Value", "9.5° – 12.0°"],
                ["Foreign Matter", "0% (laser + X-ray sorted)"],
                ["Storage Temp", "-18°C or colder"],
                ["Shelf Life", "24 months from IQF date"],
                ["Microbiology", "EC 2073/2005 compliant"],
                ["Organic Cert", "EU Organic + TRACES COI"]
            ]
        },
        raspberry: {
            hs: "HS 0811 20 31",
            title: "Organic Red Raspberry (Rubus idaeus)",
            price: "2800",
            items: [
                ["Varieties", "Polka / Polana"],
                ["Grade Split", "Whole 95/5 or Crumble"],
                ["Brix Value", "8.5° – 11.0°"],
                ["Metal Detection", "Fe 1.5mm / Non-Fe 2.0mm / SS 2.5mm"],
                ["Storage Temp", "-18°C or colder"],
                ["Shelf Life", "24 months from IQF date"],
                ["Packaging", "10 kg carton w/ blue PE liner"],
                ["Organic Cert", "EU Organic, HACCP, FSSC 22000"]
            ]
        },
        blackberry: {
            hs: "HS 0811 20 39",
            title: "Organic Blackberry (Rubus fruticosus)",
            price: "2600",
            items: [
                ["Varieties", "Loch Ness / Triple Crown"],
                ["Berry Diameter", "15 – 28 mm uniform"],
                ["Brix Value", "9.0° – 11.5°"],
                ["Defect Tolerance", "Max 2% under-ripe"],
                ["Storage Temp", "-18°C or colder"],
                ["Shelf Life", "24 months from IQF date"],
                ["Packaging", "10 kg cartons / 500 kg octabins"],
                ["Organic Cert", "EU Organic, GlobalG.A.P."]
            ]
        }
    };

    const specModal = document.getElementById("specModal");
    const modalHs = document.getElementById("modalHs");
    const modalTitle = document.getElementById("modalTitle");
    const modalSpecs = document.getElementById("modalSpecs");
    const modalQuoteBtn = document.getElementById("modalQuoteBtn");
    const closeSpecModal = document.getElementById("closeSpecModal");
    let activeSpecPrice = "2800";

    document.querySelectorAll(".spec-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
            const spec = labSpecs[btn.dataset.product];
            activeSpecPrice = spec.price;
            modalHs.textContent = spec.hs;
            modalTitle.textContent = spec.title;
            modalSpecs.innerHTML = spec.items
                .map(([k, v]) => `<div class="spec-cell"><span>${k}</span><strong>${v}</strong></div>`)
                .join("");
            specModal.classList.add("open");
            specModal.setAttribute("aria-hidden", "false");
        });
    });

    function closeSpec() {
        specModal.classList.remove("open");
        specModal.setAttribute("aria-hidden", "true");
    }

    closeSpecModal.addEventListener("click", closeSpec);
    specModal.addEventListener("click", (e) => {
        if (e.target === specModal) closeSpec();
    });

    modalQuoteBtn.addEventListener("click", () => {
        closeSpec();
        calcProduct.value = activeSpecPrice;
        recalc();
        rfqSummaryInput.value = buildSummaryString();
        document.getElementById("rfq").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll(".acc-trigger").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const item = trigger.parentElement;
            const isOpen = item.classList.contains("active");
            document.querySelectorAll(".acc-item").forEach((i) => i.classList.remove("active"));
            if (!isOpen) item.classList.add("active");
        });
    });

    const rfqForm = document.getElementById("rfqForm");
    const confirmModal = document.getElementById("confirmModal");
    const confirmText = document.getElementById("confirmText");
    const closeConfirmModal = document.getElementById("closeConfirmModal");

    rfqForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const company = document.getElementById("rfqCompany").value.trim();
        const email = document.getElementById("rfqEmail").value.trim();
        const summary = rfqSummaryInput.value.trim();

        confirmText.textContent = `Thank you, ${company}. Your commercial inquiry for "${summary}" has been routed to our export desk. We will send our EUR quotation and Eurofins lab certificates to ${email} within 24 hours.`;
        confirmModal.classList.add("open");
        confirmModal.setAttribute("aria-hidden", "false");
        rfqForm.reset();
        recalc();
        rfqSummaryInput.value = buildSummaryString();
    });

    closeConfirmModal.addEventListener("click", () => {
        confirmModal.classList.remove("open");
        confirmModal.setAttribute("aria-hidden", "true");
    });

    confirmModal.addEventListener("click", (e) => {
        if (e.target === confirmModal) {
            confirmModal.classList.remove("open");
            confirmModal.setAttribute("aria-hidden", "true");
        }
    });

    recalc();
});
