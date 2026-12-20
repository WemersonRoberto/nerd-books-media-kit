
// ========================================
// MENU MOBILE
// ========================================

const menu = document.getElementById("menu");
const nav = document.getElementById("navlinks");

if (menu && nav) {

    menu.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });

    });

}


// ========================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ========================================

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll(".fade").forEach(element => {
    observer.observe(element);
});


// ========================================
// SELEÇÃO DE FOTOGRAFIAS
// ========================================

document.querySelectorAll(".image-slot").forEach(slot => {

    const label = document.createElement("label");

    label.className = "pick-photo";
    label.textContent = "+ escolher foto";

    const input = document.createElement("input");

    input.type = "file";
    input.accept = "image/*";

    label.appendChild(input);

    slot.appendChild(label);

    input.addEventListener("change", () => {

        const file = input.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {

            let img = slot.querySelector("img");

            if (!img) {

                img = document.createElement("img");

                slot.appendChild(img);

            }

            img.src = reader.result;
            img.alt = "Imagem selecionada";

            slot.classList.add("has-photo");

        };

        reader.readAsDataURL(file);

    });

});
