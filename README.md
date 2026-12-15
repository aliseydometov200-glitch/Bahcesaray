# Bahçesaray — Kırım Tatar mutfağı

**Öğrenci** — Ali Seidametov  
**Ders** — Web Teknolojileri, bireysel dönem ödevi (Seçenek A)

Bu çalışma, Ukrayna’nın Kyiv bölgesindeki aile restoranımız Bahçesaray için hazırlanan iki dilli bir web sitesi taslağıdır. Ziyaretçi yemekleri inceleyebilir, restoranı tanıyabilir ve bir masa talebi yazabilir.

## Çalıştırma

Klasör yapısını koruyarak `index.html` dosyasını güncel bir tarayıcıda açın. Kurulum veya internet bağlantısı gerekmez. TR ve UA bağlantıları aynı sayfanın diğer dildeki sürümünü açar.

| Türkçe | Ukraynaca | İçerik |
| --- | --- | --- |
| index.html | index-uk.html | Ana sayfa, yemek fotoğrafları ve seçilmiş yemekler |
| menu.html | menu-uk.html | Kategoriler, içerikler ve örnek fiyatlar |
| hikaye.html | hikaye-uk.html | Aile restoranı ve Kırım Tatar yemekleri |
| iletisim.html | iletisim-uk.html | Bilgi formu ve rezervasyon mesajı taslağı |

## Uygulama

- HTML5 ile sayfa yapısı, menü bağlantıları ve form alanları oluşturuldu.
- `css/style.css` ortak tasarımı, Flexbox ve Grid düzenlerini, telefon ve tablet kurallarını içerir.
- `site.js` fotoğrafları değiştirir, geçmiş tarihleri kontrol eder ve mesajı kopyalamaya yardımcı olur. Temel gezinme ve menü JavaScript olmadan da çalışır.
- `images/` klasöründe yerel WebP görselleri ve lale simgesi bulunur.

## Projenin kapsamı

Geliştirme sürecinde kod, çeviri, tasarım ve örnek yemek görselleri için yapay zekâ desteği kullanıldı. Menü ve fiyatlar örnektir. Görseller restoranın gerçek fotoğrafları değildir. Form tarayıcıda mesaj hazırlar, verileri sunucuya göndermez ve rezervasyon oluşturmaz.
