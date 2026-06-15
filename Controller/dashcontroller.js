const connection = require("../db");
const { get } = require("../Route/dashboardroute");

 const getTotalPopulation = async(req, res) => {
  try {
     const q1 = `SELECT SUM(Population) AS TotalPopulation
FROM country;`
 
const [totalpopulation]=await connection.promise().execute(q1);

 console.log(totalpopulation); // full result
   // only population

    
res.send( {totalpopulation: totalpopulation[0].TotalPopulation});
 
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};

const getTotalCountries = async(req, res) => {
  try {
    const q2=`SELECT COUNT(*) AS TotalCountries
FROM country;`
const [totalcountries]= await connection.promise().execute(q2);
console.log(totalcountries);
res.send( {totalcountries: totalcountries[0].TotalCountries});
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};

const getTopTenPopulatedCountries = async (req, res) => {
  try {
    const q3=`SELECT Name, Population
FROM country
ORDER BY Population DESC
LIMIT 10;`

const [toptenpopulationct] = await connection.promise().execute(q3);
console.log(toptenpopulationct);
res.send(toptenpopulationct);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getTopTenLeastPopulatedCountries = async (req, res) => {
  try {
    const q5=`SELECT Name, Population
FROM country
ORDER BY Population ASC
LIMIT 10;`

const [toptenleastpopulationct] = await connection.promise().execute(q5);
console.log(toptenleastpopulationct);
res.send(toptenleastpopulationct);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};






const getPopulationByContinent = async(req, res) => {
  try {
    const q4=`SELECT Continent, SUM(Population) AS TotalPopulation
FROM country
GROUP BY Continent;`
    const [Populationcontinent] =  await connection.promise().execute(q4)
    console.log(Populationcontinent);

    res.send(Populationcontinent);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getAveragePopulationcountries = async(req, res) => {
  try {
    const q6=`SELECT AVG(Population) AS AveragePopulation
FROM country;`
    const [averagePopulation] =  await connection.promise().execute(q6)
    console.log(averagePopulation);

    res.send({averagePopulation:averagePopulation[0].AveragePopulation});
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getPopulationgreaterthan = async(req, res) => {
  try {
    const q7=`SELECT Name, Population
FROM country
WHERE Population > 10000000
ORDER BY Population DESC;`
    const [Greaterthanpopulation] =  await connection.promise().execute(q7)
    console.log(Greaterthanpopulation);

    res.send(Greaterthanpopulation);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};

const getPopulationlessthan = async(req, res) => {
  try {
    const q8=`SELECT Name, Population
FROM country
WHERE Population < 10000000
ORDER BY Population ASC;`
    const [Lessthanpopulation] =  await connection.promise().execute(q8)
    console.log(Lessthanpopulation);

    res.send(Lessthanpopulation);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getSpecificPopulationCountry = async(req, res) => {
  try {
    const q9=`SELECT Name, Population
FROM country
WHERE Name = 'India';`
    const [Specificpopulation] =  await connection.promise().execute(q9)
    console.log(Specificpopulation);

    res.send(Specificpopulation);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};

const getOfficialLanguageCountry = async(req, res) => {
  try {
    const q10=`SELECT cl.Language
FROM countrylanguage cl
JOIN country c
ON cl.CountryCode = c.Code
WHERE c.Name = 'India'
AND cl.IsOfficial = 'T';`
    const [OfficialLanguage] =  await connection.promise().execute(q10)
    console.log(OfficialLanguage);

    res.send(OfficialLanguage);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getworldwideLanguage = async(req, res) => {
  try {
    const q11=`SELECT COUNT(DISTINCT Language) AS TotalLanguages
FROM countrylanguage;`
    const [WorldwideLanguage] =  await connection.promise().execute(q11)
    console.log(WorldwideLanguage);

    res.send({WorldwideLanguage:WorldwideLanguage[0].TotalLanguages});
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getToptenworldwideLanguage = async(req, res) => {
  try {
    const q12=`SELECT Language, COUNT(*) AS CountryCount
FROM countrylanguage
GROUP BY Language
ORDER BY CountryCount DESC
LIMIT 10;`
    const [ToptenWorldwideLanguage] =  await connection.promise().execute(q12)
    console.log(ToptenWorldwideLanguage);

    res.send(ToptenWorldwideLanguage);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};

const getGdpPerCapita = async(req, res) => {
  try {
    const q13=`SELECT Name, GNP / Population AS GDPPerCapita
FROM country
WHERE Population > 0
ORDER BY GDPPerCapita DESC;`
    const [GdpPerCapita] =  await connection.promise().execute(q13)
    console.log(GdpPerCapita);

    res.send(GdpPerCapita);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};

const getAvglifeExpectancy = async(req, res) => {
  try {
    const q14=`SELECT AVG(LifeExpectancy) AS AverageLifeExpectancy
FROM country;`
    const [AvglifeExpectancy] =  await connection.promise().execute(q14)
    

    res.send({AvglifeExpectancy:AvglifeExpectancy[0].AverageLifeExpectancy});
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getHighlifeExpectancy = async(req, res) => {
  try {
    const q15=`SELECT Name, LifeExpectancy
FROM country
ORDER BY LifeExpectancy DESC
LIMIT 10;`
    const [HighlifeExpectancy] =  await connection.promise().execute(q15)
    console.log(HighlifeExpectancy);

    res.send(HighlifeExpectancy);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getLowesstlifeExpectancy = async(req, res) => {
  try {
    const q16=`SELECT Name, LifeExpectancy
FROM country
ORDER BY LifeExpectancy ASC
LIMIT 10;
`
    const [LowlifeExpectancy] =  await connection.promise().execute(q16)
    console.log(LowlifeExpectancy);

    res.send(LowlifeExpectancy);
  } catch (error) {
    res.status(500).send({ msg: "server error" });
  }
};


const getCountofcities= async(req,res)=>{
  try {
    const q19 = `SELECT COUNT(*) AS TotalCities
FROM city;`


const [totalcities]= await connection.promise().execute(q19)
console.log(totalcities)
res.send({totalcities:totalcities[0].TotalCities})

  } catch (error) {
    res.status(500).send({msg:"server error"})
  }
}





module.exports = {getTotalPopulation,
  getTotalCountries,
  getTopTenPopulatedCountries,
  getPopulationByContinent,
  getTopTenLeastPopulatedCountries,
  getAveragePopulationcountries,
  getPopulationgreaterthan,
  getPopulationlessthan,
  getSpecificPopulationCountry,
  getOfficialLanguageCountry,
  getworldwideLanguage,
  getToptenworldwideLanguage,
  getGdpPerCapita,
  getAvglifeExpectancy,
  getHighlifeExpectancy,
  getLowesstlifeExpectancy,
  getCountofcities
};
