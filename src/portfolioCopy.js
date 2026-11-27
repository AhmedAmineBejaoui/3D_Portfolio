const en = {
  language: "English",
  nav: ["Projects", "Experience", "Qualifications", "Contact"],
  skip: "Skip to content",
  headline: ["AI agents.", "Data. Software."],
  intro: "I build AI-assisted developer tools, data pipelines and full-stack applications. Currently studying computer science engineering and pursuing a research master’s in Tunisia.",
  availability: "Open to opportunities in Germany",
  actions: ["Explore projects", "Download CV (FR)"],
  feature: "Featured project",
  flow: ["Pull request", "GraphRAG context", "Review findings"],
  german: "German · C1",
  location: "Bizerte, Tunisia",
  projects: "Selected projects",
  projectIntro: "From AI-assisted code review to telecom data engineering and predictive modeling.",
  repo: "View repository",
  experience: "Experience",
  qualifications: "Qualifications",
  contact: "Let’s talk.",
  contactText: "Available to discuss roles in AI engineering, data science and software development in Germany.",
  email: "Send an email",
  groups: [
    ["Education", [
      "Computer Science Engineering · ISAMM · since September 2026",
      "Research Master’s in Computer Science (M1) · ISI Ariana, Tunis El Manar · since September 2026",
      "Computer Science degree, Software Engineering and Information Systems · ISSAT Mateur · 2023–2026",
    ]],
    ["Certifications", [
      "Cisco CyberOps Associate",
      "NVIDIA Associate · AI Infrastructure and Operations",
      "Oracle Agentic AI Certified Foundations Associate · September 2026",
      "DataCamp AI Fundamentals · April 2025",
    ]],
    ["Community & awards", [
      "Tunisian Ambassador · International Machine Learning Competition · 2026",
      "3rd place · LEONI Hackathon · December 2025",
      "1st place in problem solving · Choufli Code, IEEE Computer Society ISSAT Mateur",
      "Tunisian Red Crescent volunteer · March 2024–April 2025",
    ]],
    ["Languages", ["German · C1", "Arabic · native", "French · working proficiency", "English · intermediate"]],
  ],
};

const de = {
  language: "Deutsch",
  nav: ["Projekte", "Praxis", "Qualifikationen", "Kontakt"],
  skip: "Zum Inhalt springen",
  headline: ["KI-Agenten.", "Daten. Software."],
  intro: "Ich entwickle KI-gestützte Entwicklerwerkzeuge, Datenpipelines und Full-Stack-Anwendungen. In Tunesien studiere ich Informatik im Ingenieurstudiengang und absolviere einen forschungsorientierten Master.",
  availability: "Offen für Stellenangebote in Deutschland",
  actions: ["Projekte ansehen", "Lebenslauf herunterladen (FR)"],
  feature: "Projekt im Fokus",
  flow: ["Pull Request", "GraphRAG-Kontext", "Review-Ergebnisse"],
  german: "Deutsch · C1",
  location: "Biserta, Tunesien",
  projects: "Ausgewählte Projekte",
  projectIntro: "Von KI-gestützten Code-Reviews über Datenpipelines für die Telekommunikation bis zu Prognosemodellen.",
  repo: "Repository ansehen",
  experience: "Praxiserfahrung",
  qualifications: "Qualifikationen",
  contact: "Kontakt",
  contactText: "Ich freue mich auf den Austausch über Einstiegspositionen in Deutschland in den Bereichen KI-Entwicklung, Data Science und Softwareentwicklung.",
  email: "E-Mail schreiben",
  groups: [
    ["Studium", [
      "Ingenieurstudium Informatik · ISAMM · seit September 2026",
      "Forschungsorientierter Master Informatik (M1) · ISI Ariana, Tunis El Manar · seit September 2026",
      "Hochschulabschluss in Informatik, Schwerpunkt Softwaretechnik und Informationssysteme · ISSAT Mateur · 2023–2026",
    ]],
    ["Zertifikate", [
      "Cisco CyberOps Associate",
      "NVIDIA Associate · AI Infrastructure and Operations",
      "Oracle Agentic AI Certified Foundations Associate · September 2026",
      "DataCamp AI Fundamentals · April 2025",
    ]],
    ["Engagement und Auszeichnungen", [
      "Botschafter für Tunesien · International Machine Learning Competition · 2026",
      "3. Platz · LEONI Hackathon · Dezember 2025",
      "1. Platz im Problemlösen · Choufli Code, IEEE Computer Society ISSAT Mateur",
      "Ehrenamt beim Tunesischen Roten Halbmond · März 2024–April 2025",
    ]],
    ["Sprachen", ["Deutsch · C1", "Arabisch · Muttersprache", "Französisch · berufliche Sprachkenntnisse", "Englisch · mittleres Niveau"]],
  ],
};

export const germanProjects = {
  Devora: ["Devora", "Abschlusspraktikum · DnD Serv · 2026", "Ich entwickelte einen KI-gestützten Code-Review für GitHub. Spezialisierte Agenten nutzen Code und internes Wissen über eine GraphRAG-Pipeline, die mit LangGraph orchestriert wird."],
  SMSPlus: ["SMSPlus", "Praktikum · Tunisie Telecom · 2026", "Ich entwickelte eine Datenpipeline für Verbindungsdatensätze (CDR) mit FTP-Import, CSV-Validierung, einer Oracle-Staging-Schicht, OCC-Transformation, Deduplizierung und Ladeprotokollen."],
  "Telco Customer Churn": ["Kundenabwanderung im Telekommunikationssektor", "Data-Science-Praktikum · Synent · 2026", "Ich nutzte 7.043 Kundendatensätze für ein Prognosemodell mit Datenvorverarbeitung und logistischer Regression. Auf dem separaten Testdatensatz erreichte das Modell eine ROC-AUC von 0,842. Die Vorhersage ist über Streamlit zugänglich."],
  "Student Performance": ["Prognose von Schülerleistungen", "Data-Science-Praktikum · Synent · 2026", "Ich verglich drei Regressionsmodelle mit Kreuzvalidierung und Hyperparameteroptimierung. Der Random Forest erreichte einen Test-RMSE von 1,204 auf einer Skala bis 20. Zu den Eingabedaten gehörten frühere Noten."],
  "Hotel Management System": ["Hotelverwaltungssystem", "Berufliche Weiterbildung · OpusLab · 2025", "Full-Stack-Anwendung zur Verwaltung von Zimmern, Buchungen und Gästen mit Dashboard und relationalem Datenmodell."],
};

export const germanExperience = {
  "Data Science Intern": ["Praktikum in Data Science", "5. Sept.–15. Okt. 2026", [
    "Explorative Analyse von Netflix-Daten und Kundensegmentierung mit K-Means.",
    "Scikit-learn-Pipelines zur Prognose von Kundenabwanderung und Schülerleistungen mit Kreuzvalidierung, Modellevaluation und Streamlit-Oberflächen.",
  ]],
  "AI Agents Intern · Final-year project": ["Praktikum im Bereich KI-Agenten · Abschlussprojekt", "Feb.–Mai 2026", [
    "Devora konzipiert und entwickelt, ein KI-gestütztes Code-Review-System mit spezialisierten Agenten und einer über LangGraph orchestrierten GraphRAG-Pipeline.",
    "GitHub-Pull-Requests mit Codekontext und internem Wissen verknüpft, um Befunde und Korrekturvorschläge zu generieren.",
    "FastAPI, Next.js, Neo4j, Qdrant, Docker, VPS-Deployment und CI/CD.",
  ]],
  "PHP Development Intern": ["Praktikum in der PHP-Entwicklung", "Feb.–Mai 2026", [
    "SMSPlus entwickelt, eine Datenpipeline für Verbindungsdatensätze mit PHP, Laravel und Oracle.",
    "FTP-Import, CSV-Validierung, Staging, OCC-Transformation, Deduplizierung per SQL MERGE und Ladeprotokolle. Docker und OCI8.",
  ]],
  "Full-Stack Intern": ["Praktikum in der Full-Stack-Entwicklung", "Juni–Aug. 2025", [
    "Tunisian Chic entwickelt, eine E-Commerce-Anwendung mit Produktkatalog, Warenkorb, Bestellungen, Authentifizierung und Verwaltung.",
    "Am Backend der E-Learning-Plattform SkillStream, an der Studio-Website und an der Website eines Interior-Design-Start-ups mitgearbeitet.",
  ]],
  "Front-End Intern": ["Praktikum in der Frontend-Entwicklung", "Juli 2025", [
    "Figma-Entwürfe für eine Recruiting-Website als responsive Seiten mit React, Vite und Tailwind CSS umgesetzt.",
    "Wiederverwendbare Komponenten, Navigation mit React Router sowie Hell- und Dunkelmodus.",
  ]],
  "IT Support Intern": ["Praktikum im IT-Support", "Juni–Juli 2024", [
    "Anwender- und Anwendungssupport, Netzwerkinfrastruktur, Monitoring mit Nagios und Dokumentenverwaltung mit Microsoft PowerApps.",
  ]],
};

export const copy = { en, de };
