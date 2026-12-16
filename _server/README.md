# YEAR100 test sunucusu

Node.js 24 ile depo kökünde `node _server/server.mjs` çalıştırın.
Yerel adres http://127.0.0.1:8090/ ve panel /admin.html yolundadır.
Kullanıcı adı `admin`. Parolayı ADMIN_PASSWORD veya ADMIN_PASSWORD_FILE
ile güvenli ortam ayarlarından sağlayın. Parolayı depoya eklemeyin.

İnternete açmak için depo kökünden _server/Dockerfile ile dağıtın.
PUBLIC_ORIGIN değerini HTTPS alan adı olarak sonuna eğik çizgi koymadan
ayarlayın. HTTPS sonlandırma ve istek sınırlama uygulayan bir proxy
kullanın. PORT varsayılan olarak 8090. Tek süreç kullanın.
HTTP Basic oturumunu sonlandırmak için özel pencereyi kapatın.
GitHub Pages bu sunucuyu başlatmaz.

Varsayılan veritabanı bellektedir ve yeniden başlatmada silinir.
Test için en fazla 100 kayıt kabul edilir. 24 saatlik kayıtlar
panelden düşer ve dakikalık temizlikte silinir. Paylaşım isteğe bağlıdır.
Gönderilen yanıtlar katılımcının beyanıdır ve kimlik doğrulaması yapılmaz.

## Render

[Render kurulumunu aç](https://render.com/deploy?repo=https://github.com/sk-raw/year100).
ADMIN_PASSWORD için parola yöneticisiyle en az 16 karakterli rastgele
bir ASCII parola oluşturun. Parolayı yalnızca Render ayarlarına girin.
Render, RENDER_EXTERNAL_URL değerini sağlar. Hizmet Live olunca
katılımcılara hizmetin HTTPS adresini verin. Yönetici girişi aynı
adreste /admin.html yolundadır. GitHub Pages ayrı bir statik kopyadır.
Ücretsiz hizmet uykuya geçtiğinde veya yeniden başladığında kayıtlar
kaybolabilir. Gerçek kişisel veri yerine örneklerle test edin.
