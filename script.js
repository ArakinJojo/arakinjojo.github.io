const boxes = document.querySelectorAll(".skill-list li");

boxes.forEach((box) => {
  let dragging = false;
  let startX = 0;
  let startY = 0;

  box.addEventListener("pointerdown", (event) => {
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    box.setPointerCapture(event.pointerId);
    box.classList.add("dragging");
  });

  box.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const x = event.clientX - startX;
    const y = event.clientY - startY;
    box.style.transform = `translate(${x}px, ${y}px)`;
  });

  function letGo() {
    dragging = false;
    box.classList.remove("dragging");
    box.style.transform = "";
  }

  box.addEventListener("pointerup", letGo);
  box.addEventListener("pointercancel", letGo);
});