(function () {
  "use strict";

  const projects = {
    repnotes: {
      title: "Repnotes Project",
      category: "Professional Project",
      portfolioFilter: "filter-professional",
      images: ["ESR_v7.webp", "FRIS-v2.webp"],
      details: [
        { label: "Platform & Target Device", value: "Android Tablet" },
        { label: "App users", value: "Client company employees" },
      ],
      profile: {
        platform: "Android Tablet",
        year: "[Add project year]",
        role: "[Add your role, responsibilities, and scope of ownership.]",
        contributions: [
          "[Add the feature or module you implemented and your specific contribution.]",
          "[Add technical improvements you introduced.]",
          "[Add relevant collaboration or leadership responsibilities.]",
        ],
        stack: [
          "[Add languages, frameworks, libraries, architecture, and development tools.]",
        ],
        challenges: [
          {
            challenge: "[Describe a specific engineering challenge.]",
            approach: "[Explain the approach you took.]",
            result: "[Summarize the measurable or observable result.]",
          },
        ],
        resources:
          "[Add approved GitHub, demo, or documentation links, or note that none are public.]",
      },
      overview: [
        {
          text: "A white-label application designed to support the operational needs of different businesses. It consists of two customized applications, each tailored to the workflows and requirements of its respective company.",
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
      title: "Live streaming & Chat App",
      category: "Native Android",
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
        platform: "Native Android",
        year: "2022 - 2024",
        role: "Android Developer",
        responsibilities: [
          "Developed and maintained application features using native Android technologies.",
          "Implemented reusable components to improve code maintainability.",
          "Participated in technical discussions and feature planning.",
          "Collaborated with team members to deliver application requirements.",
          "Contributed to technical decisions and application improvements.",
        ],
        contributions: [
          "Developed and maintained key application features, including the live streaming module, group chat rooms, scheduled matches, and user profile.",
          "Introduced and shared Kotlin Coroutine Dispatcher best practices with the development team to improve concurrency handling, thread management, and UI responsiveness.",
          "Contributed to application quality and stability by maintaining existing features, implementing enhancements, and conducting unit and UI tests.",
        ],
        stack: [
          "Kotlin, Kotlin Coroutines, Retrofit, Dagger Hilt, Room Database, Third-party chat SDK, Android Media3 ExoPlayer, Amazon IVS Player SDK, Firebase - Crashlytics and App Distribution, CI/CD, Gitlab, Maven, JUnit, Espresso, Mockito",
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
            result: "[Summarize the measurable or observable result.]",
          },
        ],
        resources: {
          description:
            "Public-facing project preview for the live streaming and chat application.",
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
      title: "WellBet",
      category: "Entertainment & Digital Wallet App",
      portfolioFilter: "filter-professional",
      images: ["portfolio-portrait-2.webp"],
      details: [
        { label: "Application Name", value: "Wellbet" },
        { label: "Download Channel", value: "Official Wellbet website" },
        { label: "Supported Country", value: "China" },
      ],
      profile: {
        platform: "[Add platform and target device]",
        year: "[Add project year]",
        role: "[Add your role, responsibilities, and scope of ownership.]",
        contributions: [
          "[Add the feature or module you implemented and your specific contribution.]",
          "[Add technical improvements you introduced.]",
          "[Add relevant collaboration or leadership responsibilities.]",
        ],
        stack: [
          "[Add languages, frameworks, libraries, architecture, and development tools.]",
        ],
        challenges: [
          {
            challenge: "[Describe a specific engineering challenge.]",
            approach: "[Explain the approach you took.]",
            result: "[Summarize the measurable or observable result.]",
          },
        ],
        resources:
          "[Add approved GitHub, demo, or documentation links, or note that none are public.]",
      },
      overview: [
        {
          text: "Wellbet is a sports entertainment application designed to provide users with a centralized platform for following real-time sports updates, accessing rewards and promotions, and managing their digital wallet. The application allows users to stay informed about ongoing and upcoming sports matches across multiple sports categories. It also provides account and wallet management functionalities, enabling users to monitor their wallet balance, review transaction history, and manage deposit and withdrawal activities. Additionally, Wellbet integrates a Live Stream Plaza feature powered by Zeta, allowing users to access live streaming content directly within the Wellbet application. Through its combination of sports information, rewards, digital wallet services, and live streaming integration, Wellbet aims to deliver a comprehensive and convenient sports entertainment experience.",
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
          title: "Live Stream Plaza - Zeta Integration",
          descriptions: [
            "Connect Wellbet users to Zeta's live streaming experience.",
            "Browse available and featured live streams from the Live Stream Plaza.",
            "Provide a convenient way to access streaming content through Wellbet.",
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
  const project =
    projectId && Object.prototype.hasOwnProperty.call(projects, projectId)
      ? projects[projectId]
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
      label: projectId === "repnotes" ? "Project type" : "Category",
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
                resourceData.screenshots.length > 0)),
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

      if (Array.isArray(resourceData.screenshots)) {
        const resourceGrid = document.createElement("div");
        resourceGrid.className = "project-resource-grid";

        resourceData.screenshots.forEach(function (screenshot) {
          const card = document.createElement("article");
          card.className = "project-resource-card";

          const imageWrap = document.createElement("div");
          imageWrap.className = "project-resource-image";
          const image = document.createElement("img");
          image.src =
            "assets/img/portfolio/" +
            (typeof screenshot === "string" ? screenshot : screenshot.image);
          image.alt =
            typeof screenshot === "string"
              ? project.title + " project resource"
              : screenshot.label || project.title + " project resource";
          image.loading = "lazy";
          imageWrap.appendChild(image);
          card.appendChild(imageWrap);

          if (typeof screenshot !== "string") {
            const body = document.createElement("div");
            body.className = "project-resource-card-body";
            if (screenshot.label) {
              const label = document.createElement("h3");
              label.textContent = screenshot.label;
              body.appendChild(label);
            }
            if (screenshot.description) {
              const description = document.createElement("p");
              description.textContent = screenshot.description;
              body.appendChild(description);
            }
            if (screenshot.link) {
              const link = document.createElement("a");
              link.href = screenshot.link;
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
