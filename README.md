# Last Breath

Tarayıcıda çalışan, tek dosyalık 3D zombi kıyameti gizlilik / korku oyunu (three.js r128). Sürüm 9.3.

Açık bir şehirde ve ormanda hayatta kalanları bul, benzin, akü ve otobüs anahtarını topla, zombilere görünmeden ilerle.

## Oynamak

`index.html` dosyasını bir tarayıcıda aç. Kurulum gerekmez; three.js internetten yüklendiği için bağlantı gerekir.

Temel tuşlar: `WASD` yürü, fare ile bak, sol tık ateş / vur, sağ tık nişan al (tabancada dürbün görünümü), `C` eğil, `V` birinci / üçüncü şahıs, `E` etkileşim, `1` silahı çek. Tam liste oyunun giriş ekranında.

## Yapı

| Yol | İçerik |
| --- | --- |
| `index.html` | Derlenmiş oyun (tek dosya) |
| `build.py` | `src/` içindeki parçaları birleştirip `index.html` üretir |
| `src/v23.html` | Derlemenin temel aldığı iskelet sayfa |
| `src/z_city.js`, `z_world.js`, `z_world2.js` | Şehir, orman ve dünya |
| `src/z_hands.js` | Birinci şahıs elleri (anatomik el iskeleti) ve silahlar |
| `src/z_people.js` | Zombiler ve hayatta kalanlar |
| `src/z_car.js` | Araba ve motosiklet |
| `src/z_trees.js`, `src/trees.json` | Ağaçlar (Blender'dan aktarılan veriyle) |
| `src/z_game.js`, `src/z_v9.js` | Oyun döngüsü, nişan, üçüncü şahıs, efektler |
| `src/gun.json` | Dürbünlü tabanca modeli (Blender'dan aktarıldı) |
| `src/bl_gun.py`, `src/bl_trees.py` | Modelleri üreten Blender betikleri |

## Derlemek

Python 3 yeterli:

```
python build.py
```

Windows'ta gerekirse önce `PYTHONUTF8=1` ortam değişkenini ayarla.

Modelleri yeniden üretmek için (isteğe bağlı) Blender'ı `src/` klasöründen başsız çalıştır:

```
blender -b --python bl_gun.py
blender -b --python bl_trees.py
```
