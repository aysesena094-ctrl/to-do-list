const gorevInput = document.getElementById("gorevInput");
const ekleBtn = document.getElementById("ekleBtn");
const liste = document.getElementById("liste");

// Sayfa ilk yüklendiğinde hafızadaki görevleri getir
document.addEventListener("DOMContentLoaded", hafizadanYukle);

function gorevEkle() {
    const gorevMetni = gorevInput.value.trim();

    if (gorevMetni === "") {
        alert("Please write a task!");
        return;
    }

    // Görev objesi oluştur (metin ve tamamlandı bilgisi)
    const yeniGorev = { metin: gorevMetni, tamamlandi: false };

    // Ekran üzerinde göster
    goreveElemanUret(yeniGorev);

    // Hafızaya kaydet
    hafizayaEkle(yeniGorev);

    gorevInput.value = "";
}

// Ekrana tek bir görev satırı çizen yardımcı fonksiyon
function goreveElemanUret(gorevObjesi) {
    const yeniLi = document.createElement("li");
    if (gorevObjesi.tamamlandi) {
        yeniLi.classList.add("tamamlandi");
    }

    const solKutu = document.createElement("div");
    solKutu.classList.add("gorev-sol");

    const tikKutusu = document.createElement("div");
    tikKutusu.classList.add("yuvarlak-tik");

    const metinSpan = document.createElement("span");
    metinSpan.classList.add("metin");
    metinSpan.textContent = gorevObjesi.metin;

    // Tik atıldığında hafızayı güncelle
    solKutu.addEventListener("click", function() {
        yeniLi.classList.toggle("tamamlandi");
        hafizaDurumGuncelle(gorevObjesi.metin);
    });

    solKutu.appendChild(tikKutusu);
    solKutu.appendChild(metinSpan);

    const silBtn = document.createElement("button");
    silBtn.classList.add("sil-btn");
    silBtn.textContent = "Delete";

    // Silindiğinde hafızadan da kaldır
    silBtn.addEventListener("click", function() {
        yeniLi.remove();
        hafizadanSil(gorevObjesi.metin);
    });

    yeniLi.appendChild(solKutu);
    yeniLi.appendChild(silBtn);
    liste.appendChild(yeniLi);
}

// --- LocalStorage (Hafıza) Fonksiyonları ---

function hafizadanYukle() {
    const gorevler = hafizayiGetir();
    gorevler.forEach(function(gorev) {
        goreveElemanUret(gorev);
    });
}

function hafizayiGetir() {
    let gorevler;
    if (localStorage.getItem("todoGorevler") === null) {
        gorevler = [];
    } else {
        gorevler = JSON.parse(localStorage.getItem("todoGorevler"));
    }
    return gorevler;
}

function hafizayaEkle(yeniGorev) {
    const gorevler = hafizayiGetir();
    gorevler.push(yeniGorev);
    localStorage.setItem("todoGorevler", JSON.stringify(gorevler));
}

function hafizadanSil(metin) {
    let gorevler = hafizayiGetir();
    gorevler = gorevler.filter(function(g) {
        return g.metin !== metin;
    });
    localStorage.setItem("todoGorevler", JSON.stringify(gorevler));
}

function hafizaDurumGuncelle(metin) {
    const gorevler = hafizayiGetir();
    gorevler.forEach(function(g) {
        if (g.metin === metin) {
            g.tamamlandi = !g.tamamlandi;
        }
    });
    localStorage.setItem("todoGorevler", JSON.stringify(gorevler));
}

ekleBtn.addEventListener("click", gorevEkle);

gorevInput.addEventListener("keypress", function(etkinlik) {
    if (etkinlik.key === "Enter") {
        gorevEkle();
    }
});