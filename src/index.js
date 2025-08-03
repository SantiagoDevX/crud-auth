import app from "./app.js";

function main() {
  try {
    app.listen(app.get("port"), () => {
      console.log(`Server at the url: http://localhost:${app.get("port")}`);
    });
  } catch (err) {
    console.error("An error occurred:", err);
  }
}

main();
