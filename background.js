chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: toggleZIndex
  });
});

// This function will be injected into the page
function toggleZIndex() {
  const nav = document.querySelector("nav.context-nav");
  if (!nav) return;
  if (nav.style.zIndex === "110") {
    nav.style.zIndex = "";
  } else {
    nav.style.zIndex = "110";
  }
}
