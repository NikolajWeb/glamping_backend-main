// FORKLAR: Hvad er mongoose, og hvorfor bruger vi det?
// SVAR: mongoose er det bibliotek det gør det nemmere at arbejde med mongodb i JS. Vi bruger det fordi det gør det nemmere at oprette forbindelse til databasen.
const mongoose = require("mongoose")

async function connectDatabase() {
    try {
        // FORKLAR: Hvad gør mongoose.connect(), og hvorfor står der "await" foran?
        // SVAR: mognoose opretter forbindelse til databasen og await gør så koden venter på at den har oprettet forbindelse før den går videre.
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Forbundet til MongoDB!")
    } catch (error) {
        // FORKLAR: Hvad er en try/catch, og hvad sker der her, hvis forbindelsen fejler?
        // SVAR: Den bruges til at håndtere fejl. Hvis forbindelsen fejler så kommer den ind i catch og skriver en fejlbesked.
        console.error("Kunne ikke oprette forbindelse til MongoDB..", error.message)
    }
}

// FORKLAR: Hvorfor skal vi "module.exports" funktionen?
// SVAR: Det gør så vi kan bruge funktionen i andre filer.
module.exports = connectDatabase
