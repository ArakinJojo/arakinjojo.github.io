// English text on the left, Danish on the right.
// The English must match the text in index.html exactly.
const danish = {
  // Header
  "A generalist with degrees in Computer Science and English and Cultural Studies":
    "Generalist med uddannelser i datalogi samt engelsk og kulturstudier",
  "Email": "E-mail",

  // Introduction
  "Bridging the gap between culture, communication, and code.":
    "Jeg bygger bro mellem kultur, kommunikation og kode.",
  "I hold degrees in both English and Cultural Studies and Computer Science, giving me a distinctive perspective that connects human-centred thinking with technical problem-solving. Whether it's building software, writing clear documentation, or analysing complex systems, I bring both analytical rigour and a sensitivity to context and language.":
    "Jeg er uddannet i både engelsk og kulturstudier og datalogi, og det giver mig et særligt perspektiv, der forbinder menneskecentreret tænkning med teknisk problemløsning. Uanset om jeg udvikler software, skriver klar dokumentation eller analyserer komplekse systemer, bidrager jeg med både analytisk grundighed og sans for kontekst og sprog.",
  "I'm looking for roles that value interdisciplinary thinking, positions where technical skill meets communication, research, or content strategy.":
    "Jeg søger stillinger, hvor tværfaglig tænkning bliver værdsat, og hvor tekniske færdigheder møder kommunikation, research eller indholdsstrategi.",

  // Projects
  "Projects": "Projekter",
  "Result:": "Resultat:",
  "Instagram Reel for the Student Council": "Instagram-reel for de studerendes råd",
"I helped make a reel encouraging students to join our activities, and I appear in it myself. I was on camera, presenting the message to our fellow students.":
  "Jeg var med til at lave en reel, der skulle få flere studerende med til vores aktiviteter, og jeg medvirker selv i den. Jeg var med foran kameraet og formidlede budskabet til vores medstuderende.",
"[Number] views on Instagram.": "+800 visninger på Instagram.",
"Watch the reel": "Se reelen, og grin",
  "Database Analysis for a Manufacturing Company":
    "Databaseanalyse for en produktionsvirksomhed",
  "Analysed a manufacturing company's SQL database, identifying redundant data and structural issues linked to its ERP system. I used Copilot and an AI assistant to help map the database.":
    "Jeg analyserede en produktionsvirksomheds SQL-database og identificerede overflødige data og strukturelle problemer knyttet til virksomhedens ERP-system. Jeg brugte Copilot og en AI-assistent som hjælp til at kortlægge databasen.",
  "A documented analysis of the consequences of an unmaintained database, and an application for employee time management.":
    "En dokumenteret analyse af konsekvenserne ved en database, der ikke vedligeholdes, og en applikation til medarbejdernes tidsregistrering.",
  "Notification System for Bunker 43": "Notifikationssystem til Bunker 43",
  "I developed a project for Bunker 43, who wanted a notification system that could be connected to their monitoring system for a care home. I worked with technologies such as Hangfire and Firebase to create an automated system for Bunker 43. The challenge was establishing cooperation between the different technologies.":
    "Jeg udviklede et projekt for Bunker 43, som ønskede et notifikationssystem, der kunne forbindes med deres overvågningssystem til et plejehjem. Jeg arbejdede med teknologier som Hangfire og Firebase for at skabe et automatiseret system til Bunker 43. Udfordringen var at få de forskellige teknologier til at arbejde sammen.",
  "I delivered a progressive web app to the company.":
    "Jeg leverede en progressiv webapp til virksomheden.",
  "Media Analysis on Asian Representation in Marvel Films":
    "Medieanalyse af asiatisk repræsentation i Marvel-film",
  "For my final semester project, I analysed how Asian characters are portrayed in Marvel Studios films. By counting scenes and examining the roles given to Asian actors, I found that these characters were often treated as expendable or invisible. I concluded that this reflects the model minority myth and prejudice in Hollywood.":
    "I mit afsluttende semesterprojekt analyserede jeg, hvordan asiatiske karakterer bliver fremstillet i film fra Marvel Studios. Ved at tælle scener og undersøge de roller, som asiatiske skuespillere fik, fandt jeg frem til, at karaktererne ofte blev behandlet som undværlige eller usynlige. Jeg konkluderede, at det afspejler myten om modelminoriteten og fordomme i Hollywood.",
  "My findings, after hours of meticulously examining each film, showed that Asian stereotypes remain prevalent.":
    "Efter mange timers grundig gennemgang af hver film viste mine resultater, at asiatiske stereotyper stadig er udbredte.",

  // Education
  "Education": "Uddannelse",
  "Computer Science": "Datamatiker",
  "Throughout my education, I have worked on identifying areas where digital tools can create value. I have worked with integrating APIs into systems, using Copilot, and integrating AI agents. Through business collaborations, I have gained experience in uncovering a partner's needs and communicating about technical solutions, which has strengthened my ability to create clear communication between people and technology.":
    "Gennem min uddannelse har jeg arbejdet med at finde områder, hvor digitale værktøjer kan skabe værdi. Jeg har arbejdet med at integrere API'er i systemer, bruge Copilot og integrere AI-agenter. Gennem virksomhedssamarbejder har jeg fået erfaring med at afdække en samarbejdspartners behov og formidle tekniske løsninger, og det har styrket min evne til at skabe klar kommunikation mellem mennesker og teknologi.",
  "English and Cultural Studies": "Engelsk og kulturstudier",
  "Bachelor's and Master's degree in English and Cultural Studies. The programme has strengthened my ability to analyse complex issues, communicate clearly to diverse audiences, and understand needs across cultural and professional boundaries. These are competencies that make me the right person to translate complex subjects into something everyone can understand.":
    "Bachelor- og kandidatgrad i engelsk og kulturstudier. Uddannelsen har styrket min evne til at analysere komplekse problemstillinger, kommunikere klart til forskellige målgrupper og forstå behov på tværs af kulturelle og faglige grænser. Det er kompetencer, der gør mig til den rette til at oversætte komplekse emner til noget, alle kan forstå.",

  // Skills
  "Skills": "Kompetencer",
  "Technical": "Teknisk",
  "API integration": "API-integration",
  "Progressive web apps": "Progressive webapps",
  "Communication": "Kommunikation",
  "Writing": "Skriftlig formidling",
  "Documentation": "Dokumentation",
  "Media analysis": "Medieanalyse",
  "Working with clients": "Kundesamarbejde",
  "Psst, the boxes glow when you hover over them...":
    "Psst, boksene lyser, når du holder musen over dem...",
  "Psst, also, press if you are on phone...":
    "Psst, tryk på dem, hvis du er på mobilen...",

  // Contact
  "Get in touch": "Kontakt mig",
  "Contact": "Kontakt",
  "I'm open to opportunities where humanities insight and technical skills come together. Feel free to reach out.":
    "Jeg er åben for muligheder, hvor humanistisk indsigt og tekniske færdigheder mødes. Du er velkommen til at kontakte mig."
};

// Find every piece of text that has a Danish version.
const button = document.getElementById("language-button");
const texts = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

while (walker.nextNode()) {
  const node = walker.currentNode;
  const english = node.textContent.trim().replace(/\s+/g, " ");
  if (danish[english]) {
    texts.push({ node, original: node.textContent, english });
  }
}

function setLanguage(language) {
  for (const text of texts) {
    text.node.textContent = language === "da"
      ? text.original.replace(text.original.trim(), () => danish[text.english])
      : text.original;
  }
  document.documentElement.lang = language;
  button.textContent = language === "da" ? "English" : "Dansk";
  button.lang = language === "da" ? "en" : "da";

  // Remember the choice for the next visit.
  try { localStorage.setItem("language", language); } catch {}
}

button.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "da" ? "en" : "da");
});

let saved = "en";
try { saved = localStorage.getItem("language") || "en"; } catch {}
if (saved === "da") setLanguage("da");