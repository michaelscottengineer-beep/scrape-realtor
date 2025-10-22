import express from "express";
import puppeteer from "puppeteer";
import { TARGET_URL } from "./src/config/index.js";

const app = express();

// #region Initialize Puppeteer
(async () => {
  const browser = await puppeteer.launch({
    headless: false
  });
  const page = await browser.newPage();
  const res = await page.goto(TARGET_URL);

  // await browser.close();
});
// #endregion
console.log(TARGET_URL)
const PORT = process.env.PORT || 3030;

app.listen(PORT, () => {
  console.log(`Server is running now on http://localhost:${PORT}`);
});
