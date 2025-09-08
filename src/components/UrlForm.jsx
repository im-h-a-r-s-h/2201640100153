const shortenUrl = async (url) => {
  try {
    const response = await fetch("http://localhost:4500/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await response.json();
    return data.shortUrl;
  } catch (err) {
    console.error(err);
    return null;
  }
};
