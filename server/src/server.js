const app = require('./app');
const AppDataSource = require('./data-source')

const PORT = process.env.PORT || 8080;

(async ()=>{
    try{
        await AppDataSource.connect();  
        console.log("Connection open");  
        app.listen(PORT,()=>{
          console.log(`server started at port ${PORT}`)
        })
    }catch(err){
        console.log(err)
    }

})()
