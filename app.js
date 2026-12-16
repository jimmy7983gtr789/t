document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("introVideo");
  const countdownBadge = document.getElementById("countdownBadge");
  const sendMessageBtn = document.getElementById("sendMessageBtn");
  const contactSection = document.getElementById("contactSection");
  const productNote = document.getElementById("productNote");
  const gmailLink = document.getElementById("gmailLink");
  const whatsappLink = document.getElementById("whatsappLink");

  // Capture a poster frame directly from the loaded video itself
  function captureVideoThumbnail() {
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) return;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const posterUrl = canvas.toDataURL("image/jpeg", 0.85);
      if (posterUrl && posterUrl.startsWith("data:image/jpeg")) {
        video.setAttribute("poster", posterUrl);
      }
    } catch {
      // Ignore if canvas security restriction applies
    }
  }

  if (video) {
    video.addEventListener("loadeddata", () => {
      captureVideoThumbnail();
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    });

    // Block keyboard shortcuts for saving/downloading media inside video area
    video.parentElement.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
      }
    });
  }

  // Short 3-second countdown timer in the video placeholder
  let secondsLeft = 3;
  if (countdownBadge) {
    countdownBadge.textContent = `${secondsLeft}s`;
    const timer = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft > 0) {
        countdownBadge.textContent = `${secondsLeft}s`;
      } else {
        countdownBadge.textContent = "0s";
        clearInterval(timer);
        setTimeout(() => {
          countdownBadge.style.opacity = "0";
          countdownBadge.style.transition = "opacity 0.25s ease";
        }, 500);
      }
    }, 1000);
  }

  // Update direct links with product description & scroll smoothly to the two buttons
  if (sendMessageBtn && contactSection) {
    sendMessageBtn.addEventListener("click", () => {
      const noteText = productNote ? productNote.value.trim() : "";
      if (noteText) {
        const encoded = encodeURIComponent(noteText);
        if (gmailLink) {
          gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=hello@example.com&su=Inquiry&body=${encoded}`;
        }
        if (whatsappLink) {
          whatsappLink.href = `https://wa.me/1234567890?text=${encoded}`;
        }
      }
      contactSection.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
});
