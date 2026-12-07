export type RefItem = {
  label: string;
  example: string;
  desc: string;
};

export type StudySection = {
  title: string;
  body: string;
  items?: RefItem[];
  code?: string;
  pitfall?: string;
};

export type TopicMateri = {
  synopsis: string;
  tags: string[];
  sections: StudySection[];
  playground: string;
};

export const MATERI_CONTENT: Record<string, TopicMateri> = {
  // ==================== UNIT 1 ====================
  u1l1: {
    synopsis: "Tampilkan teks dan angka dengan print(), pisahkan beberapa item dengan koma, serta dokumentasikan kode menggunakan komentar #.",
    tags: ["print()", "multi-argumen", "komentar #"],
    sections: [
      {
        title: "1. Menampilkan Output dengan print()",
        body: "print() mengirim nilai ke terminal. Bungkus teks dengan tanda kutip, atau masukkan angka secara langsung.",
        code: `print("Hello, Python!")
print(42)`,
      },
      {
        title: "2. Komentar dengan #",
        body: "Python mengabaikan semua yang ditulis setelah tanda # dalam satu baris. Gunakan komentar untuk meninggalkan catatan bagi manusia.",
        code: `# Diabaikan oleh Python
print("Berjalan!")  # Catatan sebaris`,
        pitfall: "Python hanya menggunakan # untuk komentar—bukan // atau /* */.",
      },
    ],
    playground: `print("Halo,", "Dunia!")
print("Skor:", 100)`,
  },

  u1l2: {
    synopsis: "Buat string menggunakan kutip tunggal atau ganda, gabungkan dengan +, dan ulangi teks dengan *.",
    tags: ["str", "tanda kutip", "gabung +", "ulang *"],
    sections: [
      {
        title: "1. Kutip Tunggal vs Kutip Ganda",
        body: "Baik '...' maupun \"...\" sama-sama membuat string. Pastikan tanda kutip pembuka dan penutupnya cocok!",
        code: `print("Python")
print('Berhasil!')`,
      },
      {
        title: "2. Menggabungkan & Mengulang String",
        body: "Gunakan + untuk menyambungkan string, dan * untuk mengulang string berkali-kali.",
        code: `print("Py" + "Learn")
print("Gas! " * 3)`,
        pitfall: "Mencampur string dan angka dengan + menyebabkan TypeError. Konversi angkanya dulu atau pisahkan dengan koma di dalam print().",
      },
    ],
    playground: `first = "Ada"
last = "Lovelace"
print(first + " " + last)`,
  },

  u1l3: {
    synopsis: "Simpan data ke dalam variabel dengan = dan ikuti aturan penamaan snake_case di Python.",
    tags: ["assignment =", "snake_case", "aturan penamaan"],
    sections: [
      {
        title: "1. Mengisi Variabel",
        body: "Tulis nama = nilai. Label berada di sisi kiri dan nilai yang disimpan berada di sisi kanan.",
        code: `player = "Ada"
level = 1
print(player, level)`,
      },
      {
        title: "2. Nama yang Valid vs Tidak Valid",
        body: "Nama boleh berisi huruf, angka, dan garis bawah _, tetapi tidak boleh diawali angka atau memakai spasi/tanda hubung.",
        items: [
          { label: "user_age", example: "Valid", desc: "Gaya penulisan snake_case standar di Python." },
          { label: "2age", example: "Tidak Valid", desc: "Tidak boleh diawali dengan angka." },
          { label: "user-age", example: "Tidak Valid", desc: "Tanda hubung dibaca sebagai pengurangan." },
          { label: "class / if", example: "Tidak Valid", desc: "Keyword bawaan Python tidak boleh dijadikan nama." },
        ],
      },
    ],
    playground: `hero_name = "Guido"
hp = 100
print(hero_name, hp)`,
  },

  u1l4: {
    synopsis: "Perbarui nilai variabel seiring waktu dan gunakan operator ringkas +=, -=, *=.",
    tags: ["reassignment", "+=", "-=", "*="],
    sections: [
      {
        title: "1. Memperbarui Nilai",
        body: "x = x + 5 membaca nilai x saat ini, menambahkan 5, lalu menyimpan hasil barunya kembali ke x.",
        code: `xp = 10
xp = xp + 5
xp += 10
xp -= 3
print(xp)`,
        pitfall: "Membaca variabel sebelum memberinya nilai akan memunculkan NameError.",
      },
    ],
    playground: `coins = 20
coins += 15
coins -= 5
print("Koin:", coins)`,
  },

  u1l5: {
    synopsis: "Bedakan bilangan bulat (int) dari bilangan desimal (float) dan lihat kapan pembagian menghasilkan float.",
    tags: ["int", "float", "desimal", "pembagian /"],
    sections: [
      {
        title: "1. int vs float",
        body: "Bilangan bulat seperti -5, 0, 42 bertipe int. Angka apa pun yang memiliki titik desimal seperti 3.14 atau 4.0 bertipe float.",
        items: [
          { label: "int", example: "-7, 0, 42", desc: "Bilangan bulat utuh tanpa desimal." },
          { label: "float", example: "3.14, 4.0, -0.5", desc: "Angka dengan titik desimal." },
        ],
        code: `print(type(42))
print(type(4.0))
print(8 / 2)`,
      },
    ],
    playground: `whole = 10
dec = 2.5
print(whole / 2, type(whole / 2))`,
  },

  u1l6: {
    synopsis: "Gunakan seluruh operator aritmetika Python: +, -, *, /, floor division //, modulo %, dan pangkat **.",
    tags: ["+", "-", "*", "/", "//", "%", "**"],
    sections: [
      {
        title: "1. Operator Standar & Khusus",
        body: "Selain matematika dasar, Python menyediakan floor division (//), sisa bagi (%), dan pangkat (**).",
        items: [
          { label: "7 // 2", example: "3", desc: "Floor division membuang sisa desimal." },
          { label: "7 % 2", example: "1", desc: "Modulo mengembalikan sisa hasil bagi." },
          { label: "2 ** 4", example: "16", desc: "Perpangkatan (2 pangkat 4)." },
        ],
        code: `print(17 // 5)
print(17 % 5)
print(2 ** 5)`,
        pitfall: "Python menggunakan ** untuk perpangkatan, BUKAN ^.",
      },
    ],
    playground: `print("Floor:", 13 // 4)
print("Sisa:", 13 % 4)
print("Pangkat:", 3 ** 3)`,
  },

  u1l7: {
    synopsis: "Bekerja dengan nilai kebenaran logika (bool: True / False) dan penanda kosong (NoneType: None).",
    tags: ["bool", "True / False", "None", "NoneType"],
    sections: [
      {
        title: "1. bool & None",
        body: "Boolean merepresentasikan kondisi ya/tidak dengan huruf kapital True atau False. None berarti 'belum ada nilai'.",
        items: [
          { label: "bool", example: "True, False", desc: "Harus diawali huruf kapital T atau F." },
          { label: "NoneType", example: "None", desc: "Merepresentasikan nilai yang kosong atau belum tersedia." },
        ],
        code: `is_ready = True
winner = None
print(type(is_ready), type(winner))`,
        pitfall: "Menulis huruf kecil true atau false akan menyebabkan NameError di Python.",
      },
    ],
    playground: `ready = True
data = None
print(ready, data)`,
  },

  u1l8: {
    synopsis: "Periksa tipe nilai apa pun dengan type() dan konversi antar tipe dengan int(), float(), str(), serta bool().",
    tags: ["type()", "int()", "float()", "str()", "bool()"],
    sections: [
      {
        title: "1. Referensi Lengkap Tipe Data",
        body: "Gunakan type(val) untuk memeriksa tipe nilai, dan fungsi konversi seperti int(), float(), str(), serta bool() untuk mengubahnya.",
        items: [
          { label: "int('7')", example: "7", desc: "Mengubah teks angka atau memotong desimal float (int(9.9) -> 9)." },
          { label: "float('2.5')", example: "2.5", desc: "Mengubah teks atau int menjadi angka desimal." },
          { label: "str(42)", example: '"42"', desc: "Mengubah nilai apa pun menjadi teks." },
          { label: "bool(x)", example: "True/False", desc: "0, '', [], None menjadi False; nilai tak kosong menjadi True." },
        ],
        code: `print(type("7"))
print(int("7") + 3)
print("Age: " + str(20))`,
      },
    ],
    playground: `raw = "15"
num = int(raw) + 5
print(num, type(num))`,
  },

  u1l9: {
    synopsis: "Format string yang rapi berisi variabel dan ekspresi menggunakan f-string.",
    tags: ['f"..."', "{expr}", "formatting"],
    sections: [
      {
        title: "1. f-string",
        body: "Tambahkan huruf f sebelum tanda kutip dan masukkan variabel atau ekspresi apa pun di dalam kurung kurawal { }.",
        code: `name = "Ada"
xp = 50
print(f"{name} punya {xp + 10} XP")`,
        pitfall: "Lupa menulis huruf f di depan kutip akan mencetak teks literal {name}, bukan nilainya.",
      },
    ],
    playground: `item = "Tea"
price = 12
print(f"{item}: {price} coins")`,
  },

  u1l10: {
    synopsis: "Panduan ringkas sebelum mengikuti Ujian Unit 1 berwaktu (variabel, operator, tipe data, dan f-string).",
    tags: ["Ujian Unit 1", "Casting", "Operator", "Studi Kasus"],
    sections: [
      {
        title: "Materi yang Diuji di Ujian Unit 1",
        body: "Akan ada soal kuis campuran tanpa petunjuk plus studi kasus pemrograman singkat untuk mengonversi harga string dengan int() dan memformat output.",
        code: `price = int("15") - 2
print(f"Espresso: {price}")`,
      },
    ],
    playground: `item = "Espresso"
final_price = int("15") - 2
print(f"{item}: {final_price}")`,
  },

  // ==================== UNIT 2 ====================
  u2l1: {
    synopsis: "Bandingkan kesamaan (==) dan ketidaksamaan (!=) antar nilai, berbeda dari assignment (=).",
    tags: ["==", "!=", "= vs =="],
    sections: [
      {
        title: "1. == vs !=",
        body: "== memeriksa apakah dua nilai sama (termasuk tipenya); != memeriksa apakah keduanya berbeda. Keduanya menghasilkan True atau False.",
        code: `print(2 + 2 == 4)
print(5 != 3)
print(5 == "5")`,
        pitfall: "Satu = mengisi variabel; dua == membandingkan nilai.",
      },
    ],
    playground: `pin = 1234
print(pin == 1234, pin != 0)`,
  },

  u2l2: {
    synopsis: "Bandingkan besaran dan batas nilai menggunakan >, <, >=, dan <=.",
    tags: [">", "<", ">=", "<="],
    sections: [
      {
        title: "1. Operator Perbandingan",
        body: "Periksa batas angka dengan rapi—operator >= dan <= turut menyertakan nilai batasnya.",
        code: `age = 18
print(age > 18)   # False
print(age >= 18)  # True`,
      },
    ],
    playground: `score = 80
print(score >= 80, score < 100)`,
  },

  u2l3: {
    synopsis: "Jalankan kode secara kondisional dengan pernyataan if yang diakhiri tanda titik dua (:).",
    tags: ["if", "titik dua :", "blok kode"],
    sections: [
      {
        title: "1. Sintaks if",
        body: "Header if diakhiri titik dua : dan baris di dalamnya diberi indentasi 4 spasi.",
        code: `hp = 10
if hp > 0:
    print("Hidup")`,
        pitfall: "Lupa menulis titik dua (:) di akhir baris if memicu SyntaxError.",
      },
    ],
    playground: `coins = 50
if coins >= 30:
    print("Bisa beli ramuan")`,
  },

  u2l4: {
    synopsis: "Tangani cabang cadangan dengan else: dan jaga konsistensi indentasi 4 spasi.",
    tags: ["else:", "indentasi", "2 cabang"],
    sections: [
      {
        title: "1. if / else",
        body: "Saat kondisi if bernilai False, Python menjalankan blok else: yang terindentasi.",
        code: `n = 12
if n < 10:
    print("kecil")
else:
    print("besar")`,
        pitfall: "Jangan menulis kondisi setelah else—cukup tulis else: saja.",
      },
    ],
    playground: `temp = 16
if temp >= 25:
    print("Hangat")
else:
    print("Sejuk")`,
  },

  u2l5: {
    synopsis: "Rangkai beberapa pengecekan berurutan dengan rapi menggunakan elif.",
    tags: ["elif", "penilaian", "percabangan berurut"],
    sections: [
      {
        title: "1. Percabangan Ganda elif",
        body: "Python mengevaluasi if, lalu tiap elif dari atas ke bawah, dan berhenti pada cabang pertama yang bernilai True.",
        code: `score = 80
if score >= 90:
    print("A")
elif score >= 75:
    print("B")
else:
    print("C")`,
      },
    ],
    playground: `rank = 85
if rank >= 90:
    print("Emas")
elif rank >= 70:
    print("Perak")
else:
    print("Perunggu")`,
  },

  u2l6: {
    synopsis: "Gabungkan beberapa kondisi boolean dengan and (keduanya True) dan or (salah satu True).",
    tags: ["and", "or", "logika majemuk"],
    sections: [
      {
        title: "1. Menggabungkan Aturan",
        body: "Gunakan and jika semua syarat wajib terpenuhi; gunakan or jika cukup salah satu saja.",
        code: `age = 20
has_id = True
vip = False
print(age >= 18 and has_id)
print(vip or age >= 18)`,
        pitfall: "Python memakai kata and / or—bukan && atau ||.",
      },
    ],
    playground: `ticket = False
vip = True
print("Masuk:", ticket or vip)`,
  },

  u2l7: {
    synopsis: "Balikkan nilai kondisi boolean menggunakan not.",
    tags: ["not", "negasi"],
    sections: [
      {
        title: "1. Membalik Kondisi",
        body: "not membalik True menjadi False dan False menjadi True.",
        code: `banned = False
if not banned:
    print("Selamat datang!")`,
        pitfall: "Gunakan `not x`, bukan `!x` di Python.",
      },
    ],
    playground: `locked = False
print("Bisa buka:", not locked)`,
  },

  u2l8: {
    synopsis: "Sarangkan pernyataan if di dalam if lain dan pahami kapan harus meratakannya dengan and.",
    tags: ["nested if", "8 spasi", "penyederhanaan"],
    sections: [
      {
        title: "1. Nesting vs and",
        body: "Setiap blok bersarang menambah 4 spasi indentasi lagi (total 8 spasi). Jika kedua cek tidak punya logika else terpisah, gabungkan dengan and.",
        code: `key = True
power = True
if key:
    if power:
        print("Pintu terbuka")`,
      },
    ],
    playground: `online = True
admin = True
if online and admin:
    print("Dasbor siap")`,
  },

  u2l9: {
    synopsis: "Gunakan nilai truthy/falsy langsung dalam kondisi dan tulis ekspresi ternary satu baris.",
    tags: ["truthy", "falsy", "x if cond else y"],
    sections: [
      {
        title: "1. Nilai Falsy & Ternary",
        body: "Wadah kosong ('', []), angka 0, dan None dianggap False. Sintaks ternary satu baris adalah nilai_true if kondisi else nilai_false.",
        code: `name = ""
display = name if name else "Tamu"
print(display)`,
      },
    ],
    playground: `score = 72
status = "Lulus" if score >= 60 else "Gagal"
print(status)`,
  },

  u2l10: {
    synopsis: "Tinjau operator perbandingan, rantai elif, dan operator boolean sebelum mengikuti Ujian Unit 2.",
    tags: ["Ujian Unit 2", "if/elif/else", "and/or/not"],
    sections: [
      {
        title: "Persiapan Ujian Unit 2",
        body: "Perhatikan urutan prioritas operator (not -> and -> or) dan urutan cabang pada struktur if/elif/else.",
        code: `def gate(age, vip):
    if vip:
        return "VIP"
    elif age >= 18:
        return "Adult"
    return "Youth"
print(gate(15, True))`,
      },
    ],
    playground: `score = 75
if score >= 80:
    print("A")
elif score >= 70:
    print("B")`,
  },

  // ==================== UNIT 3: LIST & KOLEKSI ====================
  u3l1: {
    synopsis: "Buat list dengan tanda kurung siku [ ], simpan berbagai item, dan hitung jumlah elemen dengan len().",
    tags: ["list [ ]", "len()", "list kosong"],
    sections: [
      {
        title: "1. List & len()",
        body: "List menyimpan item secara berurutan di dalam [ ]. Gunakan len(list_saya) untuk mengecek jumlah item yang tersimpan.",
        code: `empty = []
nums = [4, 5, 6]
print(len(empty), len(nums))`,
      },
    ],
    playground: `bag = ["peta", "obor", "tali"]
print(len(bag), bag)`,
  },

  u3l2: {
    synopsis: "Baca item berdasarkan indeks mulai dari nol [0] atau indeks negatif [-1] dari belakang.",
    tags: ["indexing", "[0]", "[-1]", "IndexError"],
    sections: [
      {
        title: "1. Indeks Positif & Negatif",
        body: "Elemen pertama berada di indeks 0; elemen terakhir berada di indeks -1.",
        code: `items = ["a", "b", "c"]
print(items[0], items[-1])`,
        pitfall: "Membaca indeks di luar panjang list akan memunculkan IndexError.",
      },
    ],
    playground: `letters = ["x", "y", "z"]
print(letters[1], letters[-1])`,
  },

  u3l3: {
    synopsis: "Ambil potongan sub-list menggunakan sintaks slice list[start:stop].",
    tags: ["slicing", "[a:b]", "[:n]"],
    sections: [
      {
        title: "1. Aturan Slicing",
        body: "list[a:b] menyertakan indeks a dan berhenti SEBELUM indeks b. Mengosongkan a dimulai dari 0; mengosongkan b berlanjut hingga akhir.",
        code: `letters = ["a", "b", "c", "d"]
print(letters[1:3])
print(letters[:2])`,
      },
    ],
    playground: `nums = [10, 20, 30, 40, 50]
print(nums[1:4], nums[2:])`,
  },

  u3l4: {
    synopsis: "Ubah isi list secara langsung dengan .append(), .insert(), .pop(), dan pengisian indeks.",
    tags: [".append()", ".insert()", ".pop()", "mutasi"],
    sections: [
      {
        title: "1. Method List",
        body: "List bersifat mutable (dapat diubah). Tambah ke akhir dengan .append(x), sisipkan di indeks tertentu dengan .insert(i, x), atau hapus dengan .pop().",
        code: `nums = [1, 2]
nums.append(3)
nums[0] = 10
print(nums)`,
      },
    ],
    playground: `todo = ["kode"]
todo.append("uji")
todo.insert(0, "rencana")
print(todo)`,
  },

  u3l5: {
    synopsis: "Ganti elemen list melalui indeksnya dan gabungkan dua list menggunakan operator +.",
    tags: ["mutasi [i]", "gabung +", "ulang *"],
    sections: [
      {
        title: "1. Mengubah & Menggabungkan List",
        body: "Menulis `items[1] = nilai` langsung menimpa elemen kedua. Operator `+` menyambungkan dua list menjadi list baru tanpa mengubah list asal.",
        code: `a = [1, 2]
b = [3, 4]
a[0] = 9
print(a + b)`,
      },
    ],
    playground: `base = ["apel", "jeruk"]
extra = ["mangga"]
base[1] = "pir"
print(base + extra)`,
  },

  u3l6: {
    synopsis: "Cek keberadaan item di dalam list memakai in / not in serta hitung kemunculannya dengan .count().",
    tags: ["in", "not in", ".count()"],
    sections: [
      {
        title: "1. Pencarian & Hitung Kemunculan",
        body: "`x in daftar` menghasilkan True bila ada; `.count(x)` menghitung berapa kali nilai x muncul di dalam list.",
        code: `tags = ["a", "b", "a", "c"]
print("a" in tags)
print(tags.count("a"))`,
      },
    ],
    playground: `nums = [2, 5, 2, 8, 2]
print(5 in nums, 9 not in nums, nums.count(2))`,
  },

  u3l7: {
    synopsis: "Urutkan isi list secara langsung dari kecil ke besar menggunakan metode .sort().",
    tags: [".sort()", "urutan naik", "in-place"],
    sections: [
      {
        title: "1. Mengurutkan List dengan .sort()",
        body: "Memanggil `scores.sort()` langsung mengatur ulang isi list `scores` dari terkecil ke terbesar tanpa mengembalikan list baru.",
        code: `scores = [40, 10, 90, 25]
scores.sort()
print(scores)
print("Terkecil:", scores[0], "Terbesar:", scores[-1])`,
        pitfall: "Jangan menulis `x = nums.sort()` karena .sort() mengembalikan None.",
      },
    ],
    playground: `nilai = [85, 60, 95, 70]
nilai.sort()
print(nilai)`,
  },

  u3l8: {
    synopsis: "Ringkas daftar angka dengan cepat memakai fungsi bawaan sum(), min(), dan max().",
    tags: ["sum()", "min()", "max()", "rata-rata"],
    sections: [
      {
        title: "1. Statistik Sekejap",
        body: "Python menyediakan fungsi bawaan `sum()`, `min()`, dan `max()` untuk langsung menghitung jumlah total, nilai minimum, dan maksimum dari list angka.",
        code: `nums = [12, 5, 23, 10]
print("Total:", sum(nums))
print("Min:", min(nums), "Max:", max(nums))
print("Rata:", sum(nums) / len(nums))`,
      },
    ],
    playground: `harga = [15, 30, 10, 25]
print("Total:", sum(harga), "Termurah:", min(harga))`,
  },

  u3l9: {
    synopsis: "Simpan data berbentuk tabel atau matriks menggunakan list bersarang (2D) dan akses dengan grid[baris][kolom].",
    tags: ["nested list", "matriks 2D", "grid[r][c]"],
    sections: [
      {
        title: "1. Mengakses List 2D",
        body: "Indeks pertama memilih list barisnya, dan indeks kedua memilih elemen di dalam baris tersebut.",
        code: `grid = [[1, 2, 3], [4, 5, 6]]
print(grid[0])
print(grid[1][1])`,
      },
    ],
    playground: `papan = [["X", "O"], ["O", "X"]]
print("Kiri atas:", papan[0][0])
print("Kanan bawah:", papan[1][1])`,
  },

  u3l10: {
    synopsis: "Persiapan Ujian Unit 3: indexing, slicing, mutasi, .sort(), .count(), dan statistik list.",
    tags: ["Ujian Unit 3", "List", "Sort & Sum"],
    sections: [
      {
        title: "Persiapan Ujian Unit 3",
        body: "Ujian ini menguji operasi murni pada list termasuk indeks negatif, slicing, .append(), .sort(), dan sum().",
        code: `scores = [70, 55, 85]
scores.append(100)
scores.sort()
print(scores, sum(scores))`,
      },
    ],
    playground: `nums = [10, 20, 30, 40]
print(nums[-1], nums[1:3], sum(nums))`,
  },

  // ==================== UNIT 4: PERULANGAN (LOOP) ====================
  u4l1: {
    synopsis: "Telusuri setiap elemen dalam list atau karakter string satu per satu menggunakan loop for.",
    tags: ["for ... in", "iterasi", "urutan"],
    sections: [
      {
        title: "1. Loop for pada Urutan",
        body: "Loop for mengikat setiap elemen dari list atau string ke variabel loop satu per satu secara otomatis.",
        code: `colors = ["merah", "biru", "emas"]
for c in colors:
    print(c)

for ch in "PY":
    print(ch)`,
      },
    ],
    playground: `for nama in ["Ada", "Bob", "Kai"]:
    print("Halo", nama)`,
  },

  u4l2: {
    synopsis: "Buat deret bilangan bulat dengan range(stop), range(start, stop), dan range(start, stop, step).",
    tags: ["range()", "step", "for i in range"],
    sections: [
      {
        title: "1. Tiga Bentuk range()",
        body: "range selalu mulai dari 0 (secara default) dan berhenti SEBELUM nilai stop.",
        items: [
          { label: "range(4)", example: "0, 1, 2, 3", desc: "Dimulai dari 0." },
          { label: "range(1, 5)", example: "1, 2, 3, 4", desc: "Nilai awal kustom." },
          { label: "range(0, 6, 2)", example: "0, 2, 4", desc: "Ukuran langkah (step) kustom." },
        ],
        code: `for n in range(1, 5):
    print(n)`,
      },
    ],
    playground: `print(list(range(0, 10, 2)))`,
  },

  u4l3: {
    synopsis: "Ulangi blok kode selama suatu kondisi bernilai True dengan loop while.",
    tags: ["while", "kondisi", "infinite loop"],
    sections: [
      {
        title: "1. Dasar Loop while",
        body: "Loop while mengevaluasi kondisinya sebelum tiap putaran. Pastikan variabel kontrol berubah agar kondisi kelak bernilai False.",
        code: `hp = 3
while hp > 0:
    print("HP:", hp)
    hp -= 1`,
        pitfall: "Kondisi yang selalu True tanpa pembaruan variabel menyebabkan infinite loop.",
      },
    ],
    playground: `n = 1
while n < 16:
    print(n)
    n *= 2`,
  },

  u4l4: {
    synopsis: "Kendalikan alur perulangan lebih awal dengan break (keluar penuh) dan continue (lewati putaran ini).",
    tags: ["break", "continue", "kontrol alur"],
    sections: [
      {
        title: "1. break vs continue",
        body: "Gunakan `break` saat target pencarian sudah ketemu agar loop berhenti; gunakan `continue` untuk melewati item yang tidak valid.",
        code: `for i in range(5):
    if i == 1:
        continue
    if i == 4:
        break
    print(i)`,
      },
    ],
    playground: `for x in [2, -1, 5, 0, 8]:
    if x < 0:
        continue
    if x == 0:
        break
    print(x)`,
  },

  u4l5: {
    synopsis: "Terapkan loop for untuk memproses setiap item list secara terstruktur dan terindentasi.",
    tags: ["for item in list", "indentasi"],
    sections: [
      {
        title: "1. Praktik Loop for",
        body: "Semua baris berindentasi di bawah header `for` akan dijalankan sekali untuk setiap elemen list.",
        code: `names = ["Ada", "Bob", "Kai"]
for n in names:
    print(n)`,
      },
    ],
    playground: `for kota in ["Jakarta", "Bandung", "Surabaya"]:
    print("Kota:", kota)`,
  },

  u4l6: {
    synopsis: "Gunakan step positif dan negatif pada range() untuk mencetak kelipatan atau hitung mundur.",
    tags: ["range(a, b, step)", "kelipatan", "mundur"],
    sections: [
      {
        title: "1. Pola Step di range()",
        body: "Memberikan argumen ketiga pada `range(start, stop, step)` melompati beberapa angka sekaligus atau berjalan mundur jika negatif.",
        code: `for n in range(2, 9, 2):
    print(n)
print("Mundur:", list(range(5, 0, -1)))`,
      },
    ],
    playground: `for x in range(10, 0, -3):
    print(x)`,
  },

  u4l7: {
    synopsis: "Hitung total dan jumlah elemen tersaring menggunakan variabel akumulator yang disiapkan sebelum loop.",
    tags: ["akumulator", "total += x", "penghitung"],
    sections: [
      {
        title: "1. Pola Akumulator",
        body: "Setel `total = 0` sebelum loop, perbarui `total += x` di dalam loop, lalu cetak setelah loop selesai.",
        code: `total = 0
for x in [5, 10, 15]:
    total += x
print(total)`,
        pitfall: "Menaruh `total = 0` di dalam loop akan mereset hitungan setiap putaran!",
      },
    ],
    playground: `scores = [40, 80, 90]
passing = 0
for s in scores:
    if s >= 60:
        passing += 1
print("Lulus:", passing)`,
  },

  u4l8: {
    synopsis: "Bangun penghitung mundur dan pertumbuhan berbasis kondisi memakai while.",
    tags: ["while", "hitung mundur", "-="],
    sections: [
      {
        title: "1. Pola while Praktis",
        body: "Loop while sangat cocok untuk hitung mundur atau menggandakan angka hingga melewati batas tertentu.",
        code: `n = 3
while n > 0:
    print(n)
    n -= 1
print("Mulai!")`,
      },
    ],
    playground: `energi = 100
while energi > 20:
    print("Energi:", energi)
    energi -= 30`,
  },

  u4l9: {
    synopsis: "Saring data di dalam loop secara bersih dengan menggabungkan kondisi if, continue, dan break.",
    tags: ["continue", "break", "filter loop"],
    sections: [
      {
        title: "1. Menyaring dalam Perulangan",
        body: "`continue` menjaga isi loop tetap datar tanpa banyak blok if bersarang saat ingin mengabaikan nilai tertentu.",
        code: `nums = [1, -2, 3, -4, 5]
for x in nums:
    if x < 0:
        continue
    print(x)`,
      },
    ],
    playground: `for skor in [80, -5, 95, 0, 70]:
    if skor < 0:
        continue
    if skor == 0:
        break
    print("Valid:", skor)`,
  },

  u4l10: {
    synopsis: "Persiapan Ujian Unit 4: for, range(), while, break/continue, dan pola akumulator.",
    tags: ["Ujian Unit 4", "Loop", "Akumulator"],
    sections: [
      {
        title: "Persiapan Ujian Unit 4",
        body: "Latih diri menghitung dan menjumlahkan elemen yang memenuhi syarat di dalam loop for dan mengontrol loop dengan break/continue.",
        code: `scores = [45, 72, 88, 59, 60]
total = 0
for s in scores:
    if s >= 60:
        total += s
print(total)`,
      },
    ],
    playground: `count = 0
for n in range(1, 10):
    if n % 2 == 0:
        count += 1
print("Genap:", count)`,
  },

  // ==================== UNIT 5: FUNGSI (DEF) ====================
  u5l1: {
    synopsis: "Bungkus langkah yang bisa dipakai ulang ke dalam fungsi bernama menggunakan def nama(): dan panggil dengan ().",
    tags: ["def", "panggil ()", "reusability"],
    sections: [
      {
        title: "1. Mendefinisikan & Memanggil Fungsi",
        body: "def menyimpan langkah di balik nama fungsi; menulis nama() barulah menjalankannya.",
        code: `def greet():
    print("Halo!")

greet()`,
      },
    ],
    playground: `def cheer():
    print("Semangat Python!")

cheer()
cheer()`,
  },

  u5l2: {
    synopsis: "Kirim input ke dalam fungsi lewat parameter dan sesuaikan jumlah argumen wajibnya.",
    tags: ["parameter", "argumen", "multi-parameter"],
    sections: [
      {
        title: "1. Parameter",
        body: "Variabel di dalam def fn(a, b): menerima nilai dari setiap pemanggilan fn(3, 4).",
        code: `def show_double(n):
    print(n * 2)

show_double(6)`,
        pitfall: "Memanggil fungsi dengan argumen yang kurang akan memicu TypeError.",
      },
    ],
    playground: `def add(a, b):
    print(a + b)

add(4, 9)`,
  },

  u5l3: {
    synopsis: "Kembalikan hasil dengan return agar pemanggil bisa menyimpan atau memakai ulang output (berbeda dari print()).",
    tags: ["return", "None", "vs print()"],
    sections: [
      {
        title: "1. return vs print()",
        body: "print() hanya menampilkan teks di layar dan menghasilkan None; return menyerahkan nilai aslinya kembali ke pemanggil.",
        code: `def double(n):
    return n * 2

ans = double(5) + 1
print(ans)`,
      },
    ],
    playground: `def area(w, h):
    return w * h

print(area(3, 4) * 2)`,
  },

  u5l4: {
    synopsis: "Sediakan nilai cadangan dalam definisi fungsi menggunakan param=default.",
    tags: ["default args", "param=val"],
    sections: [
      {
        title: "1. Parameter Default",
        body: "Jika pemanggil tidak mengisi argumen yang memiliki nilai default, Python akan memakai nilai default tersebut.",
        code: `def greet(name="Tamu"):
    print("Hai", name)

greet("Ada")
greet()`,
      },
    ],
    playground: `def total(price, tax=0.1):
    return price * (1 + tax)

print(total(100), total(100, 0.2))`,
  },

  u5l5: {
    synopsis: "Pahami mengapa variabel yang dibuat di dalam fungsi bersifat lokal hanya di dalam fungsi tersebut.",
    tags: ["local scope", "global", "NameError"],
    sections: [
      {
        title: "1. Scope Lokal",
        body: "Variabel yang dibuat di dalam def akan hilang setelah fungsi selesai mengembalikan nilai. Kirim data masuk lewat parameter dan keluar lewat return.",
        code: `def calc(x):
    temp = x * 2
    return temp

print(calc(7))`,
        pitfall: "Membaca variabel lokal fungsi dari luar akan memicu NameError.",
      },
    ],
    playground: `x = 10
def f(n):
    return n + x

print(f(5))`,
  },

  u5l6: {
    synopsis: "Gunakan pola guard clause dengan return awal di dalam if agar fungsi lebih ringkas dan mudah dibaca.",
    tags: ["guard clause", "early return", "if + return"],
    sections: [
      {
        title: "1. Pengembalian Awal (Guard Clause)",
        body: "Begitu `return` dieksekusi, fungsi langsung berhenti. Tangani kasus error atau batas khusus paling atas sebelum logika utama.",
        code: `def grade(score):
    if score < 0:
        return "Invalid"
    if score >= 60:
        return "Pass"
    return "Fail"

print(grade(-5), grade(80), grade(40))`,
      },
    ],
    playground: `def cek_tiket(umur):
    if umur < 5:
        return "Gratis"
    if umur >= 60:
        return "Lansia"
    return "Reguler"

print(cek_tiket(4), cek_tiket(25))`,
  },

  u5l7: {
    synopsis: "Oper list sebagai parameter ke fungsi untuk menyaring, menghitung, atau menjumlahkan data secara reusable.",
    tags: ["list parameter", "fungsi + loop", "return hasil"],
    sections: [
      {
        title: "1. Mengolah List di Dalam Fungsi",
        body: "Dengan membungkus loop di dalam `def`, kamu bisa menghitung statistik atau menyaring list yang berbeda-beda hanya dengan satu panggilan.",
        code: `def count_high(nums):
    total = 0
    for n in nums:
        if n >= 50:
            total += 1
    return total

print(count_high([20, 55, 80, 10]))`,
      },
    ],
    playground: `def sum_even(xs):
    total = 0
    for x in xs:
        if x % 2 == 0:
            total += x
    return total

print(sum_even([1, 2, 3, 4, 6]))`,
  },

  u5l8: {
    synopsis: "Pecah rumus besar menjadi fungsi pembantu kecil yang bersih dan dapat dipanggil berulang kali.",
    tags: ["helper function", "modularitas", "reusability"],
    sections: [
      {
        title: "1. Fungsi Pembantu",
        body: "Daripada menyalin rumus diskon berulang kali, bungkus dalam `apply_discount(p)` lalu panggil di fungsi lain.",
        code: `def apply_discount(p):
    return p - 5

def final_bill(a, b):
    return apply_discount(a) + apply_discount(b)

print(final_bill(20, 15))`,
      },
    ],
    playground: `def with_tax(price):
    return price * 1.1

print(with_tax(100) + with_tax(50))`,
  },

  u5l9: {
    synopsis: "Gabungkan fungsi bantu kecil dengan meneruskan nilai return satu fungsi langsung ke fungsi lain.",
    tags: ["komposisi", "chaining", "fungsi bantu"],
    sections: [
      {
        title: "1. Menyusun Fungsi Bantu",
        body: "Fungsi kecil yang mengembalikan nilai bisa digabungkan langsung: `dbl(add2(5))` mengerjakan yang paling dalam (`add2`) lebih dulu.",
        code: `def add2(x):
    return x + 2
def dbl(x):
    return x * 2
print(dbl(add2(5)))`,
      },
    ],
    playground: `def bonus(xp):
    return xp + 10

def double(xp):
    return xp * 2

print(double(bonus(15)))`,
  },

  u5l10: {
    synopsis: "Persiapan Ujian Unit 5: def, parameter default, return vs None, scope lokal, dan komposisi fungsi.",
    tags: ["Ujian Unit 5", "Fungsi", "Default & Return"],
    sections: [
      {
        title: "Persiapan Ujian Unit 5",
        body: "Pastikan kamu memahami perbedaan print() dan return, cara menulis argumen default, serta menggabungkan dua fungsi.",
        code: `def calc_bill(price, qty=1, discount=0):
    return (price * qty) - discount

print(calc_bill(20), calc_bill(15, 3, 5))`,
      },
    ],
    playground: `def pajak(n, rate=0.1):
    return n * rate

print(pajak(200), pajak(200, 0.2))`,
  },

  // ==================== UNIT 6: MANIPULASI STRING ====================
  u6l1: {
    synopsis: "Baca huruf tertentu dari string lewat indeks [0] / [-1] dan potong substring memakai [start:stop].",
    tags: ["string index", "slicing [a:b]", "len()"],
    sections: [
      {
        title: "1. Indeks & Potong String",
        body: "Karakter pertama berada di indeks 0 dan karakter terakhir di -1. Gunakan `s[a:b]` untuk mengambil potongan teks.",
        code: `word = "Python"
print(word[0], word[-1])
print(word[:2], word[1:4])`,
        pitfall: "String tidak bisa diubah langsung per huruf seperti `word[0] = 'J'`.",
      },
    ],
    playground: `kode = "PYLEARN"
print(kode[:2], kode[2:])`,
  },

  u6l2: {
    synopsis: "Seragamkan huruf besar/kecil teks dengan .upper() dan .lower() tanpa mengubah string aslinya.",
    tags: [".upper()", ".lower()", "immutable"],
    sections: [
      {
        title: "1. Method Huruf Besar & Kecil",
        body: "String bersifat immutable—`.upper()` dan `.lower()` selalu mengembalikan string baru.",
        code: `s = "Ada"
print(s.upper(), s.lower(), s)`,
      },
    ],
    playground: `email = "ADA@Example.COM"
print(email.lower())`,
  },

  u6l3: {
    synopsis: "Bersihkan spasi tepi dengan .strip(), pecah teks menjadi list dengan .split(), dan gabungkan dengan .join().",
    tags: [".strip()", ".split()", ".join()"],
    sections: [
      {
        title: "1. Mengurai & Memformat Teks",
        body: "`.strip()` menghapus spasi awal/akhir; `.split(sep)` memecah string menjadi list; `sep.join(list)` menggabungkan item menjadi teks.",
        code: `raw = "  a,b,c  "
parts = raw.strip().split(",")
print(parts)
print("-".join(parts))`,
      },
    ],
    playground: `words = "  halo   dunia ".strip().split()
print("_".join(words))`,
  },

  u6l4: {
    synopsis: "Ganti bagian teks dengan .replace() dan periksa keberadaan kata/karakter memakai operator in.",
    tags: [".replace()", "substring in", "pencarian teks"],
    sections: [
      {
        title: "1. Mencari & Mengganti Teks",
        body: "`'sub' in teks` mengembalikan True jika ditemukan. `.replace(lama, baru)` mengganti setiap kemunculan.",
        code: `msg = "hai Ada"
print("Ada" in msg)
print(msg.replace(" ", "_"))`,
      },
    ],
    playground: `phone = "081-234-567"
print("-" in phone, phone.replace("-", ""))`,
  },

  u6l5: {
    synopsis: "Normalisasi input pengguna dengan .lower() dan .upper() sebelum membandingkan atau menyimpan data.",
    tags: [".lower()", ".upper()", "normalisasi"],
    sections: [
      {
        title: "1. Normalisasi Input",
        body: "Mengubah input ke `.lower()` memastikan teks seperti `'Admin'` dan `'admin'` cocok saat diperiksa.",
        code: `email = "ADA@PY.COM"
print(email.lower())`,
      },
    ],
    playground: `role = "  AdMiN ".strip().lower()
print(role == "admin")`,
  },

  u6l6: {
    synopsis: "Ubah teks CSV atau kalimat berantakan menjadi list lalu rangkai lagi memakai .strip(), .split(), dan .join().",
    tags: [".strip()", ".split()", ".join()", "CSV"],
    sections: [
      {
        title: "1. Alur Bersihkan -> Pecah -> Gabung",
        body: "Pola `'-'.join(raw.strip().split(','))` sangat umum dipakai untuk merapikan label atau URL.",
        code: `raw = "  a,b,c  "
parts = raw.strip().split(",")
print("-".join(parts))`,
      },
    ],
    playground: `csv = " apel , jeruk , mangga "
items = csv.strip().replace(" ", "").split(",")
print(" | ".join(items))`,
  },

  u6l7: {
    synopsis: "Buat slug URL dan bersihkan karakter tidak perlu dengan merangkai .lower(), .replace(), dan operator in.",
    tags: [".replace()", "slug", "in / not in"],
    sections: [
      {
        title: "1. Membuat Slug Teks",
        body: "Rangkaian `.lower().replace(' ', '-')` langsung mengubah judul dengan spasi menjadi format slug yang rapi.",
        code: `title = "My Python Guide"
slug = title.lower().replace(" ", "-")
print(slug)`,
      },
    ],
    playground: `judul = "Belajar Python Dasar"
print(judul.lower().replace(" ", "-"))`,
  },

  u6l8: {
    synopsis: "Validasi isi teks apakah hanya terdiri dari angka atau huruf alfabet menggunakan .isdigit() dan .isalpha().",
    tags: [".isdigit()", ".isalpha()", "validasi input"],
    sections: [
      {
        title: "1. Validasi Karakter String",
        body: "`.isdigit()` bernilai True jika seluruh karakter teks adalah digit 0–9. `.isalpha()` bernilai True jika seluruhnya huruf alfabet A–Z.",
        code: `pin = "40291"
code = "PYID"
print(pin.isdigit(), code.isalpha())
print("py3".isalpha())`,
        pitfall: "Spasi atau tanda baca di dalam string membuat .isdigit() dan .isalpha() mengembalikan False.",
      },
    ],
    playground: `usia = "19"
if usia.isdigit():
    print("Valid:", int(usia) + 1)`,
  },

  u6l9: {
    synopsis: "Rangkai beberapa metode string sekaligus untuk mengekstrak dan memformat data dari baris teks mentah.",
    tags: ["method chaining", "ekstraksi teks", "parsing"],
    sections: [
      {
        title: "1. Ekstraksi Terstruktur",
        body: "Gabungkan `.strip()`, `.split(': ')`, pengambilan indeks, dan `.upper()` dalam satu alur yang bersih.",
        code: `line = "  user: ada lovelace  "
name = line.strip().split(": ")[1].upper()
print(name)`,
      },
    ],
    playground: `log = "  status: ok  "
hasil = log.strip().split(": ")[1].upper()
print(hasil)`,
  },

  u6l10: {
    synopsis: "Persiapan Ujian Unit 6: slicing string, metode teks (.strip, .split, .join, .replace), dan validasi karakter.",
    tags: ["Ujian Unit 6", "String", "Normalisasi"],
    sections: [
      {
        title: "Persiapan Ujian Unit 6",
        body: "Latih pembersihan username dengan merangkai `.strip()`, `.lower()`, dan `.replace()` sebelum ujian berwaktu.",
        code: `def clean_user(raw):
    return raw.strip().lower().replace(" ", "_")

print(clean_user("  Ada Lovelace "))`,
      },
    ],
    playground: `s = "  go "
print(s.strip().upper(), "123".isdigit())`,
  },

  // ==================== UNIT 7: DICTIONARY & DATA ====================
  u7l1: {
    synopsis: "Simpan pasangan key-value dalam dictionary {key: value} dan ambil nilainya melalui key.",
    tags: ["dict { }", "key: value", "lookup"],
    sections: [
      {
        title: "1. Dasar Dictionary",
        body: "Dictionary memetakan key unik ke value menggunakan kurung kurawal { } dan titik dua :.",
        code: `user = {"name": "Ada", "level": 5}
print(user["name"], user["level"])`,
      },
    ],
    playground: `stats = {"hp": 100, "mana": 40}
print(stats["hp"])`,
  },

  u7l2: {
    synopsis: "Hindari KeyError saat key tidak ada dengan mengecek memakai in atau memanggil .get(key, default).",
    tags: [".get()", "KeyError", "in dict"],
    sections: [
      {
        title: "1. Pencarian Aman",
        body: "dict[key] akan error dengan KeyError jika key tidak ada; dict.get(key, fallback) mengembalikan nilai cadangan dengan aman.",
        code: `player = {"hp": 100}
print("mana" in player)
print(player.get("mana", 0))`,
      },
    ],
    playground: `cfg = {"theme": "dark"}
print(cfg.get("lang", "id"))`,
  },

  u7l3: {
    synopsis: "Tambah atau timpa key dengan d[key] = val dan hapus entri dengan .pop().",
    tags: ["d[k] = v", ".pop()", "mutasi dict"],
    sections: [
      {
        title: "1. Memperbarui & Menghapus",
        body: "Mengisi key baru akan menambahkannya; mengisi key yang sudah ada akan memperbarui nilainya.",
        code: `bag = {"gold": 10}
bag["gold"] += 15
bag["potion"] = 1
bag.pop("potion")
print(bag)`,
      },
    ],
    playground: `score = {"p1": 10}
score["p1"] = 50
score["p2"] = 30
print(score)`,
  },

  u7l4: {
    synopsis: "Telusuri key dictionary, .keys(), dan .values() menggunakan loop for.",
    tags: ["for k in dict", ".keys()", ".values()"],
    sections: [
      {
        title: "1. Melakukan Loop pada Dictionary",
        body: "Melakukan loop langsung pada dict akan mengunjungi setiap key. Gunakan d.values() untuk menelusuri nilainya.",
        code: `prices = {"tea": 4, "cake": 6}
for item in prices:
    print(item, prices[item])
print("Total:", sum(prices.values()))`,
      },
    ],
    playground: `menu = {"espresso": 3, "latte": 5}
for k in menu:
    print(k, "->", menu[k])`,
  },

  u7l5: {
    synopsis: "Wakili data terstruktur dengan banyak kolom secara rapi menggunakan tuple dan dictionary.",
    tags: ["tuple ( )", "rekaman", "field"],
    sections: [
      {
        title: "1. Data Terstruktur",
        body: "Tuple (x, y) menyimpan pasangan berurutan yang tetap, sedangkan dict {'title': ...} memberi label jelas pada tiap bagiannya.",
        code: `book = {"title": "Python 101", "pages": 120}
print(book["title"], book["pages"])`,
      },
    ],
    playground: `pt = {"x": 5, "y": 10}
print(pt["x"] + pt["y"])`,
  },

  u7l6: {
    synopsis: "Catat item yang sudah terlihat secara rapi dengan pengecekan (not in) untuk menghapus duplikat dari list.",
    tags: ["unik", "not in", "deduplikasi"],
    sections: [
      {
        title: "1. Menyimpan Nilai Unik",
        body: "Cek `if x not in seen:` sebelum melakukan append agar duplikat diabaikan sambil menjaga urutan.",
        code: `seen = []
for tag in ["py", "web", "py", "ai"]:
    if tag not in seen:
        seen.append(tag)
print(seen)`,
      },
    ],
    playground: `raw = [1, 2, 2, 3, 1]
uniq = []
for n in raw:
    if n not in uniq:
        uniq.append(n)
print(uniq)`,
  },

  u7l7: {
    synopsis: "Olah kumpulan dictionary (list of records) yang realistis seperti baris data API atau keranjang belanja.",
    tags: ["list of dicts", "records[0]['k']", "agregasi"],
    sections: [
      {
        title: "1. List Berisi Dictionary",
        body: "Lakukan loop pada setiap dict di dalam list lalu akses field-nya menggunakan ['key'].",
        code: `players = [{"name": "Ada", "score": 10}, {"name": "Bob", "score": 15}]
total = 0
for p in players:
    total += p["score"]
print(total)`,
      },
    ],
    playground: `cart = [{"price": 4, "qty": 2}, {"price": 5, "qty": 1}]
total = 0
for row in cart:
    total += row["price"] * row["qty"]
print(total)`,
  },

  u7l8: {
    synopsis: "Buat penghitung frekuensi dengan dict.get(k, 0) + 1 untuk merekap jumlah kemunculan item dalam satu kali jalan.",
    tags: ["peta frekuensi", "counts.get(k, 0)", "histogram"],
    sections: [
      {
        title: "1. Menghitung Frekuensi",
        body: "counts[w] = counts.get(w, 0) + 1 menangani baik kemunculan pertama suatu key maupun penambahan berikutnya.",
        code: `counts = {}
for w in ["a", "b", "a", "c", "a"]:
    counts[w] = counts.get(w, 0) + 1
print(counts)`,
      },
    ],
    playground: `votes = ["yes", "no", "yes", "yes"]
tally = {}
for v in votes:
    tally[v] = tally.get(v, 0) + 1
print(tally)`,
  },

  u7l9: {
    synopsis: "Diagnosis dan perbaiki bug Python yang umum: NameError, TypeError, KeyError, IndexError, dan SyntaxError.",
    tags: ["NameError", "TypeError", "KeyError", "debugging"],
    sections: [
      {
        title: "1. Panduan Error Umum",
        body: "Membaca nama error langsung memberi tahu apa yang bermasalah.",
        items: [
          { label: "SyntaxError", example: "kurang ':'", desc: "Periksa titik dua pada if/for/def serta kecocokan kutip dan tanda kurung." },
          { label: "NameError", example: "scor vs score", desc: "Salah ketik atau variabel dipakai sebelum diisi." },
          { label: "TypeError", example: '"Age: " + 20', desc: "Tipe tidak cocok—gunakan str() atau int()." },
          { label: "KeyError / IndexError", example: "key / indeks hilang", desc: "Key tidak ada di dict atau indeks list melampaui batas." },
        ],
        code: `age = 20
print("Age: " + str(age))`,
      },
    ],
    playground: `items = {"a": 10}
print("Nilai:", items.get("b", 0))`,
  },

  u7l10: {
    synopsis: "Persiapan Ujian Akhir Unit 7: dictionary, peta frekuensi, dan agregasi keranjang belanja.",
    tags: ["Ujian Unit 7", "Dict", "Ujian Akhir"],
    sections: [
      {
        title: "Persiapan Proyek Akhir",
        body: "Tinjau ulang penggunaan .get(), iterasi list berisi dict, serta deduplikasi item dengan not in.",
        code: `cart = [{"name": "pen", "price": 3, "qty": 4}]
print(cart[0]["price"] * cart[0]["qty"])`,
      },
    ],
    playground: `cart = [{"name": "pen", "price": 3, "qty": 4}, {"name": "book", "price": 10, "qty": 2}]
total = 0
for x in cart:
    total += x["price"] * x["qty"]
print(total)`,
  },
};
