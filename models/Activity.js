const mongoose = require("mongoose");

// FORKLAR: Hvad er et "schema", og hvad bruger vi det til?
//SVAR: Et schema beskriver hvordan vores data skal se ud i databasen og det bruges til at oprette en model som vi kan bruge til at gemme og hente data.
const activitySchema = new mongoose.Schema(
    {
        // FORKLAR: Hvad betyder det, at hvert felt har en type (fx String)?
        // SVAR: Typen fortæller hvilken slags data der skal i det felt.
        title: String,
        description: String,
        date: String,
        time: String,
        image: String,
    },
    {
        // FORKLAR: Hvad gør "timestamps: true"?
        // SVAR: true gør så mongoose automatisk opretter felterne i databasen.
        timestamps: true,
    }
);

// FORKLAR: Hvad laver mongoose.model(), og hvorfor eksporterer vi den?
// SVAR: mongoose opretter en model ud fra vores schema og det gør så vi kan bruge den i andre filer til at gemme og hente data.
module.exports = mongoose.model("Activity", activitySchema);
