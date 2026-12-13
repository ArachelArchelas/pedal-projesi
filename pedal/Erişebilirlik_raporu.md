# BİSİKLETÇİ PEDAL
## Tasarım Standartları ve Erişilebilirlik Değerlendirme Raporu

**Rapor tarihi:** 13 Aralık 2026  
**Proje:** Bisiklet Tamiri ve Kiralama Web Sitesi  
**İncelenen sayfalar:** Ana Sayfa, Kiralama, Tamir, Hakkımızda ve İletişim

### 1. Tasarım Sistemi ve CSS Değişkenleri

Projenin görsel bütünlüğünü korumak amacıyla ortak bir CSS tasarım sistemi oluşturulmuştur. Renk paleti ve yazı tipi tanımlamaları `ortak/stil.css` dosyasındaki `:root` seçicisi içerisinde merkezi olarak tutulmaktadır.

**Kullanılan renk paleti:**

| Değişken | Renk kodu | Kullanım amacı |
|---|---|---|
| `--renk-ana` | `#0B4F8A` | Bağlantılar ve vurgu alanları |
| `--renk-koyu` | `#083A67` | Üst menü ve alt bilgi |
| `--renk-vurgu` | `#F2A900` | Düğmeler ve durum etiketleri |
| `--renk-metin` | `#14213D` | Ana metin rengi |
| `--renk-zemin` | `#F3F6FA` | Kart ve bölüm arka planları |

Beyaz (`#FFFFFF`), ana palete ek bir marka rengi olarak değil, nötr sayfa zemini olarak değerlendirilmiştir.

**Tipografi tercihleri:**

- Başlıklar: Trebuchet MS (alternatifleri: Segoe UI, Tahoma, Verdana).
- Gövde metinleri: Sistem font ailesi (system-ui, Segoe UI, Roboto, Arial).

Bu yapı sayesinde farklı cihazlarda yazı tipi uyumluluğu desteklenirken bütün sayfalarda benzer bir görünüm hedeflenmiştir.

### 2. Renk Kullanımı ve Erişilebilir Tasarım

Projede renk körü kullanıcıların da içerikleri rahatlıkla ayırt edebilmesi için renklerin tek başına bilgi taşıyıcısı olmamasına dikkat edilmiştir.

Uygulanan tasarım