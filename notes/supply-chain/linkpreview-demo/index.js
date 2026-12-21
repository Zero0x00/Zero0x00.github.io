// linkpreview — fetch a URL and return its <title>.
// Intentionally tiny: the point is the dependency tree it drags in, not the code.
const axios = require("axios");

async function titleOf(url) {
  const res = await axios.get(url, { timeout: 3000 });
  const m = res.data.match(/<title>(.*?)<\/title>/i);
  return m ? m[1] : "(no title)";
}

titleOf(process.argv[2] || "https://example.com")
  .then(console.log)
  .catch((e) => {
    console.error("failed:", e.message);
    process.exit(1);
  });
