const fs = require("fs");
const path = require("path");

const retrieveIndustryContext = (
 industry
)=>{

 try{

   const filePath = path.join(
     __dirname,
     "..",
     "data",
     `${industry.toLowerCase()}.txt`
   );

   return fs.readFileSync(
     filePath,
     "utf8"
   );

 }
 catch(error){

   return "";

 }

};

module.exports =
retrieveIndustryContext;