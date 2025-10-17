const {Sequelize}=require("sequelize");
const dotenv=require("dotenv");

dotenv.config();
const squelize=new Sequelize(  
    process.env.DB_NAME,
    process.env.USER,
    process.env.DB_PASSWORD,{
    host:process.env.HOST,
    dialect:process.env.DB_DIALECT,
    logging:false
});
module.exports=squelize;