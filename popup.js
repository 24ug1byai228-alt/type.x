chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  const url = tabs[0].url;
  document.getElementById("url").innerText = url;

  let score = 0;
  if (url.length > 75) score += 2;
  if (/(\d{1,3}\.){3}\d{1,3}/.test(url)) score += 3;
  if (!url.startsWith("https://")) score += 2;

  const keywords = ["login", "verify", "bank", "secure", "update"];
  keywords.forEach(word => {
    if (url.toLowerCase().includes(word)) score += 1;
  });

  let resultText = score >= 6 ? "⚠️ High Risk: Phishing Website"
                  : score >= 3 ? "⚠️ Medium Risk: Suspicious Website"
                  : "✅ Safe Website";

  document.getElementById("result").innerText = resultText;
});