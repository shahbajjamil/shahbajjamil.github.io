  /* ─── DATA ─── */
      const flutterCards = [
        {
          icon: "flutter-svg",
          title: "State Management",
          tags: [
            "BLoC / flutter_bloc",
            "Cubit",
            "Provider",
            "Butter",
            "Freezed",
            "GetIt",
          ],
        },
        {
          icon: "fa fa-cloud",
          title: "Backend & Real-time",
          tags: [
            "Firebase (Firestore, Functions)",
            "Cloud Storage & FCM",
            "REST (Dio / HTTP)",
            "GraphQL",
            "WebSocket / Socket.IO",
            "WebRTC / LiveKit",
          ],
        },
        {
          icon: "fa fa-shield-alt",
          title: "Authentication",
          tags: [
            "Auth0",
            "Firebase Auth",
            "Google Sign-In",
            "Apple Sign-In",
            "Singpass",
            "Social OAuth",
          ],
        },
        {
          icon: "fa fa-database",
          title: "Local Storage & DB",
          tags: [
            "Drift (SQLite)",
            "Hive",
            "Shared Preferences",
            "Secure Storage",
            "PostgreSQL / MySQL",
          ],
        },
        {
          icon: "fa fa-mobile-alt",
          title: "Platform & Native",
          tags: [
            "Google Maps API",
            "WebRTC (Audio/Video)",
            "Push & Local Notifications",
            "Google ML Kit",
            "Background Audio/Video",
            "Deep Linking (app_links)",
          ],
        },
        {
          icon: "fa fa-sitemap",
          title: "Architecture & DX",
          tags: [
            "Domain-Driven Design",
            "Clean Architecture",
            "MVVM",
            "Multi-Env Flavors",
            "Shorebird OTA",
            "Unit & Integration Tests",
          ],
        },
        {
          icon: "fa fa-server",
          title: "DevOps & Infrastructure",
          tags: [
            "Self-Hosted Servers",
            "Node.js Hosting",
            "Internet Exposure",
            "Security Hardening",
            "Cost-Optimized Deployment",
            "Local Infrastructure Mgmt",
          ],
        },
      ];
      const skillBarsData = [
        { name: "Flutter & Dart", pct: 92 },
        { name: "BLoC / State Management", pct: 88 },
        { name: "Firebase & Cloud Backend", pct: 85 },
        { name: "DDD / Clean Architecture", pct: 85 },
        { name: "REST API / GraphQL / Dio", pct: 83 },
        { name: "UI/UX Design (Figma)", pct: 80 },
        { name: "DevOps / Self-Hosting", pct: 30 },
        { name: "JavaScript / Node.js", pct: 62 },
        { name: "C / C++", pct: 70 },
      ];
      const tagData = {
        lang: ["Dart", "JavaScript", "Node.js", "C", "C++"],
        cloud: [
          "Firebase Auth",
          "Cloud Firestore",
          "Cloud Functions",
          "Cloud Storage",
          "FCM & Analytics",
          "Crashlytics",
          "Auth0",
          "GraphQL",
          "REST APIs",
          "WebSockets",
          "WebRTC",
          "PostgreSQL",
          "Express.js",
        ],
        arch: [
          "Clean Architecture",
          "DDD",
          "MVVM",
          "Layered Architecture",
          "Modular Architecture",
          "Butter",
        ],
        devops: [
          "Self-Hosted Server",
          "Node.js Hosting",
          "Internet Exposure",
          "Ngrok / Tunneling",
          "Security Hardening",
          "Cost-Optimized Infra",
          "Local Server Mgmt",
        ],
        tools: [
          "Android Studio",
          "Xcode",
          "VS Code",
          "Postman",
          "Figma",
          "Shorebird",
          "Trello",
          "Jira",
          "Azure Boards",
          "Notion",
        ],
        vcs: [
          "Git",
          "GitHub",
          "GitLab",
          "Azure DevOps",
          "macOS",
          "Windows",
          "Drift (SQLite)",
          "MySQL",
        ],
      };
      const tlData = [
        {
          date: "Jan 2025 — Present",
          type: "Work",
          edu: false,
          role: "Senior Flutter Developer",
          company: "NextZen Minds · Kolkata",
          desc: "Leading end-to-end Flutter development for MyCatholicSG (Singapore's centralized Catholic community platform). Architecting scalable modules with Clean Architecture, DDD, Butter, BLoC, Cubit, Provider, Drift (SQLite), and serverless Firebase (Cloud Functions, Firestore, Analytics), managing App Store & Google Play releases.",
          chips: [
            "Flutter",
            "Dart",
            "BLoC",
            "Cubit",
            "Provider",
            "Butter",
            "DDD",
            "Clean Architecture",
            "Drift",
            "Firebase",
          ],
        },
        {
          date: "Dec 2021 — Dec 2024",
          type: "Work",
          edu: false,
          role: "Flutter Developer",
          company: "CBNITS · Kolkata",
          desc: "Developed and shipped cross-platform Flutter & Dart apps across healthcare, fintech, wellness, and community domains. Implemented DDD and MVVM with BLoC and Provider, Figma-to-Material/Cupertino UI, REST/GraphQL backends, Firebase, Auth0, Google Maps, Google ML Kit, WebRTC, and App Store / Google Play releases.",
          chips: [
            "Flutter",
            "BLoC",
            "Provider",
            "DDD",
            "MVVM",
            "Firebase",
            "GraphQL",
            "WebRTC",
            "Auth0",
            "Google ML Kit",
            "Figma",
          ],
        },
        {
          date: "Sep 2021 — Dec 2021",
          type: "Work",
          edu: false,
          role: "Programmer Analyst",
          company: "Cognizant · Bangalore",
          desc: "Worked within agile engineering teams on application development, API integration, debugging, and code quality best practices.",
          chips: ["Agile", "API Integration", "Debugging", "Code Quality"],
        },
        {
          date: "2024",
          type: "Education",
          edu: true,
          role: "Master of Computer Applications (MCA)",
          company: "Chandigarh University · Distance & Online",
          desc: "Postgraduate program covering advanced programming, software engineering, algorithms, database systems and system design.",
          chips: ["MCA", "Software Engineering", "Algorithms", "System Design"],
        },
        {
          date: "2021",
          type: "Education",
          edu: true,
          role: "Bachelor of Computer Applications (BCA)",
          company: "Acharya Institute of Technology · Bangalore",
          desc: "Foundations in data structures, OOP, operating systems, algorithms and software development methodologies.",
          chips: ["BCA", "Computer Science", "Data Structures", "OOP"],
        },
      ];
      const projData = [
        {
          e: "⛪",
          bg: "linear-gradient(135deg,#3B82F618,#3B82F606)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "MyCatholicSG",
          desc: "Singapore's centralized Catholic community platform (mass times, parish directory, news, events, and media). Built with Butter, Clean Architecture, DDD, Drift (SQLite) offline caching, and serverless Firebase.",
          stack: [
            "Flutter",
            "Clean Architecture",
            "DDD",
            "BLoC",
            "Butter",
            "Drift",
            "Firebase",
          ],
          ios: "https://apps.apple.com/in/app/mycatholicsg-app/id1151027240",
          android:
            "https://play.google.com/store/apps/details?id=com.CSG.CatholicSG",
        },
        {
          e: "👩",
          bg: "linear-gradient(135deg,#FF6B9D18,#FF6B9D06)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "TotalHER — Women's Community",
          desc: "Women-focused social & community platform — selfie/face verification (Google ML Kit), 1-to-1 & group calls (WebRTC, LiveKit, CallKit), WebSocket chat, reels/stories with FFmpeg, Stripe & Shorebird OTA.",
          stack: [
            "Flutter",
            "DDD",
            "BLoC",
            "WebRTC",
            "LiveKit",
            "Google ML Kit",
            "Stripe",
            "Firebase",
          ],
          ios: "https://apps.apple.com/us/app/totalher/id6745810171",
          android:
            "https://play.google.com/store/apps/details?id=com.totalher.app.prod",
        },
        {
          e: "📈",
          bg: "linear-gradient(135deg,#E8440A18,#F5A62308)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "Saras — Stock Research",
          desc: "Fintech stock research platform — real-time market & advisor accuracy updates via Socket.IO, FL Chart performance analytics, virtual trade execution, Demat integration, PDF reports, and Shorebird OTA.",
          stack: [
            "Flutter",
            "DDD",
            "BLoC",
            "Socket.IO",
            "FL Chart",
            "Hive",
            "Firebase",
          ],
          ios: "https://apps.apple.com/sa/app/saras-stock-research/id6743522835",
          android:
            "https://play.google.com/store/apps/details?id=com.finosauras.finosauras",
        },
        {
          e: "🧘",
          bg: "linear-gradient(135deg,#A78BFA18,#A78BFA06)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "Wellma — Wellness Platform",
          desc: "Cross-platform wellness marketplace — practitioner discovery with geolocation, AI wellness features, Stripe payments, Google Calendar & Calendly booking, Auth0, Cloud Firestore chat & Mixpanel.",
          stack: [
            "Flutter",
            "Provider",
            "GoRouter",
            "Auth0",
            "Stripe",
            "Firestore",
            "Mixpanel",
          ],
          ios: "https://apps.apple.com/in/app/healers-teachers/id6446088110",
          android:
            "https://play.google.com/store/apps/details?id=com.healersandteachers.healersandteachers",
        },
        {
          e: "🏥",
          bg: "linear-gradient(135deg,#54C5F818,#54C5F806)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "eZHealth Philippines",
          desc: "Zuellig Pharma telemedicine patient app — doctor discovery with geolocation, appointment booking, online payments, QuickBlox audio/video teleconsultations, PDF e-prescriptions, biometric auth & GraphQL.",
          stack: [
            "Flutter",
            "BLoC",
            "Hydrated BLoC",
            "GraphQL",
            "QuickBlox",
            "Firebase",
          ],
          android:
            "https://play.google.com/store/apps/details?id=com.zuelligpharma.ezconsult",
        },
        {
          e: "👨‍⚕️",
          bg: "linear-gradient(135deg,#34D39918,#34D39906)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "eZHealth Doctor",
          desc: "Companion doctor teleconsultation app — consultation management, working-hours controls, QuickBlox audio/video calls, digital signatures, PDF e-prescriptions & medical certificates, and lab/diagnostics.",
          stack: [
            "Flutter",
            "Provider",
            "GraphQL",
            "QuickBlox",
            "Dio",
            "Firebase",
          ],
          android:
            "https://play.google.com/store/apps/details?id=com.zuelligpharma.ezhealthdoctor",
        },
        {
          e: "💬",
          bg: "linear-gradient(135deg,#25D36618,#25D36606)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "Tap2Chat",
          desc: "Independent Android utility on Google Play — direct WhatsApp messaging without saving numbers, reusable templates, chat history, embedded WhatsApp Web, Status Saver, scheduled reminders & In-App Updates.",
          stack: [
            "Flutter",
            "DDD",
            "Clean Architecture",
            "BLoC",
            "Firestore",
            "WebView",
          ],
          android:
            "https://play.google.com/store/apps/details?id=tech.shahbajjamil.taptochat",
          apk: "./download/Tap2Chat.apk",
        },
        {
          e: "🤝",
          bg: "linear-gradient(135deg,#F5A62318,#E8440A08)",
          type: "flutter",
          badge: "Flutter · Live",
          title: "eMajlis",
          desc: "Migrated the UAE-based digital professional networking app from native to Flutter from scratch with a redesigned UI, connecting professionals across industries for career and business growth.",
          stack: ["Flutter", "Dart", "Firebase", "REST API", "Auth"],
          android:
            "https://play.google.com/store/apps/details?id=com.emajlis.android",
        },
        {
          e: "🚕",
          bg: "linear-gradient(135deg,#F9731618,#F9731606)",
          type: "flutter",
          badge: "Flutter",
          title: "OCabs",
          desc: "On-demand taxi booking with real-time GPS, card payments, price estimation, email receipts and advance pre-booking for any date and time.",
          stack: ["Flutter", "Maps API", "Payments", "Firebase", "REST API"],
        },
        {
          e: "🌙",
          bg: "linear-gradient(135deg,#8B5CF618,#8B5CF606)",
          type: "web",
          badge: "Web",
          title: "Eid Mubarak Greeting",
          desc: "Animated, shareable web greeting card for Eid — smooth CSS animations and vanilla JS, optimised for mobile sharing.",
          stack: ["HTML", "CSS", "JavaScript"],
          live: "https://shahbajjamil.github.io/Eid-Mubarak-2020/",
        },
        {
          e: "🕌",
          bg: "linear-gradient(135deg,#06B6D418,#06B6D406)",
          type: "web",
          badge: "Web",
          title: "Ramadan Mubarak Greeting",
          desc: "Beautiful animated Ramadan greeting card with fluid CSS transitions, shareable link for family and friends.",
          stack: ["HTML", "CSS", "JavaScript"],
          live: "https://shahbajjamil.github.io/Ramadan-Mubarak-2020/",
        },
      ];

      /* ─── THEME ─── */
      const root = document.documentElement,
        btn = document.getElementById("themeBtn"),
        ico = document.getElementById("themeIco");
      function setTheme(t) {
        root.setAttribute("data-theme", t);
        ico.className = t === "dark" ? "fa fa-sun" : "fa fa-moon";
        localStorage.setItem("sjT", t);
      }
      setTheme(
        localStorage.getItem("sjT") ||
          (matchMedia("(prefers-color-scheme:dark)").matches
            ? "dark"
            : "light"),
      );
      btn.onclick = () =>
        setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
      matchMedia("(prefers-color-scheme:dark)").onchange = (e) => {
        if (!localStorage.getItem("sjT"))
          setTheme(e.matches ? "dark" : "light");
      };

      /* ─── LOADER ─── */
      const ldEl = document.getElementById("loader"),
        ldPct = document.getElementById("ldPct");
      let p = 0;
      const iv = setInterval(() => {
        p = Math.min(p + Math.floor(Math.random() * 7 + 4), 100);
        ldPct.textContent = p + "%";
        if (p >= 100) {
          clearInterval(iv);
          setTimeout(() => ldEl.classList.add("out"), 300);
        }
      }, 45);

      /* ─── Flutter SVG (FA free doesn't ship Flutter icon) ─── */
      const FLUTTER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="22" height="22"><g fill="#3FB6D3"><path d="M12.3 64.2L76.3 0h39.4L32.1 83.6zM76.3 128h39.4L81.6 93.9l34.1-34.8H76.3L42.2 93.5z"/></g><path fill="#27AACD" d="M81.6 93.9l-20-20-19.4 19.6 19.4 19.6z"/><path fill="#19599A" d="M115.7 128L81.6 93.9l-20 19.2L76.3 128z"/><defs><linearGradient id="flg" gradientUnits="userSpaceOnUse" x1="59.365" y1="116.36" x2="86.825" y2="99.399"><stop offset="0" stop-color="#1b4e94"/><stop offset=".63" stop-color="#1a5497"/><stop offset="1" stop-color="#195a9b"/></linearGradient></defs><path fill="url(#flg)" d="M61.6 113.1l30.8-8.4-10.8-10.8z"/></svg>`;

      function getIcon(icon) {
        if (icon === "flutter-svg") return FLUTTER_SVG;
        return `<i class="${icon}"></i>`;
      }

      /* ─── Flutter cards ─── */
      flutterCards.forEach((c) => {
        document.getElementById("flGrid").innerHTML +=
          `<div class="fl-card reveal">
    <div class="fl-icon">${getIcon(c.icon)}</div>
    <div class="fl-title">${c.title}</div>
    <div class="fl-tags">${c.tags.map((t) => `<span class="fl-tag">${t}</span>`).join("")}</div>
  </div>`;
      });

      /* ─── Skill bars ─── */
      skillBarsData.forEach((s) => {
        document.getElementById("skillBars").innerHTML += `<div class="sb-item">
    <div class="sb-lbl"><strong>${s.name}</strong><span>${s.pct}%</span></div>
    <div class="sb-track"><div class="sb-fill" data-pct="${s.pct}"></div></div>
  </div>`;
      });

      /* ─── Tag clouds ─── */
      function mkTags(id, arr) {
        arr.forEach((t) => {
          document.getElementById(id).innerHTML +=
            `<span class="t-tag">${t}</span>`;
        });
      }
      mkTags("tagLang", tagData.lang);
      mkTags("tagCloud", tagData.cloud);
      mkTags("tagArch", tagData.arch);
      mkTags("tagDevops", tagData.devops);
      mkTags("tagTools", tagData.tools);
      mkTags("tagVcs", tagData.vcs);

      /* ─── Timeline ─── */
      tlData.forEach((item) => {
        document.getElementById("timeline").innerHTML +=
          `<div class="tl-item reveal">
    <div class="tl-dot${item.edu ? " edu" : ""}"></div>
    <div class="tl-meta"><span class="tl-date">${item.date}</span><span class="tl-type">${item.type}</span></div>
    <div class="tl-role">${item.role}</div>
    <div class="tl-co"><i class="fa fa-building"></i>${item.company}</div>
    <p class="tl-desc">${item.desc}</p>
    <div class="tl-chips">${item.chips.map((c) => `<span class="tl-chip">${c}</span>`).join("")}</div>
  </div>`;
      });

      /* ─── Projects ─── */
      projData.forEach((p) => {
        const stores = [];
        if (p.ios)
          stores.push(
            `<a href="${p.ios}"     target="_blank" rel="noopener" class="store-btn ios"><i class="fab fa-apple"></i> App Store</a>`,
          );
        if (p.android)
          stores.push(
            `<a href="${p.android}" target="_blank" rel="noopener" class="store-btn and"><i class="fab fa-android"></i> Play Store</a>`,
          );
        const links = [];
        if (p.live)
          links.push(
            `<a href="${p.live}" target="_blank" rel="noopener" class="pl-link"><i class="fa fa-external-link-alt"></i> Live</a>`,
          );
        if (p.apk)
          links.push(
            `<a href="${p.apk}"  download class="pl-link"><i class="fa fa-download"></i> APK</a>`,
          );
        if (!p.ios && !p.android && !p.live && !p.apk)
          links.push(
            `<span class="pl-link" style="opacity:.35;cursor:default"><i class="fa fa-lock"></i> Private</span>`,
          );
        links.push(
          `<a href="https://github.com/shahbajjamil" target="_blank" rel="noopener" class="pl-link"><i class="fab fa-github"></i> GitHub</a>`,
        );
        document.getElementById("projGrid").innerHTML +=
          `<div class="proj-card reveal" data-type="${p.type}">
    <div class="proj-thumb" style="background:${p.bg}"><span>${p.e}</span><span class="proj-badge">${p.badge}</span></div>
    <div class="proj-body">
      ${stores.length ? `<div class="proj-stores">${stores.join("")}</div>` : ""}
      <div class="proj-title">${p.title}</div>
      <p class="proj-desc">${p.desc}</p>
      <div class="proj-stack">${p.stack.map((s) => `<span class="ps-tag">${s}</span>`).join("")}</div>
      <div class="proj-links">${links.join("")}</div>
    </div>
  </div>`;
      });

      /* ─── Intersection observer ─── */
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("vis");
              e.target
                .querySelectorAll(".sb-fill")
                .forEach((b) => (b.style.width = b.dataset.pct + "%"));
            }
          });
        },
        { threshold: 0.1 },
      );
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
      document
        .querySelectorAll(".skills-wrap > div")
        .forEach((el) => obs.observe(el));

      /* ─── Nav scroll spy ─── */
      document.querySelectorAll("section[id]").forEach((sec) => {
        new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                document
                  .querySelectorAll(".na")
                  .forEach((a) => a.classList.remove("act"));
                const a = document.querySelector(`.na[href="#${e.target.id}"]`);
                if (a) a.classList.add("act");
              }
            });
          },
          { rootMargin: "-38% 0px -58% 0px" },
        ).observe(sec);
      });

      /* ─── Burger ─── */
      const burger = document.getElementById("burger"),
        drawer = document.getElementById("drawer");
      burger.onclick = () => {
        burger.classList.toggle("open");
        drawer.classList.toggle("open");
      };
      document.querySelectorAll(".dr").forEach(
        (l) =>
          (l.onclick = () => {
            burger.classList.remove("open");
            drawer.classList.remove("open");
          }),
      );

      /* ─── Project filter ─── */
      document.querySelectorAll(".pf-btn").forEach((btn) => {
        btn.onclick = function () {
          document
            .querySelectorAll(".pf-btn")
            .forEach((b) => b.classList.remove("active"));
          this.classList.add("active");
          const f = this.dataset.f;
          document.querySelectorAll(".proj-card").forEach((c) => {
            c.classList.toggle("hidden", f !== "all" && c.dataset.type !== f);
          });
        };
      });

      /* ─── Back to top ─── */
      document.getElementById("backTop").onclick = () =>
        window.scrollTo({ top: 0, behavior: "smooth" });

      /* ─── CV Preview Dialog ─── */
      const cvDialog = document.getElementById("cvDialog");
      const cvFrame = document.getElementById("cvFrame");
      const loadCvPreview = () => {
        if (cvFrame && !cvFrame.getAttribute("src") && cvFrame.dataset.src) {
          cvFrame.setAttribute("src", cvFrame.dataset.src);
        }
      };

      if (cvDialog) {
        cvDialog.addEventListener("toggle", () => {
          if (cvDialog.open) loadCvPreview();
        });

        if (!("commandForElement" in HTMLButtonElement.prototype)) {
          document
            .querySelectorAll('[command="show-modal"][commandfor="cvDialog"]')
            .forEach((trigger) => {
              trigger.addEventListener("click", () => {
                loadCvPreview();
                cvDialog.showModal();
              });
            });
          const closeCvBtn = document.getElementById("closeCvBtn");
          if (closeCvBtn) {
            closeCvBtn.addEventListener("click", () => cvDialog.close());
          }
        } else {
          document
            .querySelectorAll('[command="show-modal"][commandfor="cvDialog"]')
            .forEach((trigger) => {
              trigger.addEventListener("click", loadCvPreview);
            });
        }

        if (!("closedBy" in HTMLDialogElement.prototype)) {
          const isOutsideDialog = (e) => {
            const r = cvDialog.getBoundingClientRect();
            return (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            );
          };
          let pressedOutside = false;
          cvDialog.addEventListener("pointerdown", (e) => {
            pressedOutside = isOutsideDialog(e);
          });
          cvDialog.addEventListener("pointerup", (e) => {
            if (pressedOutside && isOutsideDialog(e)) cvDialog.close();
          });
        }
      }