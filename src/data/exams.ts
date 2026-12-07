import { runPython, type PyRunResult } from "../lib/pythonRunner";

export type ExamQuizItem =
  | { kind: "choice"; prompt: string; code?: string; options: string[]; answer: string }
  | { kind: "cloze"; prompt: string; code: string; options: string[]; answer: string }
  | { kind: "arrange"; prompt: string; tokens: string[]; answer: string[] };

export type CaseObjective = {
  label: string;
  check: (code: string, res: PyRunResult) => boolean;
};

export type ExamSpec = {
  unitId: string;
  examLessonId: string;
  title: string;
  moduleTitle: string;
  targetModule?: string;
  seconds: number;
  quizzes: ExamQuizItem[];
  caseTitle: string;
  caseScenario: string;
  starter: string;
  objectives: CaseObjective[];
};

export const MODULE_EXAMS: Record<string, ExamSpec> = {
  u1: {
    unitId: "u1",
    examLessonId: "u1l10",
    title: "Ujian Unit 1 · Dasar Python",
    moduleTitle: "Unit 1 (Variabel, Matematika & Tipe Data)",
    targetModule: "Unit 2 · Percabangan",
    seconds: 180,
    quizzes: [
      {
        kind: "choice",
        prompt: "Apa hasil print dari kode ini?",
        code: 'x = "5"\nprint(int(x) + 3)',
        options: ["8", "53", "Error", "<class 'int'>"],
        answer: "8",
      },
      {
        kind: "cloze",
        prompt: "Ubah 9.8 menjadi bilangan bulat int (9).",
        code: "n = ___(9.8)\nprint(n)",
        options: ["int", "float", "str", "round"],
        answer: "int",
      },
      {
        kind: "choice",
        prompt: "Apa hasil dari 17 // 5?",
        options: ["3", "3.4", "2", "12"],
        answer: "3",
        code: "print(17 // 5)",
      },
      {
        kind: "arrange",
        prompt: "Isi is_ready dengan nilai True.",
        tokens: ["true", "=", "is_ready", "True"],
        answer: ["is_ready", "=", "True"],
      },
    ],
    caseTitle: "Pemformat Struk Belanja",
    caseScenario:
      "Sebuah kedai kopi menyimpan harga barang sebagai teks (str). Ubah menjadi int, kurangi diskonnya, lalu cetak struk yang rapi.",
    starter: `item = "Espresso"
price_text = "15"
discount = 2

# 1. Ubah price_text ke int lalu kurangi discount -> simpan ke final_price
# 2. Cetak persis: Espresso: 13
`,
    objectives: [
      {
        label: "Ubah price_text memakai int() dan isi final_price = 13",
        check: (code, res) => code.includes("int(") && res.globals.final_price === 13,
      },
      {
        label: "Cetak output persis: Espresso: 13",
        check: (_code, res) => res.ok && res.output.join("\n").trim() === "Espresso: 13",
      },
    ],
  },

  u2: {
    unitId: "u2",
    examLessonId: "u2l10",
    title: "Ujian Unit 2 · Percabangan",
    moduleTitle: "Unit 2 (Perbandingan & if/else)",
    targetModule: "Unit 3 · List & Koleksi",
    seconds: 210,
    quizzes: [
      {
        kind: "choice",
        prompt: "Apa hasil print dari kode ini?",
        code: "score = 75\nif score >= 80:\n    print('A')\nelif score >= 70:\n    print('B')\nelse:\n    print('C')",
        options: ["B", "A", "C", "Error"],
        answer: "B",
      },
      {
        kind: "cloze",
        prompt: "Periksa apakah KEDUA kondisi bernilai benar.",
        code: "if age >= 18 ___ has_id:\n    print('Enter')",
        options: ["and", "or", "&&", "not"],
        answer: "and",
      },
      {
        kind: "choice",
        prompt: "Apa hasil evaluasi `not (4 == 4)`?",
        options: ["False", "True", "4", "Error"],
        answer: "False",
      },
      {
        kind: "arrange",
        prompt: "Periksa apakah x tidak sama dengan 0.",
        tokens: ["!=", "0", "if", ":", "x", "=="],
        answer: ["if", "x", "!=", "0", ":"],
      },
    ],
    caseTitle: "Validator Gerbang Tiket",
    caseScenario:
      "Lengkapi gate_status(age, vip): kembalikan 'VIP' jika vip bernilai True, 'Adult' jika age >= 18, selain itu kembalikan 'Youth'.",
    starter: `def gate_status(age, vip):
    # Kembalikan "VIP", "Adult", atau "Youth"
    return "Youth"

print(gate_status(15, True))
print(gate_status(21, False))
print(gate_status(12, False))`,
    objectives: [
      {
        label: 'gate_status(15, True) mengembalikan "VIP"',
        check: (code) => {
          const r = runPython(`${code}\nprint(gate_status(15, True))`);
          return r.ok && r.output[r.output.length - 1] === "VIP";
        },
      },
      {
        label: 'gate_status(21, False) mengembalikan "Adult"',
        check: (code) => {
          const r = runPython(`${code}\nprint(gate_status(21, False))`);
          return r.ok && r.output[r.output.length - 1] === "Adult";
        },
      },
      {
        label: 'gate_status(12, False) mengembalikan "Youth"',
        check: (code) => {
          const r = runPython(`${code}\nprint(gate_status(12, False))`);
          return r.ok && r.output[r.output.length - 1] === "Youth";
        },
      },
    ],
  },

  u3: {
    unitId: "u3",
    examLessonId: "u3l10",
    title: "Ujian Unit 3 · List & Koleksi",
    moduleTitle: "Unit 3 (Indexing, Slicing, Sort & Statistik List)",
    targetModule: "Unit 4 · Perulangan (Loop)",
    seconds: 210,
    quizzes: [
      {
        kind: "choice",
        prompt: "Apa hasil print dari kode ini?",
        code: "nums = [10, 20, 30, 40]\nprint(nums[-1], nums[1:3])",
        options: ["40 [20, 30]", "40 [20, 30, 40]", "10 [10, 20]", "Error"],
        answer: "40 [20, 30]",
      },
      {
        kind: "cloze",
        prompt: "Urutkan list nums dari nilai terkecil ke terbesar.",
        code: "nums.___()",
        options: ["sort", "order", "count", "append"],
        answer: "sort",
      },
      {
        kind: "choice",
        prompt: "Apa hasil dari [2, 5, 2, 8].count(2)?",
        options: ["2", "1", "4", "8"],
        answer: "2",
      },
      {
        kind: "arrange",
        prompt: "Tambahkan 9 ke akhir list scores.",
        tokens: ["9", "(", ".append", "scores", ")"],
        answer: ["scores", ".append", "(", "9", ")"],
      },
    ],
    caseTitle: "Pengolah Daftar Skor",
    caseScenario:
      "Tambahkan bonus 100 ke list scores, urutkan list dari kecil ke besar memakai .sort(), lalu simpan nilai total ke variabel total.",
    starter: `scores = [70, 55, 85]

# 1. Tambahkan 100 ke scores menggunakan .append()
# 2. Urutkan scores menggunakan .sort()
# 3. Hitung jumlah semua elemen ke variabel total

print(scores)
print(total)`,
    objectives: [
      {
        label: "scores berisi [55, 70, 85, 100] terurut",
        check: (_code, res) =>
          res.ok &&
          Array.isArray(res.globals.scores) &&
          JSON.stringify(res.globals.scores) === JSON.stringify([55, 70, 85, 100]),
      },
      {
        label: "total bernilai 310",
        check: (_code, res) => res.ok && res.globals.total === 310,
      },
    ],
  },

  u4: {
    unitId: "u4",
    examLessonId: "u4l10",
    title: "Ujian Unit 4 · Perulangan (Loop)",
    moduleTitle: "Unit 4 (for, range(), while, break & continue)",
    targetModule: "Unit 5 · Fungsi (def)",
    seconds: 210,
    quizzes: [
      {
        kind: "cloze",
        prompt: "Keluar dari loop seketika saat x == 5.",
        code: "for x in items:\n    if x == 5:\n        ___",
        options: ["break", "continue", "stop", "exit"],
        answer: "break",
      },
      {
        kind: "choice",
        prompt: "Berapa angka terakhir yang dicetak oleh range(2, 8, 2)?",
        options: ["6", "8", "7", "4"],
        answer: "6",
        code: "for n in range(2, 8, 2):\n    print(n)",
      },
      {
        kind: "choice",
        prompt: "Apa fungsi `continue` di dalam perulangan?",
        options: ["Melewati sisa putaran ini dan lanjut", "Keluar penuh dari loop", "Mengulang dari awal", "Menutup program"],
        answer: "Melewati sisa putaran ini dan lanjut",
      },
      {
        kind: "arrange",
        prompt: "Ulangi selama hp > 0 menggunakan while.",
        tokens: [":", "0", ">", "hp", "while", "for"],
        answer: ["while", "hp", ">", "0", ":"],
      },
    ],
    caseTitle: "Total Skor Lulus",
    caseScenario:
      "Iterasi daftar scores memakai loop for, jumlahkan hanya nilai >= 60 ke dalam total, dan hitung jumlah nilai yang lulus ke variabel count.",
    starter: `scores = [45, 72, 88, 59, 60, 95]
count = 0
total = 0

# Loop scores; ambil hanya nilai >= 60
# Tambah count sebesar 1 dan tambahkan nilai ke total

print(count)
print(total)`,
    objectives: [
      {
        label: "count bernilai 4",
        check: (_code, res) => res.ok && res.globals.count === 4,
      },
      {
        label: "total bernilai 315",
        check: (_code, res) => res.ok && res.globals.total === 315,
      },
    ],
  },

  u5: {
    unitId: "u5",
    examLessonId: "u5l10",
    title: "Ujian Unit 5 · Fungsi (def)",
    moduleTitle: "Unit 5 (def, Parameter, Return, Scope & Komposisi)",
    targetModule: "Unit 6 · Manipulasi String",
    seconds: 210,
    quizzes: [
      {
        kind: "choice",
        prompt: "Apa yang dikembalikan fungsi jika tidak memiliki return?",
        options: ["None", "0", "False", "Error"],
        answer: "None",
      },
      {
        kind: "cloze",
        prompt: "Definisikan parameter default tax = 0.1.",
        code: "def calc(p, tax___0.1):\n    return p * (1 + tax)",
        options: ["=", ":", "==", "->"],
        answer: "=",
      },
      {
        kind: "choice",
        prompt: "Apa output dari kode ini?",
        code: "def add2(x):\n    return x + 2\ndef dbl(x):\n    return x * 2\nprint(dbl(add2(4)))",
        options: ["12", "10", "8", "Error"],
        answer: "12",
      },
      {
        kind: "arrange",
        prompt: "Buat header fungsi area dengan parameter w dan h.",
        tokens: ["def", "area", "(", "w", ",", "h", ")", ":"],
        answer: ["def", "area", "(", "w", ",", "h", ")", ":"],
      },
    ],
    caseTitle: "Kalkulator Tagihan",
    caseScenario:
      "Buat fungsi calc_bill(price, qty=1, discount=0) yang mengembalikan (price * qty) - discount.",
    starter: `def calc_bill(price, qty=1, discount=0):
    # Kembalikan (price * qty) - discount
    return 0

print(calc_bill(20))
print(calc_bill(15, 3, 5))`,
    objectives: [
      {
        label: "calc_bill(20) mengembalikan 20 (pakai default qty=1, discount=0)",
        check: (code) => {
          const r = runPython(`${code}\nprint(calc_bill(20))`);
          return r.ok && r.output[r.output.length - 1] === "20";
        },
      },
      {
        label: "calc_bill(15, 3, 5) mengembalikan 40",
        check: (code) => {
          const r = runPython(`${code}\nprint(calc_bill(15, 3, 5))`);
          return r.ok && r.output[r.output.length - 1] === "40";
        },
      },
    ],
  },

  u6: {
    unitId: "u6",
    examLessonId: "u6l10",
    title: "Ujian Unit 6 · Manipulasi String",
    moduleTitle: "Unit 6 (Slicing, Metode String & Validasi)",
    targetModule: "Unit 7 · Dictionary & Data",
    seconds: 210,
    quizzes: [
      {
        kind: "choice",
        prompt: "Apa hasil print dari kode ini?",
        code: 's = "  go "\nprint(s.strip().upper())',
        options: ["GO", "go", "  GO ", "None"],
        answer: "GO",
      },
      {
        kind: "cloze",
        prompt: "Pecah kalimat berdasarkan spasi menjadi list kata.",
        code: "words = text.___()",
        options: ["split", "join", "strip", "replace"],
        answer: "split",
      },
      {
        kind: "choice",
        prompt: 'Apa hasil dari "1234".isdigit()?',
        options: ["True", "False", "1234", "Error"],
        answer: "True",
      },
      {
        kind: "arrange",
        prompt: "Gabungkan items dengan tanda hubung '-'.",
        tokens: ["'-'", ")", "(", ".join", "items"],
        answer: ["'-'", ".join", "(", "items", ")"],
      },
    ],
    caseTitle: "Penormalan Username",
    caseScenario:
      'Buat clean_user(raw) yang menghapus spasi pinggir, mengubah ke huruf kecil semua, dan mengganti spasi dengan "_".',
    starter: `def clean_user(raw):
    # Hapus spasi pinggir, ubah ke huruf kecil, ganti " " jadi "_"
    return raw

print(clean_user("  Ada Lovelace "))
print(clean_user("Guido Rossum"))`,
    objectives: [
      {
        label: 'clean_user("  Ada Lovelace ") mengembalikan "ada_lovelace"',
        check: (code) => {
          const r = runPython(`${code}\nprint(clean_user("  Ada Lovelace "))`);
          return r.ok && r.output[r.output.length - 1] === "ada_lovelace";
        },
      },
      {
        label: 'clean_user("Guido Rossum") mengembalikan "guido_rossum"',
        check: (code) => {
          const r = runPython(`${code}\nprint(clean_user("Guido Rossum"))`);
          return r.ok && r.output[r.output.length - 1] === "guido_rossum";
        },
      },
    ],
  },

  u7: {
    unitId: "u7",
    examLessonId: "u7l10",
    title: "Ujian Unit 7 · Dictionary & Data",
    moduleTitle: "Unit 7 (Dictionary, Rekaman Data & Pemecahan Masalah)",
    seconds: 240,
    quizzes: [
      {
        kind: "choice",
        prompt: "Apa hasil print dari kode ini?",
        code: 'd = {"x": 2}\nprint(d.get("y", 10))',
        options: ["10", "None", "KeyError", "2"],
        answer: "10",
      },
      {
        kind: "cloze",
        prompt: "Hitung frekuensi dengan aman mulai dari 0.",
        code: "freq[k] = freq.___(k, 0) + 1",
        options: ["get", "pop", "keys", "append"],
        answer: "get",
      },
      {
        kind: "choice",
        prompt: "Apa yang diiterasi oleh (for k in prices:)?",
        options: ["Key dari prices", "Hanya value", "Index angka", "Panjang dict"],
        answer: "Key dari prices",
      },
      {
        kind: "arrange",
        prompt: "Perbarui hp di dict player menjadi 100.",
        tokens: ["100", "=", "[", "'hp'", "]", "player"],
        answer: ["player", "[", "'hp'", "]", "=", "100"],
      },
    ],
    caseTitle: "Kalkulator Nilai Inventaris",
    caseScenario:
      "Hitung total_value dengan mengalikan price * qty tiap barang di list cart, dan simpan nama barang yang unik di list seen.",
    starter: `cart = [
    {"name": "pen", "price": 3, "qty": 4},
    {"name": "book", "price": 10, "qty": 2},
    {"name": "pen", "price": 3, "qty": 1},
]

total_value = 0
seen = []

# Loop cart: perbarui total_value dan lacak nama unik di seen

print(total_value)
print(seen)`,
    objectives: [
      {
        label: "total_value bernilai 35 (3*4 + 10*2 + 3*1)",
        check: (_code, res) => res.ok && res.globals.total_value === 35,
      },
      {
        label: 'seen berisi 2 item unik: ["pen", "book"]',
        check: (_code, res) =>
          res.ok &&
          Array.isArray(res.globals.seen) &&
          res.globals.seen.length === 2 &&
          res.globals.seen.includes("pen") &&
          res.globals.seen.includes("book"),
      },
    ],
  },
};
