function detectPhishing(url) {
  let score = 0;

  if (url.length > 75) score += 2;

  const ipRegex = /(\d{1,3}\.){3}\d{1,3}/;
  if (ipRegex.test(url)) score += 3;

  const keywords = ["login", "verify", "bank", "secure", "update", "account"];
  keywords.forEach(word => {
    if (url.toLowerCase().includes(word)) score += 1;
  });

  const domainParts = url.replace("https://", "").replace("http://", "").split("/");
  if (domainParts[0].split(".").length > 4) score += 2;

  if (!url.startsWith("https://")) score += 2;

  return score;
}

detectPhishing(window.location.href);