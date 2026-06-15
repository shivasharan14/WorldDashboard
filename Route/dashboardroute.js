const express =require('express')

const dashcontroller = require('../Controller/dashcontroller')

const router=express.Router()

router.get("/tp",dashcontroller.getTotalPopulation)
router.get("/tpcon",dashcontroller.getPopulationByContinent)
router.get("/ttpc",dashcontroller.getTopTenPopulatedCountries)
router.get("/tc",dashcontroller.getTotalCountries)
router.get("/ttlpc",dashcontroller.getTopTenLeastPopulatedCountries)
router.get("/tpavg",dashcontroller.getAveragePopulationcountries)
router.get("/tpgt",dashcontroller.getPopulationgreaterthan)
router.get("/pls",dashcontroller.getPopulationlessthan)
router.get("/spc",dashcontroller.getSpecificPopulationCountry)
router.get("/ofsl",dashcontroller.getOfficialLanguageCountry)
router.get("/wwl",dashcontroller.getworldwideLanguage)
router.get("/ttls",dashcontroller.getToptenworldwideLanguage)
router.get("/gpc",dashcontroller.getGdpPerCapita)
router.get("/ale",dashcontroller.getAvglifeExpectancy)
router.get("hle",dashcontroller.getHighlifeExpectancy)
router.get("lle",dashcontroller.getLowesstlifeExpectancy)
router.get("/ttc",dashcontroller.getCountofcities)



module.exports=router


