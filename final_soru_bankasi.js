// YBS113 Algoritmaya Giris ve Programlama - Final Soru Bankasi & Atolye Verileri
// 200 Dengeli 5 Sikli Soru (A-E: 40x5) | 7 Sifir-Tekrarli 25 Soruluk Final Provasi

const FINAL_QUESTION_BANK = [
  {
    "id": "q1",
    "scope": "final",
    "category": "donguler",
    "topic": "Ön/Son Artırma (++i / i++)",
    "source": "AGPDers7 s. 4",
    "question": "Aşağıdaki C kod parçası çalıştırıldığında ekrana hangi çıktı yazılır?",
    "options": [
      "12 58",
      "11 60",
      "10 60",
      "10 59",
      "11 59"
    ],
    "answer": "E",
    "explanation": "`++i` ve `--j` ön ek (prefix) operatörlerdir; önce `i` 11'e, `j` 59'a güncellenir, ardından `printf` yeni değerleri yazdırır.",
    "code": "int i = 10, j = 60;\nprintf(\"%d %d\", ++i, --j);"
  },
  {
    "id": "q2",
    "scope": "final",
    "category": "donguler",
    "topic": "Ön/Son Artırma (++i / i++)",
    "source": "AGPDers7 s. 5",
    "question": "Aşağıdaki C kod parçası çalıştırıldığında ekrana hangi iki satır yazılır?",
    "options": [
      "11 60 ve 11 59",
      "10 59 ve 11 58",
      "10 60 ve 11 59",
      "10 60 ve 10 60",
      "11 59 ve 11 59"
    ],
    "answer": "C",
    "explanation": "Son ek (postfix) `i++` ve `j--` önce mevcut değerleri (`10` ve `60`) `printf`'e verir; işlem bittikten sonra `i` 11, `j` 59 olur.",
    "code": "int i = 10, j = 60;\nprintf(\"%d %d\\n\", i++, j--);\nprintf(\"%d %d\", i, j);"
  },
  {
    "id": "q3",
    "scope": "final",
    "category": "donguler",
    "topic": "Ön/Son Artırma (++i / i++)",
    "source": "AGPDers7 s. 3–5",
    "question": "Aşağıdaki C kodunun ekran çıktısı nedir?",
    "options": [
      "6 5 6",
      "7 5 6",
      "6 6 7",
      "7 6 7",
      "7 5 7"
    ],
    "answer": "E",
    "explanation": "`b = a++` satırında `b` önce 5 olur, sonra `a` 6'ya çıkar. `c = ++a` satırında `a` önce 7 olur, sonra `c`'ye 7 atanır.",
    "code": "int a = 5, b, c;\nb = a++;\nc = ++a;\nprintf(\"%d %d %d\", a, b, c);"
  },
  {
    "id": "q4",
    "scope": "final",
    "category": "donguler",
    "topic": "Gelişmiş Atama Operatörleri",
    "source": "AGPDers7 s. 6–7",
    "question": "`int j = 4, x = 2;` tanımlı iken `j *= 3 + x;` deyimi çalıştırıldığında `j` değişkeninin yeni değeri kaç olur?",
    "options": [
      "14",
      "20",
      "18",
      "24",
      "10"
    ],
    "answer": "B",
    "explanation": "Gelişmiş atama operatörü sağ tarafın tamamını parantez içinde değerlendirir: `j = j * (3 + x) = 4 * (3 + 2) = 20`. `4 * 3 + 2 = 14` yanlıştır."
  },
  {
    "id": "q5",
    "scope": "final",
    "category": "donguler",
    "topic": "Gelişmiş Atama Operatörleri",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "`A = 10` ve `B = 20` başlangıç değerleri için aşağıdaki atama ifadelerinden hangisi `B` değişkenine en büyük değeri atar?",
    "options": [
      "B *= A;",
      "B = A * A;",
      "B *= B;",
      "B = B * A;",
      "B *= A * A;"
    ],
    "answer": "E",
    "explanation": "`B *= A * A;` ifadesi `B = 20 * (10 * 10) = 2000` üretir. Diğerleri sırasıyla `200`, `100`, `200` ve `400` değerlerini verir.",
    "cikmis": true
  },
  {
    "id": "q6",
    "scope": "final",
    "category": "donguler",
    "topic": "Gelişmiş Atama Operatörleri",
    "source": "AGPDers7 s. 7",
    "question": "Aşağıdaki kod parçası çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "2",
      "3",
      "4",
      "6",
      "0"
    ],
    "answer": "A",
    "explanation": "Önce `a = 24 / (5 - 1) = 24 / 4 = 6` olur. Ardından `a = 6 % 4 = 2` hesaplanır.",
    "code": "int a = 24, z = 1;\na /= 5 - z;\na %= 4;\nprintf(\"%d\", a);"
  },
  {
    "id": "q7",
    "scope": "final",
    "category": "donguler",
    "topic": "Üçlü Koşul Operatörü (? :)",
    "source": "AGPDers7 s. 13",
    "question": "Aşağıdaki C kod parçası `x = -4` ve `y = 3` değerleri için ekrana ne yazdırır?",
    "options": [
      "16 -1",
      "16 9",
      "-4 9",
      "-1 9",
      "-1 -1"
    ],
    "answer": "D",
    "explanation": "`x < 0` doğru olduğu için `s1` `-1` alır; `y < 0` yanlış olduğu için `s2` `y * y = 9` değerini alır.",
    "code": "int x = -4, y = 3;\nint s1 = (x < 0) ? -1 : x * x;\nint s2 = (y < 0) ? -1 : y * y;\nprintf(\"%d %d\", s1, s2);"
  },
  {
    "id": "q8",
    "scope": "final",
    "category": "donguler",
    "topic": "Üçlü Koşul Operatörü (? :)",
    "source": "AGPDers7 s. 8–12",
    "question": "Koşul operatörü (`? :`) ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Koşul yanlış olduğunda iki nokta işaretinden önceki ifadeyi çalıştırır.",
      "Ekrana doğrudan `printf` yazdırmak için kullanılamaz, yalnızca atama yapar.",
      "Koşul doğru olsa da iki noktanın sağındaki ifadeyi de her zaman değerlendirir.",
      "Sadece tamsayı sabitlerini karşılaştırmak için `switch` yerine kullanılır.",
      "Yalnızca iki yönlü `if-else` yapısının tek ifadede kısaltılmış halidir."
    ],
    "answer": "E",
    "explanation": "Üçlü operatör `koşul ? doğru_kısım : yanlış_kısım` biçiminde çalışır, `if-else` akış diyagramıyla birebir aynıdır ve yalnızca seçilen kolu yürütür."
  },
  {
    "id": "q9",
    "scope": "final",
    "category": "donguler",
    "topic": "Üçlü Koşul Operatörü (? :)",
    "source": "AGPDers7 s. 11–13",
    "question": "Aşağıdaki kodun çıktısı nedir?",
    "options": [
      "4",
      "-4",
      "8",
      "20",
      "12"
    ],
    "answer": "A",
    "explanation": "`8 > 12` koşulu yanlış olduğundan iki noktanın sağındaki `b - a` yani `12 - 8 = 4` hesaplanır.",
    "code": "int a = 8, b = 12;\nint k = (a > b) ? a - b : b - a;\nprintf(\"%d\", k);"
  },
  {
    "id": "q10",
    "scope": "final",
    "category": "donguler",
    "topic": "while Döngüsü",
    "source": "AGPDers7 s. 20",
    "question": "Ders notundaki aşağıdaki `while` döngüsü çalıştırıldığında ekrana ilk ve son yazılan sayılar sırasıyla nelerdir?",
    "options": [
      "1 ve 11",
      "0 ve 9",
      "1 ve 9",
      "1 ve 10",
      "0 ve 10"
    ],
    "answer": "D",
    "explanation": "`i++ < 10` karşılaştırması `i = 0..9` için doğrudur; her karşılaştırmadan hemen sonra `i` 1 arttığı için döngü gövdesinde `1`'den `10`'a kadar sayılar basılır.",
    "code": "int i = 0;\nwhile (i++ < 10) {\n    printf(\"%d \", i);\n}"
  },
  {
    "id": "q11",
    "scope": "final",
    "category": "donguler",
    "topic": "while Döngüsü",
    "source": "AGPDers7 s. 19–20",
    "question": "Aşağıdaki kodda `while(++i < 10)` kullanılırsa döngü gövdesi toplam kaç kez çalışır?",
    "options": [
      "8",
      "0",
      "11",
      "9",
      "10"
    ],
    "answer": "D",
    "explanation": "`++i` önce artırır sonra karşılaştırır: `i` 1'den 9'a kadar `i < 10` doğrudur (9 kez). `i` 10 olunca `10 < 10` yanlış olur ve döngü biter.",
    "code": "int i = 0;\nwhile (++i < 10) {\n    printf(\"%d \", i);\n}"
  },
  {
    "id": "q12",
    "scope": "final",
    "category": "donguler",
    "topic": "for Döngüsü — Faktöriyel",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Pozitif bir `sayi` değerinin faktöriyelini hesaplayan aşağıdaki kodda boşluklara sırasıyla hangileri yazılmalıdır?",
    "options": [
      "i=1 ve fakt+=i",
      "i=0 ve fakt=i",
      "i=2 ve fakt+=i",
      "i=2 ve fakt*=i",
      "i=0 ve fakt*=i"
    ],
    "answer": "D",
    "explanation": "`fakt` başlangıçta 1 olduğu için çarpmaya `i = 2`'den başlayıp her adımda `fakt *= i` (`fakt = fakt * i`) yapmak yeterlidir. `i = 0` sonucu sıfırlar, `+=` toplama yapar.",
    "code": "int fakt = 1, i;\nfor ( ___ ; i <= sayi; i++) {\n    ___ ;\n}",
    "cikmis": true
  },
  {
    "id": "q13",
    "scope": "final",
    "category": "donguler",
    "topic": "do-while Döngüsü",
    "source": "AGPDers7 s. 21–23",
    "question": "`while` ile `do-while` döngüleri arasındaki temel çalışma farkı aşağıdakilerden hangisidir?",
    "options": [
      "`do-while` döngüsünde koşul doğru olduğu sürece döngü hemen sonlandırılır.",
      "`do-while` koşul başlangıçta yanlış olsa bile gövdeyi en az 1 kez çalıştırır.",
      "`while` döngüsü koşulu sonda sınadığı için gövdeyi her zaman en az 1 kez çalıştırır.",
      "`while` döngüsünün koşul parantezinden sonra mutlaka noktalı virgül konmalıdır.",
      "`do-while` yalnızca sayaç değeri belli olan dizi işlemlerinde kullanılabilir."
    ],
    "answer": "B",
    "explanation": "`while` koşulu girişte kontrol eder (hiç çalışmayabilir). `do { ... } while(koşul);` ise gövdeyi önce 1 kez yürütüp koşulu sonda sınar ve sonunda `;` ister."
  },
  {
    "id": "q14",
    "scope": "final",
    "category": "donguler",
    "topic": "do-while Döngüsü",
    "source": "AGPDers7 s. 21–23",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "15 15",
      "15 20",
      "15",
      "Hiçbir şey yazmaz",
      "20"
    ],
    "answer": "B",
    "explanation": "`do-while` gövdesi koşula bakmadan 1 kez çalışır: `15 ` yazılır, `x` 20 olur. Sonda `20 < 10` yanlış çıkınca döngü biter ve dışarıda `20` yazdırılır.",
    "code": "int x = 15;\ndo {\n    printf(\"%d \", x);\n    x += 5;\n} while (x < 10);\nprintf(\"%d\", x);"
  },
  {
    "id": "q15",
    "scope": "final",
    "category": "donguler",
    "topic": "do-while Sözdizimi",
    "source": "AGPDers7 s. 22–23",
    "question": "Aşağıdaki `do-while` yazımlarından hangisi C dilinde sözdizimi açısından doğrudur?",
    "options": [
      "do (i < 5) { i++; } while;",
      "do { i++; } while (i < 5);",
      "while (i < 5) do { i++; };",
      "do; { i++; } while (i < 5);",
      "do { i++; } while (i < 5)"
    ],
    "answer": "B",
    "explanation": "`do-while` yapısında `do { komutlar } while (koşul);` kalıbı kullanılır ve `while (koşul)` sonundaki noktalı virgül (`;`) zorunludur."
  },
  {
    "id": "q16",
    "scope": "final",
    "category": "donguler",
    "topic": "while Döngüsü İzleme",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Aşağıdaki C kodunda yalnızca `while` döngüsü İÇİNDE ekrana yazdırılan çıktı hangisidir?",
    "options": [
      "10 11",
      "10 12",
      "10 11 12",
      "11 12 13",
      "11 12"
    ],
    "answer": "E",
    "explanation": "1. tur (`10 > 3`): `b=6`, `++a` ile `11` basılır. 2. tur (`11 > 6`): `b=12`, `++a` ile `12` basılır. 3. kontrolde `12 > 12` yanlıştır, döngü biter. İçeride `11 12` yazılır.",
    "code": "int a = 10, b = 3;\nwhile (a > b) {\n    b *= 2;\n    printf(\"%d \", ++a);\n}\nprintf(\"%d \", b += a);\nprintf(\"%d\", a);",
    "cikmis": true
  },
  {
    "id": "q17",
    "scope": "final",
    "category": "donguler",
    "topic": "while Döngüsü İzleme",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Aşağıdaki C kodunda `while` döngüsünden SONRA ekrana yazdırılan çıktı hangisidir?",
    "options": [
      "12 12",
      "24 24",
      "24 12",
      "24 18",
      "37 25"
    ],
    "answer": "C",
    "explanation": "Döngü bittiğinde `a = 12` ve `b = 12` olur. Sonraki `printf` içinde `b += a` işlemi `b`'yi `24` yapar ve basar; son `printf` ise `a` değeri olan `12`'yi basar.",
    "code": "int a = 10, b = 3;\nwhile (a > b) {\n    b *= 2;\n    printf(\"%d \", ++a);\n}\nprintf(\"%d \", b += a);\nprintf(\"%d\", a);",
    "cikmis": true
  },
  {
    "id": "q18",
    "scope": "final",
    "category": "donguler",
    "topic": "while vs do-while",
    "source": "AGPDers7 s. 20–23",
    "question": "Ders notundaki aşağıdaki `do-while` döngüsü çalıştırıldığında ekrana en son hangi sayı yazılır?",
    "options": [
      "8",
      "0",
      "10",
      "11",
      "9"
    ],
    "answer": "C",
    "explanation": "9. tur sonunda `i=9`, `9 < 10` doğru olduğu için 10. tura girilir; `++i` ile `i=10` yazılır, sonra `10 < 10` yanlış çıkınca döngü sonlanır.",
    "code": "int i = 0;\ndo {\n    printf(\"%2d\\n\", ++i);\n} while (i < 10);"
  },
  {
    "id": "q19",
    "scope": "final",
    "category": "donguler",
    "topic": "for Döngüsü — Özel Kullanım",
    "source": "AGPDers7 s. 27–28",
    "question": "Aşağıdaki özel `for` döngüsü çalıştırıldığında ekrana hangi değer yazdırılır?",
    "options": [
      "10",
      "6",
      "Derleme hatası verir",
      "5",
      "15"
    ],
    "answer": "A",
    "explanation": "`for` başlığında ilk değer ve artırma bölümleri boş bırakılabilir (iki `;` korunur). `i = 0,1,2,3,4` değerlerinin toplamı `0+1+2+3+4 = 10` olur.",
    "code": "int i = 0, top = 0;\nfor ( ; i < 5; ) {\n    top += i;\n    i = i + 1;\n}\nprintf(\"%d\", top);"
  },
  {
    "id": "q20",
    "scope": "final",
    "category": "donguler",
    "topic": "for Döngüsü Çalışma Sırası",
    "source": "AGPDers7 s. 24–26",
    "question": "`for (i = 0; i < 4; i++)` döngüsü bittiğinde `i` değişkeninin bellek değeri kaçtır?",
    "options": [
      "4",
      "Tanımsız kalır",
      "3",
      "0",
      "5"
    ],
    "answer": "A",
    "explanation": "Döngü `i = 0, 1, 2, 3` için çalışır; son turda `i++` çalışıp `i = 4` olur, ardından `4 < 4` yanlış çıkınca döngüden çıkılır."
  },
  {
    "id": "q21",
    "scope": "final",
    "category": "donguler",
    "topic": "for Döngüsü — Adım Miktarı",
    "source": "AGPDers7 s. 24–26",
    "question": "Aşağıdaki kod parçası çalıştırıldığında ekrana hangi çıktı yazılır?",
    "options": [
      "45",
      "25",
      "16",
      "30",
      "20"
    ],
    "answer": "B",
    "explanation": "Döngü 1'den 9'a kadar tek sayıları toplar: `1 + 3 + 5 + 7 + 9 = 25`.",
    "code": "int i, s = 0;\nfor (i = 1; i <= 9; i += 2) {\n    s += i;\n}\nprintf(\"%d\", s);"
  },
  {
    "id": "q22",
    "scope": "final",
    "category": "donguler",
    "topic": "Geriye Doğru for Döngüsü",
    "source": "AGPDers7 s. 25",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "10 7 4 1",
      "7 4 1",
      "10 7 4",
      "10 7",
      "10 8 6 4"
    ],
    "answer": "C",
    "explanation": "`i` sırasıyla `10`, `7` ve `4` değerlerini alır. Sonraki adımda `i = 1` olur ve `1 > 2` yanlış olduğundan döngü biter.",
    "code": "int i;\nfor (i = 10; i > 2; i -= 3) {\n    printf(\"%d \", i);\n}"
  },
  {
    "id": "q23",
    "scope": "final",
    "category": "donguler",
    "topic": "Sonsuz Döngü ve Hatalı Koşul",
    "source": "AGPDers7 s. 17–19",
    "question": "Aşağıdaki döngü parçalarından hangisi sonsuz döngüye girer?",
    "options": [
      "int i; for (i = 5; i >= 1; i--) { }",
      "int i = 0; do { i++; } while (i < 5);",
      "int i = 1; while (i > 0) { i++; }",
      "int i = 10; while (i > 0) { i -= 2; }",
      "int i = 10; while (i < 5) { i++; }"
    ],
    "answer": "C",
    "explanation": "`i` 1'den başlayıp her adımda artarken koşul `i > 0` olarak kaldığından (tamsayı taşması ihmal edildiğinde) döngü bitmez. `i < 5` örneği ise hiç çalışmaz."
  },
  {
    "id": "q24",
    "scope": "final",
    "category": "donguler",
    "topic": "Noktalı Virgül Tuzağı",
    "source": "AGPDers7 s. 24–26",
    "question": "Aşağıdaki C kod parçası çalıştırıldığında ekrana ne yazılır?",
    "options": [
      "0",
      "01234",
      "5",
      "Derleme hatası verir",
      "4"
    ],
    "answer": "C",
    "explanation": "`for(...);` sonundaki noktalı virgül boş bir döngü gövdesi oluşturur. Döngü sessizce 5 kez dönüp `i = 5` olunca biter, ardından `printf` tek kez `5` yazar.",
    "code": "int i;\nfor (i = 0; i < 5; i++);\nprintf(\"%d\", i);"
  },
  {
    "id": "q25",
    "scope": "final",
    "category": "donguler",
    "topic": "İç İçe for Döngüsü",
    "source": "AGPDers7 s. 26",
    "question": "Aşağıdaki iç içe `for` döngüsü çalıştırıldığında `sayac` ekrana kaç olarak yazdırılır?",
    "options": [
      "9",
      "16",
      "6",
      "7",
      "12"
    ],
    "answer": "E",
    "explanation": "Dış döngü 3 kez (`0,1,2`), her dış turda iç döngü 4 kez (`0,1,2,3`) döner. Toplam çalışma sayısı `3 * 4 = 12`'dir.",
    "code": "int i, j, sayac = 0;\nfor (i = 0; i < 3; i++) {\n    for (j = 0; j < 4; j++) {\n        sayac++;\n    }\n}\nprintf(\"%d\", sayac);"
  },
  {
    "id": "q26",
    "scope": "final",
    "category": "donguler",
    "topic": "Bağımlı İç İçe Döngü",
    "source": "AGPDers7 s. 26",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "8",
      "12",
      "6",
      "16",
      "10"
    ],
    "answer": "E",
    "explanation": "`i=1` için 1, `i=2` için 2, `i=3` için 3, `i=4` için 4 kez artar: `1 + 2 + 3 + 4 = 10`.",
    "code": "int i, j, s = 0;\nfor (i = 1; i <= 4; i++) {\n    for (j = 1; j <= i; j++) {\n        s++;\n    }\n}\nprintf(\"%d\", s);"
  },
  {
    "id": "q27",
    "scope": "final",
    "category": "donguler",
    "topic": "break ve continue",
    "source": "AGPDers7",
    "question": "Aşağıdaki kod parçası çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "21",
      "15",
      "17",
      "10",
      "6"
    ],
    "answer": "E",
    "explanation": "`i = 1, 2, 3` değerleri toplanır (`1+2+3 = 6`). `i == 4` olduğunda `break` döngüyü tamamen sonlandırır.",
    "code": "int i, top = 0;\nfor (i = 1; i <= 6; i++) {\n    if (i == 4) break;\n    top += i;\n}\nprintf(\"%d\", top);"
  },
  {
    "id": "q28",
    "scope": "final",
    "category": "donguler",
    "topic": "break ve continue",
    "source": "AGPDers7",
    "question": "Aşağıdaki kod parçası çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "10",
      "3",
      "6",
      "12",
      "15"
    ],
    "answer": "D",
    "explanation": "`continue` yalnızca o turu atlayıp sonraki `i` değerine geçer: `1 + 2 + 4 + 5 = 12`.",
    "code": "int i, top = 0;\nfor (i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    top += i;\n}\nprintf(\"%d\", top);"
  },
  {
    "id": "q29",
    "scope": "final",
    "category": "donguler",
    "topic": "while ile Basamak Toplamı",
    "source": "AGPDers7 s. 19",
    "question": "Aşağıdaki `while` döngüsü çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "14",
      "11",
      "13",
      "472",
      "3"
    ],
    "answer": "C",
    "explanation": "Her turda `n % 10` son basamağı ekler, `n /= 10` o basamağı atar: `2 + 7 + 4 = 13`.",
    "code": "int n = 472, t = 0;\nwhile (n > 0) {\n    t += n % 10;\n    n /= 10;\n}\nprintf(\"%d\", t);"
  },
  {
    "id": "q30",
    "scope": "final",
    "category": "donguler",
    "topic": "while Döngüsü İzleme",
    "source": "AGPDers7 s. 19",
    "question": "Aşağıdaki C kodunun ekran çıktısı nedir?",
    "options": [
      "32 6",
      "16 10",
      "8 8",
      "16 8",
      "8 10"
    ],
    "answer": "D",
    "explanation": "Tur 1: `x=2, y=14`. Tur 2: `x=4, y=12`. Tur 3: `x=8, y=10`. Tur 4 (`8 < 10`): `x=16, y=8`. Artık `16 < 8` yanlış, çıktı `16 8`.",
    "code": "int x = 1, y = 16;\nwhile (x < y) {\n    x *= 2;\n    y -= 2;\n}\nprintf(\"%d %d\", x, y);"
  },
  {
    "id": "q31",
    "scope": "final",
    "category": "donguler",
    "topic": "do-while İzleme",
    "source": "AGPDers7 s. 22",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "30 12",
      "18 9",
      "18 12",
      "9 9",
      "15 12"
    ],
    "answer": "C",
    "explanation": "Tur 1: `top=3, a=6` (`<=9`). Tur 2: `top=9, a=9` (`<=9`). Tur 3: `top=18, a=12` (`<=9` yanlış). Sonuç: `18 12`.",
    "code": "int a = 3, top = 0;\ndo {\n    top += a;\n    a += 3;\n} while (a <= 9);\nprintf(\"%d %d\", top, a);"
  },
  {
    "id": "q32",
    "scope": "final",
    "category": "donguler",
    "topic": "Biçim Belirleyici (%2d)",
    "source": "AGPDers7 s. 20, 26",
    "question": "Ders notlarındaki `printf(\"%2d: Merhaba\\n\", i);` ifadesinde `%2d` belirleyicisi ne amaçla kullanılır?",
    "options": [
      "Ondalıklı sayının virgülden sonraki ilk 2 hanesini gösterir.",
      "Tamsayıyı en az 2 karakter genişliğinde sağa yaslı yazdırır.",
      "Sayıyı yalnızca 2 basamaklıysa yazdırır, tek basamaklıysa atlar.",
      "Tamsayıyı her zaman 2'ye bölerek ekrana kalan değeri basar.",
      "Aynı tamsayı değerini yan yana tam 2 defa ekrana yazdırır."
    ],
    "answer": "B",
    "explanation": "`%2d` en az 2 karakterlik alan ayırır; `1..9` sayılarının soluna 1 boşluk bırakarak `10` ile dikey hizalama sağlar."
  },
  {
    "id": "q33",
    "scope": "final",
    "category": "donguler",
    "topic": "Döngü Kavramı",
    "source": "AGPDers7 s. 16–18",
    "question": "C dilindeki döngü yapılarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "`for` döngüsünde ilk değer ve artırma kısımları hiçbir zaman boş bırakılamaz.",
      "İteratif yapılarda ve dizi işlemlerinde en yaygın tercih edilen yapı `for` döngüsüdür.",
      "`while`, `do-while` ve `for` C dilinde kullanılan üç temel döngü yapısıdır.",
      "Döngü koşulu hatalı kurulursa gövde hiç çalışmayabilir ya da sonsuza dek sürebilir.",
      "Her döngü bir mantıksal sorgu aşaması ve tekrarlanacak işlem bloğundan oluşur."
    ],
    "answer": "A",
    "explanation": "Ders 7 s. 27–28'de gösterildiği gibi `for( ; i < 10; )` biçiminde ilk değer ve artırma bölümleri boş bırakılabilir; yalnızca iki `;` zorunludur."
  },
  {
    "id": "q34",
    "scope": "final",
    "category": "donguler",
    "topic": "Üç Sayıdan En Büyüğü",
    "source": "AGPDers7 s. 14–15",
    "question": "Üç sayıdan en büyüğünü bulan `if-else if` zincirinde `sayi_3`'ün en büyük olduğunu sınayan doğru koşul hangisidir?",
    "options": [
      "sayi_3 >= sayi_1 || sayi_3 >= sayi_2",
      "sayi_3 >= sayi_1 && sayi_3 >= sayi_1",
      "sayi_3 > sayi_1 && sayi_2 > sayi_1",
      "sayi_3 >= sayi_1 && sayi_3 >= sayi_2",
      "sayi_3 <= sayi_1 && sayi_3 <= sayi_2"
    ],
    "answer": "D",
    "explanation": "`sayi_3`'ün en büyük olabilmesi için HEM `sayi_1`'den HEM `sayi_2`'den büyük veya eşit olması gerekir (`&&`). Not: Ders 7 s. 15'teki slaytta ikinci kısım sehven `sayi_1` yazılmıştır."
  },
  {
    "id": "q35",
    "scope": "final",
    "category": "donguler",
    "topic": "for + Çift Değişkenli İzleme",
    "source": "AGPDers7 s. 25",
    "question": "Aşağıdaki C kodunun çıktısı nedir?",
    "options": [
      "3 4",
      "4 4",
      "3 6",
      "4 6",
      "4 0"
    ],
    "answer": "B",
    "explanation": "`i=1`: `j=9`. `i=2`: `j=7`. `i=3`: `j=4`. Ardından `i` 4 olur ve `4 < 4` yanlış çıkınca döngü biter: `4 4`.",
    "code": "int i, j = 10;\nfor (i = 1; i < 4; i++) {\n    j -= i;\n}\nprintf(\"%d %d\", i, j);"
  },
  {
    "id": "q36",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "goto Yapısı",
    "source": "AGPDers8 s. 2–3",
    "question": "C dilinde `goto` deyiminin çok sık kullanılması neden tavsiye edilmez?",
    "options": [
      "Bellekte her çağrıda yeni bir global değişken ayırarak RAM'i doldurur.",
      "İçinde bulunduğu döngü sayacını otomatik olarak sıfıra eşitler.",
      "Yalnızca `main()` dışındaki `void` fonksiyonlarda çalışabilmektedir.",
      "Program akışını karmaşıklaştırarak okunması zor spagetti kod oluşturur.",
      "C derleyicileri `goto` içeren programları hiçbir zaman derlemez."
    ],
    "answer": "D",
    "explanation": "Ders 8 s. 2'de belirtildiği üzere `goto` bir döngü değildir; kontrolsüz atlamalar programın okunabilirliğini bozar ve 'spagetti kod' üretir."
  },
  {
    "id": "q37",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "goto Etiket Sözdizimi",
    "source": "AGPDers8 s. 3–5",
    "question": "`goto` ile atlanacak hedef etiket (label) C dilinde nasıl tanımlanır?",
    "options": [
      "Etiket adı süslü parantez (`{ }`) içine alınarak yazılır.",
      "Etiket adının sonuna iki nokta (`:`) konularak yazılır.",
      "Etiket adının başına diyez (`#`) işareti konularak yazılır.",
      "Etiket adının sonuna noktalı virgül (`;`) konularak yazılır.",
      "Etiket adının başına ampersand (`&`) konularak yazılır."
    ],
    "answer": "B",
    "explanation": "Hedef nokta `baslangic_noktasi:` biçiminde iki nokta (`:`) ile tanımlanır; atlama ise `goto baslangic_noktasi;` deyimiyle yapılır."
  },
  {
    "id": "q38",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "goto ile Döngü İzleme",
    "source": "AGPDers8 s. 4–5",
    "question": "Ders notundaki `goto` örneğine benzer aşağıdaki kod ekrana hangi değerleri yazdırır?",
    "options": [
      "0 2 4",
      "2 4",
      "0 2 4 6",
      "0 2",
      "2 4 6"
    ],
    "answer": "A",
    "explanation": "Sırasıyla `0`, `2` ve `4` yazdırılır. `4` yazıldıktan sonra `i = 6` olur; `6 < 6` yanlış olduğu için `goto` çalışmaz.",
    "code": "int i = 0;\nbaslangic:\nprintf(\"%d \", i);\ni += 2;\nif (i < 6) goto baslangic;"
  },
  {
    "id": "q39",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#define Önişlemci Makrosu",
    "source": "AGPDers8 s. 6–8",
    "question": "`#define PI 3.14` bildirimi ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Yalnızca sayısal değerler için geçerlidir, fonksiyon adlarında kullanılamaz.",
      "Satırın sonuna mutlaka noktalı virgül (`;`) konulması gerekir.",
      "`PI` bellekte 8 baytlık `double` değişken olarak ayrılır ve programda değiştirilebilir.",
      "Program çalıştırıldıktan sonra çalışma zamanında `scanf` gibi değerlendirilir.",
      "`PI` bir değişken değildir; derleme öncesi metin yerine `3.14` yerleştirilir."
    ],
    "answer": "E",
    "explanation": "`#define` önişlemci direktifidir; derleyiciden önce kaynak koddaki `PI` metnini `3.14` ile değiştirir, değişken değildir ve sonuna `;` konmaz."
  },
  {
    "id": "q40",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#define ile Komut Adlandırma",
    "source": "AGPDers8 s. 8–9",
    "question": "Ders 8 örneğindeki `#define ekrana_yazdir printf` tanımı yapıldıktan sonra `ekrana_yazdir(\"%d\", 15);` satırı nasıl işlenir?",
    "options": [
      "Yalnızca `main()` dışında çağrıldığında geçerli olur, içeride çalışmaz.",
      "Standart fonksiyon adı `#define` ile eşleştirilemediği için derleme hatası oluşur.",
      "Derleyici `ekrana_yazdir` adında yeni bir kütüphane fonksiyonu oluşturur.",
      "Kod derlenir ancak ekrana `15` yerine `ekrana_yazdir` metni yazılır.",
      "Önişlemci metni `printf(\"%d\", 15);` olarak değiştirir ve ekrana 15 yazar."
    ],
    "answer": "E",
    "explanation": "Önişlemci salt metin ikamesi yapar: `ekrana_yazdir` gördüğü her yere `printf` yazar (Ders 8 s. 8–9)."
  },
  {
    "id": "q41",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#define Noktalı Virgül Tuzağı",
    "source": "AGPDers8 s. 6–7",
    "question": "`#define KATSAYI 5;` biçiminde sonuna noktalı virgül konmuş bir makro `x = KATSAYI + 2;` satırında kullanılırsa ne olur?",
    "options": [
      "Makro tanımsız kabul edilerek `x` değişkenine `0` atanır.",
      "`x = 5; + 2;` dönüşümü yüzünden beklenen toplama yapılmaz ve `x` 5 olur.",
      "`+ 2` ifadesi `KATSAYI` makrosunun yeni değerini 7 olarak günceller.",
      "Derleyici noktalı virgülü çarpma gibi okuyarak `x` değerini 10 yapar.",
      "Önişlemci noktalı virgülü otomatik temizler ve `x` 7 değerini alır."
    ],
    "answer": "B",
    "explanation": "Önişlemci `;` karakterini de metnin parçası sayar; `x = 5; + 2;` iki ayrı deyime bölünür (`x = 5;` ve etkisiz `+2;`)."
  },
  {
    "id": "q42",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#undef Direktifi",
    "source": "AGPDers8 s. 10–12",
    "question": "`#define` ile önceden tanımlanmış bir makroyu iptal edip tanımsız hale getiren önişlemci direktifi hangisidir?",
    "options": [
      "#remove",
      "#ifndef",
      "#undef",
      "#endif",
      "#delete"
    ],
    "answer": "C",
    "explanation": "`#undef MAKRO_ADI` daha önce `#define` ile yapılmış tanımı iptal eder (Ders 8 s. 10)."
  },
  {
    "id": "q43",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#ifdef ve #ifndef Farkı",
    "source": "AGPDers8 s. 11–14",
    "question": "`#ifdef` ile `#ifndef` önişlemci direktifleri arasındaki fark hangisidir?",
    "options": [
      "`#ifdef` çalışma zamanında, `#ifndef` ise derleme zamanında sınanır.",
      "`#ifdef` sayısal makrolar, `#ifndef` ise metin makroları için kullanılır.",
      "`#ifdef` makro tanımlıysa, `#ifndef` ise makro tanımlı değilse bloğu derler.",
      "`#ifdef` değişken değerini sınar, `#ifndef` ise fonksiyon varlığını sınar.",
      "`#ifdef` `#endif` gerektirir, `#ifndef` ise `#undef` ile kapatılır."
    ],
    "answer": "C",
    "explanation": "`#ifdef` (if defined) ilgili makro tanımlanmışsa; `#ifndef` (if not defined) ilgili makro tanımlanmamışsa kod bloğunu devreye alır."
  },
  {
    "id": "q44",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#ifdef Koşullu Derleme",
    "source": "AGPDers8 s. 11–14",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "LIMIT + 10",
      "50",
      "0",
      "Derleme hatası",
      "60"
    ],
    "answer": "E",
    "explanation": "`LIMIT` tanımlı olduğu için `#ifdef LIMIT` kolu derlenir ve `50 + 10 = 60` ekrana yazılır.",
    "code": "#define LIMIT 50\n#ifdef LIMIT\n    printf(\"%d\", LIMIT + 10);\n#else\n    printf(\"0\");\n#endif"
  },
  {
    "id": "q45",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#undef + #ifdef İzleme",
    "source": "AGPDers8 s. 12",
    "question": "Ders 8 s. 12'deki örneğe paralel aşağıdaki kod çalıştırıldığında ekrana hangisi yazılır?",
    "options": [
      "HATA",
      "Tanimli HATA",
      "Tanimli",
      "Hiçbir şey yazmaz",
      "3"
    ],
    "answer": "A",
    "explanation": "`#undef PI` satırı `PI` tanımını kaldırdığı için `#ifdef PI` yanlış olur ve `#else` bloğu çalışarak `HATA` yazdırır.",
    "code": "#define PI 3\n#undef PI\n#ifdef PI\n    printf(\"Tanimli\");\n#else\n    printf(\"HATA\");\n#endif"
  },
  {
    "id": "q46",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#ifndef ile Varsayılan Tanım",
    "source": "AGPDers8 s. 14",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "18",
      "26",
      "8",
      "Derleme hatası",
      "10"
    ],
    "answer": "A",
    "explanation": "`VERGI` zaten tanımlı olduğundan `#ifndef VERGI` bloğuna girilmez ve `VERGI` değeri `18` olarak kalır.",
    "code": "#define VERGI 18\n#ifndef VERGI\n    #define VERGI 8\n#endif\nprintf(\"%d\", VERGI);"
  },
  {
    "id": "q47",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#ifndef İzleme",
    "source": "AGPDers8 s. 14",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "9",
      "0",
      "4",
      "8",
      "18"
    ],
    "answer": "E",
    "explanation": "`#undef K` ile `K` silindiği için `#ifndef K` doğru olur, `K` `9` olarak yeniden tanımlanır ve `9 * 2 = 18` basılır.",
    "code": "#define K 4\n#undef K\n#ifndef K\n    #define K 9\n#endif\nprintf(\"%d\", K * 2);"
  },
  {
    "id": "q48",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Koşullu Derleme Kapatma",
    "source": "AGPDers8 s. 11–14",
    "question": "`#ifdef` veya `#ifndef` ile açılan bir önişlemci koşul bloğu hangi direktif ile sonlandırılır?",
    "options": [
      "#end",
      "#close",
      "#undef",
      "#endif",
      "#else"
    ],
    "answer": "D",
    "explanation": "Her `#ifdef` ve `#ifndef` bloğu mutlaka `#endif` ile kapatılır; `#else` isteğe bağlı alternatif koldur."
  },
  {
    "id": "q49",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Fonksiyon Kavramı ve Avantajları",
    "source": "AGPDers8 s. 15–19",
    "question": "Aşağıdakilerden hangisi C programlarında fonksiyon kullanmanın temel amaçlarından biri değildir?",
    "options": [
      "Yazılan modüllerin başka projelerde yeniden kullanılabilmesini sağlamak",
      "Programın okunabilirliğini ve bakım kolaylığını belirgin biçimde artırmak",
      "Karmaşık bir problemi daha küçük ve yönetilebilir parçalara bölmek",
      "Tekrar eden kod bloklarının her seferinde yeniden yazılmasını önlemek",
      "Programda birden fazla `main()` başlangıç noktası oluşturmak"
    ],
    "answer": "E",
    "explanation": "Her C programında yalnızca **1 adet `main()`** bulunabilir (Ders 8 s. 17). Diğer tüm seçenekler fonksiyon kullanımının temel amaçlarıdır."
  },
  {
    "id": "q50",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "main() Fonksiyonu Kuralı",
    "source": "AGPDers8 s. 17",
    "question": "C dilinde `main()` fonksiyonuyla ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Her C programında tek bir `main()` bulunur ve tüm akış buradan başlar.",
      "Her yardımcı fonksiyonun içinde ayrı bir `main()` bloğu bulunmalıdır.",
      "`main()` fonksiyonu yalnızca `void` tipindeki diğer fonksiyonları çağırabilir.",
      "Bir dosyada en az iki `main()` fonksiyonu bulunması taşınabilirliği artırır.",
      "Yardımcı fonksiyonlar `main()` çağrılmadan önce sırayla kendiliğinden çalışır."
    ],
    "answer": "A",
    "explanation": "Ders 8 s. 17'ye göre her programda tek bir `main()` vardır ve tüm diğer fonksiyonlar doğrudan veya dolaylı olarak `main()` üzerinden çağrılır."
  },
  {
    "id": "q51",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "void Anahtar Sözcüğü",
    "source": "AGPDers8 s. 23–24",
    "question": "`void selamla(void)` biçiminde tanımlanan bir fonksiyon için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Yalnızca `char` türünde tek bir parametre alır ve `int` döndürür.",
      "İstediği kadar tamsayı parametre alabilir ve değer döndürmez.",
      "Parametre almaz ancak varsayılan olarak `0` tamsayısını döndürür.",
      "Çağıran yere mutlaka `return 0;` ile boş bir değer göndermelidir.",
      "Parametre almaz ve çağıran yere herhangi bir değer döndürmez."
    ],
    "answer": "E",
    "explanation": "Fonksiyon adından önceki `void` dönüş değeri olmadığını, parantez içindeki `void` ise parametre almadığını belirtir (Ders 8 s. 23–24)."
  },
  {
    "id": "q52",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Parametre ve Argüman Ayrımı",
    "source": "AGPDers8 s. 25–26",
    "question": "C dilinde **parametre (parameter)** ile **argüman (argument)** kavramları arasındaki fark hangisidir?",
    "options": [
      "Parametre global kapsamda saklanır; argüman ise her zaman önişlemci makrosudur.",
      "Argüman `return` ile geri dönen sonuçtur; parametre ise `printf` çıktısıdır.",
      "Argüman fonksiyon başlığında tanımlanır; parametre çağrı satırında gönderilen sabittir.",
      "Parametre fonksiyon tanımındaki değişkendir; argüman çağrı sırasında gönderilen değerdir.",
      "Parametre yalnızca `int` tipindedir; argüman ise yalnızca `char` veya `float` olur."
    ],
    "answer": "D",
    "explanation": "Ders 8 s. 25–26: Tanımda `void kat_ciz(char sol, char sag)` içindeki `sol, sag` **parametre**, çağrıda `kat_ciz('*', '#')` içindeki `'*', '#'` **argüman**dır."
  },
  {
    "id": "q53",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Fonksiyon Çağrı Sırası",
    "source": "AGPDers8 s. 20–22",
    "question": "Aşağıdaki program çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "AAB",
      "BAB",
      "ABA",
      "BA",
      "BAA"
    ],
    "answer": "E",
    "explanation": "`main()` önce `b()`'yi çağırır (`B` yazar, sonra `a()` ile `A` yazar -> `BA`). Ardından `main()` tekrar `a()`'yı çağırır (`A`). Toplam: `BAA`.",
    "code": "void a(void) { printf(\"A\"); }\nvoid b(void) { printf(\"B\"); a(); }\nint main() {\n    b();\n    a();\n    return 0;\n}"
  },
  {
    "id": "q54",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Değerle Aktarım (Pass by Value)",
    "source": "AGPDers8 s. 25–28",
    "question": "Aşağıdaki C programı çalıştırıldığında ekrana hangi değerler yazılır?",
    "options": [
      "5 15",
      "15 15",
      "10 5",
      "15 5",
      "5 5"
    ],
    "answer": "D",
    "explanation": "C'de normal parametre aktarımı değer kopyalamadır (pass by value). `artir` içindeki `x` 15 olur ama `main`'deki `s` 5 olarak kalır.",
    "code": "void artir(int x) {\n    x = x + 10;\n    printf(\"%d \", x);\n}\nint main() {\n    int s = 5;\n    artir(s);\n    printf(\"%d\", s);\n    return 0;\n}"
  },
  {
    "id": "q55",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Tek/Çift Fonksiyonu İzleme",
    "source": "AGPDers8 s. 27–28",
    "question": "Ders 8 s. 28'deki `tek_mi_cift_mi` mantığına göre aşağıdaki kodun çıktısı nedir?",
    "options": [
      "TCT",
      "CCT",
      "TTC",
      "TCC",
      "CTC"
    ],
    "answer": "D",
    "explanation": "`7 % 2 == 1` (T), `12 % 2 == 0` (C), `0 % 2 == 0` (C) olduğundan ekrana `TCC` yazılır.",
    "code": "void kontrol(int n) {\n    if (n % 2 == 0) printf(\"C\");\n    else printf(\"T\");\n}\nint main() {\n    kontrol(7);\n    kontrol(12);\n    kontrol(0);\n    return 0;\n}"
  },
  {
    "id": "q56",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Parametre Sırası",
    "source": "AGPDers8 s. 25–26",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "3",
      "-7",
      "10",
      "13",
      "7"
    ],
    "answer": "E",
    "explanation": "Argümanlar sırayla parametrelere kopyalanır: `a = y = 10`, `b = x = 3`. Bu yüzden `a - b = 10 - 3 = 7` basılır.",
    "code": "void yaz(int a, int b) {\n    printf(\"%d\", a - b);\n}\nint main() {\n    int x = 3, y = 10;\n    yaz(y, x);\n    return 0;\n}"
  },
  {
    "id": "q57",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Fonksiyon Tanım Sözdizimi",
    "source": "AGPDers8 s. 23–27",
    "question": "İki `int` parametre alan ve geriye değer döndürmeyen bir fonksiyon başlığı aşağıdakilerden hangisidir?",
    "options": [
      "int topla(void a, void b)",
      "topla void(int a, int b)",
      "void topla(int a, b)",
      "void topla(int a, int b)",
      "void topla(int a; int b)"
    ],
    "answer": "D",
    "explanation": "Her parametrenin veri tipi ayrı yazılmalı (`int a, int b`), parametreler virgülle ayrılmalı ve dönüşsüz fonksiyonun başında `void` bulunmalıdır."
  },
  {
    "id": "q58",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "void Fonksiyonda return",
    "source": "AGPDers8 s. 23–24",
    "question": "Dönüş tipi `void` olan bir fonksiyonla ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Başka bir fonksiyonun içinden çağrılamaz, yalnızca `main` çağırabilir.",
      "Son satırında mutlaka `return 0;` ifadesinin yer alması zorunludur.",
      "Gövdesinde `printf` ve `scanf` çağrısı yapmasına izin verilmez.",
      "Çağrıldığında bir değişkene `x = fonk();` biçiminde atanabilir.",
      "İstenirse değersiz `return;` ile fonksiyon erken sonlandırılabilir."
    ],
    "answer": "E",
    "explanation": "`void` fonksiyon değer döndüremez ve atama sağında kullanılamaz; ancak yalnızca `return;` yazarak fonksiyondan erken çıkış yapılabilir."
  },
  {
    "id": "q59",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Karakter Parametreli Fonksiyon",
    "source": "AGPDers8 s. 25–26",
    "question": "Ders 8 s. 25'teki `kat_ciz` örneğine benzer aşağıdaki kod çalıştırıldığında ekrana ne yazılır?",
    "options": [
      "[-]",
      "[--]",
      "sol--sag",
      "Hata verir",
      "']'--'['"
    ],
    "answer": "B",
    "explanation": "`sol` parametresine `'['`, `sag` parametresine `']'` aktarılır; `%c--%c` biçimiyle ekrana `[--]` yazdırılır.",
    "code": "void kat_ciz(char sol, char sag) {\n    printf(\"%c--%c\", sol, sag);\n}\nint main() {\n    kat_ciz('[', ']');\n    return 0;\n}"
  },
  {
    "id": "q60",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Fonksiyonu Döngü İçinde Çağırma",
    "source": "AGPDers8 s. 21–22",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç adet `*` yazdırılır?",
    "options": [
      "6",
      "9",
      "4",
      "5",
      "3"
    ],
    "answer": "A",
    "explanation": "`ciz(1)` 1 yıldız, `ciz(2)` 2 yıldız, `ciz(3)` 3 yıldız basar: toplam `1 + 2 + 3 = 6` yıldız.",
    "code": "void ciz(int n) {\n    int k;\n    for (k = 0; k < n; k++) printf(\"*\");\n}\nint main() {\n    int i;\n    for (i = 1; i <= 3; i++) ciz(i);\n    return 0;\n}"
  },
  {
    "id": "q61",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#define İşlem Önceliği Tuzağı",
    "source": "AGPDers8 s. 6–8",
    "question": "Aşağıdaki makrolu kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "9",
      "20",
      "14",
      "24",
      "11"
    ],
    "answer": "C",
    "explanation": "Önişlemci metni doğrudan yerine koyar: `2 + 3 * 4`. Çarpma öncelikli olduğu için `2 + 12 = 14` hesaplanır (parantez yoksa 20 olmaz!).",
    "code": "#define TOPLA 2 + 3\nint main() {\n    printf(\"%d\", TOPLA * 4);\n    return 0;\n}"
  },
  {
    "id": "q62",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "goto Atlama İzleme",
    "source": "AGPDers8 s. 3–5",
    "question": "Aşağıdaki C kod parçası çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "0",
      "99",
      "109",
      "10",
      "5"
    ],
    "answer": "D",
    "explanation": "`x > 5` doğru olduğundan `goto son;` komutu `x = 99;` satırını atlayıp doğrudan `son:` etiketine geçer; ekrana `10` yazılır.",
    "code": "int x = 10;\nif (x > 5) goto son;\nx = 99;\nson:\nprintf(\"%d\", x);"
  },
  {
    "id": "q63",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Parametre Sayısı Uyumsuzluğu",
    "source": "AGPDers8 s. 25–27",
    "question": "`void yaz(int a, int b)` şeklinde tanımlanan bir fonksiyon `main()` içinden `yaz(5);` diye çağrılırsa ne olur?",
    "options": [
      "İkinci parametre `b` otomatik olarak `0` değerini alır.",
      "Eksik argüman nedeniyle derleme hatası oluşur.",
      "İkinci parametre `b` de ilk argüman olan `5` değerini alır.",
      "Program derlenir ama çalışma zamanında `b` rastgele değer alır.",
      "Fonksiyon hiç çağrılmadan bir sonraki satıra atlanır."
    ],
    "answer": "B",
    "explanation": "C dilinde (değişken argümanlı `printf` hariç) fonksiyon çağrısında gönderilen argüman sayısı tanım/prototipteki parametre sayısıyla eşleşmelidir."
  },
  {
    "id": "q64",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "#ifdef ve #else",
    "source": "AGPDers8 s. 11–14",
    "question": "Aşağıdaki kod parçası çalıştırıldığında ekrana hangi çıktı yazılır?",
    "options": [
      "AB",
      "Hiçbir şey yazmaz",
      "A",
      "B",
      "TEST"
    ],
    "answer": "C",
    "explanation": "`TEST` makrosu daha önce `#define` edilmediği için `#ifndef TEST` koşulu doğrudur ve ekrana `A` yazılır.",
    "code": "#ifndef TEST\n    printf(\"A\");\n#else\n    printf(\"B\");\n#endif"
  },
  {
    "id": "q65",
    "scope": "final",
    "category": "onisle_fonk",
    "topic": "Fonksiyonlarda Kod Tekrarı",
    "source": "AGPDers8 s. 18–22",
    "question": "Ders 8'deki ev çizme örneğinde 4 katlı bir bina çizerken `kat_ciz()` fonksiyonunu 4 kez çağırmak hangi ilkeyi gösterir?",
    "options": [
      "Global değişkenler olmadan `printf` fonksiyonunu kullanabilmek",
      "Önişlemci makrolarıyla çalışma zamanında yeni kat sayısı türetmek",
      "Tekrar eden görevi tek fonksiyonda toplayıp modüler yeniden kullanım sağlamak",
      "Her kat için ayrı bir `main()` tanımlayarak bellek alanını bölmek",
      "`goto` etiketleriyle her satırdan bir üst fonksiyona geri dönmek"
    ],
    "answer": "C",
    "explanation": "Aynı çizim işlemini 4 kez kopyalamak yerine tek bir `kat_ciz()` fonksiyonu yazıp çağırmak modülerlik ve kod tekrarını önleme örneğidir."
  },
  {
    "id": "q66",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Yerel Değişken Bağımsızlığı",
    "source": "AGPDers9 s. 2–5",
    "question": "Aşağıdaki C programı çalıştırıldığında ekrana hangi değerler yazılır?",
    "options": [
      "20 5",
      "Derleme hatası verir",
      "5 5",
      "20 20",
      "5 20"
    ],
    "answer": "A",
    "explanation": "`main()` ve `degistir()` içindeki `a` değişkenleri ayrı yerel değişkenlerdir, bellekte farklı adreslerde tutulurlar ve birbirini etkilemezler.",
    "code": "void degistir(void) {\n    int a = 20;\n    printf(\"%d \", a);\n}\nint main() {\n    int a = 5;\n    degistir();\n    printf(\"%d\", a);\n    return 0;\n}"
  },
  {
    "id": "q67",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Yerel Değişken Kapsamı",
    "source": "AGPDers9 s. 2–6",
    "question": "Yerel (local) değişkenlerle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Farklı fonksiyonlarda aynı isimle yerel değişken tanımlanması hata vermez.",
      "Tanımlandığı fonksiyon sona erdikten sonra diğer fonksiyonlardan da okunabilir.",
      "İlk değer atanmadan kullanılırsa bellekteki rastgele (çöp) değer okunabilir.",
      "Farklı fonksiyonlardaki aynı adlı yerel değişkenler bellekte ayrı adresler kullanır.",
      "Yalnızca tanımlandığı fonksiyon veya süslü parantez bloğu içinde geçerlidir."
    ],
    "answer": "B",
    "explanation": "Yerel değişken yalnızca tanımlandığı blok/fonksiyon çalıştığı sürece geçerlidir; dışarıdaki başka fonksiyonlardan erişilemez."
  },
  {
    "id": "q68",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Global Değişken Konumu",
    "source": "AGPDers9 s. 6–8",
    "question": "Global bir değişken iki fonksiyonun ARASINDA (`fonk1` altında, `fonk2` üstünde) tanımlanırsa hangisi doğrudur?",
    "options": [
      "`fonk2` bu değişkene erişebilir, ancak üstte kalan `fonk1` erişemez.",
      "Global değişkenler `main()` dışında tanımlanamayacağı için ikisi de erişemez.",
      "Değişken yalnızca `main()` içinde görünür, diğer fonksiyonlarda yerel sayılır.",
      "`fonk1` değişkene erişebilir, ancak `fonk2` yalnızca okuma yapabilir.",
      "Global olduğu için hem `fonk1` hem `fonk2` hiçbir ek bildirim olmadan erişir."
    ],
    "answer": "A",
    "explanation": "Ders 9 s. 6–8: Global değişken yalnızca tanımlandığı satırın ALTINDAKİ fonksiyonlar tarafından görülebilir."
  },
  {
    "id": "q69",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Global Değişken İzleme",
    "source": "AGPDers9 s. 7–8",
    "question": "Ders 9 s. 8'deki global `sonuc` örneğine benzer aşağıdaki kod ekrana ne yazdırır?",
    "options": [
      "10",
      "0",
      "16",
      "22",
      "6"
    ],
    "answer": "D",
    "explanation": "`sonuc` global olduğu için her iki fonksiyon aynı bellek adresini günceller: `kare(4)` ile `16`, ardından `ekle(6)` ile `22` olur.",
    "code": "int sonuc = 0;\nvoid kare(int a) { sonuc = a * a; }\nvoid ekle(int b) { sonuc += b; }\nint main() {\n    kare(4);\n    ekle(6);\n    printf(\"%d\", sonuc);\n    return 0;\n}"
  },
  {
    "id": "q70",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Global vs Yerel Gölgeleme",
    "source": "AGPDers9 s. 9–10",
    "question": "Aşağıdaki program çalıştırıldığında ekrana hangi çıktı yazılır?",
    "options": [
      "50 50",
      "10 10",
      "Derleme hatası",
      "50 10",
      "10 50"
    ],
    "answer": "D",
    "explanation": "`f()` içinde aynı isimde yerel `x` tanımlandığında global `x` geçici olarak gölgelenir (`50`). `main()` içinde ise global `x` (`10`) okunur.",
    "code": "int x = 10;\nvoid f(void) {\n    int x = 50;\n    printf(\"%d \", x);\n}\nint main() {\n    f();\n    printf(\"%d\", x);\n    return 0;\n}"
  },
  {
    "id": "q71",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Blok İçi Daha Lokal Değişken",
    "source": "AGPDers9 s. 10",
    "question": "Ders 9 s. 10'daki blok kapsamı örneği çalıştırıldığında ekrana hangi üç değer sırasıyla yazılır?",
    "options": [
      "4 100 5",
      "5 100 5",
      "5 100 4",
      "5 101 5",
      "5 100 100"
    ],
    "answer": "B",
    "explanation": "`i++` ile dıştaki `i` 5 olur (`5`). İkinci `if` bloğunda yeni ve 'daha lokal' `i = 100` tanımlanır (`100`). Blok bitince o değişken ölür ve dıştaki `i` hâlâ `5`'tir.",
    "code": "int i = 4, j = 10;\ni++;\nif (j > 0) printf(\"%d \", i);\nif (j > 0) {\n    int i = 100;\n    printf(\"%d \", i);\n}\nprintf(\"%d\", i);"
  },
  {
    "id": "q72",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Blok İçi Kapsam — Atama vs Yeniden Tanım",
    "source": "AGPDers9 s. 10",
    "question": "Bir önceki örnekteki ikinci `if` bloğunun içinde `int i = 100;` yerine `i = 100;` yazılsaydı ekrana hangi üç değer yazılacaktı?",
    "options": [
      "5 100 4",
      "5 100 100",
      "Derleme hatası",
      "4 100 100",
      "5 100 5"
    ],
    "answer": "B",
    "explanation": "Başında `int` olmadığında yeni değişken oluşturulmaz; dıştaki `i` doğrudan `100` olarak değiştirilir ve blok sonunda da `100` kalır.",
    "code": "int i = 4, j = 10;\ni++;\nif (j > 0) printf(\"%d \", i);\nif (j > 0) {\n    i = 100;\n    printf(\"%d \", i);\n}\nprintf(\"%d\", i);"
  },
  {
    "id": "q73",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "return İfadesi ve Dönüş Tipi",
    "source": "AGPDers9 s. 11–13",
    "question": "Aşağıdaki program çalıştırıldığında ekrana hangi değer yazdırılır?",
    "options": [
      "15",
      "16",
      "18",
      "11",
      "21"
    ],
    "answer": "C",
    "explanation": "`hesap(4, 3) = 4*2 + 3 = 11`, `hesap(1, 5) = 1*2 + 5 = 7`. Toplam `11 + 7 = 18` olur.",
    "code": "int hesap(int a, int b) {\n    return a * 2 + b;\n}\nint main() {\n    int r = hesap(4, 3) + hesap(1, 5);\n    printf(\"%d\", r);\n    return 0;\n}"
  },
  {
    "id": "q74",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "return Sonrası Satırlar",
    "source": "AGPDers9 s. 11–12",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "-1Bitti",
      "Bitti30",
      "-1",
      "30",
      "30Bitti"
    ],
    "answer": "D",
    "explanation": "`return` çalıştığı anda fonksiyon hemen sonlanır ve kontrol çağıran satıra döner; sonrasındaki `printf(\"Bitti\")` satırı hiç çalışmaz.",
    "code": "int test(int x) {\n    if (x > 0) return x * 10;\n    return -1;\n    printf(\"Bitti\");\n}\nint main() {\n    printf(\"%d\", test(3));\n    return 0;\n}"
  },
  {
    "id": "q75",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "float Fonksiyonda Tamsayı Bölmesi",
    "source": "AGPDers9 s. 13",
    "question": "Ders 9 s. 13'teki bölme fonksiyonundaki inceliğe göre aşağıdaki kod ekrana hangi çıktıyı verir?",
    "options": [
      "0.00",
      "2",
      "2.00",
      "2.50",
      "3.00"
    ],
    "answer": "C",
    "explanation": "Dönüş tipi `float` olsa bile `x` ve `y` `int` olduğu için `x / y` önce tamsayı bölmesiyle `2` üretir, sonra `2.00` olarak döner. `2.50` için `(float)x / y` gerekir.",
    "code": "float bolme(int x, int y) {\n    return x / y;\n}\nint main() {\n    printf(\"%.2f\", bolme(5, 2));\n    return 0;\n}"
  },
  {
    "id": "q76",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "float Bölme Düzeltmesi",
    "source": "AGPDers9 s. 13",
    "question": "`float bolme(int x, int y)` fonksiyonunun `bolme(5, 2)` çağrısında `2.50` döndürmesi için `return` satırı nasıl yazılmalıdır?",
    "options": [
      "return (float)(x / y);",
      "return (int)x / y;",
      "return x % y;",
      "return (float)x / y;",
      "return x / y;"
    ],
    "answer": "D",
    "explanation": "`(float)x / y` ifadesinde önce `x` `5.0f` olur ve ondalıklı bölme `2.50` verir. `(float)(x / y)` ise önce tamsayı bölmesini (`2`) yapıp sonra `2.00`'a çevirir."
  },
  {
    "id": "q77",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "int Dönüş Tipine Ondalık Değer",
    "source": "AGPDers9 s. 11",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "8",
      "7.9",
      "Derleme hatası",
      "0",
      "7"
    ],
    "answer": "E",
    "explanation": "Dönüş tipi `int` olduğundan `7.9` yuvarlanmaz, ondalık kısmı atılarak `7` tamsayısına dönüştürülür.",
    "code": "int kes(float a) {\n    return a;\n}\nint main() {\n    printf(\"%d\", kes(7.9f));\n    return 0;\n}"
  },
  {
    "id": "q78",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "char Döndüren Fonksiyon",
    "source": "AGPDers9 s. 11–12",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi karakter yazılır?",
    "options": [
      "BC",
      "AB",
      "CC",
      "AA",
      "AC"
    ],
    "answer": "B",
    "explanation": "`not_harf(90)` ilk koşulda `'A'` döndürüp çıkar; `not_harf(72)` ikinci koşulda `'B'` döndürür: `AB`.",
    "code": "char not_harf(int p) {\n    if (p >= 85) return 'A';\n    if (p >= 70) return 'B';\n    return 'C';\n}\nint main() {\n    printf(\"%c%c\", not_harf(90), not_harf(72));\n    return 0;\n}"
  },
  {
    "id": "q79",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "İç İçe Fonksiyon Çağrısı",
    "source": "AGPDers9 s. 12–13",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "11",
      "9",
      "14",
      "10",
      "16"
    ],
    "answer": "C",
    "explanation": "Önce içteki `uc_ekle(4) = 7` hesaplanır; ardından dıştaki `iki_kat(7) = 14` sonucunu döndürür.",
    "code": "int iki_kat(int x) { return x * 2; }\nint uc_ekle(int x) { return x + 3; }\nint main() {\n    printf(\"%d\", iki_kat(uc_ekle(4)));\n    return 0;\n}"
  },
  {
    "id": "q80",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Fonksiyon Çağrı Sırası ve Global",
    "source": "AGPDers9 s. 7–8",
    "question": "Aşağıdaki programın ekran çıktısı nedir?",
    "options": [
      "3 4",
      "6 8",
      "2 24",
      "6 12",
      "6 24"
    ],
    "answer": "E",
    "explanation": "İlk çağrıda global `g = 2 * 3 = 6` (`a = 6`). İkinci çağrıda güncellenen `g` üzerinden `g = 6 * 4 = 24` (`b = 24`).",
    "code": "int g = 2;\nint carp(int k) {\n    g = g * k;\n    return g;\n}\nint main() {\n    int a = carp(3);\n    int b = carp(4);\n    printf(\"%d %d\", a, b);\n    return 0;\n}"
  },
  {
    "id": "q81",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Global Değişken Varsayılan Değeri",
    "source": "AGPDers9 s. 6–8",
    "question": "İlk değer atanmadan tanımlanan bir global `int sayac;` değişkeninin başlangıç değeri nedir?",
    "options": [
      "1",
      "0",
      "-1",
      "Rastgele çöp değer",
      "Derleme hatası verir"
    ],
    "answer": "B",
    "explanation": "C dilinde global değişkenlere ilk değer verilmezse sistem tarafından otomatik `0` atanır; yerel değişkenler ise rastgele çöp değer taşır."
  },
  {
    "id": "q82",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Döngü İçi Yerel Değişken",
    "source": "AGPDers9 s. 9–10",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değerler yazılır?",
    "options": [
      "1 2 3",
      "1 1 1",
      "1 2 4",
      "0 1 2",
      "1 3 6"
    ],
    "answer": "A",
    "explanation": "`k` döngü bloğunun yerel değişkeni olduğu için her turda yeniden `1` olarak başlar: `1+0=1`, `1+1=2`, `1+2=3`.",
    "code": "int i;\nfor (i = 0; i < 3; i++) {\n    int k = 1;\n    k += i;\n    printf(\"%d \", k);\n}"
  },
  {
    "id": "q83",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "return Tek Değer Kuralı",
    "source": "AGPDers9 s. 11–13",
    "question": "C dilinde bir fonksiyonun `return` ifadesiyle ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Virgülle ayırarak çağıran yere aynı anda iki farklı değişken döndürebilir.",
      "Bir çağrıda yalnızca tek bir değer döndürür ve dönüş tipiyle uyumlu olmalıdır.",
      "`return` kullanan fonksiyonların dönüş tipi mutlaka `void` olarak seçilmelidir.",
      "Dönüş tipi `int` olsa bile çağrı sırasında metin dizgesi döndürebilir.",
      "Bir fonksiyon içinde yalnızca en sonda ve tek bir adet `return` yazılabilir."
    ],
    "answer": "B",
    "explanation": "Bir fonksiyonda `if-else` dallarında birden fazla `return` bulunabilir ama çalışmada yalnızca biri yürütülür ve tek bir uyumlu değer döner."
  },
  {
    "id": "q84",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Fonksiyon Prototipi Amacı",
    "source": "AGPDers9 s. 14–15",
    "question": "C programında fonksiyon prototipleri ne zaman ve neden `main()` fonksiyonunun üstüne yazılır?",
    "options": [
      "Fonksiyon gövdeleri `main()` altına yazıldığında derleyiciye imzayı önceden bildirmek için",
      "`#include <stdio.h>` başlık dosyasını programa ekleme zorunluluğunu kaldırmak için",
      "Yalnızca `void` tipindeki parametresiz fonksiyonları çalıştırabilmek için",
      "Programın çalışma hızını iki katına çıkarıp bellek kullanımını sıfırlamak için",
      "Fonksiyon içindeki tüm yerel değişkenleri global değişkene dönüştürmek için"
    ],
    "answer": "A",
    "explanation": "C derleyicisi kodu yukarıdan aşağı okur. Fonksiyon gövdesi `main()` altındaysa çağrıdan önce prototipi üstte bildirilmelidir (Ders 9 s. 14–15)."
  },
  {
    "id": "q85",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Fonksiyon Prototipi Sözdizimi",
    "source": "AGPDers9 s. 14–15",
    "question": "İki `int` alıp `float` döndüren bir `oran` fonksiyonunun geçerli prototipi hangisidir?",
    "options": [
      "oran float(int, int);",
      "float oran(int, int)",
      "float oran(int, int);",
      "void oran(int, int);",
      "float oran(int a, b);"
    ],
    "answer": "C",
    "explanation": "Prototipte dönüş tipi + ad + parametre tipleri yazılır ve satır sonuna mutlaka `;` konur. Parametre adlarını yazmak isteğe bağlıdır."
  },
  {
    "id": "q86",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Prototip ve main() Altı Tanım",
    "source": "AGPDers9 s. 14–15",
    "question": "Ders 9 s. 14–15'teki prototipli yapıya uygun aşağıdaki programın çıktısı nedir?",
    "options": [
      "Derleme hatası",
      "10",
      "20",
      "14",
      "24"
    ],
    "answer": "C",
    "explanation": "Prototipler üstte verildiği için `main()` alttaki fonksiyonları tanır: `toplama(2, 3) = 5`, `carpma(5, 4) = 20`.",
    "code": "int toplama(int, int);\nint carpma(int, int);\nint main() {\n    printf(\"%d\", carpma(toplama(2, 3), 4));\n    return 0;\n}\nint toplama(int x, int y) { return x + y; }\nint carpma(int x, int y) { return x * y; }"
  },
  {
    "id": "q87",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Prototipte Parametre Adı",
    "source": "AGPDers9 s. 15",
    "question": "`int cikarma(int, int);` prototipi ile `int cikarma(int a, int b);` prototipi arasındaki fark hangisidir?",
    "options": [
      "İkincisi yalnızca `a` ve `b` adındaki değişkenleri argüman olarak kabul eder.",
      "İlki sözdizimi hatası verir çünkü prototipte değişken adları zorunludur.",
      "Derleyici açısından işlevsel fark yoktur; parametre adları prototipte isteğe bağlıdır.",
      "İkincisi bellekte `a` ve `b` için global değişken oluşturarak yer ayırır.",
      "İlki yalnızca `void` fonksiyonlarda, ikincisi değer döndürenlerde kullanılır."
    ],
    "answer": "C",
    "explanation": "Prototip için zorunlu olan dönüş tipi, fonksiyon adı, parametre tipleri ve sonundaki `;` işaretidir; parametre adları okunabilirlik için isteğe bağlıdır."
  },
  {
    "id": "q88",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Yerel Değişken + Döngü Fonksiyonu",
    "source": "AGPDers9 s. 11–13",
    "question": "Aşağıdaki kodun çıktısı nedir?",
    "options": [
      "16",
      "4",
      "32",
      "6",
      "8"
    ],
    "answer": "A",
    "explanation": "Döngü 4 kez (`i=0,1,2,3`) döner ve `s` her turda 2 ile çarpılır: `1 -> 2 -> 4 -> 8 -> 16`.",
    "code": "int us_al(int taban, int us) {\n    int i, s = 1;\n    for (i = 0; i < us; i++) s *= taban;\n    return s;\n}\nint main() {\n    printf(\"%d\", us_al(2, 4));\n    return 0;\n}"
  },
  {
    "id": "q89",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Global ve Yerel Aynı Programda",
    "source": "AGPDers9 s. 6–10",
    "question": "Aşağıdaki programın ekran çıktısı nedir?",
    "options": [
      "6",
      "13",
      "7",
      "3",
      "12"
    ],
    "answer": "C",
    "explanation": "`f1()` global `a`'yı `3 + 4 = 7` yapar. `f2()` kendi yerel `a`'sını 6 yapıp bitirir, global `a`'ya dokunmaz. Sonuç `7`.",
    "code": "int a = 3;\nvoid f1(void) { a += 4; }\nvoid f2(void) { int a = 1; a += 5; }\nint main() {\n    f1();\n    f2();\n    printf(\"%d\", a);\n    return 0;\n}"
  },
  {
    "id": "q90",
    "scope": "final",
    "category": "kapsam_return",
    "topic": "Üçlü Karşılaştırma Fonksiyonu",
    "source": "AGPDers9 s. 11–14",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "12",
      "4",
      "7",
      "9",
      "21"
    ],
    "answer": "A",
    "explanation": "`maks(4, 9) = 9`, `maks(12, 7) = 12`. Dış çağrı `maks(9, 12) = 12` döndürür.",
    "code": "int maks(int a, int b) {\n    return (a > b) ? a : b;\n}\nint main() {\n    printf(\"%d\", maks(maks(4, 9), maks(12, 7)));\n    return 0;\n}"
  },
  {
    "id": "q91",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Tanımlama Sözdizimi",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "C programlama dilinde 10 elemanlı bir tamsayı dizisinin geçerli tanımlaması aşağıdakilerden hangisidir?",
    "options": [
      "int[] dizi;",
      "int[10] dizi;",
      "dizi int(10);",
      "int dizi[10];",
      "int dizi(10);"
    ],
    "answer": "D",
    "explanation": "C dilinde dizi tanımı `veri_tipi dizi_adi[eleman_sayisi];` biçiminde köşeli parantezle yapılır: `int dizi[10];`.",
    "cikmis": true
  },
  {
    "id": "q92",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Temel Özellikleri",
    "source": "diziler.pdf s. 2–5",
    "question": "C dilindeki diziler (arrays) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Dizi adı, bellekte o dizi için ayrılan alanın başlangıç adresini temsil eder.",
      "Bir dizi tek boyutlu olabileceği gibi iki veya daha çok boyutlu da olabilir.",
      "Tek bir dizinin farklı elemanlarında `int` ve `float` değerler birlikte tutulabilir.",
      "Dizi elemanlarının tamamı aynı isim altında ve aynı veri türünde tanımlanır.",
      "Dizinin tüm elemanları bellekte birbirini izleyen ardışık konumlarda saklanır."
    ],
    "answer": "C",
    "explanation": "Bir dizideki tüm elemanlar mutlaka **aynı veri türünde** olmalıdır; aynı dizi içinde farklı türler karışık tutulamaz."
  },
  {
    "id": "q93",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Boyut Kuralı",
    "source": "diziler.pdf s. 4",
    "question": "Ders notlarına göre dizi tanımlanırken köşeli parantez içindeki eleman sayısı için hangisi doğrudur?",
    "options": [
      "İlk değer verilmese bile köşeli parantez içi tamamen boş bırakılabilir.",
      "Sabit tamsayı veya `#define` ile tanımlanmış sembolik sabit olmalıdır.",
      "Dizi boyutunu belirtmek için köşeli parantez yerine normal parantez kullanılır.",
      "Ondalıklı sabit (`float`) ya da tek karakter (`char`) olarak yazılabilir.",
      "Çalışma zamanında `scanf` ile okunan sıradan bir değişken olmalıdır."
    ],
    "answer": "B",
    "explanation": "`diziler.pdf` s. 4: Eleman sayısı standart ders kuralına göre sabit tamsayı veya `#define N 20` gibi sembolik sabittir; değişken olamaz."
  },
  {
    "id": "q94",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi İndis Aralığı",
    "source": "diziler.pdf s. 6–8",
    "question": "`int notlar[15];` şeklinde tanımlanan bir dizinin ilk ve son elemanlarının indisleri sırasıyla nelerdir?",
    "options": [
      "1 ve 14",
      "0 ve 16",
      "0 ve 15",
      "0 ve 14",
      "1 ve 15"
    ],
    "answer": "D",
    "explanation": "C'de dizi indisleri her zaman `0`'dan başlar ve en büyük geçerli indis `eleman_sayisi - 1` yani `14` olur."
  },
  {
    "id": "q95",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Bellek Boyutu",
    "source": "diziler.pdf s. 5",
    "question": "`int` türünün 4 bayt yer kapladığı bir sistemde `int a[8];` dizisi bellekte toplam kaç bayt alan kaplar?",
    "options": [
      "16 bayt",
      "8 bayt",
      "28 bayt",
      "64 bayt",
      "32 bayt"
    ],
    "answer": "E",
    "explanation": "Bellekte ardışık 8 adet `int` tutulur: `8 * 4 = 32` bayt. (Ders slaytındaki eski DOS sisteminde `int = 2 bayt` olduğu için 8 eleman 16 bayt olurdu.)"
  },
  {
    "id": "q96",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Bellek Boyutu (Slayt DOS Örneği)",
    "source": "diziler.pdf s. 5",
    "question": "Ders slaytında `int` türünün 2 bayt kabul edildiği DOS örneğinde `int a[6];` dizisi bellekte kaç bayt yer kaplar?",
    "options": [
      "12 bayt",
      "10 bayt",
      "6 bayt",
      "18 bayt",
      "24 bayt"
    ],
    "answer": "A",
    "explanation": "`diziler.pdf` s. 5'teki şemada `int = 2 bayt` alınmış ve 6 elemanlı `int a[6]` için `6 * 2 = 12 bayt` gösterilmiştir."
  },
  {
    "id": "q97",
    "scope": "final",
    "category": "diziler",
    "topic": "a[i] + 1 ile a[i + 1] Farkı",
    "source": "diziler.pdf s. 9",
    "question": "`int a[5] = {10, 25, 40, 55, 70};` ve `int i = 1;` iken `printf(\"%d %d\", a[i] + 1, a[i + 1]);` çıktısı nedir?",
    "options": [
      "11 25",
      "40 26",
      "26 26",
      "40 40",
      "26 40"
    ],
    "answer": "E",
    "explanation": "`a[1] + 1` ifadesi 1. indisin değerine (`25`) 1 ekler -> `26`. `a[1 + 1]` yani `a[2]` ise 2. indisteki elemanı okur -> `40`."
  },
  {
    "id": "q98",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi İlk Değer Atama — Eksik Eleman",
    "source": "diziler.pdf s. 12–13",
    "question": "`int a[5] = {4, 5};` biçiminde tanımlanan dizinin elemanları sırasıyla nelerdir?",
    "options": [
      "4, 5, 0, 0, 0",
      "Derleme hatası verir",
      "0, 0, 0, 4, 5",
      "4, 5, çöp, çöp, çöp",
      "4, 5, 5, 5, 5"
    ],
    "answer": "A",
    "explanation": "İlk değer listesinde dizi boyutundan daha az eleman yazılırsa kalan tüm elemanlara otomatik olarak `0` atanır (`diziler.pdf` s. 12)."
  },
  {
    "id": "q99",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi İlk Değer Atama — Fazla Eleman",
    "source": "diziler.pdf s. 12",
    "question": "`int a[3] = {4, 5, 3, 1, 8};` biçiminde boyuttan fazla ilk değer verilirse ne olur?",
    "options": [
      "Eleman sayısı aşıldığı için yazım/derleme hatası oluşur.",
      "Tüm elemanlar sıfırlanarak 3 elemanlı boş dizi oluşturulur.",
      "Dizi boyutu derleyici tarafından otomatik olarak 5'e genişletilir.",
      "İlk 3 eleman saklanır, sondaki 1 ve 8 sessizce yok sayılır.",
      "Sondaki 3 eleman saklanır, baştaki 4 ve 5 atılır."
    ],
    "answer": "A",
    "explanation": "`diziler.pdf` s. 12: Bildirilen eleman sayısından fazla ilk değer yazılması derleme (yazım) hatasına yol açar."
  },
  {
    "id": "q100",
    "scope": "final",
    "category": "diziler",
    "topic": "Tüm Elemanları Sıfırlama",
    "source": "diziler.pdf s. 12–13",
    "question": "Yerel bir 10 elemanlı `int sayilar[10]` dizisinin tüm elemanlarını tanımlama anında sıfırlamanın en kısa geçerli yolu hangisidir?",
    "options": [
      "int sayilar[10] = 0;",
      "int sayilar[] = {0};",
      "int sayilar[10] = {};",
      "int sayilar[10];",
      "int sayilar[10] = {0};"
    ],
    "answer": "E",
    "explanation": "`int sayilar[10] = {0};` ilk elemanı `0` yapar, eksik kalan diğer 9 eleman da C kuralı gereği otomatik `0` olur. `int sayilar[] = {0};` yalnızca 1 elemanlı dizi açar."
  },
  {
    "id": "q101",
    "scope": "final",
    "category": "diziler",
    "topic": "İlk Değer Verilmeden Yerel Dizi",
    "source": "diziler.pdf s. 13",
    "question": "`main()` içinde `int a[5];` şeklinde ilk değer atanmadan tanımlanan dizinin elemanlarında ne bulunur?",
    "options": [
      "Tüm elemanlarda otomatik olarak `-1` değeri",
      "Bellekte önceden kalmış rastgele (çöp) değerler",
      "Tüm elemanlarda otomatik olarak `0` değeri",
      "İndis numaralarına eşit `0, 1, 2, 3, 4` değerleri",
      "Boşluk karakteri olan `' '` ASCII kodları"
    ],
    "answer": "B",
    "explanation": "Yerel dizilere hiç ilk değer verilmezse bellekteki eski rastgele (çöp) veriler yer alır (`diziler.pdf` s. 13)."
  },
  {
    "id": "q102",
    "scope": "final",
    "category": "diziler",
    "topic": "Boyut Yazmadan İlk Değer Atama",
    "source": "diziler.pdf s. 13",
    "question": "`int a[] = {4, 5, 3, 9};` tanımı hakkında hangisi doğrudur?",
    "options": [
      "Dizi 1 elemanlı oluşur ve yalnızca ilk değer olan `4` saklanır.",
      "Boyut belirtilmediği için her durumda derleme hatası verir.",
      "Geçerlidir; dizi 4 elemanlı oluşur ve son elemanı `a[3]` olur.",
      "Geçerlidir ancak `a[4]` elemanı otomatik olarak `0` eklenerek 5 eleman olur.",
      "Yalnızca `char` dizilerinde geçerlidir, `int` dizisinde çalışmaz."
    ],
    "answer": "C",
    "explanation": "İlk değer listesi verilirse boyut boş bırakılabilir; derleyici listedeki eleman sayısını (4) boyut olarak belirler (`a[0]..a[3]`)."
  },
  {
    "id": "q103",
    "scope": "final",
    "category": "diziler",
    "topic": "Diziyi Tersten Yazdırma",
    "source": "diziler.pdf s. 14–15",
    "question": "5 elemanlı `n` dizisini son elemandan ilk elemana doğru yazdırmak için doğru `for` başlığı hangisidir?",
    "options": [
      "for (i = 4; i >= 0; i--)",
      "for (i = 5; i >= 1; i--)",
      "for (i = 0; i <= 4; i--)",
      "for (i = 5; i >= 0; i--)",
      "for (i = 4; i > 0; i--)"
    ],
    "answer": "A",
    "explanation": "5 elemanlı dizide indisler `4, 3, 2, 1, 0` şeklindedir. `i = 5` taşma yapar, `i > 0` ise `n[0]` elemanını atlar (`diziler.pdf` s. 15)."
  },
  {
    "id": "q104",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Elemanlarını Güncelleme",
    "source": "diziler.pdf s. 8–10",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazdırılır?",
    "options": [
      "4",
      "8",
      "6",
      "10",
      "12"
    ],
    "answer": "B",
    "explanation": "`d[0] = 2`, `d[4] = 10` -> `d[2] = 12`. `d[1] = 4` olduğundan `d[2] - d[1] = 12 - 4 = 8`.",
    "code": "int d[5] = {2, 4, 6, 8, 10};\nd[2] = d[0] + d[4];\nprintf(\"%d\", d[2] - d[1]);"
  },
  {
    "id": "q105",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Toplam ve Ortalama",
    "source": "diziler.pdf s. 16–18",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "3",
      "4",
      "2",
      "25",
      "1"
    ],
    "answer": "C",
    "explanation": "Toplam `100`, ortalama `25.0`. Ortalamadan büyük elemanlar `30` ve `40` olmak üzere `2` tanedir.",
    "code": "int n[4] = {10, 20, 30, 40};\nint i, sayac = 0;\ndouble top = 0, ort;\nfor (i = 0; i < 4; i++) top += n[i];\nort = top / 4;\nfor (i = 0; i < 4; i++) if (n[i] > ort) sayac++;\nprintf(\"%d\", sayac);"
  },
  {
    "id": "q106",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizide En Büyük Eleman",
    "source": "diziler.pdf s. 14–18",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi iki değer yazılır?",
    "options": [
      "29 4",
      "14 0",
      "29 3",
      "18 3",
      "29 2"
    ],
    "answer": "E",
    "explanation": "`i=2`'de `29 > 14` ile `enb=29, yer=2` olur. `i=4`'te `29 > 29` yanlış olduğu için `yer` değişmez: `29 2`.",
    "code": "int a[5] = {14, 7, 29, 18, 29};\nint i, enb = a[0], yer = 0;\nfor (i = 1; i < 5; i++) {\n    if (a[i] > enb) {\n        enb = a[i];\n        yer = i;\n    }\n}\nprintf(\"%d %d\", enb, yer);"
  },
  {
    "id": "q107",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Elemanı Okuma (scanf)",
    "source": "diziler.pdf s. 15",
    "question": "`int n[5];` dizisinin `i.` elemanına kullanıcıdan tamsayı okumak için doğru `scanf` çağrısı hangisidir?",
    "options": [
      "scanf(\"%d\", &n[i]);",
      "scanf(\"%d\", &n);",
      "scanf(\"%d\", n[i]);",
      "scanf(\"%d\", n(i));",
      "scanf(\"&d\", %n[i]);"
    ],
    "answer": "A",
    "explanation": "Dizinin tek bir elemanının bellek adresi `&n[i]` ile verilir (`diziler.pdf` s. 15)."
  },
  {
    "id": "q108",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi İçi İndis Olarak Eleman",
    "source": "diziler.pdf s. 7–9",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "0",
      "4",
      "3",
      "2",
      "1"
    ],
    "answer": "D",
    "explanation": "Önce `a[0]` okunur -> `3`. Ardından `a[3]` okunur -> `2`.",
    "code": "int a[5] = {3, 1, 4, 2, 0};\nprintf(\"%d\", a[a[0]]);"
  },
  {
    "id": "q109",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Döngüsü İleri İzleme",
    "source": "diziler.pdf s. 14",
    "question": "Aşağıdaki kodun çıktısı nedir?",
    "options": [
      "9",
      "14",
      "5",
      "15",
      "10"
    ],
    "answer": "D",
    "explanation": "Kümülatif toplam oluşur: `a[1]=3`, `a[2]=6`, `a[3]=10`, `a[4]=15`.",
    "code": "int a[5] = {1, 2, 3, 4, 5}, i;\nfor (i = 1; i < 5; i++) {\n    a[i] = a[i] + a[i - 1];\n}\nprintf(\"%d\", a[4]);"
  },
  {
    "id": "q110",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi İndis Çiftleri",
    "source": "diziler.pdf s. 8–10",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "45",
      "50",
      "60",
      "105",
      "35"
    ],
    "answer": "A",
    "explanation": "Çift indisli elemanlar toplanır: `a[0] + a[2] + a[4] = 5 + 15 + 25 = 45`.",
    "code": "int a[6] = {5, 10, 15, 20, 25, 30};\nint i, top = 0;\nfor (i = 0; i < 6; i += 2) top += a[i];\nprintf(\"%d\", top);"
  },
  {
    "id": "q111",
    "scope": "final",
    "category": "diziler",
    "topic": "a[i] vs a[i+1] Döngüde",
    "source": "diziler.pdf s. 9",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "17",
      "20",
      "23",
      "14",
      "12"
    ],
    "answer": "A",
    "explanation": "Ardışık farklar: `(7-3) + (12-7) + (20-12) = 4 + 5 + 8 = 17` (`a[3] - a[0]`).",
    "code": "int a[4] = {3, 7, 12, 20}, i, top = 0;\nfor (i = 0; i < 3; i++) {\n    top += a[i + 1] - a[i];\n}\nprintf(\"%d\", top);"
  },
  {
    "id": "q112",
    "scope": "final",
    "category": "diziler",
    "topic": "Çok Boyutlu Dizi Sınırı",
    "source": "diziler.pdf s. 20–21",
    "question": "Ders notlarına göre C programlama dili en az kaç boyuta kadar çok boyutlu dizi kullanımını destekler?",
    "options": [
      "12",
      "8",
      "3",
      "16",
      "2"
    ],
    "answer": "A",
    "explanation": "`diziler.pdf` s. 20: C dilinde en sık 2 boyutlu diziler kullanılsa da standart en az **12 boyuta** kadar destek sunar."
  },
  {
    "id": "q113",
    "scope": "final",
    "category": "diziler",
    "topic": "Çok Boyutlu Dizi Bellekte Yerleşimi",
    "source": "diziler.pdf s. 19–22",
    "question": "`int a[3][4];` şeklinde tanımlanan 2 boyutlu diziyle ilgili hangisi doğrudur?",
    "options": [
      "Satır indisleri 1–3, sütun indisleri 1–4 arasında 12 eleman taşır.",
      "4 satır ve 3 sütundan oluşur; her satır bellekte rastgele yere dağılır.",
      "İlk boyut sütun sayısını, ikinci boyut ise satır sayısını belirtir.",
      "Toplam 7 elemandan oluşur ve yalnızca kare matrislerde kullanılabilir.",
      "3 satır ve 4 sütundan oluşan 12 elemanlıdır; elemanlar bellekte ardışıktır."
    ],
    "answer": "E",
    "explanation": "`a[satir][sutun]` düzeninde `3 * 4 = 12` eleman vardır; satır indisleri `0..2`, sütun indisleri `0..3`'tür ve tüm elemanlar bellekte ardışık durur."
  },
  {
    "id": "q114",
    "scope": "final",
    "category": "diziler",
    "topic": "3x3 Matris Orta Elemanı",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "3 satır ve 3 sütundan oluşan `A` matrisinin tam ortasındaki (2. satır, 2. sütun) elemana C dilinde nasıl erişilir?",
    "options": [
      "A[2][2]",
      "A(1,1)",
      "A(2,2)",
      "A[1][1]",
      "A[2,2]"
    ],
    "answer": "D",
    "explanation": "Satır ve sütun indisleri `0`'dan başladığı için 3x3 matrisin indisleri `0, 1, 2`'dir; tam orta eleman `A[1][1]` olur.",
    "cikmis": true
  },
  {
    "id": "q115",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Dizi Eleman Okuma",
    "source": "diziler.pdf s. 23–24",
    "question": "Ders notundaki aşağıdaki 2 boyutlu dizide `a[2][1]` elemanının değeri kaçtır?",
    "options": [
      "9",
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": "A",
    "explanation": "2. satır indisi 3. satırdır (`{1, 9, 7, 2}`); 1. sütun indisi ise o satırın 2. elemanı olan `9`'dur.",
    "code": "int a[3][4] = {\n    {4, 5, 3, 1},\n    {0, 4, 3, 1},\n    {1, 9, 7, 2}\n};"
  },
  {
    "id": "q116",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Dizi Eksik İlk Değer",
    "source": "diziler.pdf s. 23–24",
    "question": "Aşağıdaki 2 boyutlu dizi tanımında `m[0][2] + m[1][1]` ifadesinin değeri kaçtır?",
    "options": [
      "9",
      "12",
      "Derleme hatası",
      "4",
      "0"
    ],
    "answer": "E",
    "explanation": "Eksik bırakılan tüm hücreler otomatik `0` olur: `m[0] = {5, 8, 0}`, `m[1] = {4, 0, 0}`. Böylece `m[0][2] + m[1][1] = 0 + 0 = 0`.",
    "code": "int m[2][3] = {\n    {5, 8},\n    {4}\n};"
  },
  {
    "id": "q117",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Matris Köşegen Toplamı",
    "source": "diziler.pdf s. 24–26",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "20",
      "15",
      "17",
      "13",
      "18"
    ],
    "answer": "C",
    "explanation": "Ana köşegen elemanları toplanır: `m[0][0] + m[1][1] + m[2][2] = 2 + 6 + 9 = 17`.",
    "code": "int m[3][3] = {\n    {2, 1, 5},\n    {4, 6, 3},\n    {7, 8, 9}\n};\nint i, top = 0;\nfor (i = 0; i < 3; i++) top += m[i][i];\nprintf(\"%d\", top);"
  },
  {
    "id": "q118",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Matris Satır Toplamı",
    "source": "diziler.pdf s. 25–28",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "11",
      "14",
      "9",
      "21",
      "7"
    ],
    "answer": "B",
    "explanation": "Satır indeksi `1` sabit tutulup tüm sütunlar (`j=0,1,2`) toplanır: `3 + 5 + 6 = 14`.",
    "code": "int a[2][3] = {{1, 4, 2}, {3, 5, 6}};\nint j, s = 0;\nfor (j = 0; j < 3; j++) s += a[1][j];\nprintf(\"%d\", s);"
  },
  {
    "id": "q119",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Matris Sütun Toplamı",
    "source": "diziler.pdf s. 27–28",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "12",
      "7",
      "9",
      "5",
      "21"
    ],
    "answer": "C",
    "explanation": "Sütun indeksi `1` sabit tutulup tüm satırlar (`i=0,1,2`) toplanır: `5 + 1 + 3 = 9`.",
    "code": "int a[3][2] = {{2, 5}, {4, 1}, {6, 3}};\nint i, s = 0;\nfor (i = 0; i < 3; i++) s += a[i][1];\nprintf(\"%d\", s);"
  },
  {
    "id": "q120",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Matris Eleman Sayısı ve Sınır",
    "source": "diziler.pdf s. 21–22",
    "question": "`int tablo[4][6];` matrisinin sağ alt köşesindeki son elemanın indisi hangisidir?",
    "options": [
      "tablo[5][3]",
      "tablo[4][5]",
      "tablo[4][6]",
      "tablo[3][5]",
      "tablo[3][6]"
    ],
    "answer": "D",
    "explanation": "4 satır (`0..3`) ve 6 sütun (`0..5`) olduğu için son eleman `tablo[3][5]` konumundadır (`diziler.pdf` s. 27–28)."
  },
  {
    "id": "q121",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Dizi Sözdizimi",
    "source": "diziler.pdf s. 21–24",
    "question": "Aşağıdaki 2 boyutlu dizi tanımlamalarından hangisi C dilinde geçerlidir?",
    "options": [
      "int m[2][3] = {{1, 2, 3}, {4, 5, 6}};",
      "int[2][3] m = {{1, 2, 3}, {4, 5, 6}};",
      "int m[2, 3] = {{1, 2, 3}, {4, 5, 6}};",
      "int m(2)(3) = {{1, 2, 3}, {4, 5, 6}};",
      "int m[2][3] = {1, 2, 3}; {4, 5, 6};"
    ],
    "answer": "A",
    "explanation": "C dilinde her boyut ayrı köşeli parantezde (`[2][3]`) yazılır ve tüm satırlar tek dış küme parantezi `{ ... };` içinde verilir."
  },
  {
    "id": "q122",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Matris İç İçe Döngü Çıktısı",
    "source": "diziler.pdf s. 25–26",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazdırılır?",
    "options": [
      "4",
      "5",
      "7",
      "6",
      "10"
    ],
    "answer": "B",
    "explanation": "`(i+j)` çift olan hücreler `(0,0)=1` ve `(1,1)=4`'tür; toplam `1 + 4 = 5`.",
    "code": "int m[2][2] = {{1, 2}, {3, 4}};\nint i, j, top = 0;\nfor (i = 0; i < 2; i++)\n    for (j = 0; j < 2; j++)\n        if ((i + j) % 2 == 0) top += m[i][j];\nprintf(\"%d\", top);"
  },
  {
    "id": "q123",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Matriste Bellek Boyutu",
    "source": "diziler.pdf s. 21–22",
    "question": "`int` türünün 4 bayt olduğu bir sistemde `int a[4][5];` dizisi bellekte toplam kaç bayt kaplar?",
    "options": [
      "40 bayt",
      "80 bayt",
      "100 bayt",
      "36 bayt",
      "20 bayt"
    ],
    "answer": "B",
    "explanation": "Toplam eleman sayısı `4 * 5 = 20`'dir. Her `int` 4 bayt olduğundan `20 * 4 = 80 bayt` yer ayrılır."
  },
  {
    "id": "q124",
    "scope": "final",
    "category": "diziler",
    "topic": "4x6 Matris Sütun Toplamları",
    "source": "diziler.pdf s. 27–28",
    "question": "Ders notundaki 4x6 matrisin her sütununu toplayan algoritmada `sutun` dizisinin doğru tanımı ve toplama satırı hangisidir?",
    "options": [
      "int sutun[24] = {0}; ve sutun[i] = sutun[j] + a[i][j];",
      "int sutun[6] = {0}; ve sutun[j] = a[i][j];",
      "int sutun[6]; ve sutun[j] = sutun[j] + a[i][j];",
      "int sutun[4] = {0}; ve sutun[i] = sutun[i] + a[i][j];",
      "int sutun[6] = {0}; ve sutun[j] = sutun[j] + a[i][j];"
    ],
    "answer": "E",
    "explanation": "6 sütun olduğu için `sutun[6]` sıfırlanarak (`{0}`) tanımlanır ve her `(i, j)` elemanı `sutun[j]` üzerine eklenir (`diziler.pdf` s. 28)."
  },
  {
    "id": "q125",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Elemanlarının Yer Değiştirmesi",
    "source": "diziler.pdf s. 14",
    "question": "Aşağıdaki kod çalıştırıldığında `a[0]` ve `a[3]` ekrana nasıl yazdırılır?",
    "options": [
      "40 10",
      "10 40",
      "30 20",
      "40 40",
      "10 10"
    ],
    "answer": "A",
    "explanation": "`gecici` ara değişkeni sayesinde `a[0]` ve `a[3]` güvenle takas edilir: `40 10`.",
    "code": "int a[4] = {10, 20, 30, 40};\nint gecici = a[0];\na[0] = a[3];\na[3] = gecici;\nprintf(\"%d %d\", a[0], a[3]);"
  },
  {
    "id": "q126",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi İndis Türü",
    "source": "diziler.pdf s. 6–8",
    "question": "Bir C dizisinin indis (subscript) ifadesiyle ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "C derleyicisi dizi sınırını aşan indisleri çalışma zamanında mutlaka engeller.",
      "İndis yalnızca sabit bir rakam olabilir, değişken kullanılamaz.",
      "Bir dizinin ilk elemanına erişmek için daima `1` indisi yazılır.",
      "İndis bir tamsayı sabiti, tamsayı değişkeni veya tamsayı ifade olabilir.",
      "İndis `float` veya `double` türünde ondalıklı sayı olabilir."
    ],
    "answer": "D",
    "explanation": "`diziler.pdf` s. 6–9: İndis daima tamsayı değer üretmelidir (`a[3]`, `a[i]`, `a[i+1]`). C dilinde sınır aşımı otomatik denetlenmez."
  },
  {
    "id": "q127",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi + Mod İşlemi",
    "source": "diziler.pdf s. 14–16",
    "question": "Aşağıdaki kodun çıktısı nedir?",
    "options": [
      "15",
      "2",
      "12",
      "20",
      "35"
    ],
    "answer": "D",
    "explanation": "Çift olan elemanlar `8` ve `12`'dir; toplamları `8 + 12 = 20` olur (`2` çift adedidir, kod ise eleman değerlerini toplar).",
    "code": "int d[5] = {3, 8, 5, 12, 7};\nint i, c = 0;\nfor (i = 0; i < 5; i++) {\n    if (d[i] % 2 == 0) c += d[i];\n}\nprintf(\"%d\", c);"
  },
  {
    "id": "q128",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizi Oluşturma Döngüsü",
    "source": "diziler.pdf s. 14",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "7",
      "20",
      "16",
      "25",
      "13"
    ],
    "answer": "D",
    "explanation": "`a[3] = 3 * 3 = 9`, `a[4] = 4 * 4 = 16`. Toplam `9 + 16 = 25` olur.",
    "code": "int a[5], i;\nfor (i = 0; i < 5; i++) {\n    a[i] = i * i;\n}\nprintf(\"%d\", a[3] + a[4]);"
  },
  {
    "id": "q129",
    "scope": "final",
    "category": "diziler",
    "topic": "2B Matriste Ters Köşegen",
    "source": "diziler.pdf s. 24–26",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "14",
      "12",
      "18",
      "15",
      "10"
    ],
    "answer": "D",
    "explanation": "`i=0 -> m[0][2]=3`, `i=1 -> m[1][1]=5`, `i=2 -> m[2][0]=7`. Toplam `3 + 5 + 7 = 15`.",
    "code": "int m[3][3] = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\nint i, s = 0;\nfor (i = 0; i < 3; i++) s += m[i][2 - i];\nprintf(\"%d\", s);"
  },
  {
    "id": "q130",
    "scope": "final",
    "category": "diziler",
    "topic": "Dizide Sembolik Sabit Boyut",
    "source": "diziler.pdf s. 4, 16",
    "question": "Aşağıdaki C kod parçası çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "8",
      "14",
      "Derleme hatası",
      "16",
      "0"
    ],
    "answer": "A",
    "explanation": "`BOYUT` sembolik sabiti `4`'tür. İlk iki eleman `2, 6`, kalan `v[2]` ve `v[3]` otomatik `0` olur: `2 + 6 + 0 + 0 = 8`.",
    "code": "#define BOYUT 4\nint main() {\n    int v[BOYUT] = {2, 6};\n    printf(\"%d\", v[0] + v[1] + v[2] + v[3]);\n    return 0;\n}"
  },
  {
    "id": "q131",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Önişlemci Direktifleri",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "C dilinde önişlemci direktifleri (`#include`, `#define` vb.) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Sonlarına klasik C deyimlerindeki gibi noktalı virgül konulmaz.",
      "Program derlendikten sonra, C önişlemcisi tarafından işletilir.",
      "Standart giriş-çıkış işlevleri için `<stdio.h>` dosyasını koda ekler.",
      "Diyez (`#`) karakteri ile başlayarak önişlemciye özel yönergeler verir.",
      "Kaynak kod derleyiciye girmeden hemen önce işlenerek hazırlanır."
    ],
    "answer": "B",
    "explanation": "Önişlemci direktifleri program derlendikten sonra değil, **derlenmeden önce** C önişlemcisi tarafından işlenir.",
    "cikmis": true
  },
  {
    "id": "q132",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Değişken Adlandırma Kuralları",
    "source": "AGPDers5",
    "question": "Aşağıdaki değişken adlarından hangisi C dilinde geçerli bir tanımlayıcıdır?",
    "options": [
      "not-ortalamasi",
      "2_not_ortalamasi",
      "float",
      "not ortalamasi",
      "_not_ortalamasi2"
    ],
    "answer": "E",
    "explanation": "Değişken adı rakamla başlayamaz, boşluk veya `-` içeremez ve `float` gibi ayrılmış sözcük olamaz; alt çizgi (`_`) ile başlayabilir."
  },
  {
    "id": "q133",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Büyük/Küçük Harf Duyarlılığı",
    "source": "AGPDers5",
    "question": "Aşağıdaki C kod parçası çalıştırıldığında ekrana hangi çıktı yazılır?",
    "options": [
      "Derleme hatası verir",
      "10 25",
      "35 25",
      "25 25",
      "10 10"
    ],
    "answer": "B",
    "explanation": "C dili büyük/küçük harfe duyarlıdır (case-sensitive); `Sayi` ile `sayi` tamamen farklı iki değişkendir.",
    "code": "int Sayi = 10, sayi = 25;\nprintf(\"%d %d\", Sayi, sayi);"
  },
  {
    "id": "q134",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Temel Veri Tipleri ve Biçimler",
    "source": "AGPDers5",
    "question": "`char`, `int`, `float` ve `double` değişkenleri `printf` içinde sırasıyla hangi biçim belirleyicileriyle yazdırılır?",
    "options": [
      "%ch, %i, %fl, %db",
      "%s, %d, %f, %ld",
      "%d, %c, %lf, %f",
      "%c, %f, %d, %lf",
      "%c, %d, %f, %lf"
    ],
    "answer": "E",
    "explanation": "`char` için `%c`, `int` için `%d`, `float` için `%f`, `double` için `%lf` (veya `printf`'te `%f`) kullanılır."
  },
  {
    "id": "q135",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "printf Biçimlendirme (%.2f)",
    "source": "AGPDers5",
    "question": "`float pi = 3.14159f;` tanımlı iken `printf(\"%.2f\", pi);` komutu ekrana ne yazar?",
    "options": [
      "3.14",
      "3.1",
      "3.14159",
      "3.15",
      "03.14"
    ],
    "answer": "A",
    "explanation": "`%.2f` ondalıklı sayıyı virgülden sonra 2 basamağa yuvarlayarak yazdırır: `3.14`."
  },
  {
    "id": "q136",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Kaçış Karakterleri (Escape)",
    "source": "AGPDers5",
    "question": "Ekrana tam olarak `C:\\Yeni` metnini yazdırmak için `printf` içine hangisi yazılmalıdır?",
    "options": [
      "printf(\"C:\\nYeni\");",
      "printf(\"C:\\tYeni\");",
      "printf(\"C:/Yeni\");",
      "printf(\"C:\\\\Yeni\");",
      "printf(\"C:\\Yeni\");"
    ],
    "answer": "D",
    "explanation": "Ters eğik çizgi (`\\`) kaçış başlatıcısı olduğundan ekranda tek `\\` göstermek için çift `\\\\` yazılır."
  },
  {
    "id": "q137",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Karakter ve ASCII Kodu",
    "source": "AGPDers5",
    "question": "`'A'` karakterinin ASCII kodu `65` olduğuna göre `printf(\"%c %d\", 'A' + 2, 'A' + 2);` çıktısı nedir?",
    "options": [
      "C 67",
      "67 C",
      "C 65",
      "B 66",
      "A2 67"
    ],
    "answer": "A",
    "explanation": "`'A' + 2 = 67` olur; `%c` bunu `'C'` karakteri olarak, `%d` ise `67` sayısı olarak basar."
  },
  {
    "id": "q138",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "scanf Doğru Kullanımı",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Klavyeden bir `int sayi` değişkenine değer okumak için doğru `scanf` kullanımı aşağıdakilerden hangisidir?",
    "options": [
      "scanf('%d', &sayi);",
      "scanf(\"%d\", sayi);",
      "scanf(\"&d\", %sayi);",
      "scanf(\"%d\\n\", sayi);",
      "scanf(\"%d\", &sayi);"
    ],
    "answer": "E",
    "explanation": "Biçim dizgesi çift tırnak (`\"%d\"`) içinde yazılır ve değişkenin önüne adres operatörü `&` konur.",
    "cikmis": true
  },
  {
    "id": "q139",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "scanf ve & Operatörü",
    "source": "AGPDers5",
    "question": "`scanf(\"%d\", &yas);` çağrısında `yas` değişkeninin önüne `&` konulmasının nedeni hangisidir?",
    "options": [
      "Ondalıklı girilen sayıları otomatik olarak en yakın tamsayıya yuvarlamak",
      "`scanf` fonksiyonuna değişkenin değerini değil bellekteki adresini iletmek",
      "`yas` değişkenini yerel kapsamdan çıkarıp global değişkene çevirmek",
      "Girilen sayının mutlaka pozitif tamsayı olmasını zorunlu kılmak",
      "Kullanıcıdan okunan değeri ekrana aynı anda geri yazdırmak"
    ],
    "answer": "B",
    "explanation": "`&` adres operatörüdür; `scanf` okuduğu veriyi doğrudan o bellek hücresine yazabilmek için değişkenin adresini ister."
  },
  {
    "id": "q140",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Mod (%) Operatörü",
    "source": "AGPDers5",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "3.8 4",
      "4 3",
      "3 5",
      "3 4",
      "4 1"
    ],
    "answer": "D",
    "explanation": "Tamsayı bölmesi `19 / 5 = 3`, kalan (mod) işlemi `19 % 5 = 4` sonucunu üretir.",
    "code": "int x = 19, y = 5;\nprintf(\"%d %d\", x / y, x % y);"
  },
  {
    "id": "q141",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Mod (%) Operatörü Kısıtı",
    "source": "AGPDers5",
    "question": "C dilinde mod (`%`) operatörüyle ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Bölme sonucunda kalanı değil her zaman tam bölümü döndürür.",
      "Toplama ve çıkarma operatörlerinden daha düşük önceliğe sahiptir.",
      "Yalnızca tamsayı (`int`, `char`, `long` vb.) türleriyle kullanılabilir.",
      "İki sayının yüzdesini hesaplamak için `x % 100` biçiminde kullanılır.",
      "`float` ve `double` türlerinde de doğrudan kalan hesaplar."
    ],
    "answer": "C",
    "explanation": "`%` operatörü C'de yalnızca tamsayı türlerinde tanımlıdır; `float` veya `double` ile kullanılırsa derleme hatası verir."
  },
  {
    "id": "q142",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "İşlem Önceliği",
    "source": "AGPDers5",
    "question": "Aşağıdaki aritmetik ifadenin C dilindeki sonucu kaçtır?",
    "options": [
      "7",
      "15",
      "4",
      "13",
      "11"
    ],
    "answer": "D",
    "explanation": "`/` `*` `%` soldan sağa aynı önceliktedir: `18 / 3 = 6`, `6 * 2 = 12`, `5 % 2 = 1`. Sonra `2 + 12 - 1 = 13`.",
    "code": "int r = 2 + 18 / 3 * 2 - 5 % 2;\nprintf(\"%d\", r);"
  },
  {
    "id": "q143",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "İşlem Önceliği ve Parantez",
    "source": "AGPDers5",
    "question": "Aşağıdaki kodun çıktısı nedir?",
    "options": [
      "2",
      "12",
      "13",
      "11",
      "15"
    ],
    "answer": "C",
    "explanation": "Önce parantez `(10+6)=16`, ardından soldan sağa `16 / 4 = 4`, `4 * 3 = 12`, en son `12 + 1 = 13`.",
    "code": "int s = (10 + 6) / 4 * 3 + 1;\nprintf(\"%d\", s);"
  },
  {
    "id": "q144",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Karşılaştırma vs Atama Operatörü",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Aşağıdakilerden hangisi C dilinde bir karşılaştırma (ilişkisel) operatörü değildir?",
    "options": [
      "=",
      "!=",
      ">",
      "<=",
      ">="
    ],
    "answer": "A",
    "explanation": "Tek eşittir (`=`) **atama** operatörüdür. Eşitlik karşılaştırması çift eşittir (`==`) ile yapılır.",
    "cikmis": true
  },
  {
    "id": "q145",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Mantıksal İfade Değerleri",
    "source": "AGPDers5",
    "question": "Aşağıdaki C kod parçası ekrana hangi iki sayıyı yazdırır?",
    "options": [
      "0 1",
      "1 1",
      "0 0",
      "1 0",
      "5 8"
    ],
    "answer": "D",
    "explanation": "C'de doğru `1`, yanlış `0` değerini üretir. İlk ifade `1 && 1 = 1`, ikinci ifade `0 || !1 = 0` olur.",
    "code": "int a = 5, b = 8;\nprintf(\"%d %d\", (a < b && b == 8), (a > b || !(b == 8)));"
  },
  {
    "id": "q146",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Kısa Devre (Short-Circuit) Değerlendirme",
    "source": "AGPDers5",
    "question": "Aşağıdaki kod çalıştırıldığında `y` ekrana kaç olarak yazdırılır?",
    "options": [
      "15",
      "6",
      "5",
      "16",
      "0"
    ],
    "answer": "C",
    "explanation": "`&&` operatöründe sol taraf (`x != 0`) yanlış çıktığı anda sağ taraf (`++y > 5`) hiç çalıştırılmaz; `y` 5 olarak kalır.",
    "code": "int x = 0, y = 5;\nif (x != 0 && ++y > 5) {\n    y += 10;\n}\nprintf(\"%d\", y);"
  },
  {
    "id": "q147",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Yorum Satırları",
    "source": "AGPDers5",
    "question": "C dilinde çok satırlı açıklama (yorum) bloğu hangi işaret çifti arasına yazılır?",
    "options": [
      "<!-- ... -->",
      "# ... #",
      "\\\\ ... \\\\",
      "/* ... */",
      "// ... //"
    ],
    "answer": "D",
    "explanation": "Tek satır yorum `//`, çok satırlı yorum ise `/* ... */` ile yazılır; derleyici yorumları yok sayar."
  },
  {
    "id": "q148",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Aralık Kontrolü Tuzağı",
    "source": "AGPDers5–6",
    "question": "`x` sayısının `10` ile `20` arasında (uçlar dâhil) olduğunu sınayan doğru C koşulu hangisidir?",
    "options": [
      "10 <= x <= 20",
      "x >= 10 || x <= 20",
      "x >= 10 && x <= 20",
      "x == 10 && x == 20",
      "x > 10 && x < 20"
    ],
    "answer": "C",
    "explanation": "C'de `10 <= x <= 20` zinciri `(10 <= x) <= 20` olarak değerlendirilip `0` veya `1 <= 20` yüzünden her zaman doğru çıkar; doğru yazım `x >= 10 && x <= 20`'dir."
  },
  {
    "id": "q149",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "sizeof Operatörü",
    "source": "AGPDers5",
    "question": "C dilinde bir veri tipinin veya değişkenin bellekte kaç bayt yer kapladığını bulan operatör hangisidir?",
    "options": [
      "typeof",
      "count",
      "sizeof",
      "bytes",
      "length"
    ],
    "answer": "C",
    "explanation": "`sizeof(int)`, `sizeof(double)` veya `sizeof(dizi)` ifadesi ilgili türün/nesnenin bellekteki bayt boyutunu verir."
  },
  {
    "id": "q150",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Değişken Başlatma",
    "source": "AGPDers5",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi değer yazılır?",
    "options": [
      "3 7",
      "4 3",
      "7 4",
      "3 4",
      "4 4"
    ],
    "answer": "D",
    "explanation": "Ara değişken kullanmadan takas algoritmasıdır: `a=7`, sonra `b=7-3=4`, sonra `a=7-4=3`. Çıktı: `3 4`.",
    "code": "int a = 4, b = 3;\na = a + b;\nb = a - b;\na = a - b;\nprintf(\"%d %d\", a, b);"
  },
  {
    "id": "q151",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Kütüphane Dosyaları",
    "source": "AGPDers5",
    "question": "`printf` ve `scanf` standart giriş-çıkış fonksiyonlarını kullanabilmek için programa hangi başlık dosyası eklenir?",
    "options": [
      "#include <stdlib.h>",
      "#include <string.h>",
      "#include <math.h>",
      "#include <ctype.h>",
      "#include <stdio.h>"
    ],
    "answer": "E",
    "explanation": "Standard Input/Output (`stdio.h`) başlık dosyası `printf` ve `scanf` bildirimlerini içerir."
  },
  {
    "id": "q152",
    "scope": "quiz",
    "category": "c_temelleri",
    "topic": "Mantıksal Değil (!) Operatörü",
    "source": "AGPDers5",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "0 -7",
      "1 0",
      "1 7",
      "-1 0",
      "0 1"
    ],
    "answer": "B",
    "explanation": "C'de `0` yanlış, sıfırdan farklı her sayı doğru kabul edilir. `!0` değeri `1`, `!7` değeri `0` olur.",
    "code": "int a = 0, b = 7;\nprintf(\"%d %d\", !a, !b);"
  },
  {
    "id": "q153",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "if-else if Zinciri",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi harf yazılır?",
    "options": [
      "B",
      "C",
      "A",
      "BC",
      "F"
    ],
    "answer": "A",
    "explanation": "`else if` zincirinde yalnızca doğru olan ilk dal (`n >= 60`) çalışır; alttaki `n >= 50` dalına geçilmez.",
    "code": "int n = 65;\nif (n >= 80) printf(\"A\");\nelse if (n >= 60) printf(\"B\");\nelse if (n >= 50) printf(\"C\");\nelse printf(\"F\");"
  },
  {
    "id": "q154",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "double ile if-else İzleme",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Aşağıdaki C kod parçası çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "C cok eglenceli!",
      "Hiçbiri",
      "24.5",
      "C'ye bayiliyorum.",
      "24"
    ],
    "answer": "A",
    "explanation": "`24.5 > 24` koşulu doğru olduğu için `if` dalı çalışır. (Geçmiş sınav fotoğrafında `\\n` yerine `/n` dizgi hatası yer alsa da amaçlanan yanıt ilk `printf` metnidir.)",
    "code": "double x = 24.5;\nif (x > 24)\n    printf(\"C cok eglenceli!\\n\");\nelse\n    printf(\"C'ye bayiliyorum.\\n\");",
    "cikmis": true
  },
  {
    "id": "q155",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Bağımsız if vs else if",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "123",
      "2",
      "1",
      "12",
      "13"
    ],
    "answer": "D",
    "explanation": "İlk iki `if` bağımsızdır: `12 > 5` doğru (`1`), `12 > 10` doğru (`2`). `else` yalnızca ikinci `if`'e bağlı olduğu için çalışmaz.",
    "code": "int x = 12;\nif (x > 5) printf(\"1\");\nif (x > 10) printf(\"2\");\nelse printf(\"3\");"
  },
  {
    "id": "q156",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "if İçinde Atama (=) Tuzağı",
    "source": "AGPDers6",
    "question": "Aşağıdaki C kodunun çıktısı nedir?",
    "options": [
      "Derleme hatası",
      "Hayir 5",
      "Evet 0",
      "Hayir 0",
      "Evet 5"
    ],
    "answer": "E",
    "explanation": "`if (x = 5)` eşitlik sınamaz, `x`'e `5` atar. Atama sonucu `5` (sıfırdan farklı = doğru) olduğu için `Evet 5` basılır.",
    "code": "int x = 0;\nif (x = 5)\n    printf(\"Evet %d\", x);\nelse\n    printf(\"Hayir %d\", x);"
  },
  {
    "id": "q157",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "if Sonunda Noktalı Virgül Tuzağı",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "3",
      "Derleme hatası",
      "10",
      "Hiçbir şey yazmaz",
      "Calisti"
    ],
    "answer": "E",
    "explanation": "`if (a > 10);` sonundaki noktalı virgül `if`'in gövdesini boş bitirir; alttaki `printf` artık `if`'ten bağımsızdır ve her zaman çalışır.",
    "code": "int a = 3;\nif (a > 10);\n    printf(\"Calisti\");"
  },
  {
    "id": "q158",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Süslü Parantezsiz if Bloğu",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi çıktı yazılır?",
    "options": [
      "B",
      "A",
      "BA",
      "Hiçbir şey yazmaz",
      "AB"
    ],
    "answer": "A",
    "explanation": "Süslü parantez `{ }` olmadığında `if` yalnızca kendisinden hemen sonraki ilk deyimi (`printf(\"A\")`) kapsar; `printf(\"B\")` koşulsuz çalışır.",
    "code": "int x = 2;\nif (x > 5)\n    printf(\"A\");\n    printf(\"B\");"
  },
  {
    "id": "q159",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Askıda Kalan else (Dangling else)",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "Derleme hatası",
      "Y",
      "Hiçbir şey yazmaz",
      "XY",
      "X"
    ],
    "answer": "B",
    "explanation": "C dilinde `else` girintiye değil, en yakın eşleşmemiş `if`'e (`if (b > 0)`) bağlanır. `a>0` doğru, `b>0` yanlış olduğu için `Y` basılır.",
    "code": "int a = 1, b = 0;\nif (a > 0)\n    if (b > 0)\n        printf(\"X\");\nelse\n    printf(\"Y\");"
  },
  {
    "id": "q160",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Tamsayı Bölmesi (1 / 4)",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Aşağıdaki `printf` ifadesinde `1 / 4` tamsayı bölmesinin sonucu kaçtır? (Geçmiş ALMS sorusu)",
    "options": [
      "0.5",
      "0.20",
      "0",
      "0.25",
      "1"
    ],
    "answer": "C",
    "explanation": "`1` ve `4` tamsayı olduğu için `1 / 4` tamsayı bölmesi sonucu `0` olur. Not: Standart C'de `int` değeri `%f` ile basmak tip uyumsuzluğu uyarısı üretir; `0.25` almak için `1.0 / 4` yazılmalıdır.",
    "code": "printf(\"%f\\n\", 1 / 4);",
    "cikmis": true
  },
  {
    "id": "q161",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Açık Tip Dönüşümü (Type Casting)",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "`int y, z;` ve `float x;` değişkenleriyle `y` sayısını ondalıklıya çevirerek bölme yapmak için hangisi doğrudur?",
    "options": [
      "x = (int)y / z;",
      "x = (float)y / z;",
      "x = (ToFloat)y / z;",
      "(float)x = y / z;",
      "x = (ToInt)y / z;"
    ],
    "answer": "B",
    "explanation": "C'de açık tip dönüşümü (cast) değişkenin önüne parantez içinde hedef tip yazılarak yapılır: `(float)y / z`.",
    "cikmis": true
  },
  {
    "id": "q162",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "(float)(a / b) Tuzağı",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi iki değer yazılır?",
    "options": [
      "3.0 3.5",
      "3.0 3.0",
      "3.5 3.0",
      "4.0 3.5",
      "3.5 3.5"
    ],
    "answer": "A",
    "explanation": "`(float)(a / b)` önce tamsayı bölmesiyle `3` bulup sonra `3.0` yapar; `(float)a / b` ise `7.0 / 2 = 3.5` üretir.",
    "code": "int a = 7, b = 2;\nfloat f1 = (float)(a / b);\nfloat f2 = (float)a / b;\nprintf(\"%.1f %.1f\", f1, f2);"
  },
  {
    "id": "q163",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Otomatik Tip Yükseltme",
    "source": "AGPDers6",
    "question": "`printf(\"%.2f\", 5.0 / 2 + 1 / 2);` deyiminin ekran çıktısı nedir?",
    "options": [
      "2.00",
      "2.50",
      "2.75",
      "3.00",
      "3.50"
    ],
    "answer": "B",
    "explanation": "`5.0 / 2 = 2.50`, ancak `1 / 2` tamsayı bölmesi olduğu için `0` verir. Toplam: `2.50 + 0 = 2.50`."
  },
  {
    "id": "q164",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "if-else ile Mutlak Değer",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "10",
      "-7",
      "4",
      "-4",
      "7"
    ],
    "answer": "A",
    "explanation": "İlk `if` ile `x = 7` olur. `7 % 2 == 1` doğru olduğu için `x = 7 + 3 = 10` elde edilir.",
    "code": "int x = -7;\nif (x < 0) x = -x;\nif (x % 2 == 1) x += 3;\nprintf(\"%d\", x);"
  },
  {
    "id": "q165",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "switch-case Veri Tipi Kuralı",
    "source": "AGPDers6",
    "question": "`switch (ifade)` yapısında `ifade` için aşağıdakilerden hangisi kullanılamaz?",
    "options": [
      "`short` veya `long` türünde bir tamsayı",
      "Tamsayı sonuç üreten `a + 1` gibi bir ifade",
      "`int` türünde bir tamsayı değişkeni",
      "`char` türünde bir karakter değişkeni",
      "`float` veya `double` ondalıklı değişkenler"
    ],
    "answer": "E",
    "explanation": "`switch` ifadesi yalnızca tam sayısal (`int`, `char`, `short`, `long`) türleri kabul eder; `float` veya `double` derleme hatası verir."
  },
  {
    "id": "q166",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "switch-case Sabit Kuralı",
    "source": "AGPDers6",
    "question": "`switch-case` yapısıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Aynı blokta birden fazla `case` etiketi tek bir ortak işlem paylaşabilir.",
      "Bir `case` sonunda `break` unutulursa alttaki `case` kodları da çalışır.",
      "Hiçbir `case` eşleşmediğinde isteğe bağlı `default:` bloğu çalıştırılır.",
      "Her `case` etiketi benzersiz bir tamsayı veya karakter sabiti olmalıdır.",
      "`case` etiketlerine `case x > 5:` biçiminde mantıksal koşul yazılabilir."
    ],
    "answer": "E",
    "explanation": "`case` etiketleri yalnızca sabit değer (`case 1:`, `case 'A':`) alabilir; aralık veya koşul için `if-else` kullanılmalıdır."
  },
  {
    "id": "q167",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "switch-case break Kullanımı",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Aşağıdaki `switch` bloğunda yalnızca eşleşen durumun çalışması için noktalı yere hangi anahtar sözcük yazılmalıdır?",
    "options": [
      "end case",
      "switch",
      "break",
      "default",
      "case 1"
    ],
    "answer": "C",
    "explanation": "`break` komutu ilgili `case` işlendikten sonra `switch` bloğundan çıkış yapılmasını sağlar; yazılmazsa alt `case`'e taşar.",
    "code": "switch (tercih) {\n    case 1: printf(\"Case 1\"); _____ ;\n    case 2: printf(\"Case 2\"); _____ ;\n}",
    "cikmis": true
  },
  {
    "id": "q168",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "switch-case Fall-Through (break Eksik)",
    "source": "AGPDers6",
    "question": "Aşağıdaki `switch` kodunun ekran çıktısı nedir?",
    "options": [
      "BCD",
      "C",
      "BC",
      "B",
      "ABC"
    ],
    "answer": "C",
    "explanation": "`case 2` eşleşir ve `B` yazar; `break` olmadığı için aşağı taşarak `case 3` çalışır (`C`) ve oradaki `break` ile çıkılır.",
    "code": "int k = 2;\nswitch (k) {\n    case 1: printf(\"A\"); break;\n    case 2: printf(\"B\");\n    case 3: printf(\"C\"); break;\n    default: printf(\"D\");\n}"
  },
  {
    "id": "q169",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "switch-case default ve break",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?",
    "options": [
      "Derleme hatası",
      "Bir",
      "Iki",
      "Hiçbir şey yazmaz",
      "Yok"
    ],
    "answer": "E",
    "explanation": "`secim = 5` hiçbir `case` ile eşleşmediğinden `default` bloğu çalışır ve `Yok` basılır.",
    "code": "int secim = 5;\nswitch (secim) {\n    case 1: printf(\"Bir\"); break;\n    case 2: printf(\"Iki\"); break;\n    default: printf(\"Yok\");\n}"
  },
  {
    "id": "q170",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "char ile switch-case",
    "source": "AGPDers6",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "2",
      "9",
      "0",
      "3",
      "18"
    ],
    "answer": "E",
    "explanation": "`op` değeri `'*'` olduğu için üçüncü `case` çalışır ve `6 * 3 = 18` basılır.",
    "code": "char op = '*';\nint a = 6, b = 3;\nswitch (op) {\n    case '+': printf(\"%d\", a + b); break;\n    case '-': printf(\"%d\", a - b); break;\n    case '*': printf(\"%d\", a * b); break;\n    default: printf(\"0\");\n}"
  },
  {
    "id": "q171",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Ortak case Kullanımı",
    "source": "AGPDers6",
    "question": "Aşağıdaki `switch` kodunda `gun = 6` için ekrana ne yazdırılır?",
    "options": [
      "Derleme hatası",
      "HaftaSonu",
      "HaftaIci",
      "Hiçbir şey yazmaz",
      "HaftaSonuHaftaIci"
    ],
    "answer": "B",
    "explanation": "`case 6:` altında kod ve `break` olmadığından doğrudan `case 7:` gövdesine düşer ve `HaftaSonu` yazdırır.",
    "code": "int gun = 6;\nswitch (gun) {\n    case 6:\n    case 7: printf(\"HaftaSonu\"); break;\n    default: printf(\"HaftaIci\");\n}"
  },
  {
    "id": "q172",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "İç İçe if İzleme",
    "source": "AGPDers6",
    "question": "Aşağıdaki kodun ekran çıktısı nedir?",
    "options": [
      "SADECE_ADIGER",
      "SADECE_A",
      "IKISI",
      "DIGER",
      "Hiçbir şey yazmaz"
    ],
    "answer": "B",
    "explanation": "`a = 4` çift olduğu için dış `if` içine girilir; `b = 9` tek olduğu için iç `else` çalışarak `SADECE_A` yazar.",
    "code": "int a = 4, b = 9;\nif (a % 2 == 0) {\n    if (b % 2 == 0) printf(\"IKISI\");\n    else printf(\"SADECE_A\");\n} else {\n    printf(\"DIGER\");\n}"
  },
  {
    "id": "q173",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "switch İçinde Değişken Güncelleme",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "26",
      "30",
      "16",
      "15",
      "11"
    ],
    "answer": "A",
    "explanation": "`case 1` ve `case 2`'de `break` yoktur: `10 + 5 = 15`, sonra `15 * 2 = 30`, sonra `30 - 4 = 26` ve `break` ile çıkılır.",
    "code": "int x = 1, sonuc = 10;\nswitch (x) {\n    case 1: sonuc += 5;\n    case 2: sonuc *= 2;\n    case 3: sonuc -= 4; break;\n}\nprintf(\"%d\", sonuc);"
  },
  {
    "id": "q174",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Sıfır ve Sıfırdan Farklı Koşul",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana hangi çıktı yazılır?",
    "options": [
      "Yanlis",
      "0",
      "Dogru",
      "Derleme hatası",
      "-3"
    ],
    "answer": "C",
    "explanation": "C dilinde yalnızca `0` yanlış (false) sayılır; `-3` dâhil sıfırdan farklı her sayı doğru (true) kabul edilir.",
    "code": "int k = -3;\nif (k)\n    printf(\"Dogru\");\nelse\n    printf(\"Yanlis\");"
  },
  {
    "id": "q175",
    "scope": "quiz",
    "category": "kosullar_switch",
    "topic": "Mantıksal Öncelik (&& vs ||)",
    "source": "AGPDers6",
    "question": "Aşağıdaki kod çalıştırıldığında ekrana kaç yazdırılır?",
    "options": [
      "1",
      "0",
      "Derleme hatası",
      "2",
      "-1"
    ],
    "answer": "A",
    "explanation": "`&&` operatörü `||` operatöründen önceliklidir: önce `b && c = 0`, ardından `1 || 0 = 1` bulunur.",
    "code": "int a = 1, b = 0, c = 0;\nprintf(\"%d\", a || b && c);"
  },
  {
    "id": "q176",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Algoritmanın Temel Özellikleri",
    "source": "AGPDers2",
    "question": "Bir algoritmanın belirli ve sonlu sayıda adımdan sonra mutlaka durması hangi özelliği ifade eder?",
    "options": [
      "Genellik",
      "Verimlilik",
      "Sonluluk",
      "Kesinlik",
      "Modülerlik"
    ],
    "answer": "C",
    "explanation": "Algoritmanın sonsuz döngüye girmeden belirli adımda bitmesi **sonluluk** (finiteness) özelliğidir; her adımın yoruma kapalı olması ise **kesinlik**tir."
  },
  {
    "id": "q177",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Akış Şeması — Karar Sembolü",
    "source": "AGPDers3",
    "question": "Akış şemalarında koşul sınaması ve dallanma (Evet/Hayır) işlemleri hangi geometrik şekille gösterilir?",
    "options": [
      "Elips",
      "Paralelkenar",
      "Dikdörtgen",
      "Eşkenar dörtgen (baklava)",
      "Altıgen"
    ],
    "answer": "D",
    "explanation": "Akış şemasında elips Başla/Bitir, paralelkenar Girdi/Çıktı, dikdörtgen İşlem/Atama, eşkenar dörtgen (baklava) Karar/Koşul sembolüdür."
  },
  {
    "id": "q178",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Akış Şeması — Girdi/Çıktı Sembolü",
    "source": "AGPDers3",
    "question": "Akış şemasında kullanıcıdan veri alma veya ekrana sonuç yazdırma adımı hangi sembolle gösterilir?",
    "options": [
      "Eşkenar dörtgen",
      "Paralelkenar",
      "Dikdörtgen",
      "Daire",
      "Elips"
    ],
    "answer": "B",
    "explanation": "Veri girişi (`Oku A`) ve çıkışı (`Yaz Sonuç`) standart akış şemalarında paralelkenar sembolüyle gösterilir."
  },
  {
    "id": "q179",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Akış Şeması — İşlem Sembolü",
    "source": "AGPDers3",
    "question": "Akış şemasında `Toplam = Toplam + Sayı` gibi hesaplama ve atama adımları hangi şeklin içine yazılır?",
    "options": [
      "Üçgen",
      "Elips",
      "Eşkenar dörtgen",
      "Paralelkenar",
      "Dikdörtgen"
    ],
    "answer": "E",
    "explanation": "Aritmetik işlemler ve değişken atamaları akış şemasında dikdörtgen (işlem kutusu) ile gösterilir."
  },
  {
    "id": "q180",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Döngüsel Akış Şeması",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Aşağıdaki problemlerden hangisi döngüsel (tekrarlı) akış şeması yapısına en uygun örnektir?",
    "options": [
      "İsmini ekrana 100 defa yazdırma",
      "İki sayıdan büyük olanı ekrana bir kez yazdırma",
      "Girilen iki sayının toplamını ekrana yazdırma",
      "Bir sayının pozitif mi negatif mi olduğunu bulma",
      "Yarıçapı verilen dairenin alanını tek seferde hesaplama"
    ],
    "answer": "A",
    "explanation": "Aynı işlemin belirli sayıda (100 defa) yinelenmesi döngüsel akış şeması gerektirir; diğerleri doğrusal veya tek kararlı yapılardır.",
    "cikmis": true
  },
  {
    "id": "q181",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Akış Şeması Baklava Koşulu (50 Defa)",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "Başlangıçta `X = 0` iken önce `\"Zeynep\"` yazıp sonra `X = X + 1` artıran ve `Evet` kolundan başa dönen akış şemasında ismin tam 50 kez yazılması için baklava koşulu ne olmalıdır?",
    "options": [
      "X < 49",
      "X < 51",
      "X < 50",
      "X > 49",
      "X > 50"
    ],
    "answer": "C",
    "explanation": "1. yazımda `X` 1 olur, 50. yazımda `X` 50 olur. `X < 50` koşulu `X = 1..49` için geri döner; `X = 50` olduğunda `Hayır` kolundan çıkarak toplam 50 yazım tamamlanır.",
    "cikmis": true
  },
  {
    "id": "q182",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Sözde Kod (Pseudocode) İzleme",
    "source": "AGPDers2–3",
    "question": "Başlangıçta `S = 1`, `K = 1` olsun. `K <= 4` olduğu sürece `S = S * 2` ve `K = K + 1` adımları uygulanırsa döngü bitiminde `S` kaç olur?",
    "options": [
      "10",
      "16",
      "32",
      "8",
      "4"
    ],
    "answer": "B",
    "explanation": "`K=1` -> `S=2`; `K=2` -> `S=4`; `K=3` -> `S=8`; `K=4` -> `S=16`; sonra `K=5` olur ve döngü biter."
  },
  {
    "id": "q183",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Akış Şeması Türleri",
    "source": "AGPDers3",
    "question": "Koşul dallanması ve geri dönüş içermeden adımların yukarıdan aşağıya tek sıra halinde ilerlediği akış şeması türü hangisidir?",
    "options": [
      "Mantıksal (koşullu) akış şeması",
      "Çok dallı seçim şeması",
      "Döngüsel akış şeması",
      "Özyinelemeli akış şeması",
      "Doğrusal (sıralı) akış şeması"
    ],
    "answer": "E",
    "explanation": "Sadece giriş, işlem ve çıkış adımlarının ardışık dizildiği yapı doğrusal (sıralı) akış şemasıdır."
  },
  {
    "id": "q184",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "İkilikten Onluğa Çevirme",
    "source": "AGPDers4",
    "question": "`(101101)₂` ikilik sayısının onluk (decimal) tabandaki karşılığı kaçtır?",
    "options": [
      "37",
      "53",
      "43",
      "45",
      "47"
    ],
    "answer": "D",
    "explanation": "`1·32 + 0·16 + 1·8 + 1·4 + 0·2 + 1·1 = 32 + 8 + 4 + 1 = 45`."
  },
  {
    "id": "q185",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Onluktan İkiliğe Çevirme",
    "source": "AGPDers4",
    "question": "`(58)₁₀` sayısının ikilik (binary) tabandaki karşılığı hangisidir?",
    "options": [
      "111001",
      "101110",
      "111010",
      "111100",
      "110110"
    ],
    "answer": "C",
    "explanation": "`32 + 16 + 8 + 2 = 58` olduğundan 2'nin kuvvetleri yerleştirilince `(111010)₂` elde edilir."
  },
  {
    "id": "q186",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "İkilikten Sekizliğe Çevirme",
    "source": "AGPDers4",
    "question": "`(11010110)₂` sayısının sekizlik (octal) tabandaki karşılığı nedir?",
    "options": [
      "316",
      "326",
      "325",
      "226",
      "652"
    ],
    "answer": "B",
    "explanation": "Sağdan 3'erli gruplama: `011 010 110` -> `3`, `2`, `6` -> `(326)₈`."
  },
  {
    "id": "q187",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "İkilikten Onaltılığa Çevirme",
    "source": "ASÜ Geçmiş Final Çıkmış",
    "question": "`(11010101)₂` ikilik sayısının onaltılık (hexadecimal) tabandaki karşılığı aşağıdakilerden hangisidir?",
    "options": [
      "C4",
      "C5",
      "C3",
      "D5",
      "D3"
    ],
    "answer": "D",
    "explanation": "Sağdan 4'erli gruplama: `1101` = 13 (`D`), `0101` = 5 (`5`) -> `(D5)₁₆`.",
    "cikmis": true
  },
  {
    "id": "q188",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Onaltılıktan İkiliğe Çevirme",
    "source": "AGPDers4",
    "question": "`(2F)₁₆` sayısının 8 bitlik ikilik tabandaki karşılığı hangisidir?",
    "options": [
      "00101011",
      "00101111",
      "00101110",
      "00111111",
      "01001111"
    ],
    "answer": "B",
    "explanation": "`2 = 0010`, `F = 15 = 1111` birleştirildiğinde `00101111` olur."
  },
  {
    "id": "q189",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Onaltılıktan Onluğa Çevirme",
    "source": "AGPDers4",
    "question": "`(3A)₁₆` sayısının onluk (decimal) tabandaki değeri kaçtır?",
    "options": [
      "56",
      "48",
      "58",
      "60",
      "42"
    ],
    "answer": "C",
    "explanation": "`A = 10` olmak üzere `3 · 16¹ + 10 · 16⁰ = 48 + 10 = 58`."
  },
  {
    "id": "q190",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Sekizlikten Onluğa Çevirme",
    "source": "AGPDers4",
    "question": "`(125)₈` sekizlik sayısının onluk tabandaki karşılığı kaçtır?",
    "options": [
      "105",
      "77",
      "93",
      "81",
      "85"
    ],
    "answer": "E",
    "explanation": "`1 · 64 + 2 · 8 + 5 · 1 = 64 + 16 + 5 = 85`."
  },
  {
    "id": "q191",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Onluktan Onaltılığa Çevirme",
    "source": "AGPDers4",
    "question": "`(173)₁₀` sayısının onaltılık (hex) tabandaki karşılığı hangisidir?",
    "options": [
      "AE",
      "BD",
      "9D",
      "AD",
      "AC"
    ],
    "answer": "D",
    "explanation": "`173 / 16 = 10 (A)` ve kalan `13 (D)` olduğundan `(AD)₁₆` bulunur (`10·16 + 13 = 173`)."
  },
  {
    "id": "q192",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Sekizlikten Onaltılığa Geçiş",
    "source": "AGPDers4",
    "question": "`(172)₈` sayısının onaltılık tabandaki karşılığı hangisidir?",
    "options": [
      "8A",
      "7A",
      "6A",
      "7C",
      "7B"
    ],
    "answer": "B",
    "explanation": "`(172)₈ = 001 111 010 = 0111 1010` -> `7` ve `10 (A)` -> `(7A)₁₆`."
  },
  {
    "id": "q193",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "1'e Tümleme (1's Complement)",
    "source": "AGPDers4",
    "question": "8 bitlik `01011001` ikilik sayısının 1'e tümleyeni aşağıdakilerden hangisidir?",
    "options": [
      "10100110",
      "01011010",
      "10110110",
      "10100111",
      "10101001"
    ],
    "answer": "A",
    "explanation": "1'e tümlemede her `0` biti `1`'e, her `1` biti `0`'a çevrilir: `01011001` -> `10100110`."
  },
  {
    "id": "q194",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "2'ye Tümleme (2's Complement)",
    "source": "AGPDers4",
    "question": "8 bitlik 2'ye tümleme gösteriminde `-18` sayısının ikilik karşılığı hangisidir?",
    "options": [
      "11101101",
      "10010010",
      "11101110",
      "11101111",
      "11011110"
    ],
    "answer": "C",
    "explanation": "`+18 = 00010010` -> 1'e tümleyen `11101101` -> `+1` eklenince `11101110` elde edilir."
  },
  {
    "id": "q195",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "İkilik Toplama",
    "source": "AGPDers4",
    "question": "`(1011)₂ + (0110)₂` ikilik toplama işleminin sonucu hangisidir?",
    "options": [
      "01111",
      "10001",
      "10011",
      "10101",
      "11001"
    ],
    "answer": "B",
    "explanation": "Onluk kontrol: `11 + 6 = 17` ve `(17)₁₀ = (10001)₂`."
  },
  {
    "id": "q196",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Onaltılık Rakam Kümesi",
    "source": "AGPDers4",
    "question": "Onaltılık (hexadecimal) sayı sisteminde `E` harfi onluk tabanda hangi sayıya karşılık gelir?",
    "options": [
      "11",
      "14",
      "13",
      "12",
      "15"
    ],
    "answer": "B",
    "explanation": "Onaltılık harfler: `A=10, B=11, C=12, D=13, E=14, F=15`."
  },
  {
    "id": "q197",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Taban Geçerliliği",
    "source": "AGPDers4",
    "question": "Aşağıdaki sayı gösterimlerinden hangisi yazıldığı tabanda GEÇERSİZDİR?",
    "options": [
      "(902)₁₀",
      "(765)₈",
      "(1F9)₁₆",
      "(10101)₂",
      "(384)₈"
    ],
    "answer": "E",
    "explanation": "Sekizlik (octal) tabanda yalnızca `0–7` rakamları kullanılabilir; `8` rakamı bu tabanda geçersizdir."
  },
  {
    "id": "q198",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "İşaretli 8-Bit Gösterim",
    "source": "AGPDers4",
    "question": "8 bitlik işaretli 2'ye tümleme sisteminde en soldaki bitin (MSB) `1` olması neyi gösterir?",
    "options": [
      "Sayının yalnızca pozitif olduğunu gösterir.",
      "Sayının ondalıklı (float) olduğunu gösterir.",
      "Sayının negatif olduğunu gösterir.",
      "Sayının mutlaka tek sayı olduğunu gösterir.",
      "Sayının 256'dan büyük olduğunu gösterir."
    ],
    "answer": "C",
    "explanation": "İşaretli ikilik gösterimlerde en anlamlı bit (MSB) işaret bitidir: `0` pozitif/sıfır, `1` negatif sayıyı belirtir."
  },
  {
    "id": "q199",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Akış Şeması Döngü Kontrolü",
    "source": "AGPDers3",
    "question": "1'den 10'a kadar sayıların toplamını bulan bir akış şemasında `Toplam` değişkeninin başlangıç değeri kaç atanmalıdır?",
    "options": [
      "Atama gerekmez",
      "-1",
      "1",
      "0",
      "10"
    ],
    "answer": "D",
    "explanation": "Toplama işleminin etkisiz elemanı `0`'dır (çarpma/faktöriyel akış şemasında ise başlangıç `1` atanır)."
  },
  {
    "id": "q200",
    "scope": "vize",
    "category": "akis_sayi",
    "topic": "Programlamanın Temel Unsurları (1. Hafta Arşiv)",
    "source": "ASÜ Geçmiş Final Çıkmış (Ders 1)",
    "question": "Aşağıdakilerden hangisi ders notlarına göre programlamanın temel yazılım unsurlarından biri değildir? (Not: Hoca bu dönem 1. haftayı sormayacağını belirtti; geçen yılın gerçek final arşiv sorusudur.)",
    "options": [
      "Hata Ayıklayıcı",
      "Söz dizimi (Syntax)",
      "Editör",
      "Derleyici",
      "Kütüphane"
    ],
    "answer": "B",
    "explanation": "Ders 1'de programlamanın 5 temel aracı Editör, Derleyici, Bağlayıcı, Kütüphane ve Hata Ayıklayıcı olarak sayılır; Söz dizimi (Syntax) bir araç değil dilin yazım kuralıdır.",
    "cikmis": true,
    "week1": true
  }
];

const FIXED_EXAMS = [
  {
    "id": 1,
    "badge": "Gerçekçi Final #1",
    "label": "Final Provası 1 — Gerçekçi Karma (25 Soru)",
    "desc": "16 Final Çekirdek (D7–9 & Diziler) + 6 Quiz Tekrarı (D5–6) + 3 Vize Özeti (D2–4). 1. hafta sorusu içermez.",
    "ids": [
      "q48",
      "q111",
      "q15",
      "q148",
      "q81",
      "q37",
      "q195",
      "q162",
      "q39",
      "q186",
      "q7",
      "q149",
      "q198",
      "q98",
      "q77",
      "q164",
      "q1",
      "q169",
      "q106",
      "q128",
      "q130",
      "q142",
      "q28",
      "q85",
      "q61"
    ]
  },
  {
    "id": 2,
    "badge": "Gerçekçi Final #2",
    "label": "Final Provası 2 — Gerçekçi Karma (25 Soru)",
    "desc": "16 Final Çekirdek (D7–9 & Diziler) + 6 Quiz Tekrarı (D5–6) + 3 Vize Özeti (D2–4). 1. hafta sorusu içermez.",
    "ids": [
      "q107",
      "q92",
      "q74",
      "q140",
      "q35",
      "q170",
      "q43",
      "q21",
      "q66",
      "q50",
      "q189",
      "q141",
      "q62",
      "q100",
      "q58",
      "q24",
      "q163",
      "q132",
      "q192",
      "q129",
      "q166",
      "q112",
      "q90",
      "q199",
      "q13"
    ]
  },
  {
    "id": 3,
    "badge": "Gerçekçi Final #3",
    "label": "Final Provası 3 — Gerçekçi Karma (25 Soru)",
    "desc": "16 Final Çekirdek (D7–9 & Diziler) + 6 Quiz Tekrarı (D5–6) + 3 Vize Özeti (D2–4). 1. hafta sorusu içermez.",
    "ids": [
      "q178",
      "q57",
      "q109",
      "q104",
      "q79",
      "q165",
      "q56",
      "q119",
      "q110",
      "q2",
      "q82",
      "q185",
      "q156",
      "q133",
      "q173",
      "q19",
      "q179",
      "q145",
      "q29",
      "q47",
      "q6",
      "q70",
      "q152",
      "q93",
      "q52"
    ]
  },
  {
    "id": 4,
    "badge": "Gerçekçi Final #4",
    "label": "Final Provası 4 — Gerçekçi Karma (25 Soru)",
    "desc": "16 Final Çekirdek (D7–9 & Diziler) + 6 Quiz Tekrarı (D5–6) + 3 Vize Özeti (D2–4). 1. hafta sorusu içermez.",
    "ids": [
      "q41",
      "q168",
      "q72",
      "q155",
      "q115",
      "q8",
      "q135",
      "q191",
      "q183",
      "q190",
      "q95",
      "q116",
      "q158",
      "q20",
      "q136",
      "q42",
      "q63",
      "q78",
      "q11",
      "q126",
      "q143",
      "q60",
      "q117",
      "q22",
      "q83"
    ]
  },
  {
    "id": 5,
    "badge": "Gerçekçi Final #5",
    "label": "Final Provası 5 — Gerçekçi Karma (25 Soru)",
    "desc": "16 Final Çekirdek (D7–9 & Diziler) + 6 Quiz Tekrarı (D5–6) + 3 Vize Özeti (D2–4). 1. hafta sorusu içermez.",
    "ids": [
      "q75",
      "q103",
      "q174",
      "q44",
      "q18",
      "q68",
      "q123",
      "q127",
      "q121",
      "q26",
      "q51",
      "q120",
      "q134",
      "q172",
      "q46",
      "q25",
      "q184",
      "q194",
      "q89",
      "q182",
      "q55",
      "q139",
      "q175",
      "q147",
      "q32"
    ]
  },
  {
    "id": 6,
    "badge": "%100 Final Çekirdek",
    "label": "Final Provası 6 — Sadece Final Konuları Kampı (25 Soru)",
    "desc": "Tamamı yeni dönem konularından: Döngüler & Ternary (7), Önişlemci & Fonksiyon (6), Kapsam & Prototip (5), Diziler (7).",
    "ids": [
      "q118",
      "q84",
      "q101",
      "q76",
      "q9",
      "q49",
      "q4",
      "q80",
      "q65",
      "q108",
      "q3",
      "q14",
      "q125",
      "q113",
      "q54",
      "q96",
      "q23",
      "q36",
      "q33",
      "q40",
      "q10",
      "q87",
      "q105",
      "q67",
      "q64"
    ]
  },
  {
    "id": 7,
    "badge": "ASÜ Çıkmış + Slayt",
    "label": "Final Provası 7 — ASÜ Geçmiş Çıkmışlar & Slayt Örnekleri (25 Soru)",
    "desc": "Geçmiş yıl ALMS final fotoğraf arşivindeki 17 özgün soru + ders slaytlarındaki 8 birebir kod örneği.",
    "ids": [
      "q16",
      "q124",
      "q71",
      "q131",
      "q97",
      "q12",
      "q17",
      "q167",
      "q180",
      "q181",
      "q138",
      "q45",
      "q86",
      "q69",
      "q91",
      "q114",
      "q154",
      "q187",
      "q200",
      "q5",
      "q161",
      "q160",
      "q59",
      "q144",
      "q38"
    ]
  }
];

const LOOP_TRACES = [
  {
    "id": "tr1",
    "title": "1. Geçmiş Final Çıkmış: while (a > b)",
    "tag": "Çıkmış Soru • Ders 7",
    "predictQ": "Döngü içinde ve döngü sonrasında ekrana sırasıyla hangi sayılar yazılır?",
    "code": [
      "int a = 10, b = 3;",
      "while (a > b) {",
      "    b *= 2;",
      "    printf(\"%d \", ++a);",
      "}",
      "printf(\"%d \", b += a);",
      "printf(\"%d\", a);"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "a = 10, b = 3",
        "out": "",
        "note": "Başlangıç değerleri RAM'e yazıldı."
      },
      {
        "line": 2,
        "vars": "a = 10, b = 3",
        "out": "",
        "note": "Koşul: 10 > 3 DOĞRU -> döngüye girilir."
      },
      {
        "line": 3,
        "vars": "a = 10, b = 6",
        "out": "",
        "note": "b *= 2 çalıştı: b = 3 * 2 = 6."
      },
      {
        "line": 4,
        "vars": "a = 11, b = 6",
        "out": "11 ",
        "note": "++a önce a'yı 11 yapar, sonra ekrana 11 basar."
      },
      {
        "line": 2,
        "vars": "a = 11, b = 6",
        "out": "11 ",
        "note": "Koşul: 11 > 6 DOĞRU -> 2. tura girilir."
      },
      {
        "line": 3,
        "vars": "a = 11, b = 12",
        "out": "11 ",
        "note": "b *= 2 çalıştı: b = 6 * 2 = 12."
      },
      {
        "line": 4,
        "vars": "a = 12, b = 12",
        "out": "11 12 ",
        "note": "++a önce a'yı 12 yapar, sonra 12 basar. (Döngü içi çıktı: 11 12)"
      },
      {
        "line": 2,
        "vars": "a = 12, b = 12",
        "out": "11 12 ",
        "note": "Koşul: 12 > 12 YANLIŞ -> while biter!"
      },
      {
        "line": 6,
        "vars": "a = 12, b = 24",
        "out": "11 12 24 ",
        "note": "b += a önce b'yi 24 yapar ve 24 basar."
      },
      {
        "line": 7,
        "vars": "a = 12, b = 24",
        "out": "11 12 24 12",
        "note": "Son printf a'yı (12) basar. Döngü sonrası çıktı: 24 12."
      }
    ]
  },
  {
    "id": "tr2",
    "title": "2. Geçmiş Final Çıkmış: for Faktöriyel (4!)",
    "tag": "Çıkmış Soru • Ders 7",
    "predictQ": "sayi = 4 için faktöriyel döngüsü her adımda fakt değişkenini nasıl değiştirir?",
    "code": [
      "int sayi = 4, fakt = 1, i;",
      "for (i = 2; i <= sayi; i++) {",
      "    fakt *= i;",
      "}",
      "printf(\"%d\", fakt);"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "sayi = 4, fakt = 1",
        "out": "",
        "note": "Çarpmanın etkisiz elemanı 1 ile başlanır."
      },
      {
        "line": 2,
        "vars": "i = 2, fakt = 1",
        "out": "",
        "note": "i = 2 başlatıldı. 2 <= 4 DOĞRU."
      },
      {
        "line": 3,
        "vars": "i = 2, fakt = 2",
        "out": "",
        "note": "fakt = 1 * 2 = 2."
      },
      {
        "line": 2,
        "vars": "i = 3, fakt = 2",
        "out": "",
        "note": "i++ -> 3. 3 <= 4 DOĞRU."
      },
      {
        "line": 3,
        "vars": "i = 3, fakt = 6",
        "out": "",
        "note": "fakt = 2 * 3 = 6."
      },
      {
        "line": 2,
        "vars": "i = 4, fakt = 6",
        "out": "",
        "note": "i++ -> 4. 4 <= 4 DOĞRU."
      },
      {
        "line": 3,
        "vars": "i = 4, fakt = 24",
        "out": "",
        "note": "fakt = 6 * 4 = 24."
      },
      {
        "line": 2,
        "vars": "i = 5, fakt = 24",
        "out": "",
        "note": "i++ -> 5. 5 <= 4 YANLIŞ -> döngü biter."
      },
      {
        "line": 5,
        "vars": "i = 5, fakt = 24",
        "out": "24",
        "note": "Ekrana 24 yazılır."
      }
    ]
  },
  {
    "id": "tr3",
    "title": "3. Slayt Örneği: while (i++ < 3)",
    "tag": "AGPDers7 s. 20",
    "predictQ": "Son ek (i++) koşul içinde olunca ilk yazılan sayı 0 mı, 1 mi olur?",
    "code": [
      "int i = 0;",
      "while (i++ < 3) {",
      "    printf(\"%d \", i);",
      "}",
      "printf(\"[son:%d]\", i);"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "i = 0",
        "out": "",
        "note": "i = 0 olarak başladı."
      },
      {
        "line": 2,
        "vars": "i = 1",
        "out": "",
        "note": "0 < 3 DOĞRU sınandı, hemen sonra i++ -> 1 oldu!"
      },
      {
        "line": 3,
        "vars": "i = 1",
        "out": "1 ",
        "note": "Gövdeye 1 ile girildi -> 1 basıldı."
      },
      {
        "line": 2,
        "vars": "i = 2",
        "out": "1 ",
        "note": "1 < 3 DOĞRU, sonra i++ -> 2."
      },
      {
        "line": 3,
        "vars": "i = 2",
        "out": "1 2 ",
        "note": "2 basıldı."
      },
      {
        "line": 2,
        "vars": "i = 3",
        "out": "1 2 ",
        "note": "2 < 3 DOĞRU, sonra i++ -> 3."
      },
      {
        "line": 3,
        "vars": "i = 3",
        "out": "1 2 3 ",
        "note": "3 basıldı."
      },
      {
        "line": 2,
        "vars": "i = 4",
        "out": "1 2 3 ",
        "note": "3 < 3 YANLIŞ! Ama i++ yine çalıştığı için i = 4 oldu!"
      },
      {
        "line": 5,
        "vars": "i = 4",
        "out": "1 2 3 [son:4]",
        "note": "Döngü çıkışı i = 4 olarak yazılır."
      }
    ]
  },
  {
    "id": "tr4",
    "title": "4. Slayt Örneği: do-while (En Az 1 Tur)",
    "tag": "AGPDers7 s. 21–23",
    "predictQ": "i = 10 ile başlayan do-while koşulu baştan yanlışken ekrana ne basar?",
    "code": [
      "int i = 10;",
      "do {",
      "    printf(\"%d \", ++i);",
      "} while (i < 10);",
      "printf(\"bitti:%d\", i);"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "i = 10",
        "out": "",
        "note": "i = 10 ile başlandı."
      },
      {
        "line": 2,
        "vars": "i = 10",
        "out": "",
        "note": "do bloğuna koşul sorulmadan doğrudan girilir."
      },
      {
        "line": 3,
        "vars": "i = 11",
        "out": "11 ",
        "note": "++i önce 11 yapar ve 11 basar."
      },
      {
        "line": 4,
        "vars": "i = 11",
        "out": "11 ",
        "note": "Sonda 11 < 10 YANLIŞ -> döngüden çıkılır."
      },
      {
        "line": 5,
        "vars": "i = 11",
        "out": "11 bitti:11",
        "note": "Koşul baştan yanlış olsa da gövde 1 kez çalıştı."
      }
    ]
  },
  {
    "id": "tr5",
    "title": "5. Özel for Döngüsü: for ( ; i < 4; )",
    "tag": "AGPDers7 s. 27–28",
    "predictQ": "İlk değer ve artırma bölümü boş bırakılan for döngüsü ne yazdırır?",
    "code": [
      "int i = 1, t = 0;",
      "for ( ; i < 4; ) {",
      "    t += i;",
      "    i = i + 1;",
      "}",
      "printf(\"%d %d\", t, i);"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "i = 1, t = 0",
        "out": "",
        "note": "Başlangıç dışarıda tanımlandı."
      },
      {
        "line": 2,
        "vars": "i = 1, t = 0",
        "out": "",
        "note": "1 < 4 DOĞRU."
      },
      {
        "line": 3,
        "vars": "i = 1, t = 1",
        "out": "",
        "note": "t = 0 + 1 = 1."
      },
      {
        "line": 4,
        "vars": "i = 2, t = 1",
        "out": "",
        "note": "i = 2 oldu."
      },
      {
        "line": 2,
        "vars": "i = 2, t = 1",
        "out": "",
        "note": "2 < 4 DOĞRU -> t=3, i=3."
      },
      {
        "line": 2,
        "vars": "i = 3, t = 3",
        "out": "",
        "note": "3 < 4 DOĞRU -> t=6, i=4."
      },
      {
        "line": 2,
        "vars": "i = 4, t = 6",
        "out": "",
        "note": "4 < 4 YANLIŞ -> çık."
      },
      {
        "line": 6,
        "vars": "i = 4, t = 6",
        "out": "6 4",
        "note": "Ekrana 6 4 yazılır."
      }
    ]
  },
  {
    "id": "tr6",
    "title": "6. Üçlü Koşul (? :) — Pozitif/Negatif",
    "tag": "AGPDers7 s. 13",
    "predictQ": "x = -3 ve y = 4 değerleri için üçlü operatör s1 ve s2'ye ne atar?",
    "code": [
      "int x = -3, y = 4;",
      "int s1 = (x < 0) ? -1 : x * x;",
      "int s2 = (y < 0) ? -1 : y * y;",
      "printf(\"%d %d\", s1, s2);"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "x = -3, y = 4",
        "out": "",
        "note": "x negatif, y pozitif."
      },
      {
        "line": 2,
        "vars": "s1 = -1",
        "out": "",
        "note": "-3 < 0 DOĞRU -> '?' sağındaki -1 seçildi."
      },
      {
        "line": 3,
        "vars": "s1 = -1, s2 = 16",
        "out": "",
        "note": "4 < 0 YANLIŞ -> ':' sağındaki 4 * 4 = 16 seçildi."
      },
      {
        "line": 4,
        "vars": "s1 = -1, s2 = 16",
        "out": "-1 16",
        "note": "Ekrana -1 16 yazılır."
      }
    ]
  },
  {
    "id": "tr7",
    "title": "7. goto ile Etiketli Tekrar",
    "tag": "AGPDers8 s. 4–5",
    "predictQ": "goto etiketi döngü gibi kullanıldığında hangi sayılar basılır?",
    "code": [
      "int i = 0;",
      "tekrar:",
      "printf(\"%d \", i);",
      "i += 3;",
      "if (i < 9) goto tekrar;"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "i = 0",
        "out": "",
        "note": "i = 0 başlatıldı."
      },
      {
        "line": 3,
        "vars": "i = 0",
        "out": "0 ",
        "note": "0 basıldı."
      },
      {
        "line": 4,
        "vars": "i = 3",
        "out": "0 ",
        "note": "i = 3 oldu."
      },
      {
        "line": 5,
        "vars": "i = 3",
        "out": "0 ",
        "note": "3 < 9 DOĞRU -> tekrar etiketine zıpla!"
      },
      {
        "line": 3,
        "vars": "i = 3",
        "out": "0 3 ",
        "note": "3 basıldı, sonra i = 6 oldu, 6 < 9 DOĞRU -> zıpla!"
      },
      {
        "line": 3,
        "vars": "i = 6",
        "out": "0 3 6 ",
        "note": "6 basıldı, sonra i = 9 oldu."
      },
      {
        "line": 5,
        "vars": "i = 9",
        "out": "0 3 6 ",
        "note": "9 < 9 YANLIŞ -> atlama yapılmaz, biter."
      }
    ]
  },
  {
    "id": "tr8",
    "title": "8. Önişlemci: #define -> #undef -> #ifdef",
    "tag": "AGPDers8 s. 12",
    "predictQ": "PI tanımlandıktan sonra #undef PI yapılırsa hangi kol derlenir?",
    "code": [
      "#define PI 3.14",
      "#undef PI",
      "#ifdef PI",
      "    printf(\"Alan hesaplandi\");",
      "#else",
      "    printf(\"HATA: PI tanimsiz\");",
      "#endif"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "Makro: PI = 3.14",
        "out": "",
        "note": "Önişlemci aşamasında PI tanımlandı."
      },
      {
        "line": 2,
        "vars": "Makro: PI yok",
        "out": "",
        "note": "#undef PI komutu PI tanımını sildi!"
      },
      {
        "line": 3,
        "vars": "Makro: PI yok",
        "out": "",
        "note": "#ifdef PI YANLIŞ -> 4. satır derlemeye hiç alınmaz."
      },
      {
        "line": 6,
        "vars": "Makro: PI yok",
        "out": "HATA: PI tanimsiz",
        "note": "#else bloğu derlenir ve çalışır."
      }
    ]
  },
  {
    "id": "tr9",
    "title": "9. Slayt Örneği: Blok İçi Gölgeleme (Shadowing)",
    "tag": "AGPDers9 s. 10",
    "predictQ": "İkinci if bloğunda 'int i = 100;' yazıldığında blok dışındaki i değişir mi?",
    "code": [
      "int i = 4, j = 10;",
      "i++;",
      "if (j > 0) printf(\"%d \", i);",
      "if (j > 0) {",
      "    int i = 100;",
      "    printf(\"%d \", i);",
      "}",
      "printf(\"%d\", i);"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "dış i = 4, j = 10",
        "out": "",
        "note": "main içindeki yerel i = 4."
      },
      {
        "line": 2,
        "vars": "dış i = 5, j = 10",
        "out": "",
        "note": "dış i 5 oldu."
      },
      {
        "line": 3,
        "vars": "dış i = 5",
        "out": "5 ",
        "note": "İlk printf dış i'yi (5) yazar."
      },
      {
        "line": 5,
        "vars": "dış i = 5 | iç i = 100",
        "out": "5 ",
        "note": "Blok içinde yepyeni, daha lokal bir i = 100 doğar!"
      },
      {
        "line": 6,
        "vars": "dış i = 5 | iç i = 100",
        "out": "5 100 ",
        "note": "İçerideki printf en yakın kapsamdaki 100'ü basar."
      },
      {
        "line": 7,
        "vars": "dış i = 5 (iç i silindi)",
        "out": "5 100 ",
        "note": "Blok kapanınca içteki i bellekten silinir."
      },
      {
        "line": 8,
        "vars": "dış i = 5",
        "out": "5 100 5",
        "note": "Dıştaki i hiç bozulmadı: 5 basılır!"
      }
    ]
  },
  {
    "id": "tr10",
    "title": "10. Global vs Yerel Değişken",
    "tag": "AGPDers9 s. 7–9",
    "predictQ": "f1 global a'yı, f2 yerel a'yı değiştirirse main sonunda a kaç basar?",
    "code": [
      "int a = 5;",
      "void f1(void) { a += 3; }",
      "void f2(void) { int a = 1; a += 9; }",
      "int main() {",
      "    f1();",
      "    f2();",
      "    printf(\"%d\", a);",
      "}"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "global a = 5",
        "out": "",
        "note": "Global a tüm fonksiyonların üstünde tanımlı."
      },
      {
        "line": 5,
        "vars": "global a = 8",
        "out": "",
        "note": "f1() kendi yerel a'sı olmadığı için global a'yı 8 yapar."
      },
      {
        "line": 6,
        "vars": "global a = 8 | f2.a = 10",
        "out": "",
        "note": "f2() kendi yerel a'sını 1->10 yapıp bitirir; global a 8 kalır."
      },
      {
        "line": 7,
        "vars": "global a = 8",
        "out": "8",
        "note": "main() global a'yı (8) ekrana yazar."
      }
    ]
  },
  {
    "id": "tr11",
    "title": "11. float Fonksiyonda Tamsayı Bölmesi Tuzağı",
    "tag": "AGPDers9 s. 13",
    "predictQ": "bolme(5, 2) ve duzgun(5, 2) çağrıları ekrana ne yazdırır?",
    "code": [
      "float bolme(int x, int y) { return x / y; }",
      "float duzgun(int x, int y) { return (float)x / y; }",
      "int main() {",
      "    printf(\"%.2f %.2f\", bolme(5, 2), duzgun(5, 2));",
      "}"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "x=5, y=2 -> x/y = 2",
        "out": "",
        "note": "int/int bölmesi önce 2 verir, sonra float 2.00 olarak döner!"
      },
      {
        "line": 2,
        "vars": "(float)5 / 2 = 2.50",
        "out": "",
        "note": "Açık cast ile ondalıklı bölme yapılır -> 2.50 döner."
      },
      {
        "line": 4,
        "vars": "2.00 ve 2.50",
        "out": "2.00 2.50",
        "note": "Ekrana 2.00 2.50 yazılır."
      }
    ]
  },
  {
    "id": "tr12",
    "title": "12. Prototip + İç İçe Fonksiyon Çağrısı",
    "tag": "AGPDers9 s. 14–15",
    "predictQ": "main() altına yazılan fonksiyonlar prototiple çağrıldığında çıktı ne olur?",
    "code": [
      "int topla(int, int);",
      "int kare(int);",
      "int main() {",
      "    int r = kare(topla(2, 3));",
      "    printf(\"%d\", r);",
      "}",
      "int topla(int a, int b) { return a + b; }",
      "int kare(int n) { return n * n; }"
    ],
    "steps": [
      {
        "line": 1,
        "vars": "Prototipler bildirildi",
        "out": "",
        "note": "Derleyici topla ve kare imzalarını main()'den önce öğrendi."
      },
      {
        "line": 7,
        "vars": "a = 2, b = 3 -> 5",
        "out": "",
        "note": "Önce içteki topla(2, 3) çalışır ve 5 döndürür."
      },
      {
        "line": 8,
        "vars": "n = 5 -> 25",
        "out": "",
        "note": "Ardından kare(5) çalışır ve 25 döndürür."
      },
      {
        "line": 5,
        "vars": "r = 25",
        "out": "25",
        "note": "Ekrana 25 yazılır."
      }
    ]
  }
];

const SCOPE_DUELS = [
  {
    "id": "sd1",
    "tag": "AGPDers8 s. 12",
    "q": "`#define K 10` ardından `#undef K` yazıldı. Sonrasında `#ifdef K` bloğu derlenir mi?",
    "options": [
      "Evet, önceki `#define K 10` satırı tüm dosya boyunca geçerlidir.",
      "Hayır, `#undef` doğrudan derleme hatası vererek programı durdurur.",
      "Hayır, `#undef` tanımı sildiği için `#else` kolu derlenir.",
      "Evet, ancak `K` değeri `0` kabul edilerek blok içine girilir."
    ],
    "answer": 2,
    "exp": "`#undef K` kendisinden sonraki satırlar için `K` makrosunu tanımsız yapar."
  },
  {
    "id": "sd2",
    "tag": "AGPDers8 s. 14",
    "q": "`X` daha önce tanımlanmamışken `#ifndef X` -> `#define X 7` -> `#endif` çalışınca `X` kaç olur?",
    "options": [
      "Derleme hatası",
      "Tanımsız kalır",
      "0",
      "7"
    ],
    "answer": 3,
    "exp": "`#ifndef X` ('tanımlı değilse') doğru olur ve `X` makrosunu `7` olarak tanımlar."
  },
  {
    "id": "sd3",
    "tag": "AGPDers8 s. 6",
    "q": "`#define CARP 3 + 2` tanımlı iken `CARP * 4` ifadesi hangi sonucu verir?",
    "options": [
      "14",
      "24",
      "11",
      "20"
    ],
    "answer": 2,
    "exp": "Metin ikamesiyle `3 + 2 * 4 = 3 + 8 = 11` olur (parantezsiz makro tuzağı!)."
  },
  {
    "id": "sd4",
    "tag": "AGPDers8 s. 25",
    "q": "`void ciz(char ch)` tanımındaki `ch` ile `ciz('*')` çağrısındaki `'*'` sırasıyla nedir?",
    "options": [
      "Prototip ve dönüş",
      "Global ve yerel",
      "Parametre ve argüman",
      "Argüman ve parametre"
    ],
    "answer": 2,
    "exp": "Tanım başlığındaki değişken **parametre**, çağrıda gönderilen değer **argüman**dır."
  },
  {
    "id": "sd5",
    "tag": "AGPDers8 s. 23",
    "q": "`void yaz(void)` fonksiyonunun parantez içindeki `void` neyi belirtir?",
    "options": [
      "Fonksiyonun geriye `0` tamsayısı döndürdüğünü",
      "Fonksiyonun yalnızca `int` parametre alabildiğini",
      "Fonksiyonun dışarıdan hiç parametre almadığını",
      "Fonksiyonun `main()` içinden çağrılamayacağını"
    ],
    "answer": 2,
    "exp": "Baştaki `void` dönüş olmadığını, parantez içindeki `void` parametre olmadığını belirtir."
  },
  {
    "id": "sd6",
    "tag": "AGPDers9 s. 4",
    "q": "`main()` içindeki `int a = 5;` ile `kare()` içindeki `int a = 9;` aynı bellek adresini mi kullanır?",
    "options": [
      "Hayır, aynı ad kullanıldığı için derleyici hata verir.",
      "Hayır, ikisi ayrı yerel değişkendir ve farklı adreslerdedir.",
      "Evet, ancak yalnızca `kare()` bittiğinde değer eşitlenir.",
      "Evet, isimleri aynı olduğu için tek adreste paylaşılır."
    ],
    "answer": 1,
    "exp": "Farklı fonksiyonlardaki yerel değişkenler aynı adı taşısa da bellekte tamamen ayrıdır."
  },
  {
    "id": "sd7",
    "tag": "AGPDers9 s. 6–8",
    "q": "Global `int s = 0;` değişkeni `f1()` ile `f2()` arasına yazılırsa hangisi `s`'yi görür?",
    "options": [
      "Yalnızca altında kalan `f2()` görür.",
      "Sadece `main()` görür, diğerleri göremez.",
      "Global olduğu için hem `f1()` hem `f2()` görür.",
      "Yalnızca üstte kalan `f1()` görür."
    ],
    "answer": 0,
    "exp": "Global değişken yalnızca tanımlandığı noktadan **aşağıdaki** fonksiyonlarda geçerlidir."
  },
  {
    "id": "sd8",
    "tag": "AGPDers9 s. 10",
    "q": "`int i = 5; if (1) { int i = 99; } printf(\"%d\", i);` kodu ekrana ne basar?",
    "options": [
      "5",
      "99",
      "104",
      "Derleme hatası"
    ],
    "answer": 0,
    "exp": "İç bloktaki `int i = 99;` yeni yerel değişkendir; blok bitince ölür, dıştaki `i` `5` kalır."
  },
  {
    "id": "sd9",
    "tag": "AGPDers9 s. 10",
    "q": "`int i = 5; if (1) { i = 99; } printf(\"%d\", i);` kodu ekrana ne basar?",
    "options": [
      "99",
      "Derleme hatası",
      "5",
      "0"
    ],
    "answer": 0,
    "exp": "Başında `int` olmadığı için yeni değişken açılmaz, doğrudan dıştaki `i` `99` olur."
  },
  {
    "id": "sd10",
    "tag": "AGPDers9 s. 14",
    "q": "`main()` altına yazılan `int carp(int a, int b)` için doğru prototip hangisidir?",
    "options": [
      "carp(int a, b);",
      "void carp(int, int);",
      "int carp(int, int)",
      "int carp(int, int);"
    ],
    "answer": 3,
    "exp": "Prototipte dönüş tipi, ad, parametre tipleri ve sonunda `;` bulunmalıdır."
  },
  {
    "id": "sd11",
    "tag": "AGPDers9 s. 13",
    "q": "`float bol(int a, int b) { return a / b; }` fonksiyonu `bol(7, 2)` için ne döndürür?",
    "options": [
      "3.50",
      "3.00",
      "0.50",
      "4.00"
    ],
    "answer": 1,
    "exp": "`a / b` iki tamsayı arasında yapıldığı için önce `3` üretir, sonra `float` `3.00` döner."
  },
  {
    "id": "sd12",
    "tag": "AGPDers9 s. 11",
    "q": "Bir fonksiyonda `return 10;` çalıştıktan hemen sonraki `printf(\"Merhaba\");` satırı ne yapar?",
    "options": [
      "Hiç çalışmaz, fonksiyon `return` anında biter.",
      "Önce `Merhaba` yazar, ardından `10` döndürür.",
      "`return` değerini `0`'a çevirerek çalışmaya devam eder.",
      "`10` döndükten hemen sonra ekrana `Merhaba` yazar."
    ],
    "answer": 0,
    "exp": "`return` ifadesi fonksiyonu anında sonlandırıp kontrolü çağırana geri verir."
  },
  {
    "id": "sd13",
    "tag": "AGPDers8 s. 3",
    "q": "`goto hedef;` komutuyla atlanacak etiket satırı hangisidir?",
    "options": [
      "hedef;",
      "#hedef",
      "@hedef:",
      "hedef:"
    ],
    "answer": 3,
    "exp": "`goto` etiketleri iki nokta üst üste (`:`) ile tanımlanır."
  },
  {
    "id": "sd14",
    "tag": "AGPDers9 s. 8",
    "q": "İlk değer verilmeyen global `int toplam;` ile yerel `int sayac;` başlangıçta ne taşır?",
    "options": [
      "Her ikisi de otomatik olarak `0` değeriyle başlar.",
      "`toplam` `0`, `sayac` rastgele çöp değer taşır.",
      "Her ikisi de bellekte rastgele çöp değer taşır.",
      "`toplam` çöp değer, `sayac` otomatik `0` taşır."
    ],
    "answer": 1,
    "exp": "Global değişkenler otomatik `0` ile başlatılır; yerel değişkenler ilk değer verilmezse çöp değer taşır."
  },
  {
    "id": "sd15",
    "tag": "AGPDers8 s. 17",
    "q": "Aynı C programında iki ayrı `main()` fonksiyonu yazılırsa ne olur?",
    "options": [
      "Yukarıda yazılan `main()` çalışır, alttaki sessizce atlanır.",
      "Derleme/bağlama hatası verir; her programda tek `main()` olur.",
      "Altta yazılan `main()` üsttekinin yerine geçerek çalışır.",
      "İki `main()` aynı anda paralel olarak çalışmaya başlar."
    ],
    "answer": 1,
    "exp": "Her C programında yalnızca bir tek `main()` giriş noktası bulunabilir."
  }
];

const ARRAY_INIT_QUIZ = [
  {
    "id": "aq1",
    "tag": "diziler.pdf s. 12",
    "q": "`int a[5] = {7, 2};` tanımında `a[3]` elemanının değeri nedir?",
    "options": [
      "7",
      "Rastgele çöp değer",
      "0",
      "2"
    ],
    "answer": 2,
    "exp": "Eksik ilk değerlerde kalan tüm elemanlar otomatik `0` olur."
  },
  {
    "id": "aq2",
    "tag": "diziler.pdf s. 12",
    "q": "`int a[3] = {1, 2, 3, 4};` yazımı C dilinde ne sonuç doğurur?",
    "options": [
      "Tüm elemanlar 0 yapılır",
      "Boyut aşıldığı için derleme hatası",
      "4. eleman atılır, sorunsuz çalışır",
      "Dizi otomatik 4 elemanlı olur"
    ],
    "answer": 1,
    "exp": "Belirtilen boyuttan fazla ilk değer verilmesi yazım/derleme hatasıdır."
  },
  {
    "id": "aq3",
    "tag": "diziler.pdf s. 13",
    "q": "`main()` içinde `int b[4];` tanımlandığında `b[0]` değeri için hangisi doğrudur?",
    "options": [
      "Her zaman `0` değerini taşır.",
      "Derleme hatası verir.",
      "Her zaman `1` değerini taşır.",
      "Rastgele (çöp) bellek değeri taşır."
    ],
    "answer": 3,
    "exp": "İlk değer atanmayan yerel dizilerde bellekteki rastgele eski veriler bulunur."
  },
  {
    "id": "aq4",
    "tag": "diziler.pdf s. 13",
    "q": "`int x[] = {9, 4, 6, 1, 8};` dizisinin son elemanı hangisidir?",
    "options": [
      "x[4] = 8",
      "Boyutsuz tanım geçersizdir",
      "x[5] = 8",
      "x[4] = 0"
    ],
    "answer": 0,
    "exp": "Derleyici 5 elemanlı dizi açar; indisler `0..4` olduğundan son eleman `x[4] = 8`."
  },
  {
    "id": "aq5",
    "tag": "diziler.pdf s. 9",
    "q": "`int a[4] = {10, 20, 30, 40};` ve `i = 1` için `a[i] + 1` kaçtır?",
    "options": [
      "30",
      "21",
      "31",
      "11"
    ],
    "answer": 1,
    "exp": "`a[1] = 20`, üzerine 1 eklenince `21` olur (`a[i+1]` olsaydı `30` olurdu)."
  },
  {
    "id": "aq6",
    "tag": "diziler.pdf s. 9",
    "q": "`int a[4] = {10, 20, 30, 40};` ve `i = 1` için `a[i + 1]` kaçtır?",
    "options": [
      "30",
      "20",
      "21",
      "40"
    ],
    "answer": 0,
    "exp": "`a[1 + 1] = a[2] = 30`."
  },
  {
    "id": "aq7",
    "tag": "ASÜ Çıkmış • diziler.pdf",
    "q": "3×3 boyutlu `A` matrisinin tam ortasındaki eleman hangisidir?",
    "options": [
      "A[1][1]",
      "A(1,1)",
      "A[2][2]",
      "A[2,2]"
    ],
    "answer": 0,
    "exp": "Satır ve sütun `0, 1, 2` indisli olduğundan tam orta hücre `A[1][1]`'dir."
  },
  {
    "id": "aq8",
    "tag": "diziler.pdf s. 24",
    "q": "`int m[3][4] = {{4,5,3,1},{0,4,3,1},{1,9,7,2}};` matrisinde `m[1][3]` kaçtır?",
    "options": [
      "3",
      "7",
      "1",
      "9"
    ],
    "answer": 2,
    "exp": "1. satır `{0, 4, 3, 1}`, bu satırın 3. indisi son eleman olan `1`'dir."
  },
  {
    "id": "aq9",
    "tag": "diziler.pdf s. 22",
    "q": "`int mat[4][6];` matrisinin toplam eleman sayısı ve son indisi nedir?",
    "options": [
      "24 eleman, mat[4][6]",
      "24 eleman, mat[3][5]",
      "24 eleman, mat[5][3]",
      "10 eleman, mat[3][5]"
    ],
    "answer": 1,
    "exp": "`4 * 6 = 24` eleman; satır `0..3`, sütun `0..5` -> son hücre `mat[3][5]`."
  },
  {
    "id": "aq10",
    "tag": "diziler.pdf s. 5",
    "q": "`int` 4 bayt iken `int k[5][2];` dizisi bellekte kaç bayt tutar?",
    "options": [
      "28 bayt",
      "20 bayt",
      "10 bayt",
      "40 bayt"
    ],
    "answer": 3,
    "exp": "`5 * 2 = 10` eleman × `4 bayt` = `40 bayt`."
  },
  {
    "id": "aq11",
    "tag": "diziler.pdf s. 4",
    "q": "Ders notuna göre aşağıdakilerden hangisi geçerli dizi tanımıdır?",
    "options": [
      "int[8] d;",
      "#define N 8  ve  int d[N];",
      "int d[];",
      "int d(8);"
    ],
    "answer": 1,
    "exp": "Sembolik sabit (`#define N 8`) ile `int d[N];` geçerlidir; ilk değersiz `int d[];` geçersizdir."
  },
  {
    "id": "aq12",
    "tag": "diziler.pdf s. 15",
    "q": "`int n[5];` dizisini tersten yazdırmak için `for` sınırları ne olmalıdır?",
    "options": [
      "for (i = 5; i >= 1; i--)",
      "for (i = 4; i > 0; i--)",
      "for (i = 5; i >= 0; i--)",
      "for (i = 4; i >= 0; i--)"
    ],
    "answer": 3,
    "exp": "5 elemanlı dizide geçerli indisler `4, 3, 2, 1, 0` sırasındadır."
  },
  {
    "id": "aq13",
    "tag": "diziler.pdf s. 28",
    "q": "4×6 matrisin her sütun toplamını tutan `sutun` dizisi nasıl tanımlanmalıdır?",
    "options": [
      "int sutun[24] = {0};",
      "int sutun[4] = {0};",
      "int sutun[6] = {0};",
      "int sutun[6];"
    ],
    "answer": 2,
    "exp": "6 sütun vardır ve toplama öncesi her sütun toplamı `0` ile başlatılmalıdır."
  },
  {
    "id": "aq14",
    "tag": "diziler.pdf s. 20",
    "q": "C dilinde çok boyutlu diziler bellekte nasıl saklanır ve en az kaç boyut desteklenir?",
    "options": [
      "Bellekte ardışık saklanır; en fazla 2 boyut desteklenir.",
      "Sütunlar ayrı adreslerde saklanır; en az 16 boyut desteklenir.",
      "Bellekte ardışık saklanır; en az 12 boyut desteklenir.",
      "Satırlar ayrı adreslerde saklanır; en fazla 3 boyut desteklenir."
    ],
    "answer": 2,
    "exp": "`diziler.pdf` s. 20: Çok boyutlu diziler de bellekte ardışık tutulur ve C en az 12 boyutu destekler."
  },
  {
    "id": "aq15",
    "tag": "diziler.pdf s. 10",
    "q": "`int v[4] = {2, 5, 1, 8};` dizisinde `v[v[2]]` ifadesinin değeri nedir?",
    "options": [
      "5",
      "2",
      "8",
      "1"
    ],
    "answer": 0,
    "exp": "`v[2] = 1` olduğundan `v[v[2]] = v[1] = 5`."
  }
];

const TRAP_DUELS = [
  {
    "id": "td1",
    "tag": "Çıkmış Tuzak • Ders 7",
    "q": "`A = 10, B = 20` için `B *= A * A;` ile `B *= B;` sonuçları sırasıyla nedir?",
    "options": [
      "2000 ve 200",
      "100 ve 400",
      "200 ve 400",
      "2000 ve 400"
    ],
    "answer": 3,
    "exp": "`B *= A * A` -> `20 * 100 = 2000`; `B *= B` -> `20 * 20 = 400`."
  },
  {
    "id": "td2",
    "tag": "Çıkmış Tuzak • Ders 6",
    "q": "`int y = 5, z = 2;` iken `(float)y / z` ile `(float)(y / z)` sırasıyla nedir?",
    "options": [
      "2.0 ve 2.0",
      "2.5 ve 2.0",
      "2.5 ve 2.5",
      "2.0 ve 2.5"
    ],
    "answer": 1,
    "exp": "İlkinde önce `y` `5.0` olur (`2.5`); ikincisinde önce `5/2=2` bulunur sonra `2.0` olur."
  },
  {
    "id": "td3",
    "tag": "Çıkmış Tuzak • Ders 5",
    "q": "Hangisi karşılaştırma operatörü DEĞİL, atama operatörüdür?",
    "options": [
      "==",
      "!=",
      "<=",
      "="
    ],
    "answer": 3,
    "exp": "`=` atama, `==` eşitlik karşılaştırması yapar."
  },
  {
    "id": "td4",
    "tag": "Çıkmış Tuzak • Ders 6",
    "q": "`switch` içinde `case 1:` sonuna `break;` yazılmazsa ne olur?",
    "options": [
      "Doğrudan `default:` bloğuna atlanır.",
      "`case 2:` kodları da koşulsuz çalışır (fall-through).",
      "Derleyici hemen sözdizimi hatası verir.",
      "`switch` kendiliğinden `case 1:` bitince çıkar."
    ],
    "answer": 1,
    "exp": "`break` unutulursa akış alt `case` bloklarına taşar."
  },
  {
    "id": "td5",
    "tag": "Çıkmış Tuzak • Ders 5",
    "q": "`scanf(\"%d\", sayi);` yazımındaki hata nedir?",
    "options": [
      "`sayi` önünde `&` adres operatörü eksiktir.",
      "Çift tırnak yerine tek tırnak kullanılmalıdır.",
      "`scanf` sonuna noktalı virgül konmamalıdır.",
      "`%d` yerine `&d` yazılması gerekir."
    ],
    "answer": 0,
    "exp": "Doğru yazım `scanf(\"%d\", &sayi);` şeklindedir."
  },
  {
    "id": "td6",
    "tag": "Tuzak • Ders 7",
    "q": "`for (i = 0; i < 5; i++); printf(\"%d\", i);` ekrana ne yazar?",
    "options": [
      "0",
      "01234",
      "5",
      "4"
    ],
    "answer": 2,
    "exp": "`for(...);` sonundaki `;` boş döngü yapar; döngü bitince tek kez `5` basılır."
  },
  {
    "id": "td7",
    "tag": "Tuzak • Ders 6",
    "q": "`int x = 0; if (x = 4) printf(\"A\"); else printf(\"B\");` çıktısı nedir?",
    "options": [
      "4",
      "Derleme hatası",
      "A",
      "B"
    ],
    "answer": 2,
    "exp": "`x = 4` ataması `4` (doğru) üretir, bu yüzden `A` yazılır."
  },
  {
    "id": "td8",
    "tag": "Tuzak • Ders 6",
    "q": "`int x = 2; if (x > 9); printf(\"Selam\");` çıktısı nedir?",
    "options": [
      "Selam",
      "Hiçbir şey yazmaz",
      "2",
      "Derleme hatası"
    ],
    "answer": 0,
    "exp": "`if(...);` sonundaki `;` gövdeyi bitirir; `printf` her zaman çalışır."
  },
  {
    "id": "td9",
    "tag": "Tuzak • Ders 7",
    "q": "`int i = 5; printf(\"%d %d\", i++, i);` yerine güvenli `b = i++; printf(\"%d %d\", b, i);` ne basar?",
    "options": [
      "5 5",
      "6 5",
      "6 6",
      "5 6"
    ],
    "answer": 3,
    "exp": "`b` eski değer `5`'i alır, ardından `i` `6` olur."
  },
  {
    "id": "td10",
    "tag": "Tuzak • Ders 7",
    "q": "`int i = 0; while (i++ < 4)` döngüsü kaç kez çalışır ve çıkınca `i` kaç olur?",
    "options": [
      "4 kez çalışır, çıkınca i = 4",
      "5 kez çalışır, çıkınca i = 5",
      "4 kez çalışır, çıkınca i = 5",
      "3 kez çalışır, çıkınca i = 4"
    ],
    "answer": 2,
    "exp": "`0,1,2,3` için girer (4 kez). `4 < 4` yanlış çıkar ama `i++` yine çalışıp `i = 5` yapar."
  },
  {
    "id": "td11",
    "tag": "Tuzak • Ders 8",
    "q": "`#define S 10;` yazımındaki gizli hata nedir?",
    "options": [
      "Makro sonundaki `;` karakteri ikame edilen her yere kopyalanır.",
      "Makro adı en az iki harften oluşmak zorundadır.",
      "`#define` yalnızca ondalıklı sayılarla kullanılabilir.",
      "Başına `int` yazılmadığı için önişlemci görmez."
    ],
    "answer": 0,
    "exp": "`#define` satırlarının sonuna noktalı virgül (`;`) konmaz."
  },
  {
    "id": "td12",
    "tag": "Tuzak • Ders 9",
    "q": "Slayt 13 hatası: `float bolum = 2.5f;` değerini `printf(\"%d\", bolum);` ile basmak neden yanlıştır?",
    "options": [
      "`float` değişkeni `%d` ile değil `%f` ile yazdırılmalıdır.",
      "`%d` yalnızca `double` içindir, `float` için `%c` kullanılır.",
      "`float` yalnızca `scanf` ile okunur, `printf` ile basılamaz.",
      "`bolum` adı C dilinde ayrılmış bir anahtar sözcüktür."
    ],
    "answer": 0,
    "exp": "`float` için `%f` (veya `%.2f`) kullanılır; `%d` yalnızca tamsayı içindir."
  },
  {
    "id": "td13",
    "tag": "Tuzak • Ders 7",
    "q": "`int j = 3, x = 2; j *= 4 + x;` sonucunda `j` kaç olur?",
    "options": [
      "14",
      "18",
      "9",
      "20"
    ],
    "answer": 1,
    "exp": "`j = 3 * (4 + 2) = 18` olur (`3 * 4 + 2 = 14` değil!)."
  },
  {
    "id": "td14",
    "tag": "Tuzak • Ders 5",
    "q": "`int x = 15;` için `10 <= x <= 12` C ifadesi ne değer üretir?",
    "options": [
      "15",
      "0 (Yanlış)",
      "Derleme hatası",
      "1 (Doğru)"
    ],
    "answer": 3,
    "exp": "Soldan sağa `(10 <= 15)` -> `1`, ardından `1 <= 12` -> `1` çıkar! Doğrusu `x >= 10 && x <= 12`."
  },
  {
    "id": "td15",
    "tag": "Çıkmış Tuzak • Ders 4",
    "q": "`(11010101)₂` sayısını onaltılığa çevirirken `1101` hangi harftir?",
    "options": [
      "C (12)",
      "D (13)",
      "E (14)",
      "B (11)"
    ],
    "answer": 1,
    "exp": "`8 + 4 + 0 + 1 = 13 = D`, sağdaki `0101 = 5` -> `D5`."
  },
  {
    "id": "td16",
    "tag": "Çıkmış Tuzak • Ders 3",
    "q": "`X = 0` başlayıp yaz→artır→sor döngüsünde 50 kez yazmak için neden `X < 50` konur?",
    "options": [
      "50. yazımdan sonra `X = 50` olur ve `50 < 50` yanlış çıkıp durur.",
      "`X <= 50` yazılırsa yalnızca 49 kez yazılmış olur.",
      "İlk yazımdan önce `X = 50` yapıldığı için geri sayar.",
      "50. yazımda `X = 49` kaldığı için `49 < 50` ile döngü biter."
    ],
    "answer": 0,
    "exp": "`X <= 50` konulsaydı 51 kez yazardı; `X < 50` tam 50 kez yazdırır."
  },
  {
    "id": "td17",
    "tag": "Çıkmış Tuzak • Ders 5",
    "q": "Önişlemci direktifleri derlemeden ÖNCE mi, SONRA mı çalışır?",
    "options": [
      "Yalnızca hata çıkınca çalışır.",
      "Program çalıştırılırken çalışır.",
      "Derlemeden önce çalışır.",
      "Derlemeden sonra çalışır."
    ],
    "answer": 2,
    "exp": "Önişlemci (`#include`, `#define`, `#ifdef`) kodu derleyiciye girmeden önce hazırlar."
  },
  {
    "id": "td18",
    "tag": "Tuzak • Ders 6",
    "q": "`switch (f)` yapısında `float f = 1.0f;` kullanmak neden hatalıdır?",
    "options": [
      "`switch` en az 3 `case` olmadan çalışmaz.",
      "`float` değişkeni `1.0f` ile başlatılamaz.",
      "`switch` yalnızca tamsayı ve `char` ifadeleri kabul eder.",
      "`f` değişken adı `float` için yasaktır."
    ],
    "answer": 2,
    "exp": "`switch` parantezinde `float` veya `double` kullanılamaz."
  },
  {
    "id": "td19",
    "tag": "Tuzak • Diziler",
    "q": "`int a[5] = {10, 20, 30, 40, 50};` dizisinde `a[5]` geçerli midir?",
    "options": [
      "Evet, otomatik olarak `0` döndürerek diziyi sonlandırır.",
      "Hayır, ama C otomatik olarak `a[0]` değerine geri sarar.",
      "Evet, 5. eleman olan `50` değerini güvenli biçimde verir.",
      "Hayır, geçerli son eleman `a[4]`'tür; `a[5]` sınır dışı taşmadır."
    ],
    "answer": 3,
    "exp": "5 elemanlı dizinin geçerli indisleri `0, 1, 2, 3, 4`'tür."
  },
  {
    "id": "td20",
    "tag": "Tuzak • Ders 7",
    "q": "`do { ... } while (x < 5)` satırında eksik olan karakter nedir?",
    "options": [
      "Koşulun başına `#` işareti",
      "Sondaki noktalı virgül (`;`)",
      "`do` kelimesinden sonra iki nokta (`:`)",
      "`while` öncesinde virgül (`,`)"
    ],
    "answer": 1,
    "exp": "`do { ... } while (koşul);` yapısında sondaki `;` zorunludur."
  }
];

const MINI_CHECKS = {
  "u1": [
    {
      "id": "m1",
      "q": "`int i = 4; printf(\"%d %d\", ++i, i);` yerine iki satırda `int a = i++; int b = ++i;` çalıştırılırsa `a` ve `b` sırasıyla ne olur?",
      "options": [
        "5 ve 5",
        "5 ve 6",
        "4 ve 5",
        "4 ve 6",
        "6 ve 6"
      ],
      "answer": "D",
      "exp": "`a = i++` önce 4'ü verir (`i=5`), sonra `b = ++i` `i`'yi 6 yapıp `b`'ye 6 atar."
    },
    {
      "id": "m2",
      "q": "`int x = 8;` iken `do { x += 2; } while (x < 5);` döngüsü bittiğinde `x` kaçtır?",
      "options": [
        "6",
        "12",
        "5",
        "8",
        "10"
      ],
      "answer": "E",
      "exp": "`do-while` koşul yanlış olsa da 1 kez çalışır: `8 + 2 = 10`, sonra `10 < 5` yanlış çıkıp durur."
    },
    {
      "id": "m3",
      "q": "`int m = 5; int r = (m % 2 == 0) ? m * 2 : m + 3;` sonucunda `r` kaçtır?",
      "options": [
        "10",
        "5",
        "2",
        "15",
        "8"
      ],
      "answer": "E",
      "exp": "`5 % 2 == 0` yanlış olduğu için `:` sağındaki `m + 3 = 8` seçilir."
    }
  ],
  "u2": [
    {
      "id": "m4",
      "q": "Bir makroyu önceden tanımlanmamışsa tanımlamak için hangi önişlemci direktifi kullanılır?",
      "options": [
        "#include",
        "#undef",
        "#endif",
        "#ifndef",
        "#ifdef"
      ],
      "answer": "D",
      "exp": "`#ifndef MAKRO` ('tanımlı değilse') koşulu sağlar."
    },
    {
      "id": "m5",
      "q": "`goto` deyiminin çok kullanılması ders notunda hangi kavramla eleştirilir?",
      "options": [
        "Sonsuz tip",
        "Yığın taşması",
        "Kısa devre",
        "Ölü bellek",
        "Spagetti kod"
      ],
      "answer": "E",
      "exp": "AGPDers8 s. 2: `goto` aşırı kullanıldığında okunması zor spagetti kod oluşturur."
    },
    {
      "id": "m6",
      "q": "`void yaz(int a)` çağrısında `yaz(12);` yazıldığında `a` ve `12` sırasıyla nedir?",
      "options": [
        "Etiket ve makro",
        "Global ve lokal",
        "Parametre ve argüman",
        "Tip ve prototip",
        "Argüman ve parametre"
      ],
      "answer": "C",
      "exp": "Tanımdaki `a` parametre, çağrıda gönderilen `12` argümandır."
    }
  ],
  "u3": [
    {
      "id": "m7",
      "q": "Global bir değişken iki fonksiyon arasına yazılırsa hangi fonksiyon ona erişebilir?",
      "options": [
        "Tanımdan önce gelen (üstteki) fonksiyon",
        "Tanımdan sonra gelen (alttaki) fonksiyon",
        "Dosyadaki tüm fonksiyonlar eşit olarak",
        "Hiçbir fonksiyon erişemez, hata verir",
        "Yalnızca `void` dönüşlü fonksiyonlar"
      ],
      "answer": "B",
      "exp": "Global değişken yalnızca tanımlandığı satırın altındaki fonksiyonlarca görülür."
    },
    {
      "id": "m8",
      "q": "Aynı dosyada fonksiyon gövdesi `main()` altına yazılırsa üste ne eklenmelidir?",
      "options": [
        "Sonunda `;` bulunan fonksiyon prototipi",
        "Yalnızca `goto` atlama etiketi",
        "Fonksiyonun tüm gövdesinin bir kopyası",
        "`#undef` ile fonksiyon adı iptali",
        "Yeni bir `main()` yardımcı bloğu"
      ],
      "answer": "A",
      "exp": "Üste `int toplama(int, int);` gibi prototip yazılır."
    },
    {
      "id": "m9",
      "q": "`int i = 7; { int i = 40; } printf(\"%d\", i);` kodu ekrana ne basar?",
      "options": [
        "0",
        "47",
        "40",
        "7",
        "33"
      ],
      "answer": "D",
      "exp": "İç bloktaki `int i = 40;` yalnızca o blokta yaşar; dıştaki `i` `7` kalır."
    }
  ],
  "u4": [
    {
      "id": "m10",
      "q": "`int a[5] = {8, 3};` tanımında `a[2] + a[4]` kaçtır?",
      "options": [
        "Rastgele değer",
        "3",
        "0",
        "8",
        "11"
      ],
      "answer": "C",
      "exp": "Eksik kalan `a[2]`, `a[3]`, `a[4]` elemanları otomatik `0` atanır."
    },
    {
      "id": "m11",
      "q": "`int d[4] = {5, 12, 19, 25};` ve `i = 1` için `d[i] + 1` ve `d[i + 1]` sırasıyla nedir?",
      "options": [
        "13 ve 19",
        "19 ve 20",
        "19 ve 13",
        "6 ve 12",
        "13 ve 13"
      ],
      "answer": "A",
      "exp": "`d[1] + 1 = 12 + 1 = 13`; `d[1 + 1] = d[2] = 19`."
    },
    {
      "id": "m12",
      "q": "`int m[3][4];` matrisinin toplam eleman sayısı ve son elemanı hangisidir?",
      "options": [
        "7 eleman, m[2][3]",
        "12 eleman, m[3][2]",
        "16 eleman, m[2][3]",
        "12 eleman, m[3][4]",
        "12 eleman, m[2][3]"
      ],
      "answer": "E",
      "exp": "3 satır (`0..2`) ve 4 sütun (`0..3`): `3 * 4 = 12` eleman, son hücre `m[2][3]`."
    }
  ],
  "u5": [
    {
      "id": "m13",
      "q": "Aşağıdakilerden hangisi C dilinde geçerli bir değişken adıdır?",
      "options": [
        "ders notu",
        "1ders_notu",
        "ders_notu1",
        "int",
        "ders-notu"
      ],
      "answer": "C",
      "exp": "Değişken adı rakamla başlayamaz, boşluk/tire içeremez ve anahtar sözcük olamaz."
    },
    {
      "id": "m14",
      "q": "`printf(\"%d %d\", 17 / 4, 17 % 4);` çıktısı hangisidir?",
      "options": [
        "4 1",
        "5 1",
        "4 4",
        "1 4",
        "4.25 1"
      ],
      "answer": "A",
      "exp": "Tamsayı bölümü `4`, mod kalanı `1`."
    },
    {
      "id": "m15",
      "q": "Önişlemci direktifleri ne zaman yürütülür?",
      "options": [
        "`main()` fonksiyonu bittikten sonra",
        "Sadece hata ayıklayıcı açıldığında",
        "Kullanıcı `scanf` ile veri girerken",
        "Program derlendikten hemen sonra",
        "Program derlenmeden hemen önce"
      ],
      "answer": "E",
      "exp": "Önişlemci (`#include`, `#define`) derleyici çalışmadan önce kodu işler."
    }
  ],
  "u6": [
    {
      "id": "m16",
      "q": "`int a = 3, b = 2;` iken `printf(\"%.1f\", (float)a / b);` ekrana ne yazar?",
      "options": [
        "1.5",
        "1.0",
        "0.5",
        "2.0",
        "1"
      ],
      "answer": "A",
      "exp": "`(float)a` ile `3.0 / 2 = 1.5` hesaplanır."
    },
    {
      "id": "m17",
      "q": "`int k = 1; switch (k) { case 1: printf(\"X\"); case 2: printf(\"Y\"); break; }` çıktısı nedir?",
      "options": [
        "YX",
        "XY",
        "X",
        "Y",
        "Hiçbir şey"
      ],
      "answer": "B",
      "exp": "`case 1` sonunda `break` olmadığı için `case 2` de çalışır: `XY`."
    },
    {
      "id": "m18",
      "q": "`int a = 2; if (a > 10); printf(\"OK\");` kodu ekrana ne basar?",
      "options": [
        "Derleme hatası",
        "Hiçbir şey",
        "10",
        "OK",
        "2"
      ],
      "answer": "D",
      "exp": "`if(...);` sonundaki noktalı virgül boş gövde yapar; `OK` koşulsuz yazılır."
    }
  ],
  "u7": [
    {
      "id": "m19",
      "q": "Akış şemasında karar/koşul sınaması hangi sembolle çizilir?",
      "options": [
        "Daire",
        "Eşkenar dörtgen (baklava)",
        "Elips",
        "Dikdörtgen",
        "Paralelkenar"
      ],
      "answer": "B",
      "exp": "Karar ve dallanma adımları eşkenar dörtgen (baklava) içine yazılır."
    },
    {
      "id": "m20",
      "q": "`(11001010)₂` sayısının onaltılık (hex) karşılığı hangisidir?",
      "options": [
        "CB",
        "BA",
        "CA",
        "DA",
        "C8"
      ],
      "answer": "C",
      "exp": "`1100 = 12 (C)`, `1010 = 10 (A)` -> `CA`."
    },
    {
      "id": "m21",
      "q": "8 bitlik `00001100` (`+12`) sayısının 2'ye tümleyeni (`-12`) hangisidir?",
      "options": [
        "11110011",
        "11110100",
        "11100100",
        "11110101",
        "10001100"
      ],
      "answer": "B",
      "exp": "1'e tümleyen `11110011`, `+1` eklenince `11110100` elde edilir."
    }
  ]
};
