const imageViewer = document.getElementById("image-viewer");

if (typeof imageViewer.showModal === "function") {
  const content = imageViewer.querySelector(".image-viewer-content");
  const closeButton = imageViewer.querySelector(".image-viewer-close");
  let pressedOnBackdrop = false;

  for (const link of document.querySelectorAll("[data-image-preview]")) {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      const image = new Image();
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      content.replaceChildren(image);
      imageViewer.showModal();
      event.preventDefault();
    });
  }

  closeButton.addEventListener("click", () => imageViewer.close());
  imageViewer.addEventListener("pointerdown", (event) => {
    pressedOnBackdrop = event.target === imageViewer;
  });
  imageViewer.addEventListener("click", (event) => {
    if (pressedOnBackdrop && event.target === imageViewer) imageViewer.close();
    pressedOnBackdrop = false;
  });
}
