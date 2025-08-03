import app from "./app.js";
import sequelize from "./core/database.js";

async function main() {
  try {
    // Test the database connection
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
    // Sync the models with the database
    await sequelize.sync({ force: false }).then(() => {
      console.log("All models were synchronized successfully.");
    });
    // Start the server
    app.listen(app.get("port"), () => {
      console.log(`Server at the url: http://localhost:${app.get("port")}`);
    });
  } catch (err) {
    console.error("An error occurred:", err);
  }
}

main();
