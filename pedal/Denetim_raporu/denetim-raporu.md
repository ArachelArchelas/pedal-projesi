# Bisikletçi Pedal — Yapay Zekâ Kod Denetim Raporu

**Hazırlayan:** Sude Naz Altın  
**Proje:** Bisikletçi Pedal  
**Denetlenen bölüm:** İletişim Formu  
**Denetlenen kod:** İyi istem ile oluşturulan HTML, CSS ve JavaScript dosyaları.

---

## 1. Denetimin Amacı

Bu çalışmada, iyi istem kullanılarak oluşturulan iletişim formunun HTML, CSS ve JavaScript kodları incelenmiştir.

Kodlar; mevcut web sitesiyle uyumluluk, erişilebilirlik, responsive tasarım, form doğrulama ve kod kalitesi açısından değerlendirilmiştir.

## 2. Kod Denetim Listesi

| Denetim kriteri | Durum | Açıklama |
|---|---|---|
| HTML5 kullanımı | ✔ Uygun | HTML5 belge yapısı kullanılmıştır. |
| Türkçe dil tanımı | ✔ Uygun | `lang="tr"` kullanılmıştır. |
| Mobil uyumluluk | ✔ Uygun | Viewport tanımı ve medya sorguları bulunmaktadır. |
| Form etiketleri | ✔ Uygun | Form alanlarında ilişkili `label` etiketleri kullanılmıştır. |
| Form doğrulama | ✔ Uygun | `required` ve `type="email"` özellikleri kullanılmıştır. |
| Klavye erişilebilirliği | ✔ Uygun | Odak durumları için CSS kuralları eklenmiştir. |
| Erişilebilir bildirim | ✔ Uygun | `aria-live` ve `role="status"` kullanılmıştır. |
| Mevcut CSS ile uyum | ✖ Eksik | Projenin ortak CSS dosyası kullanılmamıştır. |
| Mevcut menü ve alt bilgi | ✖ Eksik | Ana sayfadaki ortak menü ve alt bilgi yapısı eklenmemiştir. |
| Gerçek mesaj gönderimi | ✖ Eksik | Form bir sunucuya veya e-posta sistemine bağlı değildir. |

## 3. Tespit Edilen Eksiklikler

### 3.1. Ortak CSS dosyasının kullanılmaması

Üretilen CSS dosyasında proje için daha önce tanımlanmış renk değişkenleri yeniden oluşturulmuştur.

Oysa projede `ortak/stil.css` isimli bir ortak stil dosyası bulunmaktadır.

**Düzeltme:** Mevcut CSS değişkenleri kullanılacak ve yeni stiller ortak tasarım sistemiyle uyumlu hâle getirilecektir.

### 3.2. Üst menü ve alt bilgi eksikliği

Oluşturulan sayfada Bisikletçi Pedal'ın ana sayfasında bulunan navigasyon menüsü ve alt bilgi bölümü bulunmamaktadır.

**Düzeltme:** Ana sayfadaki ortak üst menü ve alt bilgi yapısı iletişim sayfasına eklenecektir.

### 3.3. Formun gerçek mesaj göndermemesi

JavaScript kodu formun gönderilmesini engellemekte ve yalnızca bir bilgilendirme mesajı göstermektedir.

Bu nedenle form gerçek bir iletişim sistemi olarak çalışmamaktadır.

**Düzeltme:** Formun demo niteliğinde olduğu açıkça belirtilecektir. Gerçek mesaj gönderimi varmış gibi gösterilmeyecektir.

### 3.4. Form alanlarının geliştirilmesi

Form alanlarında temel doğrulama özellikleri bulunmaktadır. Ancak ad, soyad ve mesaj alanları için ek uzunluk kontrolleri bulunmamaktadır.

**Düzeltme:** İhtiyaç duyulan alanlarda uygun `minlength` ve `maxlength` özellikleri değerlendirilecektir.

## 4. Genel Değerlendirme

İyi istem sonucunda oluşturulan iletişim formu; HTML yapısı, temel form doğrulaması, mobil uyumluluk ve erişilebilirlik açısından iyi bir başlangıç sunmaktadır.

Bununla birlikte, oluşturulan kod mevcut Bisikletçi Pedal projesinin yapısına doğrudan entegre edilebilecek durumda değildir.

Özellikle ortak CSS dosyasının kullanılmaması, navigasyon menüsünün ve alt bilginin bulunmaması gibi eksiklikler tespit edilmiştir.

Bu nedenle kodun mevcut proje yapısına uygun hâle getirilmesi için düzenlemeler yapılmasına karar verilmiştir.

## 5. Düzeltme ve Entegrasyon Planı

- Ortak CSS dosyasındaki renk ve tasarım değişkenleri kullanılacaktır.
- İletişim sayfasına mevcut navigasyon menüsü eklenecektir.
- Mevcut alt bilgi yapısı korunacaktır.
- Formun erişilebilirliği ve mobil uyumluluğu korunacaktır.
- Gereken form doğrulama özellikleri geliştirilecektir.
- Düzeltilmiş iletişim sayfası `iletisim.html` adıyla web sitesine eklenecektir.

**Not:** Bu rapor, kodun ilk denetimini ve planlanan düzeltmeleri içermektedir. Son entegrasyon ve test sonuçları uygulama tamamlandıktan sonra eklenecektir.