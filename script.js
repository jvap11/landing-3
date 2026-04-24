// COLE SEUS LINKS AQUI.
// Muito importante:
// 1. Apague apenas o texto entre aspas.
// 2. Não apague as aspas.
// 3. Não apague o ponto e vírgula no fim da linha.
// Exemplo:
// const LINK_FOFURA = "https://pay.kiwify.com.br/SEU-LINK-AQUI";

const LINK_FOFURA = "https://pay.kiwify.com.br/riKby4m";
const LINK_DOCE = "https://pay.kiwify.com.br/cnX4VoG";
const LINK_PREMIUM = "https://pay.kiwify.com.br/Fg6h0zA";
const LINK_FESTA = "https://pay.kiwify.com.br/0V1nKMQ";

const checkoutLinks = {
  fofura: LINK_FOFURA,
  doce: LINK_DOCE,
  premium: LINK_PREMIUM,
  festa: LINK_FESTA,
};

const packageButtons = document.querySelectorAll(".package-button");
const packageCards = document.querySelectorAll(".price-card");
const packageLinkButtons = document.querySelectorAll("[data-package-link]");

packageLinkButtons.forEach((button) => {
  const packageKey = button.dataset.packageLink;
  const targetLink = checkoutLinks[packageKey];

  if (targetLink) {
    button.href = targetLink;
  }
});

packageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".price-card");

    packageCards.forEach((item) => item.classList.remove("is-selected"));

    if (card) {
      card.classList.add("is-selected");
    }
  });
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) {
      return;
    }

    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.open = false;
      }
    });
  });
});

const imagesWithFallback = document.querySelectorAll('img[src^="images/"], img[src^="/images/"]');

const makePlaceholder = (label) => {
  const normalizedLabel = label.length > 38 ? `${label.slice(0, 35)}...` : label;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 920">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fdf6f1" />
          <stop offset="100%" stop-color="#f3e1d7" />
        </linearGradient>
      </defs>
      <rect width="800" height="920" fill="url(#g)" rx="36" />
      <rect x="48" y="48" width="704" height="824" rx="28" fill="none" stroke="#d8bca8" stroke-width="4" stroke-dasharray="14 10" />
      <circle cx="400" cy="330" r="86" fill="#e8cfbd" />
      <path d="M260 640c30-90 105-140 140-140s110 50 140 140" fill="#ead9cc" />
      <text x="400" y="748" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="#915f3f">${normalizedLabel}</text>
      <text x="400" y="792" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#806b5f">Substitua por uma imagem real</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

imagesWithFallback.forEach((image) => {
  image.addEventListener("error", () => {
    image.src = makePlaceholder(image.alt || "Adicione uma imagem");
    image.dataset.placeholderApplied = "true";
  }, { once: true });

  if (image.complete && image.naturalWidth === 0) {
    image.src = makePlaceholder(image.alt || "Adicione uma imagem");
    image.dataset.placeholderApplied = "true";
  }
});
