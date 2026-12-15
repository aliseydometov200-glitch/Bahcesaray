// Ana sayfadaki yemek fotoğrafları
const slider = document.querySelector(".slider");
if (slider) {
  const pictures = document.querySelectorAll(".photos img");
  const buttons = slider.querySelectorAll("button");
  let current = 0;

  function showDish(step) {
    pictures[current].hidden = true;
    current = (current + step + pictures.length) % pictures.length;
    pictures[current].hidden = false;
    slider.querySelector("span").textContent = pictures[current].alt;
  }

  buttons[0].onclick = () => showDish(-1);
  buttons[1].onclick = () => showDish(1);
  slider.hidden = false;
}

// Form yalnızca tarayıcıda bir mesaj taslağı oluşturur.
const form = document.querySelector("#form");
if (form) {
  const tr = document.documentElement.lang === "tr";
  const date = document.querySelector("#date");
  const time = document.querySelector("#time");
  const preview = document.querySelector("#preview");
  const message = preview.querySelector("p");
  const copy = preview.querySelector("button");
  const original = copy.textContent;

  // Kyiv yerel saatini YYYY-MM-DD ve SS:DD biçiminde al.
  function limitDate() {
    const now = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Kyiv", dateStyle: "short", timeStyle: "short"
    }).format(new Date());
    const [today, clock] = now.split(" ");
    date.min = today;
    time.min = date.value === today ? clock : "";
  }

  limitDate();
  form.querySelector("button").disabled = false;
  form.oninput = () => {
    limitDate();
    preview.hidden = true;
    copy.textContent = original;
  };

  form.onsubmit = (event) => {
    event.preventDefault();
    limitDate();
    if (!form.reportValidity()) return;
    const guest = document.querySelector("#guest").value.trim();
    const count = document.querySelector("#count").value;
    const notes = document.querySelector("#notes").value.trim();
    const day = date.value.split("-").reverse().join(".");
    const text = tr
      ? `Merhaba, ben ${guest}. ${day} tarihinde saat ${time.value} için ${count} kişilik bir masa ayırabilir miyim?`
      : `Добрий день! Мене звати ${guest}. Чи можна забронювати столик на ${day} о ${time.value}? Кількість гостей — ${count}.`;
    message.textContent = text + (notes ? "\n" + notes : "");
    preview.hidden = false;
    preview.scrollIntoView({block: "nearest"});
  };

  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(message.textContent);
      copy.textContent = tr ? "Kopyalandı" : "Скопійовано";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(message);
      copy.textContent = tr ? "Seçili metni kopyalayın" : "Скопіюйте виділений текст";
    }
  };
}
