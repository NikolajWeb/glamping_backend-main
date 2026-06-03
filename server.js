const path = require("path")
// FORKLAR: Hvad gør dotenv, og hvorfor skal det stå allerøverst i filen?
// SVAR: dotenv læser variabler fra en .env-fil. Det skal stå øverst pga det skal alle variabler skal indlæses før resten af koden bruger dem.
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");

// FORKLAR: Hvad er "server" her, og hvad bruger vi "port" til?
// SVAR: server er det sted vi håndtere forespøgler og port er det nr serveren lytter på. Man kan næsten kalde port for en URL.
const server = express();
const port = 3042;

// FORKLAR: Hvorfor kalder vi connectDatabase()?
// SVAR: Vi opretter forbindelse til databasen så vi kan hente og gemme data derinde.
const connectDatabase = require("./database")
connectDatabase();

// FORKLAR: Hvad er cors, og hvorfor har vi brug for det?
// SVAR: cors er noget sikkerhed som browseren har, det forhindrer at en hjemmeside kan hente data fra en anden hjemmeside uden tilladelse.
const cors = require("cors");
server.use(cors());

// FORKLAR: Hvad gør express.json()?
// SVAR: Den tager json data fra en request og gør så det kan bruges i vores kode.
server.use(express.json());

let activityRoutes = require('./routes/activityRoutes')
let stayRoutes = require('./routes/stayRoutes');
let reviewRoutes = require('./routes/reviewRoutes');

// FORKLAR: Hvad betyder det, at vi "bruger" (server.use) vores activityRoutes?
// SVAR: Den registererer alle de routes som er aktive i activityroutes, så de kan bruges i serveren.
server.use("/activities", activityRoutes);
server.use("/stays", stayRoutes);
server.use("/reviews", reviewRoutes);

/* ROUTES */

// OPGAVE: stays og reviews ligger stadig her i server.js.
// Det er DEM, I skal flytte ud i models/, handlers/ og routes/ —
// præcis som activities er gjort. Slet dem herfra, når I er færdige.


server.listen(port, () => {
  console.log(`Serveren kører på http://localhost:${port}`);
});