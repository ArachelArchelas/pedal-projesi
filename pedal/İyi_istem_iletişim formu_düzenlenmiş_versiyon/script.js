```javascript
// Bisikletçi Pedal - İletişim Formu
// İyi istem sonrası düzenlenmiş JavaScript

const form = document.getElementById("iletisim-formu");
const durumMesaji = document.getElementById("form-durum");

// Form sayfada bulunuyorsa işlemleri başlat.
if (form && durumMesaji) {

  form.addEventListener("submit", function (event) {

    // Sayfanın yeniden yüklenmesini engelle.
    event.preventDefault();

    // Tarayıcının form doğrulamasını kontrol et.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Form geçerli olsa da gerçek gönderim yapılmaz.
    durumMesaji.textContent =
      "Form kontrolü başarılı! Bu demo form henüz mesaj göndermemektedir.";

    // Kullanıcının yazdığı bilgileri silme.
    // Böylece kullanıcı mesajını kaybetmez.
  });

}
```