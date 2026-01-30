console.log("Content Script Loaded");

chrome.storage.local.get("openedByExtension", (data) => {
  if (data.openedByExtension) {
    showHeader("This website was opened using your Chrome Extension 🚀");

    chrome.storage.local.set({ openedByExtension: false });
  }
});

function showHeader(message) {
  console.log("Injecting Header...");

  const header = document.createElement("div");
  header.textContent = message;

  header.style.position = "fixed";
  header.style.top = "0";
  header.style.left = "0";
  header.style.width = "100%";
  header.style.padding = "15px";
  header.style.background = "#4F46E5";
  header.style.color = "#ffffff";
  header.style.fontSize = "18px";
  header.style.fontWeight = "600";
  header.style.textAlign = "center";
  header.style.zIndex = "999999";
  header.style.fontFamily = "Arial, sans-serif";
  header.style.boxShadow = "0 3px 8px rgba(0,0,0,0.25)";

  // Push content down
  document.body.style.paddingTop = "60px";

  document.body.appendChild(header);
}
