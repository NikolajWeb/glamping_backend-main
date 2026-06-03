// FORKLAR: Hvorfor importerer vi Activity-modellen her?
// SVAR: Vi importerer modellen så vi kan bruge den til at gemme og hente data fra databasen.
const Activity = require('../models/Activity')

async function getAllActivities(req, res) {
    // FORKLAR: Hvad gør Activity.find(), og hvorfor står der "await" foran?
    // SVAR: Den henter alle aktiviteter fra databasen og await gør så koden venter på at den har hentet dataen før den går videre.
    const activities = await Activity.find();
    // FORKLAR: Hvad gør res.json()?
    // SVAR: Det sender dataen tilbage til klienten i json format.
    res.json(activities);
}

async function getActivityById(req, res) {
    // FORKLAR: Hvad er req.params, og hvad henter vi ud her?
    // SVAR: req.params indeholder værdier fra URL'en. Her henter vi id'et ud som er det der står efter ":id" i vores route.
    const id = req.params.id;

    try {
        // FORKLAR: Hvad gør Activity.findById()?
        // SVAR: Den henter aktiviteten med det specifikke id fra databasen.
        const activity = await Activity.findById(id);

        // FORKLAR: Hvad tjekker vi her, og hvad betyder status 404?
        // SVAR: Vi tjekker om der blev fundet en aktivitet med det id og hvis ikke sender vi en fejlmeddelelse tilbage med status 404.
        if (!activity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // FORKLAR: Hvad sender vi tilbage, hvis aktiviteten blev fundet?
        // SVAR: Vi sende den fundene aktivitet tilbage i json format.
        res.json(activity);
    } catch (error) {
        // FORKLAR: Hvornår havner vi i catch, og hvad betyder status 400?
        // SVAR: Vi havner i catch hvis der opstår en fejl. Status 400 betyder at der er en fejl i den forespørgsel vi sender.
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function createActivity(req, res) {
    // FORKLAR: Hvad gør Activity.create(), og hvor kommer req.body fra?
    const newActivity = await Activity.create({
        title: req.body.title,
        description: req.body.description,
        date: req.body.date,
        time: req.body.time,
        image: req.body.image,
    });

    // FORKLAR: Hvad betyder status 201?
    res.status(201).json(newActivity);
}

async function updateActivity(req, res) {
    // FORKLAR: Hvorfor har vi brug for id'et her?
    const id = req.params.id;

    try {
        // FORKLAR: Hvad gør findByIdAndUpdate(), og hvad betyder { new: true }?
        const updatedActivity = await Activity.findByIdAndUpdate(
            id,
            {
                title: req.body.title,
                description: req.body.description,
                date: req.body.date,
                time: req.body.time,
                image: req.body.image,
            },
            { new: true }
        );

        // FORKLAR: Hvad sker der her, hvis der ikke findes en aktivitet med det id?
        if (!updatedActivity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // FORKLAR: Hvad sender vi tilbage til sidst?
        res.json(updatedActivity);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function deleteActivity(req, res) {
    // FORKLAR: Hvorfor har vi brug for id'et her?
    const id = req.params.id;

    try {
        // FORKLAR: Hvad gør findByIdAndDelete()?
        const deletedActivity = await Activity.findByIdAndDelete(id);

        // FORKLAR: Hvad sker der her, hvis der ikke findes en aktivitet med det id?
        if (!deletedActivity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // FORKLAR: Hvad sender vi tilbage, når aktiviteten er slettet?
        res.json(deletedActivity);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

// FORKLAR: Hvorfor eksporterer vi alle funktionerne her?
module.exports = {
    getAllActivities,
    getActivityById,
    createActivity,
    updateActivity,
    deleteActivity,
};
