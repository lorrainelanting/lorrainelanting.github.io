(function () {
  "use strict";

  const projects = {
    repnotes: {
      id: "rep",
      title: "Repnotes Project",
      category: "Professional Project",
      portfolioFilter: "filter-professional",
      images: ["ESR_v7.webp", "FRIS-v2.webp"],
      details: [
        { label: "Platform & Target Device", value: "Android Tablet" },
        { label: "App users", value: "Employees of Client company" },
      ],
      profile: {
        platform: "Native Android",
        year: "2022-2024",
        role: "Software Engineer II - Lead Android Developer",
        responsibilities: [
          "Led the end-to-end architecture, technical design, and feature delivery of the Android application.",
          "Mentored and managed a team of three junior Android developers through code reviews, task planning, and technical guidance.",
          "Owned technical design and conflict-resolution strategies for synchronizing local Couchbase Lite data with remote APIs via Retrofit across unreliable network conditions.",
          "Established shared UI components, architectural standards, and modular boundaries to improve code maintainability and scalability across the codebase.",
          "Guided feature planning, technical trade-off discussions, and code reviews with engineers, product, and QA to ship reliable releases on schedule.",
        ],
        contributions: [
          "Delivered key end-to-end features including scheduled meetings, PDF viewing and downloading, and on-screen e-signature capture.",
          "Migrated the team from MVP to MVVM architecture to improve UI state management, separation of concerns, and testability.",
          "Introduced dependency injection to decouple components, simplify unit testing, and streamline feature wiring across the app.",
          "Standardized Android development practices and modern tooling across the team to improve code consistency and maintainability.",
          "Owned the app's data management layer, covering local storage, state flow, and synchronization across online and offline states.",
        ],
        stack: [
          "Android, Kotlin, Kotlin Coroutines, MVVM Architecture, Retrofit, Dagger Hilt, Glide, Couchbase Lite, Firebase - Crashlytics and App Distribution, CI/CD, Gitlab, JUnit, Mockito",
        ],
        challenges: [
          {
            challenge:
              "Offline-First Data Persistence and Sync Conflict Resolution",
            approach: [
              "Designed an offline-first repository layer with Couchbase Lite as the single source of truth, allowing all reads and writes to complete without network access.",
              "Used Kotlin Coroutines and Flow to publish reactive database updates to the UI while queueing outbound changes for Retrofit synchronization when connectivity returned.",
              "Established deterministic conflict-resolution rules to reconcile local edits with remote server updates.",
            ],
            result:
              "Enabled uninterrupted field workflows with no data loss during intermittent connectivity and near-instant loading of offline records.",
          },
          {
            challenge:
              "Off-Main-Thread PDF Generation and Memory-Safe Rendering",
            approach: [
              "Moved PDF creation, layout drawing, and file I/O to Dispatchers.IO with Kotlin Coroutines to keep the main thread responsive.",
              "Streamed generated PDFs to app-specific storage and integrated FileProvider and PdfRenderer for secure viewing and sharing under Android scoped storage.",
              "Managed bitmap recycling and page-by-page rendering to prevent memory spikes in multi-page documents.",
            ],
            result:
              "Eliminated UI freezes during report export and prevented OutOfMemoryError crashes on large multi-page documents.",
          },
          {
            challenge:
              "Decoupled Architecture for Offline, Sync, and Document Workflows",
            approach: [
              "Separated data, domain, and presentation dependencies with Dagger Hilt and lifecycle-appropriate component scopes.",
              "Isolated Couchbase Lite DAOs, Retrofit API services, and PDF generators behind clean interfaces to reduce tight coupling.",
              "Bound asynchronous operations to structured coroutine scopes to prevent memory leaks during screen transitions.",
            ],
            result:
              "Simplified unit-test mocking and accelerated delivery of new form and document features with fewer lifecycle-related defects.",
          },
        ],
        resources: {
          description: "Screenshot from public official website.",
          screenshots: [
            {
              image: "ESR_v7.webp",
              label: "Equipment Service Report Screen",
              description: "",
            },
            {
              image: "FRIS-v2.webp",
              label: "Fuel Request Issuance Slip Screen",
              description: "",
            },
          ],
        },
      },
      overview: [
        {
          text: "A white-label offline-first Android application designed to support the operational needs of different businesses, consisting of two customized applications tailored to the specific workflows and requirements of each company. Key capabilities include meeting scheduling, on-device PDF generation, viewing, and downloading, and touch-based e-signature capture.",
        },
        {
          heading:
            "Wholesale Construction Materials Company - Sales Opportunity Management",
          text: "A centralized sales management platform for tracking opportunity statuses, converting opportunities into quotations, scheduling customer meetings, and monitoring meeting outcomes.",
        },
        {
          heading:
            "Equipment Rental Company - Equipment Maintenance Management",
          text: "An equipment repair and maintenance management platform for submitting repair requests, tracking maintenance jobs, receiving alerts, monitoring repair costs, calculating Mean Time to Repair (MTTR), and accessing equipment service histories.",
        },
      ],
      features: [
        {
          icon: "bi-check-circle-fill",
          title: "Sales Opportunity Tracking",
          descriptions: [
            "Monitor and manage sales opportunities throughout the sales pipeline.",
            "Track the progress and status of each sales opportunity.",
          ],
        },
        {
          icon: "bi-shield-check",
          title: "Quotation Generation",
          descriptions: [
            "Convert sales opportunities into customer quotations.",
          ],
        },
        {
          icon: "bi-graph-up",
          title: "Meeting Scheduling",
          descriptions: [
            "Schedule and manage customer meetings.",
            "Record meeting results and follow-up actions.",
          ],
        },
        {
          icon: "bi-gear",
          title: "Equipment Maintenance Management",
          descriptions: [
            "Submit repair requests, track maintenance work, and access equipment service histories.",
          ],
        },
      ],
      confidentiality: [
        {
          title: "Confidentiality notice",
          note: "This project was developed as part of my professional employment. Source code, proprietary implementation details, and confidential business information are not publicly disclosed. The information presented highlights my personal engineering contributions and technical experience.",
        },
      ],
    },
    zeta: {
      id: "zt",
      title: "Live streaming & Chat App",
      category: "Native Android | Flutter",
      portfolioFilter: "filter-professional",
      images: [
        "zeta-preview.jpg",
        "zeta-login.png",
        "zeta-register.png",
        "zeta-portrait-live.png",
        "zeta-portrait-gc.png",
        "zeta-landscape.png",
        "zeta-landscape-with-chat.jpg",
      ],
      details: [
        { label: "Download Channel", value: "Client's official website" },
        { label: "Supported Country", value: "China" },
      ],
      profile: {
        platform: "Android | iOS",
        year: "2024 - 2026",
        role: "Mobile Developer",
        responsibilities: [
          "Develop and maintain application features using native Android technologies.",
          "Implemented reusable components to improve code maintainability.",
          "Develop and maintain the in-house chat SDK module.",
          "Participated in technical discussions and feature planning.",
          "Collaborated with team members to deliver application requirements.",
          "Contributed to technical decisions and application improvements.",
          "Verify, build, and release application in different environments.",
        ],
        contributions: [
          "Developed and maintained key application features, including the live streaming module, group chat rooms, scheduled matches, and user profile.",
          "Introduced and shared Kotlin Coroutine Dispatcher best practices with the development team to improve concurrency handling, thread management, and UI responsiveness.",
          "Contributed to application quality and stability by maintaining existing features, implementing enhancements, and conducting unit and UI tests.",
          "Migrate the legacy third-party chat SDK into an in-house chat SDK module to support the updated and modern technologies.",
        ],
        stack: [
          "Kotlin, Kotlin Coroutines, Flutter, Dart, Pigeon, Clean MVVM Architecture, Retrofit, Dagger Hilt, Room Database, Third-party chat SDK, Android Media3 ExoPlayer, Amazon IVS Player SDK, Android library module, Glide, Firebase - Crashlytics and App Distribution, CI/CD, Gitlab, Maven, JUnit, Espresso, Mockito",
        ],
        challenges: [
          {
            challenge: [
              {
                title:
                  "Executing Background Operations Without Affecting UI Responsiveness",
                description:
                  "Certain operations, such as network requests, database transactions, and data synchronization, needed to execute without blocking the main thread or negatively affecting the user experience.",
              },
            ],

            approach: [
              {
                item: 1,
                value:
                  "Used Kotlin Coroutines to execute asynchronous operations without blocking the main thread.",
              },
              {
                item: 2,
                value:
                  "Utilized Dispatchers.IO for database and network operations.",
              },
              {
                item: 3,
                value:
                  "Managed coroutine scopes according to Android component lifecycles to prevent unnecessary operations.",
              },
            ],
            result:
              "Improved UI responsiveness, enabled reliable background processing, and reduced the risk of blocking the main thread during resource-intensive operations.",
          },
          {
            challenge:
              "Managing UI State and Data Across Configuration Changes and Lifecycle Events",
            approach: [
              {
                item: 1,
                value:
                  "Used ViewModel to retain and manage UI-related data across configuration changes.",
              },
              {
                item: 2,
                value:
                  "Utilized lifecycle-aware components to prevent unnecessary background operations.",
              },
              {
                item: 3,
                value:
                  "Properly handled Activity and Fragment lifecycle events to manage resources and subscriptions.",
              },
            ],
            result:
              "Improved application stability, prevented unnecessary data reloading, and maintained a more consistent user experience across configuration changes and lifecycle transitions.",
          },
          {
            challenge: [
              {
                title: "Parallel Development with the Backend Team",
                description:
                  "Coordinating frontend development with backend API development can be challenging, especially when both teams are working simultaneously and API endpoints are not yet available.",
              },
            ],
            approach:
              "Rather than waiting for the backend API to be completed, I used mock data to build and test the frontend functionality independently. I also maintained close communication with the backend team to align on API structures, expected responses, and integration requirements.",
            result:
              "This allowed me to continue frontend development without delays, test functionality early, and ensure a smoother integration once the backend APIs were ready.",
          },
        ],
        resources: {
          description:
            "Project preview for the live streaming and chat application.",
          screenshots: [
            {
              image: "zeta-login.png",
              label: "Login Screen",
              description: "Actual login screen on Android 12 device.",
            },
            {
              image: "zeta-register.png",
              label: "Register Screen",
              description: "Actual register screen on Android 12 device.",
            },
            {
              image: "zeta-portrait-live.png",
              label: "Live Stream Screen",
              description:
                "AI-generated visualization of the live streaming interface, created to demonstrate the feature while preserving project confidentiality.",
            },
            {
              image: "zeta-portrait-gc.png",
              label: "Group Chat Screen",
              description:
                "AI-generated visualization of the group chat interface, created to demonstrate the feature while preserving project confidentiality.",
            },
            {
              image: "zeta-landscape.png",
              label: "Live Stream Screen - Landscape Full Screen View",
              description:
                "AI-generated visualization of the live stream in landscape full screen view interface, created to demonstrate the feature while preserving project confidentiality.",
            },
            {
              image: "zeta-landscape-with-chat.jpg",
              label: "Live Stream Screen - Landscape With Chat Section View",
              description:
                "AI-generated visualization of the live stream in landscape with chat section view interface, created to demonstrate the feature while preserving project confidentiality.",
            },
          ],
        },
      },
      overview: [
        {
          text: "This live streaming application designed to provide users with an interactive entertainment and sports viewing experience. The platform allows users to watch live video streams, participate in real-time conversations, and stay updated on live and upcoming sports events. With integrated chat functionality, featured live streams, and Picture-in-Picture (PiP) capabilities, the app aims to create an engaging environment where users can enjoy live content while connecting and interacting with other viewers. The application will also provide group chat functionality, customizable user settings, and a dedicated customer service help center to ensure a convenient and user-friendly experience.",
        },
      ],
      features: [
        {
          icon: "bi-check-circle-fill",
          title: "Sports Live Streaming with Chat Room",
          descriptions: [
            "Watch live sports matches through the application.",
            "Join dedicated chat rooms for live matches.",
            "Interact with other viewers in real time.",
            "View live match information and streaming status.",
          ],
        },
        {
          icon: "bi-star-fill",
          title: "Featured Live Stream",
          descriptions: [
            "Display selected or highlighted live streams.",
            "Provide easy access to featured streaming content.",
            "Showcase popular or recommended live streams.",
            "Allow users to discover available live content.",
          ],
        },
        {
          icon: "bi-window",
          title: "Picture-in-Picture (PiP) Mode",
          descriptions: [
            "Allow users to watch featured live streams in a floating video window.",
            "Enable multitasking while continuing to watch a live stream.",
            "Allow users to move and resize the floating player, subject to device support.",
            "Maintain convenient access to streaming content while navigating other application screens.",
          ],
        },
        {
          icon: "bi-people-fill",
          title: "Group Chat",
          descriptions: [
            "Allow users to participate in group conversations.",
            "Support real-time messaging between group members.",
            "Provide an interactive space for community discussions.",
            "Enable users to connect with other members.",
          ],
        },
        {
          icon: "bi-person-gear",
          title: "User Settings",
          descriptions: [
            "Manage user profile and account information.",
            "Configure application preferences.",
            "Manage notification settings.",
            "Access account-related options and privacy settings.",
          ],
        },
        {
          icon: "bi-headset",
          title: "Customer Service Help Center",
          descriptions: [
            "Provide access to frequently asked questions (FAQs).",
            "Allow users to find assistance with application features.",
            "Provide customer support contact options.",
            "Help users report issues and resolve account-related concerns.",
          ],
        },
      ],
      confidentiality: [
        {
          title: "Confidentiality Notice",
          note: "This project was developed as part of my professional employment. Source code, proprietary implementation details, and confidential business information are not publicly disclosed. The information presented highlights my personal engineering contributions and technical experience.",
        },
      ],
    },
    wellbet: {
      id: "wb",
      title: "Entertainment & Digital Wallet App",
      category: "Native Android | Flutter",
      portfolioFilter: "filter-professional",
      images: [
        "wb-home.jpg",
        "wb-promo.jpg",
        "wb-user-level.jpg",
        "wb-uc.jpg",
        "wb-login.jpg",
        "wb-register.jpg",
      ],
      details: [
        { label: "Download Channel", value: "Client's offiial website" },
        { label: "Supported Country", value: "China" },
      ],
      profile: {
        platform: "Android | iOS",
        year: "2024-2026",
        role: "Mobile Developer",
        responsibilities: [
          "Developed and maintained application features using native Android technologies.",
          "Implemented reusable components to improve code maintainability.",
          "Develop and maintain the in-house chat SDK module.",
          "Participated in technical discussions and feature planning.",
          "Collaborated with team members to deliver application requirements.",
          "Contributed to technical decisions and application improvements.",
          "Test, build, and release application in different environments.",
        ],
        contributions: [
          "Developed and maintained key application features, including the live streaming module, group chat rooms, scheduled matches, and user profile.",
          "Introduced and shared Kotlin Coroutine Dispatcher best practices with the development team to improve concurrency handling, thread management, and UI responsiveness.",
          "Contributed to application quality and stability by maintaining existing features, implementing enhancements, and conducting unit and UI tests.",
        ],
        stack: [
          "Kotlin, Kotlin Coroutines, Flutter, Dart, Pigeon, Clean MVVM Architecture, Retrofit, Dagger Hilt, Room Database, Third-party chat SDK, Android Media3 ExoPlayer, Amazon IVS Player SDK, Glide, Wallet SDK, Firebase - Crashlytics and App Distribution, CI/CD, Gitlab, Maven, JUnit, Espresso, Mockito",
        ],
        challenges: [
          {
            challenge: [
              {
                title: "Integration of Authentication via Digital wallet",
                description:
                  "Integrating WalletConnect to enable digital wallet authentication required upgrading Android dependencies, including Kotlin and Android Gradle Plugin (AGP). However, these upgrades caused compatibility issues with the existing third-party Chat SDK, which was no longer maintained. ",
              },
            ],
            approach: [
              {
                item: 1,
                value:
                  "We developed an in-house Chat SDK to maintain chat functionality and ensure compatibility with the updated Android environment.",
              },
            ],
            result:
              "Improved the application's long-term maintainability and flexibility when integrating future third-party libraries and services.",
          },
        ],
        resources: {
          description:
            "Screenshots and an AI-generated live-streaming video demo for visualization purposes. The screenshots show the app's interface for users who are not logged in.",
          screenshots: [
            {
              image: "wb-home.jpg",
              label: "Home",
              description: "Home screen.",
            },
            {
              image: "wb-level.jpg",
              label: "Level",
              description: "User level screen.",
            },
            {
              image: "wb-login.jpg",
              label: "Login",
              description: "Login screen.",
            },
            {
              image: "wb-promo.jpg",
              label: "Promotions",
              description: "Promotions screen.",
            },
            {
              image: "wb-register.jpg",
              label: "Registration",
              description:
                "Registration screen offering multiple sign-up options: username and password, email, or crypto wallet.",
            },
            {
              image: "wb-uc.jpg",
              label: "User Center",
              description: "User center screen.",
            },
            {
              image: "wb-user-level.jpg",
              label: "User Level",
              description: "User level screen.",
            },
          ],
          videos: [
            {
              src: "wb-livestream.mp4",
              label: "Live Stream Demo",
              description:
                "An AI-generated video demo showcasing the live-streaming experience, featuring two tabs: Chat and Voting.",
            },
          ],
        },
      },
      overview: [
        {
          text: "This app is a sports entertainment application designed to provide users with a centralized platform for following real-time sports updates, accessing rewards and promotions, and managing their digital wallet. The application allows users to stay informed about ongoing and upcoming sports matches across multiple sports categories. It also provides account and wallet management functionalities, enabling users to monitor their wallet balance, review transaction history, and manage deposit and withdrawal activities. Additionally, this app integrates a Live Stream Plaza feature powered by Zt, allowing users to access live streaming content directly within the WB application. Through its combination of sports information, rewards, digital wallet services, and live streaming integration, this app aims to deliver a comprehensive and convenient sports entertainment experience.",
        },
      ],
      features: [
        {
          icon: "bi-gift",
          title: "Rewards and Promotions",
          descriptions: [
            "Display available rewards and promotional campaigns.",
            "Provide access to offers users are eligible to claim.",
            "Show applicable reward information and promotion details.",
          ],
        },
        {
          icon: "bi-coin",
          title: "In-App Coins and Transaction History",
          descriptions: [
            "Display the user's available in-app coin balance.",
            "Track coin-related transactions and provide a history of account activity.",
            "Show transaction details, dates, amounts, and statuses where available.",
          ],
        },
        {
          icon: "bi-play-btn",
          title: "Live Stream Plaza",
          descriptions: [
            "Connect WB users to Zt's live streaming experience.",
            "Browse available and featured live streams from the Live Stream Plaza.",
            "Provide a convenient way to access streaming content through WB.",
          ],
        },
        {
          icon: "bi-wallet2",
          title: "Wallet Management",
          descriptions: [
            "View current wallet ballance",
            "Access deposit and withdrawal functionality.",
            "Add, view, and manage linked bank accounts.",
            "Review account-related information and settings.",
          ],
        },
      ],
    },
    "weather-app": {
      id: "weather-app",
      title: "Weather App",
      category: "Generic App",
      portfolioFilter: "filter-personal",
      images: ["portfolio-portrait-4.webp"],
      details: [{ label: "Portfolio group", value: "Pet project" }],
      overview: [
        {
          text: "A weather application included as a pet project in this portfolio.",
        },
      ],
    },
    maj: {
      id: "maj",
      title: "MAJ",
      category: "Ordering App",
      portfolioFilter: "filter-personal",
      images: ["portfolio-5.webp"],
      details: [{ label: "Portfolio group", value: "Pet project" }],
      overview: [
        {
          text: "An ordering application included as a pet project in this portfolio.",
        },
      ],
    },
    memobly: {
      id: "memobly",
      title: "Memobly",
      category: "Task Management App",
      portfolioFilter: "filter-personal",
      images: ["portfolio-6.webp"],
      details: [{ label: "Portfolio group", value: "Pet project" }],
      overview: [
        {
          text: "A task management application included as a pet project in this portfolio.",
        },
      ],
    },
  };

  const projectId = new URLSearchParams(window.location.search).get("id");
  const project = projectId
    ? Object.values(projects).find(function (item) {
        return item.id === projectId;
      }) || null
    : null;
  const title = document.querySelector("#project-title");
  const images = document.querySelector("#project-images");
  const resourceCta = document.querySelector("#project-resource-cta");
  const infoList = document.querySelector("#project-info-list");
  const subtitle = document.querySelector("#project-subtitle");
  const galleryHeading = document.querySelector("#project-gallery-heading");
  const overviewTitle = document.querySelector("#project-overview-title");
  const overview = document.querySelector("#project-overview");
  const professionalSections = document.querySelector(
    "#professional-project-sections",
  );
  const role = document.querySelector("#project-role");
  const contributions = document.querySelector("#project-contributions");
  const stack = document.querySelector("#project-stack");
  const challenges = document.querySelector("#project-challenges");
  const resources = document.querySelector("#project-resources");
  const confidentiality = document.querySelector("#project-confidentiality");
  const featuresSection = document.querySelector("#project-features");
  const featuresTitle = document.querySelector("#project-features-title");
  const featureList = document.querySelector("#project-feature-list");

  if (!project) {
    title.textContent = "Project not found";
    overviewTitle.textContent = "Choose a portfolio project";

    const message = document.createElement("p");
    message.textContent = "This project link is missing or invalid. ";

    const portfolioLink = document.createElement("a");
    portfolioLink.href = "index.html#portfolio";
    portfolioLink.textContent = "Return to the portfolio";
    message.appendChild(portfolioLink);
    overview.appendChild(message);

    document
      .querySelector(".portfolio-details-slider")
      .closest(".col-lg-8").hidden = true;
    document.querySelector(".portfolio-info").closest(".col-lg-4").hidden =
      true;
    featuresSection.hidden = true;
    document.title = "Project not found | Portfolio Details";
    return;
  }

  title.textContent = project.title;
  document.title = project.title + " | Portfolio Details";
  const isProfessional =
    project.portfolioFilter === "filter-professional" && project.profile;

  if (isProfessional) {
    subtitle.textContent =
      "Professional Project · " +
      project.profile.platform +
      " · " +
      project.profile.year;
    subtitle.hidden = false;
    galleryHeading.hidden = false;
    professionalSections.hidden = false;
    featuresTitle.textContent = "Project Features";
  }

  project.images.forEach(function (image) {
    const slide = document.createElement("div");
    slide.className = "swiper-slide";

    const imageElement = document.createElement("img");
    imageElement.src = "assets/img/portfolio/" + image;
    imageElement.alt = project.title + " project image";
    imageElement.className = "img-fluid";
    imageElement.loading = "lazy";

    slide.appendChild(imageElement);
    images.appendChild(slide);
  });

  const details = [
    {
      label: project.id === "rep" ? "Project type" : "Category",
      value: project.category,
    },
  ].concat(project.details);

  details.forEach(function (detail) {
    const item = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = detail.label + ": ";
    item.appendChild(label);
    item.appendChild(document.createTextNode(detail.value));
    infoList.appendChild(item);
  });

  if (isProfessional) {
    const hasPlatform = project.details.some(function (detail) {
      return detail.label.toLowerCase().indexOf("platform") !== -1;
    });
    if (!hasPlatform) {
      const platformItem = document.createElement("li");
      const platformLabel = document.createElement("strong");
      platformLabel.textContent = "Platform: ";
      platformItem.appendChild(platformLabel);
      platformItem.appendChild(
        document.createTextNode(project.profile.platform),
      );
      infoList.appendChild(platformItem);
    }

    const yearItem = document.createElement("li");
    const yearLabel = document.createElement("strong");
    yearLabel.textContent = "Project year: ";
    yearItem.appendChild(yearLabel);
    yearItem.appendChild(document.createTextNode(project.profile.year));
    infoList.appendChild(yearItem);
  }

  // Overview
  project.overview.forEach(function (paragraph) {
    if (paragraph.heading) {
      const heading = document.createElement("p");
      const strong = document.createElement("strong");

      strong.textContent = paragraph.heading;
      heading.appendChild(strong);
      overview.appendChild(heading);
    }

    const text = document.createElement("p");
    text.textContent = paragraph.text;
    overview.appendChild(text);
  });

  if (isProfessional) {
    const roleParagraph = document.createElement("p");
    roleParagraph.textContent = project.profile.role;
    role.appendChild(roleParagraph);

    if (Array.isArray(project.profile.responsibilities)) {
      const responsibilityList = document.createElement("ul");
      responsibilityList.className = "project-responsibilities";

      project.profile.responsibilities.forEach(function (responsibility) {
        if (typeof responsibility !== "string" || !responsibility.trim()) {
          return;
        }

        const item = document.createElement("li");
        item.textContent = responsibility;
        responsibilityList.appendChild(item);
      });

      if (responsibilityList.childElementCount) {
        role.appendChild(responsibilityList);
      }
    }

    project.profile.contributions.forEach(function (contribution) {
      const item = document.createElement("li");
      item.textContent = contribution;
      contributions.appendChild(item);
    });

    stack.className = "technical-stack-list";
    project.profile.stack.forEach(function (technologyGroup) {
      const technologies =
        typeof technologyGroup === "string"
          ? technologyGroup
              .split(/,(?![^()]*\))/)
              .map(function (technology) {
                return technology.trim();
              })
              .filter(Boolean)
          : [technologyGroup];

      technologies.forEach(function (technology) {
        const item = document.createElement("li");
        item.className = "technical-stack-item";
        item.textContent = technology;
        stack.appendChild(item);
      });
    });

    project.profile.challenges.forEach(function (challenge) {
      const item = document.createElement("div");
      item.className = "challenge-item";

      const challengeBlock = document.createElement("div");
      challengeBlock.className = "challenge-detail";
      const challengeLabel = document.createElement("strong");
      challengeLabel.textContent = "Challenge";
      challengeBlock.appendChild(challengeLabel);

      const challengeData = challenge.challenge;
      if (typeof challengeData === "string") {
        const challengeText = document.createElement("p");
        challengeText.textContent = challengeData;
        challengeBlock.appendChild(challengeText);
      } else {
        const challengeEntries = Array.isArray(challengeData)
          ? challengeData
          : [challengeData];

        challengeEntries.forEach(function (entry) {
          if (!entry || typeof entry !== "object") {
            return;
          }

          if (entry.title) {
            const challengeTitle = document.createElement("h4");
            challengeTitle.className = "challenge-title";
            challengeTitle.textContent = entry.title;
            challengeBlock.appendChild(challengeTitle);
          }

          if (entry.description) {
            const challengeDescription = document.createElement("p");
            challengeDescription.textContent = entry.description;
            challengeBlock.appendChild(challengeDescription);
          }
        });
      }
      item.appendChild(challengeBlock);

      const approachBlock = document.createElement("div");
      approachBlock.className = "challenge-detail";
      const approachLabel = document.createElement("strong");
      approachLabel.textContent = "Approach";
      approachBlock.appendChild(approachLabel);

      if (Array.isArray(challenge.approach)) {
        const approachList = document.createElement("ul");
        approachList.className = "approach-list";
        challenge.approach.forEach(function (step) {
          const approachItem = document.createElement("li");
          approachItem.textContent =
            typeof step === "string" ? step : step.value || "";
          approachList.appendChild(approachItem);
        });
        approachBlock.appendChild(approachList);
      } else {
        const approachText = document.createElement("p");
        approachText.textContent = challenge.approach;
        approachBlock.appendChild(approachText);
      }
      item.appendChild(approachBlock);

      const resultBlock = document.createElement("div");
      resultBlock.className = "challenge-detail";
      const resultLabel = document.createElement("strong");
      resultLabel.textContent = "Result";
      resultBlock.appendChild(resultLabel);
      const resultText = document.createElement("p");
      resultText.textContent = challenge.result;
      resultBlock.appendChild(resultText);
      item.appendChild(resultBlock);

      challenges.appendChild(item);
    });

    const resourceData = project.profile.resources;
    const hasResourceContent =
      typeof resourceData === "string"
        ? resourceData.trim().length > 0
        : Boolean(
            resourceData &&
            ((resourceData.description && resourceData.description.trim()) ||
              (Array.isArray(resourceData.screenshots) &&
                resourceData.screenshots.length > 0) ||
              (Array.isArray(resourceData.videos) &&
                resourceData.videos.length > 0)),
          );
    resourceCta.hidden = !hasResourceContent;

    if (typeof resourceData === "string") {
      const resourceParagraph = document.createElement("p");
      resourceParagraph.className = "project-resource-description";
      resourceParagraph.textContent = resourceData;
      resources.appendChild(resourceParagraph);
    } else if (resourceData) {
      if (resourceData.description) {
        const resourceParagraph = document.createElement("p");
        resourceParagraph.className = "project-resource-description";
        resourceParagraph.textContent = resourceData.description;
        resources.appendChild(resourceParagraph);
      }

      const resourceItems = [];
      if (Array.isArray(resourceData.screenshots)) {
        resourceData.screenshots.forEach(function (screenshot) {
          resourceItems.push({ type: "image", resource: screenshot });
        });
      }
      if (Array.isArray(resourceData.videos)) {
        resourceData.videos.forEach(function (video) {
          resourceItems.push({ type: "video", resource: video });
        });
      }

      if (resourceItems.length > 0) {
        const resourceGrid = document.createElement("div");
        resourceGrid.className = "project-resource-grid";

        resourceItems.forEach(function (resourceItem) {
          const resource = resourceItem.resource;
          const isVideo = resourceItem.type === "video";
          const card = document.createElement("article");
          card.className = "project-resource-card";

          const mediaWrap = document.createElement("div");
          mediaWrap.className = "project-resource-image";
          if (isVideo) {
            const video = document.createElement("video");
            video.src = "assets/img/portfolio/" + resource.src;
            video.controls = true;
            video.preload = "metadata";
            video.playsInline = true;
            video.setAttribute(
              "aria-label",
              resource.label || project.title + " project video",
            );
            mediaWrap.appendChild(video);
          } else {
            const image = document.createElement("img");
            image.src =
              "assets/img/portfolio/" +
              (typeof resource === "string" ? resource : resource.image);
            image.alt =
              typeof resource === "string"
                ? project.title + " project resource"
                : resource.label || project.title + " project resource";
            image.loading = "lazy";
            mediaWrap.appendChild(image);
          }
          card.appendChild(mediaWrap);

          if (typeof resource !== "string") {
            const body = document.createElement("div");
            body.className = "project-resource-card-body";
            if (resource.label) {
              const label = document.createElement("h3");
              label.textContent = resource.label;
              body.appendChild(label);
            }
            if (resource.description) {
              const description = document.createElement("p");
              description.textContent = resource.description;
              body.appendChild(description);
            }
            if (resource.link) {
              const link = document.createElement("a");
              link.href = resource.link;
              link.textContent = "View resource";
              link.target = "_blank";
              link.rel = "noopener noreferrer";
              body.appendChild(link);
            }
            card.appendChild(body);
          }

          resourceGrid.appendChild(card);
        });

        resources.appendChild(resourceGrid);
      }
    }

    // const confidentialityNotes = project.confidentiality
    //   ? project.confidentiality.map(function (note) {
    //       return note.note;
    //     })
    //   : ["[Add a confidentiality note if applicable, or remove this section.]"];
    // confidentialityNotes.forEach(function (note) {
    //   const paragraph = document.createElement("p");
    //   paragraph.textContent = note;
    //   confidentiality.appendChild(paragraph);
    // });
  }

  if (project.features && project.features.length > 0) {
    featuresSection.hidden = false;
    project.features.forEach(function (feature) {
      const column = document.createElement("div");
      column.className = "col-md-6";

      const item = document.createElement("div");
      item.className = "feature-item";

      const icon = document.createElement("i");
      icon.className = "bi " + feature.icon;
      item.appendChild(icon);

      const heading = document.createElement("h4");
      heading.textContent = feature.title;
      item.appendChild(heading);

      feature.descriptions.forEach(function (description) {
        const text = document.createElement("p");
        text.textContent = description;
        item.appendChild(text);
      });

      column.appendChild(item);
      featureList.appendChild(column);
    });
  }
})();
