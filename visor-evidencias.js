const viewer = document.getElementById("document-viewer");
const viewerTitle = document.getElementById("document-viewer-title");
const viewerFrame = document.getElementById("document-viewer-frame");
const closeButton = document.getElementById("document-viewer-close");

if (viewer && typeof viewer.showModal === "function") {
  document.querySelectorAll(".evidence-links a").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      viewerTitle.textContent = link.textContent.trim();
      viewerFrame.src = link.href;
      viewer.showModal();
    });
  });

  closeButton.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
      viewer.close();
    }
  });
  viewer.addEventListener("close", () => {
    viewerFrame.src = "about:blank";
  });
}
