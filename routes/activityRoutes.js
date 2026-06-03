const express = require("express");

// FORKLAR: Hvad er en express.Router(), og hvorfor laver vi en?
// SVAR: Det den måde vi holder styr på vores routes. Det gør det nemmere at organisere vores kode og holde styr på hvilke routes der hører til hvad.
const router = express.Router();

// FORKLAR: Hvad sker der her? Hvor kommer disse funktioner fra?
// SVAR: Det er de funktioner der bliver kaldt når vi rammer de forskellige routes og de kommer fra activityHandler.js.
const {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity,
} = require("../handlers/activityHandler");

// FORKLAR: Hvad er forskellen på get, post, put og delete?
// SVAR: get bruges til at hente data, post bruges til at oprette data, put bruges til at opdatere data og delete bruges til at slette data.
router.get("/activities", getAllActivities);
// FORKLAR: Hvad betyder ":id" i adressen herunder?
// SVAR: Det betyder at det en en dynamisk væredi i urlen/porten.
router.get("/activity/:id", getActivityById);
router.post("/activity", createActivity);
router.put("/activity/:id", updateActivity);
router.delete("/activity/:id", deleteActivity);

// Vi eksporterer routeren, så server.js kan bruge den.
// SVAR: Det gør så vi kan bruge routeren i server.js og få adgang til alle de routes vi har lavet her.
module.exports = router;
