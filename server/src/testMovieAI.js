const AppDataSource = require("./data-source");

const {
    chatAboutMovies
} = require("./services/movieAIService");

const testAI = async () => {
    try {
        // Step 1: Connect to MongoDB Atlas
        await AppDataSource.connect();
        console.log("Connected to MongoDB Atlas");

        // Step 2: Get AI recommendations
        const answer = await chatAboutMovies(
         "Suggest Action movies with rating above 8"
         );

        console.log("\nChatbot Answer:");
        console.log(answer);
        

        
    } catch (error) {
        console.error("AI Recommendation Error:", error);
    } finally {
        // Step 5: Close database connection
        await AppDataSource.disconnect();
    }
};

testAI();