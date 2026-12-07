// Pohon Bagian -> Unit (Modul) -> Pelajaran -> Latihan
export type Exercise =
  | { type: "choice"; prompt: string; code?: string; options: string[]; answer: string }
  | { type: "cloze"; prompt: string; code: string; options: string[]; answer: string }
  | { type: "arrange"; prompt: string; tokens: string[]; answer: string[] };

export type Lesson = {
  id: string;
  title: string;
  isExam?: boolean;
  exercises: Exercise[];
};

export type Unit = {
  id: string;
  title: string;
  blurb: string;
  hue: string;
  shade: string;
  lessons: Lesson[];
};

const c = (prompt: string, options: string[], answer: string, code?: string): Exercise => ({
  type: "choice",
  prompt,
  options,
  answer,
  code,
});

const f = (prompt: string, code: string, options: string[], answer: string): Exercise => ({
  type: "cloze",
  prompt,
  code,
  options,
  answer,
});

const a = (prompt: string, answer: string[], extra: string[] = []): Exercise => {
  const combined = [...answer, ...extra];
  const tokens = combined.map((_, idx) => combined[(idx * 3 + 1) % combined.length]);
  return { type: "arrange", prompt, answer, tokens };
};

export const units: Unit[] = [
  // ==================== UNIT 1 (10 level) ====================
  {
    id: "u1",
    title: "Dasar Python",
    blurb: "Output, variabel, aritmetika, dan tipe data dasar",
    hue: "#58cc04",
    shade: "#59a700",
    lessons: [
      {
        id: "u1l1",
        title: "print() & Komentar",
        exercises: [
          c("Apa hasil print dari kode ini?", ["hello", "Hello", "print", "Error"], "Hello", 'print("Hello")'),
          f("Isi bagian kosong untuk menampilkan teks di layar.", '___("Hi there")', ["print", "show", "echo", "say"], "print"),
          a("Susun baris yang mencetak 42.", ["print", "(", "42", ")"], ["echo"]),
          c("Baris mana yang merupakan komentar Python yang valid?", ["# catatan", "// catatan", "-- catatan", "/* catatan */"], "# catatan"),
        ],
      },
      {
        id: "u1l2",
        title: "String & Tanda Kutip",
        exercises: [
          c("Mana yang merupakan string valid?", ['"Ada"', "Ada", "'Ada\"", "(Ada)"], '"Ada"'),
          f("Cetak dua kata dipisahkan oleh spasi.", 'print("Py"___ "Learn")', [",", ";", ":", "."], ","),
          a("Cetak Python dengan tanda kutip tunggal.", ["print", "(", "'Python'", ")"], ['"']),
          c("Apa output dari print('2' + '3')?", ["23", "5", "2 3", "Error"], "23", "print('2' + '3')"),
        ],
      },
      {
        id: "u1l3",
        title: "Variabel & Penamaan",
        exercises: [
          f("Simpan 'Ada' ke dalam name.", 'name ___ "Ada"', ["=", "==", ":", "=>"], "="),
          c("Nama variabel mana yang valid?", ["user_age", "2age", "user-age", "class"], "user_age"),
          a("Isi score dengan nilai 10.", ["score", "=", "10"], ["=="]),
          c("Apa yang tercetak di sini?", ["Ada", "name", "Error", "None"], "Ada", 'name = "Ada"\nprint(name)'),
        ],
      },
      {
        id: "u1l4",
        title: "Memperbarui Variabel",
        exercises: [
          c("Berapa nilai x setelah kode ini berjalan?", ["3", "5", "8", "x"], "8", "x = 3\nx = x + 5"),
          f("Tambahkan 10 ke xp dengan operator singkat.", "xp ___ 10", ["+=", "=+", "++", "=="], "+="),
          a("Kurangi 2 dari lives.", ["lives", "-=", "2"], ["=-"]),
          c("Apa hasil print dari kode ini?", ["14", "10", "4", "20"], "14", "n = 20\nn -= 6\nprint(n)"),
        ],
      },
      {
        id: "u1l5",
        title: "Angka: int & float",
        exercises: [
          c("Apa tipe data dari 3.14?", ["float", "int", "str", "bool"], "float"),
          c("Apa tipe data dari -42?", ["int", "float", "str", "NoneType"], "int"),
          f("Buat harga desimal (float).", "price = 9___50", [".", ",", ":", "_"], "."),
          c("Apa hasil dari 8 / 2 di Python?", ["4.0 (float)", "4 (int)", "'4.0'", "Error"], "4.0 (float)"),
        ],
      },
      {
        id: "u1l6",
        title: "Operator Matematika",
        exercises: [
          c("Apa hasil dari 7 // 2?", ["3", "3.5", "1", "14"], "3", "print(7 // 2)"),
          f("Ambil sisa bagi dari 10 dibagi 3.", "rem = 10 ___ 3", ["%", "//", "/", "**"], "%"),
          a("Hitung 2 pangkat 4.", ["2", "**", "4"], ["^"]),
          c("Apa hasil dari 10 % 4?", ["2", "2.5", "0", "4"], "2", "print(10 % 4)"),
        ],
      },
      {
        id: "u1l7",
        title: "Boolean & NoneType",
        exercises: [
          c("Mana penulisan boolean Python yang valid?", ["True", "true", "TRUE", '"True"'], "True"),
          a("Atur is_ready menjadi True.", ["is_ready", "=", "True"], ["true"]),
          f("Wakili nilai kosong atau belum ada hasil.", "result = ___", ["None", "null", "nil", "empty"], "None"),
          c("Apa hasil dari type(None)?", ["<class 'NoneType'>", "<class 'null'>", "<class 'bool'>", "<class 'int'>"], "<class 'NoneType'>"),
        ],
      },
      {
        id: "u1l8",
        title: "type() & Konversi Tipe",
        exercises: [
          c("Apa hasil print dari kode ini?", ["<class 'str'>", "<class 'int'>", "str", "7"], "<class 'str'>", 'print(type("7"))'),
          f("Ubah string menjadi int.", 'n = ___("7")', ["int", "str", "float", "num"], "int"),
          a("Ubah 42 menjadi teks (str).", ["str", "(", "42", ")"], ["text"]),
          c("Apa hasil dari int(9.9)?", ["9", "10", "9.9", "Error"], "9", "print(int(9.9))"),
        ],
      },
      {
        id: "u1l9",
        title: "f-string & Format Teks",
        exercises: [
          f("Tandai string ini sebagai f-string.", 'msg = ___"Hi {name}"', ["f", "s", "fmt", "$"], "f"),
          c("Apa hasil print dari kode ini?", ["XP: 50", "XP: {xp}", "XP: xp", "Error"], "XP: 50", 'xp = 50\nprint(f"XP: {xp}")'),
          a("Sisipkan level ke dalam f-string.", ['f"Lv ', "{", "level", '}"'], ["$"]),
          c("Mana yang menggabungkan string dan int dengan aman?", ['f"Score: {10}"', '"Score: " + 10', 'f"Score: (10)"', '"Score:" + 10'], 'f"Score: {10}"'),
        ],
      },
      {
        id: "u1l10",
        title: "Ujian Unit 1",
        isExam: true,
        exercises: [],
      },
    ],
  },

  // ==================== UNIT 2 (10 level) ====================
  {
    id: "u2",
    title: "Percabangan",
    blurb: "Perbandingan, operator logika, dan if / elif / else",
    hue: "#4bb0f6",
    shade: "#4099d6",
    lessons: [
      {
        id: "u2l1",
        title: "Kesetaraan (== vs !=)",
        exercises: [
          f("Periksa apakah dua nilai sama.", "print(2 + 2 ___ 4)", ["==", "=", "!=", "is="], "=="),
          c("Operator mana yang berarti 'tidak sama dengan'?", ["!=", "<>", "=!", "not="], "!="),
          a("Periksa apakah pin tidak sama dengan 0.", ["pin", "!=", "0"], ["=="]),
          c("Apa output dari print(5 == '5')?", ["False", "True", "5", "Error"], "False", "print(5 == '5')"),
        ],
      },
      {
        id: "u2l2",
        title: "Urutan (< > <= >=)",
        exercises: [
          c("Apa output dari print(5 > 3)?", ["True", "False", "None", "Error"], "True"),
          a("Periksa apakah 7 lebih besar dari 2.", ["7", ">", "2"], ["=>"]),
          f("Izinkan usia 18 tahun ke atas.", "can_vote = age ___ 18", [">=", ">", "=>", "=="], ">="),
          c("Apa hasil dari 10 <= 10?", ["True", "False", "10", "Error"], "True", "print(10 <= 10)"),
        ],
      },
      {
        id: "u2l3",
        title: "Pernyataan if & Titik Dua",
        exercises: [
          f("Lengkapi baris pembuka if.", "if age >= 18___\n    print('adult')", [":", ";", ")", "{"], ":"),
          c("Apa yang menandai blok kode di Python?", ["Indentasi", "Kurung kurawal", "begin/end", "Titik koma"], "Indentasi"),
          a("Tulis pembuka pengecekan if.", ["if", "hp", ">", "0", ":"], ["then"]),
          c("Apa yang tercetak di sini?", ["Tidak ada", "Go", "False", "Error"], "Tidak ada", 'ok = False\nif ok:\n    print("Go")'),
        ],
      },
      {
        id: "u2l4",
        title: "else & Indentasi",
        exercises: [
          c("Apa hasil print dari kode ini?", ["big", "small", "Tidak ada", "Error"], "big", 'n = 12\nif n < 10:\n    print("small")\nelse:\n    print("big")'),
          a("Tulis header else.", ["else", ":"], ["elif", "{"]),
          f("Beri indentasi di dalam blok else.", "else:\n___print('done')", ["    ", "->", "//", "#"], "    "),
          c("Blok mana yang jalan saat kondisi if bernilai False?", ["blok else", "baris atas lagi", "tidak ada selamanya", "SyntaxError"], "blok else"),
        ],
      },
      {
        id: "u2l5",
        title: "Cabang Banyak elif",
        exercises: [
          c("Bagaimana menulis 'else if' di Python?", ["elif", "else if", "elseif", "if else"], "elif"),
          f("Periksa batas skor kedua.", "if s >= 90:\n    print('A')\n___ s >= 75:\n    print('B')", ["elif", "else if", "else", "then"], "elif"),
          c("Apa yang tercetak untuk score = 80?", ["B", "A", "C", "A dan B"], "B", "score = 80\nif score >= 90:\n    print('A')\nelif score >= 75:\n    print('B')\nelse:\n    print('C')"),
          a("Mulai cabang elif untuk x == 0.", ["elif", "x", "==", "0", ":"], ["else if"]),
        ],
      },
      {
        id: "u2l6",
        title: "Logika and / or",
        exercises: [
          c("Kapan (A and B) bernilai True?", ["Hanya saat keduanya True", "Saat salah satu True", "Saat keduanya False", "Tidak pernah"], "Hanya saat keduanya True"),
          f("Wajibkan age >= 18 dan has_id.", "if age >= 18 ___ has_id:\n    print('OK')", ["and", "&&", "or", "+"], "and"),
          c("Apa hasil dari True or False?", ["True", "False", "None", "Error"], "True"),
          a("Izinkan jika vip or has_ticket.", ["vip", "or", "has_ticket"], ["and", "||"]),
        ],
      },
      {
        id: "u2l7",
        title: "Negasi dengan not",
        exercises: [
          c("Apa hasil dari (not False)?", ["True", "False", "None", "Error"], "True"),
          f("Jalankan hanya jika pemain TIDAK diblokir.", "if ___ banned:\n    print('Play')", ["not", "!", "no", "!="], "not"),
          a("Periksa bahwa door tidak locked.", ["if", "not", "locked", ":"], ["!"]),
          c("Apa hasil dari not (5 > 2)?", ["False", "True", "5", "Error"], "False", "print(not (5 > 2))"),
        ],
      },
      {
        id: "u2l8",
        title: "Kondisi Bersarang (Nested)",
        exercises: [
          c("Berapa spasi indentasi untuk if di dalam if?", ["8 spasi", "4 spasi", "2 tab saja", "0 spasi"], "8 spasi"),
          c("Apa yang tercetak di sini?", ["Open", "Locked", "Tidak ada", "Error"], "Open", 'has_key = True\npower = True\nif has_key:\n    if power:\n        print("Open")'),
          f("Periksa kondisi dalam setelah kondisi luar lolos.", "if ready:\n    ___ score > 0:\n        print('Win')", ["if", "elif", "else", "for"], "if"),
          a("Periksa x > 0 and y > 0 dengan rapi.", ["if", "x", ">", "0", "and", "y", ">", "0", ":"], ["&"]),
        ],
      },
      {
        id: "u2l9",
        title: "Truthiness & Ternary",
        exercises: [
          c("Nilai mana yang falsy di Python?", ['"" (string kosong)', '"0"', "[0]", "-1"], '"" (string kosong)'),
          c("Apa hasil dari bool([1, 2])?", ["True", "False", "2", "Error"], "True"),
          f("Tulis ekspresi kondisi satu baris.", 'tag = "Pass" ___ score >= 60 else "Fail"', ["if", "when", "?", "then"], "if"),
          c("Apa yang tercetak di sini?", ["Empty", "Ada", "True", "Error"], "Empty", 'name = ""\nprint(name if name else "Empty")'),
        ],
      },
      {
        id: "u2l10",
        title: "Ujian Unit 2",
        isExam: true,
        exercises: [],
      },
    ],
  },

  // ==================== UNIT 3: LIST & KOLEKSI (10 level) ====================
  {
    id: "u3",
    title: "List & Koleksi",
    blurb: "Menyimpan urutan data, slicing, mutasi, dan statistik list",
    hue: "#14b8a6",
    shade: "#0f8f80",
    lessons: [
      {
        id: "u3l1",
        title: "Membuat List & len()",
        exercises: [
          a("Buat list kosong bernama items.", ["items", "=", "[", "]"], ["{", "}"]),
          c("Apa hasil dari len([4, 5, 6])?", ["3", "2", "6", "4"], "3"),
          f("Hitung jumlah elemen di dalam list bag.", "size = ___(bag)", ["len", "size", "count", "length"], "len"),
          c("Bisakah list Python mencampur angka dan string?", ["Ya", "Tidak", "Hanya dengan import", "Maksimal 2 item"], "Ya"),
        ],
      },
      {
        id: "u3l2",
        title: "Indexing & Index Negatif",
        exercises: [
          c("Apa yang tercetak di sini?", ["b", "a", "c", "1"], "b", 'items = ["a", "b", "c"]\nprint(items[1])'),
          f("Ambil item TERAKHIR dengan index negatif.", "last = nums[___]", ["-1", "0", "end", "-0"], "-1"),
          a("Akses item pertama dari scores.", ["scores", "[", "0", "]"], ["1"]),
          c("Error apa yang muncul jika index terlalu besar?", ["IndexError", "NameError", "TypeError", "ValueError"], "IndexError"),
        ],
      },
      {
        id: "u3l3",
        title: "Slicing List [a:b]",
        exercises: [
          c("Apa hasil dari ['a','b','c','d'][1:3]?", ["['b', 'c']", "['b', 'c', 'd']", "['a', 'b', 'c']", "['c', 'd']"], "['b', 'c']"),
          f("Potong dari awal sampai sebelum index 2.", "top2 = nums[___]", [":2", "1:2", "0-2", "..2"], ":2"),
          a("Salin semua item mulai dari index 2.", ["nums", "[", "2", ":", "]"], ["0"]),
          c("Pada xs[a:b], apakah index b ikut masuk?", ["Tidak, berhenti sebelum b", "Ya, selalu", "Hanya untuk string", "Menghasilkan error"], "Tidak, berhenti sebelum b"),
        ],
      },
      {
        id: "u3l4",
        title: "append, insert & pop",
        exercises: [
          f("Tambahkan 3 ke akhir list nums.", "nums = [1, 2]\nnums.___(3)", ["append", "add", "push", "extend"], "append"),
          c("Apa yang dihapus oleh nums.pop()?", ["Item terakhir", "Item pertama", "Semua item", "Index 1"], "Item terakhir"),
          a("Sisipkan 'x' di index 0.", ["items", ".insert", "(", "0", ",", "'x'", ")"], ["append"]),
          c("Apa hasil print setelah kode ini?", ["[10, 2]", "[1, 10, 2]", "[1, 2]", "Error"], "[10, 2]", "nums = [1, 2]\nnums[0] = 10\nprint(nums)"),
        ],
      },
      {
        id: "u3l5",
        title: "Ubah Elemen & Gabung List",
        exercises: [
          c("Apa hasil dari [1, 2] + [3, 4]?", ["[1, 2, 3, 4]", "[4, 6]", "[[1, 2], [3, 4]]", "Error"], "[1, 2, 3, 4]"),
          f("Ganti item kedua pada colors menjadi 'gold'.", 'colors[___] = "gold"', ["1", "2", "0", "-3"], "1"),
          a("Gabungkan list a dan b ke dalam c.", ["c", "=", "a", "+", "b"], ["*"]),
          c("Apakah [1, 2] * 2 menghasilkan list dengan 4 elemen?", ["Ya, [1, 2, 1, 2]", "Tidak, [2, 4]", "Error", "Menghasilkan 2"], "Ya, [1, 2, 1, 2]"),
        ],
      },
      {
        id: "u3l6",
        title: "Cek Anggota (in) & .count()",
        exercises: [
          f("Periksa apakah 'apple' ada di dalam basket.", 'has = "apple" ___ basket', ["in", "at", "has", "=="], "in"),
          c("Apa hasil dari [1, 2, 1, 3].count(1)?", ["2", "1", "3", "True"], "2"),
          a("Cek apakah 'bug' tidak ada di tags.", ["'bug'", "not", "in", "tags"], ["!"]),
          c("Apa output print(5 in [1, 2, 3])?", ["False", "True", "0", "None"], "False"),
        ],
      },
      {
        id: "u3l7",
        title: "Mengurutkan List (.sort)",
        exercises: [
          f("Urutkan list nums dari kecil ke besar.", "nums.___()", ["sort", "order", "sorted", "asc"], "sort"),
          c("Apa hasil setelah [3, 1, 2].sort()?", ["List menjadi [1, 2, 3]", "Mengembalikan salinan baru saja", "Menghapus item duplikat", "Error"], "List menjadi [1, 2, 3]"),
          a("Urutkan daftar scores secara langsung.", ["scores", ".sort", "(", ")"], [".order"]),
          c("Setelah nums.sort(), elemen terkecil berada di index?", ["0", "-1", "1", "len(nums)"], "0"),
        ],
      },
      {
        id: "u3l8",
        title: "Statistik: sum, min & max",
        exercises: [
          c("Apa hasil dari sum([2, 4, 6])?", ["12", "3", "6", "246"], "12"),
          f("Ambil angka terbesar di list scores.", "best = ___(scores)", ["max", "top", "big", "high"], "max"),
          a("Hitung rata-rata dari list nums.", ["sum", "(", "nums", ")", "/", "len", "(", "nums", ")"], ["max"]),
          c("Apa hasil dari min([9, 3, 7])?", ["3", "9", "7", "1"], "3"),
        ],
      },
      {
        id: "u3l9",
        title: "List Bersarang (Matriks 2D)",
        exercises: [
          c("Apa hasil print dari kode ini?", ["4", "3", "2", "1"], "4", "grid = [[1, 2], [3, 4]]\nprint(grid[1][1])"),
          f("Ambil baris pertama dari matriks grid.", "row0 = grid[___]", ["0", "1", "-2", "first"], "0"),
          a("Baca kolom 0 pada baris 1 dari grid.", ["grid", "[", "1", "]", "[", "0", "]"], [","]),
          c("Apa hasil len([[1, 2], [3, 4], [5, 6]])?", ["3", "6", "2", "1"], "3"),
        ],
      },
      {
        id: "u3l10",
        title: "Ujian Unit 3",
        isExam: true,
        exercises: [],
      },
    ],
  },

  // ==================== UNIT 4: PERULANGAN (LOOP) (10 level) ====================
  {
    id: "u4",
    title: "Perulangan (Loop)",
    blurb: "Mengulang tugas otomatis dengan for, range(), while, break, dan continue",
    hue: "#f886d0",
    shade: "#cc6ba7",
    lessons: [
      {
        id: "u4l1",
        title: "Loop for pada Urutan",
        exercises: [
          f("Ulangi setiap item di dalam list bag.", "for item ___ bag:\n    print(item)", ["in", "of", "at", "from"], "in"),
          a("Tulis header loop untuk tiap x di nums.", ["for", "x", "in", "nums", ":"], ["of"]),
          c("Bisakah loop for membaca huruf satu per satu dari string?", ["Ya, satu huruf per putaran", "Tidak, hanya list", "Error", "Hanya angka"], "Ya, satu huruf per putaran"),
          c("Apa yang pertama kali tercetak?", ["red", "blue", "colors", "0"], "red", 'for c in ["red", "blue"]:\n    print(c)'),
        ],
      },
      {
        id: "u4l2",
        title: "Pola range()",
        exercises: [
          c("Angka apa saja yang dihasilkan range(3)?", ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3", "3"], "0, 1, 2"),
          f("Mulai dari 1 dan berhenti sebelum 5.", "for n in ___(1, 5):\n    print(n)", ["range", "seq", "list", "loop"], "range"),
          a("Mulai loop dengan range(4).", ["for", "i", "in", "range", "(", "4", ")", ":"], ["of"]),
          c("Apa hasil dari list(range(0, 6, 2))?", ["[0, 2, 4]", "[0, 2, 4, 6]", "[2, 4, 6]", "[0, 1, 2]"], "[0, 2, 4]"),
        ],
      },
      {
        id: "u4l3",
        title: "Loop while Dasar",
        exercises: [
          f("Ulangi selama hp masih di atas 0.", "___ hp > 0:\n    hp -= 1", ["while", "for", "until", "loop"], "while"),
          c("Berapa kali loop ini berjalan?", ["3", "2", "4", "Selamanya"], "3", "n = 3\nwhile n > 0:\n    n -= 1"),
          a("Ulangi selama i kurang dari 5.", ["while", "i", "<", "5", ":"], ["for"]),
          c("Mengapa kita harus mengubah penghitung di dalam while?", ["Agar kondisi bisa menjadi False dan berhenti", "Agar lebih cepat saja", "Syarat wajib Python", "Supaya tercetak"], "Agar kondisi bisa menjadi False dan berhenti"),
        ],
      },
      {
        id: "u4l4",
        title: "break & continue",
        exercises: [
          c("Apa fungsi break di dalam loop?", ["Langsung keluar dari loop", "Lompat ke putaran berikutnya", "Mulai ulang dari 0", "Menutup program"], "Langsung keluar dari loop"),
          c("Apa fungsi continue di dalam loop?", ["Melewati sisa putaran ini", "Keluar penuh dari loop", "Menduplikasi loop", "Menunggu 1 detik"], "Melewati sisa putaran ini"),
          f("Hentikan loop seketika saat target ketemu.", "if x == target:\n    ___", ["break", "continue", "stop", "exit"], "break"),
          c("Apa yang tercetak di sini?", ["0 1", "0 1 2 3", "2 3", "0"], "0 1", "for i in range(4):\n    if i == 2:\n        break\n    print(i)"),
        ],
      },
      {
        id: "u4l5",
        title: "Iterasi for pada List",
        exercises: [
          f("Ulangi setiap fruit di dalam fruits.", "for fruit ___ fruits:\n    print(fruit)", ["in", "of", "at", "from"], "in"),
          a("Loop setiap tag di dalam tags.", ["for", "tag", "in", "tags", ":"], ["of"]),
          c("Apa yang terjadi jika isi loop for tidak diberi indentasi?", ["IndentationError", "Berjalan normal", "Dilewati", "Mencetak None"], "IndentationError"),
          c("Berapa baris yang tercetak oleh loop 3 item?", ["3 baris", "1 baris", "0 baris", "4 baris"], "3 baris"),
        ],
      },
      {
        id: "u4l6",
        title: "Pola range() & Kelipatan",
        exercises: [
          c("Berapa angka terakhir dari range(2, 9, 2)?", ["8", "9", "6", "10"], "8"),
          f("Lompati 2 angka di setiap langkah range.", "for n in range(2, 9, ___):", ["2", "1", "0", "3"], "2"),
          a("Cetak mundur dari 3 ke 1.", ["range", "(", "3", ",", "0", ",", "-1", ")"], ["1"]),
          c("Apa hasil dari list(range(1, 4))?", ["[1, 2, 3]", "[1, 2, 3, 4]", "[0, 1, 2, 3]", "[1, 4]"], "[1, 2, 3]"),
        ],
      },
      {
        id: "u4l7",
        title: "Akumulator & Penghitung",
        exercises: [
          c("Di mana total = 0 harus diletakkan?", ["Sebelum loop for", "Di dalam loop for", "Setelah print(total)", "Di dalam if"], "Sebelum loop for"),
          f("Tambahkan setiap price ke total.", "total = 0\nfor p in prices:\n    total ___ p", ["+=", "=", "-=", "=="], "+="),
          c("Apa hasil print dari kode ini?", ["6", "3", "1 2 3", "0"], "6", "total = 0\nfor x in [1, 2, 3]:\n    total += x\nprint(total)"),
          a("Tambahkan 1 ke count.", ["count", "+=", "1"], ["++"]),
        ],
      },
      {
        id: "u4l8",
        title: "Loop while & Hitung Mundur",
        exercises: [
          f("Kurangi n sebesar 1 setiap putaran.", "while n > 0:\n    print(n)\n    n ___ 1", ["-=", "+=", "=", "-"], "-="),
          c("Apa yang terjadi jika n tidak dikurangi di dalam while n > 0?", ["Infinite loop", "Berhenti setelah 1x", "SyntaxError", "Mencetak None"], "Infinite loop"),
          a("Gandakan nilai n di dalam loop.", ["n", "*=", "2"], ["**="]),
          c("Berapa output terakhir sebelum loop berhenti?", ["1", "0", "3", "-1"], "1", "n = 3\nwhile n > 0:\n    print(n)\n    n -= 1"),
        ],
      },
      {
        id: "u4l9",
        title: "Kontrol break & continue",
        exercises: [
          f("Lewati angka negatif di dalam loop.", "if x < 0:\n    ___", ["continue", "break", "pass", "skip"], "continue"),
          c("Apa yang tercetak jika i == 1 dilewati dengan continue?", ["0 2", "0 1 2", "1", "0"], "0 2", "for i in range(3):\n    if i == 1:\n        continue\n    print(i)"),
          a("Hentikan loop saat ketemu angka 0.", ["if", "x", "==", "0", ":", "break"], ["continue"]),
          c("Mana yang langsung mengakhiri seluruh perulangan?", ["break", "continue", "pass", "elif"], "break"),
        ],
      },
      {
        id: "u4l10",
        title: "Ujian Unit 4",
        isExam: true,
        exercises: [],
      },
    ],
  },

  // ==================== UNIT 5: FUNGSI (DEF) (10 level) ====================
  {
    id: "u5",
    title: "Fungsi (def)",
    blurb: "Membungkus logika ke dalam fungsi reusable, parameter, return, dan scope",
    hue: "#f5a632",
    shade: "#c98114",
    lessons: [
      {
        id: "u5l1",
        title: "Membuat Fungsi (def)",
        exercises: [
          f("Definisikan fungsi baru bernama greet.", "___ greet():\n    print('Hi!')", ["def", "func", "function", "fn"], "def"),
          a("Mulai definisi fungsi hello().", ["def", "hello", "(", ")", ":"], ["func"]),
          c("Apa yang benar-benar menjalankan isi fungsi greet?", ["Memanggil greet()", "Menulis def greet()", "Menulis # greet", "Tidak ada"], "Memanggil greet()"),
          c("Apa yang terjadi jika lupa menulis () saat memanggil greet?", ["Mengembalikan objek fungsi", "Menjalankan greet otomatis", "Menghapus greet", "SyntaxError"], "Mengembalikan objek fungsi"),
        ],
      },
      {
        id: "u5l2",
        title: "Parameter & Argumen",
        exercises: [
          c("Apa yang tercetak di sini?", ["6", "3", "x", "Error"], "6", "def double(n):\n    print(n * 2)\ndouble(3)"),
          f("Pisahkan dua parameter pada add.", "def add(a___ b):\n    return a + b", [",", ";", "&", ":"], ","),
          a("Definisikan square dengan parameter x.", ["def", "square", "(", "x", ")", ":"], ["return"]),
          c("Apa yang terjadi jika argumen wajib tidak diisi?", ["TypeError", "Mengembalikan None", "Memakai 0", "IndentationError"], "TypeError"),
        ],
      },
      {
        id: "u5l3",
        title: "return vs print()",
        exercises: [
          f("Kirim hasil hitungan kembali ke pemanggil.", "def triple(n):\n    ___ n * 3", ["return", "print", "send", "yield"], "return"),
          c("Apa yang dikembalikan fungsi tanpa return?", ["None", "0", "False", "Variabel terakhir"], "None"),
          c("Mengapa return lebih unggul daripada print di dalam fungsi bantu?", ["Nilainya bisa dipakai lagi di rumus/if", "print tidak jalan di def", "return hanya lebih cepat", "Tidak ada bedanya"], "Nilainya bisa dipakai lagi di rumus/if"),
          a("Kembalikan a + b dari fungsi.", ["return", "a", "+", "b"], ["print"]),
        ],
      },
      {
        id: "u5l4",
        title: "Argumen Default",
        exercises: [
          f("Beri nilai default 0.1 pada tax.", "def total(p, tax___0.1):\n    return p * (1 + tax)", ["=", ":", "==", "->"], "="),
          c("Apa yang tercetak di sini?", ["Hi Ada", "Hi Guest", "Hi None", "Error"], "Hi Ada", 'def greet(name="Guest"):\n    print("Hi", name)\ngreet("Ada")'),
          c("Apa hasil greet() jika dipanggil tanpa argumen?", ["Hi Guest", "Hi name", "Error", "None"], "Hi Guest", 'def greet(name="Guest"):\n    print("Hi", name)\ngreet()'),
          a("Atur default retries menjadi 3.", ["retries", "=", "3"], ["=="]),
        ],
      },
      {
        id: "u5l5",
        title: "Scope Lokal vs Global",
        exercises: [
          c("Di mana variabel yang dibuat di dalam def hidup?", ["Hanya di dalam fungsi itu (lokal)", "Di mana saja selamanya", "Hanya di blok if", "Di file lain"], "Hanya di dalam fungsi itu (lokal)"),
          c("Apa yang terjadi jika membaca variabel lokal di luar fungsinya?", ["NameError", "Mengembalikan 0", "Mengembalikan None", "Berjalan normal"], "NameError"),
          c("Apa yang tercetak di sini?", ["10", "5", "None", "Error"], "10", "x = 10\ndef show():\n    y = 5\nshow()\nprint(x)"),
          f("Kirim data masuk ke fungsi lewat parameter ___.", "def calc(___):\n    return val * 2", ["val", "global", "pass", "out"], "val"),
        ],
      },
      {
        id: "u5l6",
        title: "Pengembalian Awal (Guard)",
        exercises: [
          c("Apa yang terjadi setelah baris `return` dijalankan di dalam fungsi?", ["Fungsi langsung keluar dan berhenti", "Baris di bawah tetap jalan", "Mengulang fungsi", "Mencetak None"], "Fungsi langsung keluar dan berhenti"),
          f("Kembalikan 0 langsung jika angka negatif.", "if n < 0:\n    ___ 0", ["return", "break", "exit", "stop"], "return"),
          a("Tulis return awal untuk kondisi kosong.", ["if", "not", "items", ":", "return", "0"], ["break"]),
          c("Apa hasil f(-3) pada kode ini?", ["0", "-3", "6", "None"], "0", "def f(n):\n    if n < 0:\n        return 0\n    return n * 2\nprint(f(-3))"),
        ],
      },
      {
        id: "u5l7",
        title: "Fungsi Pengolah List",
        exercises: [
          c("Bisakah list dikirim sebagai argumen ke sebuah fungsi?", ["Ya, sama seperti nilai lain", "Tidak, harus dibongkar dulu", "Hanya list angka", "Error"], "Ya, sama seperti nilai lain"),
          f("Kembalikan jumlah item yang lulus dari fungsi.", "def count_pass(scores):\n    ...\n    ___ total", ["return", "print", "yield", "send"], "return"),
          a("Hitung total elemen list di dalam fungsi.", ["return", "sum", "(", "nums", ")"], ["len"]),
          c("Apa output kode ini?", ["30", "3", "10", "None"], "30", "def total(xs):\n    return sum(xs)\nprint(total([10, 20]))"),
        ],
      },
      {
        id: "u5l8",
        title: "Fungsi Pembantu & Reusability",
        exercises: [
          c("Mengapa memecah logika menjadi fungsi pembantu?", ["Agar mudah dipakai ulang dan rapi", "Agar file lebih panjang", "Wajib di setiap baris", "Memperbanyak error"], "Agar mudah dipakai ulang dan rapi"),
          f("Panggil fungsi pembantu calc_tax di dalam total.", "return price + ___(price)", ["calc_tax", "def", "return", "print"], "calc_tax"),
          a("Buat fungsi kuadrat untuk dipakai ulang.", ["def", "sq", "(", "n", ")", ":"], ["func"]),
          c("Berapa kali sebuah fungsi bisa dipanggil?", ["Berkali-kali tanpa batas", "Hanya 1 kali", "Maksimal 3 kali", "Sesuai jumlah parameter"], "Berkali-kali tanpa batas"),
        ],
      },
      {
        id: "u5l9",
        title: "Komposisi Fungsi",
        exercises: [
          c("Apa yang tercetak di sini?", ["14", "7", "9", "Error"], "14", "def add2(x):\n    return x + 2\ndef dbl(x):\n    return x * 2\nprint(dbl(add2(5)))"),
          f("Mana fungsi yang dijalankan lebih dulu pada dbl(add2(5))?", "___(5)", ["add2", "dbl", "print", "return"], "add2"),
          c("Bisakah satu fungsi memanggil fungsi lainnya?", ["Ya, itulah komposisi fungsi", "Tidak, memicu SyntaxError", "Hanya sekali per file", "Hanya fungsi bawaan"], "Ya, itulah komposisi fungsi"),
          a("Kirim hasil f(x) langsung ke g.", ["g", "(", "f", "(", "x", ")", ")"], ["->"]),
        ],
      },
      {
        id: "u5l10",
        title: "Ujian Unit 5",
        isExam: true,
        exercises: [],
      },
    ],
  },

  // ==================== UNIT 6: MANIPULASI STRING (10 level) ====================
  {
    id: "u6",
    title: "Manipulasi String",
    blurb: "Indexing, slicing, metode teks, pembersihan data, dan validasi string",
    hue: "#6366f1",
    shade: "#4b4ed1",
    lessons: [
      {
        id: "u6l1",
        title: "Indexing & Slicing String",
        exercises: [
          c('Apa hasil dari "Python"[0]?', ['"P"', '"y"', '"Python"', "Error"], '"P"'),
          f("Ambil 3 karakter pertama dari word.", "prefix = word[___]", [":3", "0-3", "1:3", "..3"], ":3"),
          a("Ambil huruf terakhir dari teks s.", ["s", "[", "-1", "]"], ["0"]),
          c('Apa hasil dari "hello"[1:4]?', ['"ell"', '"hel"', '"llo"', '"ello"'], '"ell"'),
        ],
      },
      {
        id: "u6l2",
        title: "Metode Huruf (.upper/.lower)",
        exercises: [
          c('Apa hasil dari "py".upper()?', ['"PY"', '"py"', '"Py"', "Error"], '"PY"'),
          f("Ubah input email menjadi huruf kecil semua.", "clean = email.___()", ["lower", "downcase", "small", "min"], "lower"),
          a("Ubah name ke huruf besar semua.", ["name", ".upper", "(", ")"], [".lower"]),
          c("Apakah s.upper() mengubah s secara langsung?", ["Tidak, mengembalikan string baru", "Ya, string ikut berubah", "Hanya untuk 1 karakter", "Menghapus s"], "Tidak, mengembalikan string baru"),
        ],
      },
      {
        id: "u6l3",
        title: "strip, split & join",
        exercises: [
          c('Apa hasil dari "  hi  ".strip()?', ['"hi"', '"  hi"', '"hi  "', '""'], '"hi"'),
          f("Pisahkan teks CSV berdasarkan koma.", 'cols = row.___(",")', ["split", "cut", "slice", "break"], "split"),
          c('Apa hasil dari "-".join(["a", "b"])?', ['"a-b"', '"ab-"', '["a", "-", "b"]', "Error"], '"a-b"'),
          a("Hapus spasi di pinggir text.", ["text", ".strip", "(", ")"], [".trim"]),
        ],
      },
      {
        id: "u6l4",
        title: "replace & Substring (in)",
        exercises: [
          c('Apa hasil dari "cat".replace("c", "b")?', ['"bat"', '"cat"', '"b"', "Error"], '"bat"'),
          f("Periksa apakah '@' ada di dalam email.", 'valid = "@" ___ email', ["in", "has", "at", "=="], "in"),
          a("Periksa apakah 'py' ada di dalam filename.", ["'py'", "in", "filename"], ["has"]),
          c('Apa hasil dari "hi" in "this"?', ["True", "False", '"hi"', "Error"], "True"),
        ],
      },
      {
        id: "u6l5",
        title: "Menyeragamkan Huruf Teks",
        exercises: [
          f("Seragamkan input ke huruf kecil sebelum dicek.", 'tag = raw.___()', ["lower", "upper", "strip", "split"], "lower"),
          c('Apa hasil print("Py".upper() + "py".lower())?', ["PYpy", "Pypy", "PYPY", "Error"], "PYpy"),
          a("Rangkai strip lalu lower pada s.", ["s", ".strip()", ".lower()"], [".split()"]),
          c("Mengapa email sering diubah ke .lower()?", ["Agar perbandingan tidak sensitif huruf besar/kecil", "Agar lebih pendek", "Agar jadi list", "Agar jadi angka"], "Agar perbandingan tidak sensitif huruf besar/kecil"),
        ],
      },
      {
        id: "u6l6",
        title: "strip(), split() & join()",
        exercises: [
          f("Gabungkan list words dengan pemisah '-'.", 'slug = "-".___(words)', ["join", "split", "strip", "add"], "join"),
          c('Apa hasil dari "a,b,c".split(",")?', ["['a', 'b', 'c']", '"abc"', "('a', 'b', 'c')", "3"], "['a', 'b', 'c']"),
          a("Hapus spasi pinggir lalu pecah string.", ["raw", ".strip()", ".split", "(", "','", ")"], [".join()"]),
          c("Apa tipe nilai yang dikembalikan oleh .split()?", ["list", "str", "dict", "int"], "list"),
        ],
      },
      {
        id: "u6l7",
        title: "replace() & Substring in",
        exercises: [
          f("Ganti semua spasi pada title menjadi '-'.", 'slug = title.___(" ", "-")', ["replace", "swap", "change", "join"], "replace"),
          c('Apa hasil dari "a-b-c".replace("-", "_")?', ['"a_b_c"', '"a_b-c"', '"abc"', "Error"], '"a_b_c"'),
          a("Cek apakah '@' tidak ada di email.", ["'@'", "not", "in", "email"], ["!="]),
          c("Berapa banyak kecocokan yang diganti .replace(a, b)?", ["Semua kemunculan", "Hanya yang pertama", "Hanya yang terakhir", "Maksimal 2"], "Semua kemunculan"),
        ],
      },
      {
        id: "u6l8",
        title: "Validasi .isdigit() & .isalpha()",
        exercises: [
          c('Apa hasil dari "12345".isdigit()?', ["True", "False", "12345", "Error"], "True"),
          f("Periksa apakah kode pos hanya berisi angka.", "ok = pin.___()", ["isdigit", "isalpha", "isnum", "digit"], "isdigit"),
          a("Cek apakah nama hanya berisi huruf alfabet.", ["name", ".isalpha", "(", ")"], [".isdigit()"]),
          c('Apa hasil dari "py3".isalpha()?', ["False", "True", "Error", "None"], "False"),
        ],
      },
      {
        id: "u6l9",
        title: "Ekstraksi & Format String",
        exercises: [
          f("Ambil bagian kata setelah tanda ':' dengan split.", 'val = line.split(":")[___]', ["1", "0", "-2", "2"], "1"),
          c('Apa hasil "  ID: 42 ".strip().split(": ")[1]?', ['"42"', '"ID"', '"42 "', "Error"], '"42"'),
          a("Format nama yang sudah dirapikan.", ['f"User: {', "clean", '}"'], ["$"]),
          c("Manakah cara merangkai strip dan upper yang benar?", ["s.strip().upper()", "strip(upper(s))", "s.upper.strip()", "s->strip()->upper()"], "s.strip().upper()"),
        ],
      },
      {
        id: "u6l10",
        title: "Ujian Unit 6",
        isExam: true,
        exercises: [],
      },
    ],
  },

  // ==================== UNIT 7: DICTIONARY & DATA (10 level) ====================
  {
    id: "u7",
    title: "Dictionary & Data",
    blurb: "Struktur key-value, rekaman data, frekuensi, dan debugging",
    hue: "#a87ff3",
    shade: "#7d54cc",
    lessons: [
      {
        id: "u7l1",
        title: "Dictionary {key: val}",
        exercises: [
          a("Buat dictionary kosong bernama cfg.", ["cfg", "=", "{", "}"], ["[", "]"]),
          c('Apa yang tercetak di sini?', ["10", "age", "Error", "None"], "10", 'user = {"age": 10}\nprint(user["age"])'),
          f("Pisahkan key dan value dalam dict.", 'stats = {"hp"___ 100}', [":", "=", "->", ","], ":"),
          c("Apakah key di dalam dictionary bersifat unik?", ["Ya, tiap key punya satu nilai", "Tidak, duplikat dibiarkan", "Hanya key angka", "Maksimal 2 key"], "Ya, tiap key punya satu nilai"),
        ],
      },
      {
        id: "u7l2",
        title: "Membaca & .get()",
        exercises: [
          c("Apa yang terjadi jika membaca d['missing'] dengan []?", ["KeyError", "Mengembalikan 0", "Mengembalikan False", "Membuat key baru"], "KeyError"),
          f("Baca 'coins' dengan aman, default 0.", 'c = player.___("coins", 0)', ["get", "read", "find", "fetch"], "get"),
          c('Apa hasil dari {"a": 1}.get("b", 9)?', ["9", "None", "KeyError", "1"], "9"),
          a("Periksa apakah 'name' ada sebagai key di user.", ["'name'", "in", "user"], ["has"]),
        ],
      },
      {
        id: "u7l3",
        title: "Mengubah & Menghapus Key",
        exercises: [
          f("Atur atau perbarui 'role' menjadi 'admin'.", 'user___ = "admin"', ['["role"]', '("role")', ".role", "{role}"], '["role"]'),
          c("Apa yang dilakukan d.pop('a')?", ["Menghapus 'a' dan mengembalikan nilainya", "Menyalin 'a'", "Menambah 'a'", "Mengurutkan d"], "Menghapus 'a' dan mengembalikan nilainya"),
          c("Apa yang tercetak di sini?", ["25", "10", "15", "Error"], "25", 'bag = {"gold": 10}\nbag["gold"] += 15\nprint(bag["gold"])'),
          a("Ubah score['p1'] menjadi 50.", ["score", "[", "'p1'", "]", "=", "50"], [":"]),
        ],
      },
      {
        id: "u7l4",
        title: "Loop Key & Values",
        exercises: [
          c("Apa yang diiterasi oleh (for k in my_dict:)?", ["Key-nya", "Hanya value-nya", "Angka acak", "Index list"], "Key-nya"),
          f("Ambil semua nilai dari dict prices.", "total = sum(prices.___())", ["values", "keys", "items", "gets"], "values"),
          c("Apa yang diberikan oleh d.keys()?", ["Semua key di dict", "Panjang saja", "Key yang terhapus", "Value terurut"], "Semua key di dict"),
          a("Loop setiap key k di dalam menu.", ["for", "k", "in", "menu", ":"], ["of"]),
        ],
      },
      {
        id: "u7l5",
        title: "Pasangan & Rekaman Data",
        exercises: [
          c("Tanda kurung mana yang membuat tuple?", ["( )", "[ ]", "{ }", "< >"], "( )"),
          c("Mengapa menyimpan titik sebagai (x, y) atau {'x': x, 'y': y}?", ["Mengelompokkan data yang saling terkait", "Membuat kode lebih lambat", "Mematikan print()", "Menghindari variabel"], "Mengelompokkan data yang saling terkait"),
          f("Baca 'title' dari dictionary book.", 'print(book___)', ['["title"]', ".title()", "(title)", ":title"], '["title"]'),
          c("Apa yang tercetak di sini?", ["5", "10", "y", "Error"], "5", 'pt = {"x": 5, "y": 10}\nprint(pt["x"])'),
        ],
      },
      {
        id: "u7l6",
        title: "Melacak Nilai Unik",
        exercises: [
          c("Bagaimana memeriksa jika x BELUM ada di seen?", ["if x not in seen:", "if x != seen:", "if not seen == x:", "if x out seen:"], "if x not in seen:"),
          f("Tambahkan item hanya jika belum ada.", "if x not in seen:\n    seen.___(x)", ["append", "pop", "get", "split"], "append"),
          c("Apa yang tercetak di sini?", ["2", "3", "1", "4"], "2", 'seen = []\nfor x in ["a", "b", "a"]:\n    if x not in seen:\n        seen.append(x)\nprint(len(seen))'),
          a("Lewati duplikat memakai not in.", ["if", "x", "not", "in", "seen", ":"], ["!"]),
        ],
      },
      {
        id: "u7l7",
        title: "List Berisi Dict",
        exercises: [
          c("Apa yang dibaca oleh users[0]['name']?", ["Nama user pertama", "Semua nama", "Usia user terakhir", "Error"], "Nama user pertama"),
          f("Jumlahkan skor dari daftar dict player.", "for p in players:\n    total += p___", ['["score"]', ".score()", "(score)", ":score"], '["score"]'),
          c("Apa yang tercetak di sini?", ["Ada", "Bob", "2", "Error"], "Ada", 'rows = [{"name": "Ada"}, {"name": "Bob"}]\nprint(rows[0]["name"])'),
          a("Loop setiap order di dalam orders.", ["for", "order", "in", "orders", ":"], ["each"]),
        ],
      },
      {
        id: "u7l8",
        title: "Menghitung Frekuensi",
        exercises: [
          f("Tambah hitungan word mulai dari 0 dengan aman.", 'counts[w] = counts.___(w, 0) + 1', ["get", "pop", "append", "len"], "get"),
          c("Apa yang tercetak di sini?", ["2", "1", "3", "Error"], "2", 'c = {}\nfor x in ["a", "b", "a"]:\n    c[x] = c.get(x, 0) + 1\nprint(c["a"])'),
          c("Mengapa memakai counts.get(w, 0) daripada counts[w]?", ["Mencegah KeyError pada kemunculan pertama", "Menghapus key lama", "Membuat dict permanen", "Mengubah ke list"], "Mencegah KeyError pada kemunculan pertama"),
          a("Mulai peta frekuensi kosong.", ["counts", "=", "{", "}"], ["["]),
        ],
      },
      {
        id: "u7l9",
        title: "Debugging Error Umum",
        exercises: [
          c("Apa penyebab NameError: name 'scor' is not defined?", ["Salah ketik nama variabel atau belum dibuat", "Indentasi salah", "Kurang titik dua", "Dibagi 0"], "Salah ketik nama variabel atau belum dibuat"),
          c("Apa penyebab TypeError saat menulis 'Age: ' + 20?", ["Menggabungkan str dan int dengan +", "Kurang titik dua", "Index list salah", "Infinite loop"], "Menggabungkan str dan int dengan +"),
          f("Perbaiki 'Age: ' + 20 dengan casting atau f-string.", 'print("Age: " + ___(20))', ["str", "int", "bool", "len"], "str"),
          c("Apa penyebab SyntaxError pada `if x > 5`?", ["Kurang titik dua (:) di akhir", "Tanda matematika salah", "Variabel terlalu pendek", "Memakai kutip tunggal"], "Kurang titik dua (:) di akhir"),
        ],
      },
      {
        id: "u7l10",
        title: "Ujian Unit 7",
        isExam: true,
        exercises: [],
      },
    ],
  },
];

export const allLessons = units.flatMap((u) => u.lessons);
