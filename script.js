/* Navigation and media enhance standalone HTML links. */
(function () {
  const destinations = {
    commercial: "index.html",
    brand: "brand.html",
    animation: "animation.html",
    marketing: "marketing.html",
  };
  const url = new URL(window.location.href);
  const legacyView = url.searchParams.get("view");
  if (Object.hasOwn(destinations, legacyView) && document.body.dataset.page === "home") {
    const destination = new URL(destinations[legacyView], url);
    url.searchParams.delete("view");
    destination.search = url.search;
    destination.hash = url.hash;
    window.location.replace(destination.href);
    return;
  }

  const menu = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");
  if (menu && navigation) {
    document.documentElement.classList.add("js");
    const setMenu = (open) => {
      navigation.toggleAttribute("data-open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "关闭" : "菜单";
    };
    menu.addEventListener("click", () => setMenu(!navigation.hasAttribute("data-open")));
    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.hasAttribute("data-open")) {
        setMenu(false);
        menu.focus();
      }
    });
  }

  function activatePlayer(launch) {
    const player = launch.closest(".player");
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = launch.querySelector("img").src;
    video.setAttribute("aria-label", player.dataset.videoTitle);
    video.addEventListener("play", () => {
      for (const other of document.querySelectorAll(".player video")) {
        if (other !== video) other.pause();
      }
    });
    video.addEventListener("error", () => {
      player.querySelector(".player-error").hidden = false;
    });
    video.src = launch.href;
    launch.replaceWith(video);
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      // Browsers with stricter media settings still expose the native play control.
    });
  }

  let lightbox;
  let previousImage;
  function openLightbox(link) {
    if (!lightbox) {
      lightbox = document.createElement("dialog");
      lightbox.className = "lightbox";
      lightbox.setAttribute("aria-label", "作品原图预览");
      lightbox.innerHTML = [
        '<div class="close-row"><a class="open-original">打开原图</a>',
        '<button type="button" autofocus>关闭</button></div>',
        "<figure><img alt=\"\"><figcaption></figcaption></figure>",
      ].join("");
      lightbox.querySelector("button").addEventListener("click", () => lightbox.close());
      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) lightbox.close();
      });
      lightbox.addEventListener("close", () => previousImage?.focus());
      document.body.append(lightbox);
    }
    previousImage = link;
    const image = lightbox.querySelector("img");
    const caption = link.querySelector("img").alt;
    image.src = link.href;
    image.alt = caption;
    lightbox.querySelector(".open-original").href = link.href;
    lightbox.querySelector("figcaption").textContent = caption;
    lightbox.showModal();
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return;
    const launch = event.target.closest(".player-launch");
    if (launch) {
      event.preventDefault();
      activatePlayer(launch);
      return;
    }
    const imageLink = event.target.closest("a[data-lightbox]");
    if (imageLink && window.HTMLDialogElement?.prototype.showModal) {
      event.preventDefault();
      openLightbox(imageLink);
    }
  });
})();
