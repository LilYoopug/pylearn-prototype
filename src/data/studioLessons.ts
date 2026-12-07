import { runPython, type PyRunResult } from "../lib/pythonRunner";

export type StudioLesson = {
  badge: string;
  title: string;
  learnParas: string[];
  bullets?: string[];
  missionText: string;
  exampleCode: string;
  missionNote: string;
  starter: string;
  hintText: string;
  solutionCode: string;
  check: (code: string, res: PyRunResult) => { ok: boolean; msg: string };
};

export const STUDIO_LESSONS: Record<string, StudioLesson> = {
  // ==================== UNIT 1 (Level 5-9) ====================
  u1l5: {
    badge: "Unit 1 · Angka",
    title: "Angka: int & float",
    learnParas: [
      "Bilangan bulat seperti -5, 0, dan 42 bertipe int, sedangkan bilangan desimal seperti 3.14 atau 4.0 bertipe float.",
      "Perhatikan bahwa pembagian standar (/) di Python SELALU menghasilkan float—bahkan 8 / 2 menghasilkan 4.0.",
    ],
    missionText: "Buat price = 9.50 dan count = 4, lalu cetak hasil perkaliannya:",
    exampleCode: "qty = 3\nunit_cost = 2.5\nprint(qty * unit_cost)  # 7.5",
    missionNote: "Output Terminal yang diharapkan: 38",
    starter: "# Isi price = 9.50 dan count = 4\nprice = \ncount = \nprint(price * count)",
    hintText: "Isi price = 9.50 dan count = 4 di baris 2 dan 3.",
    solutionCode: "price = 9.50\ncount = 4\nprint(price * count)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa sintaks." };
      const ok = res.globals.price === 9.5 && res.globals.count === 4 && res.output.join("\n").trim() === "38";
      return ok
        ? { ok: true, msg: "Lulus! int dan float dikalikan menjadi 38." }
        : { ok: false, msg: `Harusnya price=9.5, count=4 dan output "38", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u1l6: {
    badge: "Unit 1 · Operator",
    title: "Operator Matematika (// % **)",
    learnParas: [
      "Python menyediakan operator aritmatika khusus selain +, -, *, dan /:",
    ],
    bullets: [
      "// (floor division) membuang sisa desimal: 10 // 3 hasilnya 3",
      "% (modulo) mengambil sisa pembagian: 10 % 3 hasilnya 1",
      "** (pangkat/exponent) menghitung perpangkatan: 3 ** 2 hasilnya 9",
    ],
    missionText: "Cetak tiga nilai dipisahkan spasi dalam satu baris: 17 // 5, 17 % 5, dan 2 ** 4:",
    exampleCode: "print(10 // 3, 10 % 3, 3 ** 2)  # 3 1 9",
    missionNote: "Output yang diharapkan: 3 2 16",
    starter: "# Cetak floor division, modulo, dan pangkat\nprint()\n",
    hintText: "Pisahkan dengan koma di dalam print(17 // 5, 17 % 5, 2 ** 4).",
    solutionCode: "print(17 // 5, 17 % 5, 2 ** 4)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa operator." };
      const out = res.output.join("\n").trim();
      return out === "3 2 16"
        ? { ok: true, msg: "Lulus! Floor division, sisa bagi, dan pangkat sudah tepat." }
        : { ok: false, msg: `Harusnya "3 2 16", hasilnya "${out || "(kosong)"}"` };
    },
  },
  u1l7: {
    badge: "Unit 1 · Boolean",
    title: "Boolean & NoneType",
    learnParas: [
      "Boolean memiliki dua nilai persis: True dan False (huruf awal kapital!). Tipe ini melacak status ya/tidak.",
      "None (tipe NoneType) mewakili kondisi 'belum ada nilai' atau nilai kosong.",
    ],
    missionText: "Atur is_ready = True dan winner = None, lalu cetak keduanya:",
    exampleCode: "has_pass = False\ncached = None\nprint(has_pass, cached)",
    missionNote: "Output yang diharapkan: True None",
    starter: "# Buat is_ready (True) dan winner (None)\n",
    hintText: "Tulis is_ready = True, winner = None, lalu print(is_ready, winner).",
    solutionCode: "is_ready = True\nwinner = None\nprint(is_ready, winner)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa huruf kapital True dan None." };
      const out = res.output.join("\n").trim();
      return res.globals.is_ready === true && res.globals.winner === null && out === "True None"
        ? { ok: true, msg: "Lulus! True dan None dibuat dengan benar." }
        : { ok: false, msg: `Harusnya "True None", hasilnya "${out || "(kosong)"}"` };
    },
  },
  u1l8: {
    badge: "Unit 1 · Konversi Tipe",
    title: "type() & Konversi Tipe",
    learnParas: [
      "Gunakan type(x) untuk mengecek tipe data nilai, dan int(), float(), str(), atau bool() untuk mengubah antar tipe.",
      'Menjumlahkan teks seperti "7" langsung dengan angka memicu TypeError—ubah "7" memakai int() terlebih dahulu!',
    ],
    missionText: 'Ubah raw = "15" menjadi bilangan bulat, tambahkan 5 lalu simpan ke total, dan cetak total:',
    exampleCode: 'qty = "8"\nprint(int(qty) + 2)  # 10',
    missionNote: "Output yang diharapkan: 20",
    starter: 'raw = "15"\n# Ubah raw dengan int(), tambah 5 ke total, lalu print(total)\n',
    hintText: "Tulis total = int(raw) + 5 lalu print(total).",
    solutionCode: 'raw = "15"\ntotal = int(raw) + 5\nprint(total)',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Error konversi tipe." };
      const out = res.output.join("\n").trim();
      if (!code.includes("int(")) return { ok: false, msg: "Gunakan int() untuk mengubah raw." };
      return res.globals.total === 20 && out === "20"
        ? { ok: true, msg: "Lulus! String berhasil diubah ke int dan ditambah 5." }
        : { ok: false, msg: `Harusnya total = 20, hasilnya "${out || "(kosong)"}"` };
    },
  },
  u1l9: {
    badge: "Unit 1 · Format Teks",
    title: "f-string & Penggabungan Teks",
    learnParas: [
      'Awali string dengan f (seperti f"...") untuk menyisipkan variabel atau ekspresi matematika langsung di dalam {kurung_kurawal}.',
      "f-string otomatis mengubah angka menjadi teks sehingga kamu tidak kena TypeError saat mencampur teks dan angka.",
    ],
    missionText: 'Menggunakan item = "Tea" dan price = 12, cetak "Tea: 12 coins" memakai f-string:',
    exampleCode: 'city = "Bandung"\ntemp = 24\nprint(f"{city}: {temp} C")',
    missionNote: "Output yang diharapkan: Tea: 12 coins",
    starter: 'item = "Tea"\nprice = 12\n# Cetak teks terformat menggunakan f"..."\n',
    hintText: 'Tulis print(f"{item}: {price} coins").',
    solutionCode: 'item = "Tea"\nprice = 12\nprint(f"{item}: {price} coins")',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa sintaks f-string." };
      const out = res.output.join("\n").trim();
      if (!code.includes('f"') && !code.includes("f'")) return { ok: false, msg: 'Gunakan f-string (f"...").' };
      return out === "Tea: 12 coins"
        ? { ok: true, msg: "Lulus! Format f-string sudah rapi." }
        : { ok: false, msg: `Harusnya "Tea: 12 coins", hasilnya "${out || "(kosong)"}"` };
    },
  },

  // ==================== UNIT 2 (Level 5-9) ====================
  u2l5: {
    badge: "Unit 2 · Percabangan",
    title: "Cabang Banyak elif",
    learnParas: [
      "Jika ada 3 kemungkinan atau lebih, sambungkan elif (else if) di antara if dan else.",
      "Python memeriksa cabang dari atas ke bawah dan menjalankan HANYA cabang pertama yang bernilai True.",
    ],
    missionText: "Cetak 'A' jika score >= 90, 'B' jika score >= 75, selain itu 'C' (diuji dengan beberapa skor):",
    exampleCode: 'rank = 2\nif rank == 1:\n    print("Emas")\nelif rank == 2:\n    print("Perak")\nelse:\n    print("Perunggu")',
    missionNote: "Pengiriman menguji score = 95, 80, dan 50.",
    starter: 'score = 80\nif score >= 90:\n    print("A")\nelif score >= 75:\n    \nelse:\n    \n',
    hintText: 'Beri indentasi print("B") di bawah elif dan print("C") di bawah else.',
    solutionCode: 'score = 80\nif score >= 90:\n    print("A")\nelif score >= 75:\n    print("B")\nelse:\n    print("C")',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Kesalahan sintaks." };
      const body = code.replace(/^\s*score\s*=.*$/m, "");
      const cases: [number, string][] = [[95, "A"], [80, "B"], [50, "C"]];
      for (const [val, exp] of cases) {
        const r = runPython(`score = ${val}\n${body}`);
        if (!r.ok || r.output.join("\n").trim() !== exp) {
          return { ok: false, msg: `Untuk score=${val}, harusnya "${exp}", hasilnya "${r.output.join("\n") || "(kosong)"}".` };
        }
      }
      return { ok: true, msg: "Lulus! Semua cabang nilai berjalan benar." };
    },
  },
  u2l6: {
    badge: "Unit 2 · Logika",
    title: "Logika and / or",
    learnParas: [
      "Gabungkan kondisi dengan kata kunci Python: `and` mewajibkan KEDUA sisi True; `or` cukup SALAH SATU sisi True.",
    ],
    missionText: "Cetak 'Enter' hanya saat age >= 18 dan has_id bernilai True, selain itu cetak 'Wait':",
    exampleCode: 'is_member = True\ncredit = 50\nif is_member and credit >= 20:\n    print("Approved")\nelse:\n    print("Denied")',
    missionNote: "Output yang diharapkan untuk age=20, has_id=True adalah Enter.",
    starter: 'age = 20\nhas_id = True\n# Periksa kedua kondisi memakai and\n',
    hintText: 'Pakai `if age >= 18 and has_id:` lalu print("Enter"), else print("Wait").',
    solutionCode: 'age = 20\nhas_id = True\nif age >= 18 and has_id:\n    print("Enter")\nelse:\n    print("Wait")',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa kondisi." };
      const body = code.replace(/^\s*(age|has_id)\s*=.*$/gm, "");
      const ok1 = runPython(`age = 20\nhas_id = True\n${body}`);
      const ok2 = runPython(`age = 20\nhas_id = False\n${body}`);
      if (ok1.output.join("\n").trim() !== "Enter") return { ok: false, msg: "Harusnya mencetak Enter saat age=20 dan has_id=True." };
      if (ok2.output.join("\n").trim() !== "Wait") return { ok: false, msg: "Harusnya mencetak Wait saat has_id=False." };
      return { ok: true, msg: "Lulus! Logika gabungan `and` berfungsi benar." };
    },
  },
  u2l7: {
    badge: "Unit 2 · Negasi",
    title: "Negasi dengan not",
    learnParas: [
      "`not` membalikkan True menjadi False dan False menjadi True. Cara bacanya seperti kalimat biasa: `if not locked:`.",
    ],
    missionText: "Cetak 'Play' saat `banned` bernilai False memakai operator `not`, selain itu cetak 'Blocked':",
    exampleCode: 'locked = False\nif not locked:\n    print("Welcome")\nelse:\n    print("Locked")',
    missionNote: "Output yang diharapkan: Play",
    starter: 'banned = False\n# Periksa kondisi banned bernilai False memakai not\n',
    hintText: 'Tulis `if not banned:` lalu beri indentasi print("Play").',
    solutionCode: 'banned = False\nif not banned:\n    print("Play")\nelse:\n    print("Blocked")',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa sintaks." };
      if (!code.includes("not ")) return { ok: false, msg: "Gunakan operator `not`." };
      const body = code.replace(/^\s*banned\s*=.*$/m, "");
      const r1 = runPython(`banned = False\n${body}`);
      const r2 = runPython(`banned = True\n${body}`);
      return r1.output.join("\n").trim() === "Play" && r2.output.join("\n").trim() === "Blocked"
        ? { ok: true, msg: "Lulus! `not` membalikkan kondisi dengan tepat." }
        : { ok: false, msg: "Pastikan Play saat banned=False dan Blocked saat banned=True." };
    },
  },
  u2l8: {
    badge: "Unit 2 · Bersarang",
    title: "Kondisi Bersarang (Nested)",
    learnParas: [
      "Kamu dapat menaruh if di dalam blok if lain (indentasi 8 spasi) untuk memeriksa syarat bertingkat.",
    ],
    missionText: "Jika has_key True DAN power True, cetak 'Open'; jika power False, cetak 'No Power':",
    exampleCode: 'logged_in = True\nis_admin = False\nif logged_in:\n    if is_admin:\n        print("Dashboard")\n    else:\n        print("Profil")',
    missionNote: "Indentasi di dalam if kedua memakai 8 spasi.",
    starter: 'has_key = True\npower = True\nif has_key:\n    if power:\n        \n    else:\n        \n',
    hintText: 'Indentasi print("Open") di bawah `if power:` dan print("No Power") di bawah `else:`.',
    solutionCode: 'has_key = True\npower = True\nif has_key:\n    if power:\n        print("Open")\n    else:\n        print("No Power")',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa indentasi 8 spasi." };
      const body = code.replace(/^\s*(has_key|power)\s*=.*$/gm, "");
      const r1 = runPython(`has_key = True\npower = True\n${body}`);
      const r2 = runPython(`has_key = True\npower = False\n${body}`);
      return r1.output.join("\n").trim() === "Open" && r2.output.join("\n").trim() === "No Power"
        ? { ok: true, msg: "Lulus! Kondisi bersarang berjalan benar." }
        : { ok: false, msg: "Periksa kasus power=True (Open) dan power=False (No Power)." };
    },
  },
  u2l9: {
    badge: "Unit 2 · Ekspresi",
    title: "Truthiness & Ternary",
    learnParas: [
      'String kosong ("") dan 0 dianggap falsy di Python. Ekspresi ternary menulis if/else dalam satu baris: `a if cond else b`.',
    ],
    missionText: 'Isi `label` dengan "Pass" jika `score >= 60`, selain itu "Fail" memakai ternary satu baris, lalu cetak `label`:',
    exampleCode: 'stock = 4\nstatus = "Ada" if stock > 0 else "Habis"\nprint(status)',
    missionNote: "Output yang diharapkan untuk score=72 adalah Pass.",
    starter: 'score = 72\nlabel = \nprint(label)',
    hintText: 'Tulis label = "Pass" if score >= 60 else "Fail".',
    solutionCode: 'score = 72\nlabel = "Pass" if score >= 60 else "Fail"\nprint(label)',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa sintaks ternary." };
      const body = code.replace(/^\s*score\s*=.*$/m, "");
      const r1 = runPython(`score = 72\n${body}`);
      const r2 = runPython(`score = 40\n${body}`);
      return r1.output.join("\n").trim() === "Pass" && r2.output.join("\n").trim() === "Fail"
        ? { ok: true, msg: "Lulus! Ternary satu baris berhasil di kedua kasus." }
        : { ok: false, msg: "Harusnya mencetak Pass untuk 72 dan Fail untuk 40." };
    },
  },

  // ==================== UNIT 3: LIST & KOLEKSI (Level 5-9) ====================
  u3l5: {
    badge: "Unit 3 · Mutasi List",
    title: "Ubah Elemen & Gabung List",
    learnParas: [
      "Elemen di dalam list dapat diubah langsung melalui index (`nums[1] = 99`), dan dua list bisa digabung memakai `+`.",
    ],
    missionText: 'Ganti `items[1]` menjadi "pen" lalu gabungkan dengan `extra` ke dalam `all_items` dan cetak:',
    exampleCode: 'cart = ["roti", "susu"]\nmore = ["kopi"]\ncart[0] = "teh"\nprint(cart + more)',
    missionNote: 'Output yang diharapkan: [\'book\', \'pen\', \'eraser\']',
    starter: 'items = ["book", "pencil"]\nextra = ["eraser"]\n# Ubah items[1] ke "pen" lalu gabungkan dengan extra\nall_items = \nprint(all_items)',
    hintText: 'Tulis `items[1] = "pen"` lalu `all_items = items + extra`.',
    solutionCode: 'items = ["book", "pencil"]\nextra = ["eraser"]\nitems[1] = "pen"\nall_items = items + extra\nprint(all_items)',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa manipulasi list." };
      return res.output.join("\n").trim() === "['book', 'pen', 'eraser']"
        ? { ok: true, msg: "Lulus! Elemen diubah dan kedua list digabungkan." }
        : { ok: false, msg: `Harusnya ['book', 'pen', 'eraser'], hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u3l6: {
    badge: "Unit 3 · Pencarian",
    title: "Cek Anggota (in) & .count()",
    learnParas: [
      "Gunakan `item in list` untuk mengecek keberadaan nilai (True/False), dan `.count(item)` untuk menghitung berapa kali nilai muncul.",
    ],
    missionText: 'Cetak apakah "a" ada di dalam `tags` dan jumlah kemunculan "a" di `tags` dipisahkan spasi:',
    exampleCode: 'roles = ["admin", "user", "user"]\nprint("admin" in roles, roles.count("user"))  # True 2',
    missionNote: "Output yang diharapkan: True 2",
    starter: 'tags = ["a", "b", "a", "c"]\n# Cetak hasil cek keberadaan "a" dan jumlah kemunculannya\n',
    hintText: 'Tulis `print("a" in tags, tags.count("a"))`.',
    solutionCode: 'tags = ["a", "b", "a", "c"]\nprint("a" in tags, tags.count("a"))',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa sintaks list." };
      return res.output.join("\n").trim() === "True 2"
        ? { ok: true, msg: "Lulus! Cek keanggotaan dan frekuensi di list tepat." }
        : { ok: false, msg: `Harusnya "True 2", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u3l7: {
    badge: "Unit 3 · Pengurutan",
    title: "Mengurutkan List (.sort)",
    learnParas: [
      "`.sort()` mengurutkan list langsung dari nilai terkecil ke terbesar. Setelah diurutkan, elemen terkecil ada di `[0]` dan terbesar di `[-1]`.",
    ],
    missionText: "Urutkan `scores` secara menaik lalu cetak `scores`:",
    exampleCode: "ages = [32, 18, 25]\nages.sort()\nprint(ages)  # [18, 25, 32]",
    missionNote: "Output yang diharapkan: [10, 25, 40, 90]",
    starter: "scores = [40, 10, 90, 25]\n# Urutkan scores lalu cetak\n",
    hintText: "Panggil `scores.sort()` sebelum `print(scores)`.",
    solutionCode: "scores = [40, 10, 90, 25]\nscores.sort()\nprint(scores)",
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa pemanggilan .sort()." };
      if (!code.includes(".sort(")) return { ok: false, msg: "Gunakan metode `.sort()`." };
      return res.output.join("\n").trim() === "[10, 25, 40, 90]"
        ? { ok: true, msg: "Lulus! List berhasil diurutkan menaik." }
        : { ok: false, msg: `Harusnya [10, 25, 40, 90], hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u3l8: {
    badge: "Unit 3 · Statistik",
    title: "Statistik: sum, min & max",
    learnParas: [
      "Fungsi bawaan `sum()`, `min()`, dan `max()` meringkas daftar angka hanya dalam satu baris tanpa perlu menulis loop manual.",
    ],
    missionText: "Isi `low` dengan nilai terkecil dan `high` dengan nilai terbesar dari `nums`, lalu cetak total, `low`, dan `high`:",
    exampleCode: "vals = [4, 9, 2]\nprint(sum(vals), min(vals), max(vals))  # 15 2 9",
    missionNote: "Output yang diharapkan: 50 5 23",
    starter: "nums = [12, 5, 23, 10]\nlow = \nhigh = \nprint(sum(nums), low, high)",
    hintText: "Isi `low = min(nums)` dan `high = max(nums)`.",
    solutionCode: "nums = [12, 5, 23, 10]\nlow = min(nums)\nhigh = max(nums)\nprint(sum(nums), low, high)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa fungsi sum/min/max." };
      return res.globals.low === 5 && res.globals.high === 23 && res.output.join("\n").trim() === "50 5 23"
        ? { ok: true, msg: "Lulus! Total 50, terkecil 5, dan terbesar 23." }
        : { ok: false, msg: `Harusnya "50 5 23", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u3l9: {
    badge: "Unit 3 · Matriks 2D",
    title: "List Bersarang (Matriks 2D)",
    learnParas: [
      "List bisa berisi list lain di dalamnya untuk membentuk tabel atau grid 2D. Akses selnya lewat dua index: `grid[baris][kolom]`.",
    ],
    missionText: "Baca angka 5 dari `grid` menggunakan dua index dan simpan ke `mid`, lalu cetak `mid`:",
    exampleCode: 'board = [["a", "b"], ["c", "d"]]\nprint(board[0][1])  # b',
    missionNote: "Output yang diharapkan: 5",
    starter: "grid = [[1, 2, 3], [4, 5, 6]]\n# Ambil angka 5 dari grid\nmid = \nprint(mid)",
    hintText: "Baris kedua adalah index 1 dan kolom tengah adalah index 1: `grid[1][1]`.",
    solutionCode: "grid = [[1, 2, 3], [4, 5, 6]]\nmid = grid[1][1]\nprint(mid)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa indexing 2D." };
      return res.globals.mid === 5 && res.output.join("\n").trim() === "5"
        ? { ok: true, msg: "Lulus! Nilai grid[1][1] terbaca tepat." }
        : { ok: false, msg: `Harusnya 5, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },

  // ==================== UNIT 4: PERULANGAN (LOOP) (Level 5-9) ====================
  u4l5: {
    badge: "Unit 4 · Iterasi",
    title: "Iterasi for pada List",
    learnParas: [
      "Loop for mengunjungi setiap elemen dalam list satu per satu tanpa perlu index manual.",
    ],
    missionText: "Iterasi daftar names dan cetak tiap nama pada baris baru:",
    exampleCode: 'fruits = ["apel", "jeruk"]\nfor item in fruits:\n    print(item)',
    missionNote: "Output yang diharapkan:\nAda\nBob\nKai",
    starter: 'names = ["Ada", "Bob", "Kai"]\n# Loop dan cetak tiap nama\n',
    hintText: "Tulis `for n in names:` lalu beri indentasi `print(n)`.",
    solutionCode: 'names = ["Ada", "Bob", "Kai"]\nfor n in names:\n    print(n)',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Kesalahan loop." };
      return res.output.join("\n").trim() === "Ada\nBob\nKai"
        ? { ok: true, msg: "Lulus! Semua nama dicetak berurutan." }
        : { ok: false, msg: `Harusnya mencetak Ada, Bob, Kai di baris terpisah.` };
    },
  },
  u4l6: {
    badge: "Unit 4 · range()",
    title: "Pola range() & Kelipatan",
    learnParas: [
      "range(start, stop, step) menghasilkan urutan bilangan bulat mulai dari start dan berhenti SEBELUM stop.",
    ],
    missionText: "Gunakan range(2, 9, 2) untuk mencetak angka genap 2, 4, 6, 8:",
    exampleCode: "for k in range(1, 7, 2):\n    print(k)  # 1, 3, 5",
    missionNote: "Output yang diharapkan: 2, 4, 6, 8 di baris terpisah.",
    starter: "for n in range(2, 9, 2):\n    \n",
    hintText: "Beri indentasi `print(n)` di dalam loop.",
    solutionCode: "for n in range(2, 9, 2):\n    print(n)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa indentasi." };
      return res.output.join("\n").trim() === "2\n4\n6\n8"
        ? { ok: true, msg: "Lulus! Melompati angka genap dengan tepat." }
        : { ok: false, msg: `Harusnya 2, 4, 6, 8, hasilnya "${res.output.join(" ") || "(kosong)"}"` };
    },
  },
  u4l7: {
    badge: "Unit 4 · Akumulator",
    title: "Akumulator & Penghitung",
    learnParas: [
      "Inisialisasi variabel penampung seperti `total = 0` SEBELUM loop, perbarui di dalamnya dengan `+=`, lalu cetak SETELAH loop.",
    ],
    missionText: "Jumlahkan semua angka di prices ke total dan cetak total (target: 35):",
    exampleCode: "pts = [4, 6, 5]\ns = 0\nfor x in pts:\n    s += x\nprint(s)  # 15",
    missionNote: "Pastikan print(total) tidak berindentasi di luar loop.",
    starter: "prices = [10, 15, 10]\ntotal = 0\nfor p in prices:\n    \nprint(total)",
    hintText: "Tulis `total += p` berindentasi di dalam loop.",
    solutionCode: "prices = [10, 15, 10]\ntotal = 0\nfor p in prices:\n    total += p\nprint(total)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Kesalahan loop." };
      return res.globals.total === 35 && res.output.join("\n").trim() === "35"
        ? { ok: true, msg: "Lulus! Akumulator menghitung 35." }
        : { ok: false, msg: `Harusnya 35, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u4l8: {
    badge: "Unit 4 · while",
    title: "Loop while & Hitung Mundur",
    learnParas: [
      "Loop while terus berulang selama kondisinya True. Selalu ubah variabel kontrol di dalamnya agar loop berhenti!",
    ],
    missionText: "Hitung mundur dari n = 3 ke 1 menggunakan while loop, cetak n di tiap langkah:",
    exampleCode: "step = 1\nwhile step <= 3:\n    print(step)\n    step += 1",
    missionNote: "Output yang diharapkan:\n3\n2\n1",
    starter: "n = 3\nwhile n > 0:\n    print(n)\n    # Kurangi n sebesar 1\n",
    hintText: "Tulis `n -= 1` berindentasi di dalam loop while.",
    solutionCode: "n = 3\nwhile n > 0:\n    print(n)\n    n -= 1",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Waspadai infinite loop!" };
      return res.output.join("\n").trim() === "3\n2\n1"
        ? { ok: true, msg: "Lulus! Hitung mundur mencetak 3, 2, 1." }
        : { ok: false, msg: `Harusnya 3, 2, 1, hasilnya "${res.output.join(" ") || "(kosong)"}"` };
    },
  },
  u4l9: {
    badge: "Unit 4 · Kontrol Loop",
    title: "Kontrol break & continue",
    learnParas: [
      "`continue` melewati sisa putaran saat ini dan langsung ke item berikutnya; `break` menghentikan seluruh loop.",
    ],
    missionText: "Iterasi nums = [1, -2, 3, -4, 5], lewati angka negatif memakai `continue`, lalu cetak angka positif:",
    exampleCode: "for code in [10, 0, 20]:\n    if code == 0:\n        continue\n    print(code)",
    missionNote: "Output yang diharapkan:\n1\n3\n5",
    starter: "nums = [1, -2, 3, -4, 5]\nfor x in nums:\n    if x < 0:\n        \n    print(x)",
    hintText: "Tulis `continue` di dalam `if x < 0:`.",
    solutionCode: "nums = [1, -2, 3, -4, 5]\nfor x in nums:\n    if x < 0:\n        continue\n    print(x)",
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa indentasi." };
      if (!code.includes("continue")) return { ok: false, msg: "Gunakan `continue` untuk melewati angka negatif." };
      return res.output.join("\n").trim() === "1\n3\n5"
        ? { ok: true, msg: "Lulus! Angka negatif dilewati dengan continue." }
        : { ok: false, msg: `Harusnya 1, 3, 5, hasilnya "${res.output.join(" ") || "(kosong)"}"` };
    },
  },

  // ==================== UNIT 5: FUNGSI (DEF) (Level 5-9) ====================
  u5l5: {
    badge: "Unit 5 · Scope",
    title: "Scope Lokal vs Global",
    learnParas: [
      "Variabel yang dibuat di dalam fungsi bersifat lokal—hanya ada selama fungsi berjalan. Kembalikan nilainya dengan return agar bisa dipakai pemanggil.",
    ],
    missionText: "Lengkapi double_add(n, bonus) agar menyimpan `res = n * 2 + bonus` secara lokal lalu mengembalikan `res`:",
    exampleCode: "def triple(v):\n    out = v * 3\n    return out\n\nprint(triple(4))  # 12",
    missionNote: "Output yang diharapkan: 13",
    starter: "def double_add(n, bonus):\n    res = n * 2 + bonus\n    \n\nprint(double_add(5, 3))",
    hintText: "Kembalikan `res` di baris 3 dengan return.",
    solutionCode: "def double_add(n, bonus):\n    res = n * 2 + bonus\n    return res\n\nprint(double_add(5, 3))",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Error pada fungsi." };
      return res.output.join("\n").trim() === "13"
        ? { ok: true, msg: "Lulus! Variabel lokal berhasil dikembalikan." }
        : { ok: false, msg: `Harusnya 13, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u5l6: {
    badge: "Unit 5 · Guard Clause",
    title: "Pengembalian Awal (Guard)",
    learnParas: [
      "Begitu Python mengeksekusi `return`, fungsi langsung berhenti. Gunakan pola guard clause (`if kondisi: return ...`) untuk menangani kasus khusus di awal fungsi.",
    ],
    missionText: 'Lengkapi `grade(score)`: kembalikan "Invalid" jika score < 0, "Pass" jika score >= 60, selain itu "Fail":',
    exampleCode: 'def check_age(a):\n    if a < 0:\n        return "Error"\n    if a >= 18:\n        return "Dewasa"\n    return "Anak"\n\nprint(check_age(20))',
    missionNote: "Output yang diharapkan: Invalid Pass Fail",
    starter: 'def grade(score):\n    if score < 0:\n        return "Invalid"\n    # Tambahkan pengecekan Pass dan default Fail\n    \n\nprint(grade(-5), grade(80), grade(40))',
    hintText: 'Tulis `if score >= 60: return "Pass"` (berindentasi) lalu `return "Fail"`.',
    solutionCode: 'def grade(score):\n    if score < 0:\n        return "Invalid"\n    if score >= 60:\n        return "Pass"\n    return "Fail"\n\nprint(grade(-5), grade(80), grade(40))',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa blok if dan return." };
      const r1 = runPython(`${code}\nprint(grade(-1))`);
      const r2 = runPython(`${code}\nprint(grade(75))`);
      const r3 = runPython(`${code}\nprint(grade(30))`);
      return r1.output[r1.output.length - 1] === "Invalid" &&
        r2.output[r2.output.length - 1] === "Pass" &&
        r3.output[r3.output.length - 1] === "Fail"
        ? { ok: true, msg: "Lulus! Guard clause bekerja bersih di semua kasus." }
        : { ok: false, msg: 'Pastikan grade(-1)="Invalid", grade(75)="Pass", dan grade(30)="Fail".' };
    },
  },
  u5l7: {
    badge: "Unit 5 · List + Fungsi",
    title: "Fungsi Pengolah List",
    learnParas: [
      "Mengoper list ke dalam fungsi memungkinkan kita membungkus perhitungan berulang—seperti menghitung jumlah item yang memenuhi syarat—agar bisa dipakai pada list apa pun.",
    ],
    missionText: "Lengkapi `count_high(nums)` agar menghitung dan mengembalikan berapa banyak angka >= 50:",
    exampleCode: "def count_zero(arr):\n    c = 0\n    for v in arr:\n        if v == 0:\n            c += 1\n    return c\n\nprint(count_zero([0, 1, 0]))  # 2",
    missionNote: "Output yang diharapkan: 2",
    starter: "def count_high(nums):\n    total = 0\n    for n in nums:\n        # Tambah total jika n >= 50\n        \n    return total\n\nprint(count_high([20, 55, 80, 10]))",
    hintText: "Tambahkan `if n >= 50:` dan di dalamnya `total += 1`.",
    solutionCode: "def count_high(nums):\n    total = 0\n    for n in nums:\n        if n >= 50:\n            total += 1\n    return total\n\nprint(count_high([20, 55, 80, 10]))",
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa loop di dalam fungsi." };
      const r1 = runPython(`${code}\nprint(count_high([10, 50, 90, 49]))`);
      return res.output.join("\n").trim() === "2" && r1.output[r1.output.length - 1] === "2"
        ? { ok: true, msg: "Lulus! Fungsi pengolah list mengembalikan hitungan yang tepat." }
        : { ok: false, msg: "Pastikan count_high menghitung angka >= 50 dan mengembalikan total." };
    },
  },
  u5l8: {
    badge: "Unit 5 · Reusability",
    title: "Fungsi Pembantu & Reusability",
    learnParas: [
      "Pisahkan rumus kecil ke dalam fungsi pembantu seperti `apply_tax(price)` supaya fungsi utama tetap ringkas dan mudah dibaca.",
    ],
    missionText: "Lengkapi `final_bill(a, b)` agar memanggil fungsi pembantu `apply_discount()` untuk menjumlahkan harga `a` dan `b` setelah didiskon:",
    exampleCode: "def half(x):\n    return x // 2\n\ndef sum_halves(a, b):\n    return half(a) + half(b)\n\nprint(sum_halves(8, 6))  # 7",
    missionNote: "Output yang diharapkan: 25",
    starter: "def apply_discount(p):\n    return p - 5\n\ndef final_bill(a, b):\n    # Gunakan apply_discount untuk a dan b\n    \n\nprint(final_bill(20, 15))",
    hintText: "Tulis `return apply_discount(a) + apply_discount(b)`.",
    solutionCode: "def apply_discount(p):\n    return p - 5\n\ndef final_bill(a, b):\n    return apply_discount(a) + apply_discount(b)\n\nprint(final_bill(20, 15))",
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa pemanggilan apply_discount." };
      if (!code.includes("apply_discount(a)")) return { ok: false, msg: "Panggil apply_discount() di dalam final_bill." };
      return res.output.join("\n").trim() === "25"
        ? { ok: true, msg: "Lulus! Fungsi pembantu dipakai ulang dengan bersih." }
        : { ok: false, msg: `Harusnya 25, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u5l9: {
    badge: "Unit 5 · Komposisi",
    title: "Komposisi Fungsi",
    learnParas: [
      "Karena nilai return bisa langsung diteruskan ke fungsi lain, kamu bisa merangkai perilaku kompleks dari fungsi-fungsi kecil.",
    ],
    missionText: "Lengkapi fungsi `dbl(x)` agar menggandakan nilai `x`, sehingga `print(dbl(add2(5)))` mencetak 14:",
    exampleCode: "def inc(n):\n    return n + 1\n\ndef sq(n):\n    return n * n\n\nprint(sq(inc(3)))  # 16",
    missionNote: "Output yang diharapkan: 14",
    starter: "def add2(x):\n    return x + 2\n\ndef dbl(x):\n    \n\nprint(dbl(add2(5)))",
    hintText: "Di dalam dbl(x), tulis `return x * 2`.",
    solutionCode: "def add2(x):\n    return x + 2\n\ndef dbl(x):\n    return x * 2\n\nprint(dbl(add2(5)))",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa pernyataan return." };
      return res.output.join("\n").trim() === "14"
        ? { ok: true, msg: "Lulus! add2 dan dbl berhasil digabung menjadi 14." }
        : { ok: false, msg: `Harusnya 14, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },

  // ==================== UNIT 6: MANIPULASI STRING (Level 5-9) ====================
  u6l5: {
    badge: "Unit 6 · Huruf String",
    title: "Menyeragamkan Huruf Teks",
    learnParas: [
      "`.upper()` dan `.lower()` mengembalikan string baru dengan huruf besar semua atau kecil semua tanpa mengubah string asli.",
    ],
    missionText: 'Ubah `email` menjadi huruf kecil semua lalu cetak hasilnya:',
    exampleCode: 'code = "halo"\nprint(code.upper())  # HALO',
    missionNote: "Output yang diharapkan: ada@py.com",
    starter: 'email = "ADA@PY.COM"\n# Cetak email dalam huruf kecil\n',
    hintText: "Tulis print(email.lower()).",
    solutionCode: 'email = "ADA@PY.COM"\nprint(email.lower())',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa pemanggilan metode." };
      return res.output.join("\n").trim() === "ada@py.com"
        ? { ok: true, msg: "Lulus! Email berhasil diubah ke huruf kecil." }
        : { ok: false, msg: `Harusnya "ada@py.com", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u6l6: {
    badge: "Unit 6 · Parsing",
    title: "strip(), split() & join()",
    learnParas: [
      "`.strip()` menghapus spasi di pinggir, `.split(sep)` memecah jadi list, dan `sep.join(list)` menyatukan item kembali menjadi string.",
    ],
    missionText: 'Hapus spasi di pinggir raw = "  a,b,c  ", pecah dengan ",", dan gabungkan memakai "-" (target: a-b-c):',
    exampleCode: 'line = " x | y | z "\nitems = line.strip().split(" | ")\nprint("/".join(items))  # x/y/z',
    missionNote: "Output yang diharapkan: a-b-c",
    starter: 'raw = "  a,b,c  "\nparts = raw.strip().split(",")\n# Gabungkan parts memakai "-" lalu cetak\n',
    hintText: 'Tulis print("-".join(parts)).',
    solutionCode: 'raw = "  a,b,c  "\nparts = raw.strip().split(",")\nprint("-".join(parts))',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa metode string." };
      return res.output.join("\n").trim() === "a-b-c"
        ? { ok: true, msg: "Lulus! Strip, split, dan join berjalan rapi." }
        : { ok: false, msg: `Harusnya "a-b-c", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u6l7: {
    badge: "Unit 6 · Substring",
    title: "replace() & Substring in",
    learnParas: [
      "Gunakan `.replace(old, new)` untuk mengganti bagian teks, dan `'teks' in s` untuk mengecek keberadaan substring.",
    ],
    missionText: 'Buat slug dari title = "My Python Guide" dengan huruf kecil dan mengganti " " menjadi "-":',
    exampleCode: 'note = "v1 draft"\nprint(note.replace("v1", "v2"))  # v2 draft',
    missionNote: "Output yang diharapkan: my-python-guide",
    starter: 'title = "My Python Guide"\n# Ubah ke huruf kecil dan ganti spasi dengan "-"\nslug = \nprint(slug)',
    hintText: 'Isi slug = title.lower().replace(" ", "-").',
    solutionCode: 'title = "My Python Guide"\nslug = title.lower().replace(" ", "-")\nprint(slug)',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa rangkaian metode." };
      return res.globals.slug === "my-python-guide" && res.output.join("\n").trim() === "my-python-guide"
        ? { ok: true, msg: "Lulus! Slug URL berhasil dibuat." }
        : { ok: false, msg: `Harusnya "my-python-guide", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u6l8: {
    badge: "Unit 6 · Validasi",
    title: "Validasi .isdigit() & .isalpha()",
    learnParas: [
      "`.isdigit()` mengembalikan True jika seluruh karakter teks adalah angka (0–9); `.isalpha()` bernilai True jika seluruhnya huruf alfabet.",
    ],
    missionText: 'Periksa apakah `pin = "40291"` hanya angka dan `code = "PYID"` hanya huruf, lalu cetak kedua hasilnya:',
    exampleCode: 's1 = "2026"\ns2 = "Py"\nprint(s1.isdigit(), s2.isalpha())  # True True',
    missionNote: "Output yang diharapkan: True True",
    starter: 'pin = "40291"\ncode = "PYID"\n# Cetak hasil validasi digit pin dan alfabet code\n',
    hintText: "Tulis `print(pin.isdigit(), code.isalpha())`.",
    solutionCode: 'pin = "40291"\ncode = "PYID"\nprint(pin.isdigit(), code.isalpha())',
    check: (code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa pemanggilan metode." };
      if (!code.includes(".isdigit(") || !code.includes(".isalpha(")) {
        return { ok: false, msg: "Gunakan `.isdigit()` pada pin dan `.isalpha()` pada code." };
      }
      return res.output.join("\n").trim() === "True True"
        ? { ok: true, msg: "Lulus! Validasi digit dan alfabet tepat." }
        : { ok: false, msg: `Harusnya "True True", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u6l9: {
    badge: "Unit 6 · Ekstraksi",
    title: "Ekstraksi & Format String",
    learnParas: [
      "Dalam data mentah seperti log atau formulir, rangkai `.strip()`, `.split()`, slicing, dan `.upper()` untuk mengekstrak bagian penting dengan bersih.",
    ],
    missionText: 'Dari `line = "  user: ada lovelace  "`, pisahkan di `": "`, ambil namanya, rapikan spasi, lalu cetak huruf besar semua:',
    exampleCode: 'row = " id: abc  "\nval = row.strip().split(": ")[1].upper()\nprint(val)  # ABC',
    missionNote: "Output yang diharapkan: ADA LOVELACE",
    starter: 'line = "  user: ada lovelace  "\n# Ekstrak nama setelah ": " lalu ubah ke huruf kapital\nname = \nprint(name)',
    hintText: 'Tulis `name = line.strip().split(": ")[1].upper()`.',
    solutionCode: 'line = "  user: ada lovelace  "\nname = line.strip().split(": ")[1].upper()\nprint(name)',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa pemisahan string." };
      return res.globals.name === "ADA LOVELACE" && res.output.join("\n").trim() === "ADA LOVELACE"
        ? { ok: true, msg: "Lulus! Nama berhasil diekstrak dan diformat." }
        : { ok: false, msg: `Harusnya "ADA LOVELACE", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },

  // ==================== UNIT 7: DICTIONARY & DATA (Level 5-9) ====================
  u7l5: {
    badge: "Unit 7 · Rekaman Data",
    title: "Pasangan & Rekaman Data",
    learnParas: [
      "Dictionary memungkinkanmu memberi label pada setiap kolom data—seperti koordinat, buku, atau produk.",
    ],
    missionText: 'Hitung luas ke `area` dengan mengalikan nilai key `"w"` dan `"h"` dari dict `box`, lalu cetak `area`:',
    exampleCode: 'item = {"qty": 3, "cost": 5}\ntotal = item["qty"] * item["cost"]\nprint(total)  # 15',
    missionNote: "Output yang diharapkan: 24",
    starter: 'box = {"w": 6, "h": 4}\n# Hitung area dari box["w"] dan box["h"]\narea = \nprint(area)',
    hintText: 'Tulis `area = box["w"] * box["h"]`.',
    solutionCode: 'box = {"w": 6, "h": 4}\narea = box["w"] * box["h"]\nprint(area)',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa key dict." };
      return res.globals.area === 24 && res.output.join("\n").trim() === "24"
        ? { ok: true, msg: "Lulus! Luas dihitung dari record dict." }
        : { ok: false, msg: `Harusnya 24, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u7l6: {
    badge: "Unit 7 · Keunikan",
    title: "Melacak Nilai Unik (not in)",
    learnParas: [
      "Periksa `if item not in seen:` sebelum append untuk menyaring nilai ganda sambil menjaga urutan aslinya.",
    ],
    missionText: "Isi `seen` dengan nilai unik dari raw = [1, 2, 2, 3, 1] lalu cetak seen:",
    exampleCode: 'tags = ["x", "y", "x"]\nuniq = []\nfor t in tags:\n    if t not in uniq:\n        uniq.append(t)\nprint(uniq)  # [\'x\', \'y\']',
    missionNote: "Output yang diharapkan: [1, 2, 3]",
    starter: "raw = [1, 2, 2, 3, 1]\nseen = []\nfor n in raw:\n    # Simpan hanya nilai unik\n    \nprint(seen)",
    hintText: "Tulis `if n not in seen:` diikuti `seen.append(n)`.",
    solutionCode: "raw = [1, 2, 2, 3, 1]\nseen = []\nfor n in raw:\n    if n not in seen:\n        seen.append(n)\nprint(seen)",
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa indentasi loop." };
      return res.output.join("\n").trim() === "[1, 2, 3]"
        ? { ok: true, msg: "Lulus! Duplikat berhasil disaring." }
        : { ok: false, msg: `Harusnya [1, 2, 3], hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u7l7: {
    badge: "Unit 7 · Data Bersarang",
    title: "List Berisi Dict",
    learnParas: [
      "Program nyata menyimpan baris data sebagai list berisi dictionary. Iterasi setiap baris dict dan baca kolomnya lewat key.",
    ],
    missionText: "Jumlahkan setiap `score` pemain ke dalam `total` lalu cetak total (target: 25):",
    exampleCode: 'rows = [{"pts": 4}, {"pts": 7}]\nsum_pts = 0\nfor r in rows:\n    sum_pts += r["pts"]\nprint(sum_pts)  # 11',
    missionNote: "Output yang diharapkan: 25",
    starter: 'players = [{"name": "Ada", "score": 10}, {"name": "Bob", "score": 15}]\ntotal = 0\nfor p in players:\n    \nprint(total)',
    hintText: 'Tulis `total += p["score"]` di dalam loop.',
    solutionCode: 'players = [{"name": "Ada", "score": 10}, {"name": "Bob", "score": 15}]\ntotal = 0\nfor p in players:\n    total += p["score"]\nprint(total)',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Periksa akses key." };
      return res.globals.total === 25 && res.output.join("\n").trim() === "25"
        ? { ok: true, msg: "Lulus! Skor dari list dict berhasil dijumlahkan." }
        : { ok: false, msg: `Harusnya 25, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u7l8: {
    badge: "Unit 7 · Frekuensi",
    title: "Menghitung Frekuensi",
    learnParas: [
      "Pola `freq[k] = freq.get(k, 0) + 1` menghitung seberapa sering tiap item muncul dalam satu putaran tanpa KeyError.",
    ],
    missionText: 'Hitung frekuensi untuk words = ["a", "b", "a"] ke dalam `counts` dan cetak counts["a"] (target: 2):',
    exampleCode: 'letters = ["x", "y", "x"]\nfreq = {}\nfor ch in letters:\n    freq[ch] = freq.get(ch, 0) + 1\nprint(freq["x"])  # 2',
    missionNote: "Output yang diharapkan: 2",
    starter: 'words = ["a", "b", "a"]\ncounts = {}\nfor w in words:\n    \nprint(counts["a"])',
    hintText: "Tulis `counts[w] = counts.get(w, 0) + 1` di dalam loop.",
    solutionCode: 'words = ["a", "b", "a"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts["a"])',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Error menghitung kata." };
      return res.output.join("\n").trim() === "2"
        ? { ok: true, msg: "Lulus! Penghitung frekuensi bekerja tepat." }
        : { ok: false, msg: `Harusnya 2, hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
  u7l9: {
    badge: "Unit 7 · Debugging",
    title: "Debugging Error Umum",
    learnParas: [
      "Mengenali jenis error dengan cepat membuatmu lebih mahir: perbaiki TypeError (`str + int`), salah ketik NameError, dan titik dua yang hilang.",
    ],
    missionText: 'Perbaiki kode rusak ini agar mencetak "Age: 20" tanpa TypeError:',
    exampleCode: 'score = 95\nprint("Skor: " + str(score))  # Skor: 95',
    missionNote: "Output yang diharapkan: Age: 20",
    starter: 'age = 20\n# Perbaiki bug di bawah:\nprint("Age: " + age)',
    hintText: 'Bungkus `age` dengan `str(age)` atau pakai `print(f"Age: {age}")`.',
    solutionCode: 'age = 20\nprint("Age: " + str(age))',
    check: (_code, res) => {
      if (!res.ok) return { ok: false, msg: res.error || "Masih memicu error!" };
      return res.output.join("\n").trim() === "Age: 20"
        ? { ok: true, msg: "Lulus! Bug berhasil diperbaiki." }
        : { ok: false, msg: `Harusnya "Age: 20", hasilnya "${res.output.join("\n") || "(kosong)"}"` };
    },
  },
};
