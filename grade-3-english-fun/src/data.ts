export interface VocabularyItem {
  word: string;
  meaning: string;
  image?: string;
}

export interface MissingLettersItem {
  word: string;
  display: string; // e.g. "f_otb_ll"
  answer: string;
}

export interface MultipleChoiceItem {
  question: string;
  options: string[];
  answer: string;
}

export interface ReorderItem {
  words: string[];
  answer: string;
}

export interface UnitData {
  id: number;
  title: string;
  vocabulary: VocabularyItem[];
  missingLetters: MissingLettersItem[];
  multipleChoice: MultipleChoiceItem[];
  reorder: ReorderItem[];
}

export const units: UnitData[] = [
  {
    id: 5,
    title: "Sports and Hobbies",
    vocabulary: [
      { word: "badminton", meaning: "cầu lông" },
      { word: "tennis", meaning: "quần vợt" },
      { word: "volleyball", meaning: "bóng chuyền" },
      { word: "basketball", meaning: "bóng rổ" },
      { word: "soccer", meaning: "bóng đá" },
      { word: "hitting", meaning: "đánh" },
      { word: "kicking", meaning: "đá" },
      { word: "catching", meaning: "bắt" },
      { word: "throwing", meaning: "ném" },
    ],
    missingLetters: [
      { word: "badminton", display: "b_dm_nt_n", answer: "aio" },
      { word: "tennis", display: "te_nis", answer: "n" },
      { word: "volleyball", display: "volleyb_ll", answer: "a" },
      { word: "basketball", display: "basketb_ll", answer: "a" },
      { word: "soccer", display: "s_ccer", answer: "o" },
      { word: "kicking", display: "k_ck_ng", answer: "ii" },
      { word: "catching", display: "c_tch_ng", answer: "ai" },
    ],
    multipleChoice: [
      {
        question: "Can you play badminton?",
        options: ["Yes, I can.", "Yes, I am.", "I can badminton."],
        answer: "Yes, I can.",
      },
      {
        question: "Can you play soccer?",
        options: ["No, I can't.", "No, I don't.", "I can't soccer."],
        answer: "No, I can't.",
      },
      {
        question: "What are you good at?",
        options: [
          "I am good at kicking.",
          "I can kicking.",
          "I good kicking."
        ],
        answer: "I am good at kicking.",
      },
    ],
    reorder: [
      { words: ["Can", "you", "play", "badminton?"], answer: "Can you play badminton?" },
      { words: ["What", "are", "you", "good", "at?"], answer: "What are you good at?" },
      { words: ["I", "am", "good", "at", "kicking"], answer: "I am good at kicking." },
    ],
  },
  {
    id: 6,
    title: "Clothes",
    vocabulary: [
      { word: "dress", meaning: "váy" },
      { word: "shirt", meaning: "áo sơ mi" },
      { word: "shorts", meaning: "quần soóc" },
      { word: "socks", meaning: "tất" },
      { word: "pants", meaning: "quần dài" },
      { word: "skirt", meaning: "chân váy" },
      { word: "jacket", meaning: "áo khoác" },
      { word: "jeans", meaning: "quần jean" },
      { word: "boots", meaning: "ủng" },
      { word: "t-shirt", meaning: "áo thun" },
      { word: "uniform", meaning: "đồng phục" },
    ],
    missingLetters: [
      { word: "dress", display: "dr_ss", answer: "e" },
      { word: "shirt", display: "sh_rt", answer: "i" },
      { word: "shorts", display: "sh_rts", answer: "o" },
      { word: "socks", display: "soc_s", answer: "k" },
      { word: "pants", display: "pan_s", answer: "t" },
      { word: "skirt", display: "ski_rt", answer: "i" },
      { word: "jacket", display: "jac_et", answer: "k" },
      { word: "jeans", display: "jea_ns", answer: "s" },
      { word: "boots", display: "boo_ts", answer: "t" },
      { word: "t-shirt", display: "t-shi_rt", answer: "i" },
      { word: "uniform", display: "unifo_rm", answer: "m" },
    ],
    multipleChoice: [
      {
        question: "What do you want?",
        options: [
          "I want a shirt.",
          "I am wearing a shirt.",
          "I wear a shirt."
        ],
        answer: "I want a shirt.",
      },
      {
        question: "What do you want?",
        options: [
          "I want some socks.",
          "I am socks.",
          "I wear socks."
        ],
        answer: "I want some socks.",
      },
      {
        question: "What are you wearing?",
        options: [
          "I wear blue jeans.",
          "I am wearing blue jeans.",
          "I wearing blue jeans."
        ],
        answer: "I am wearing blue jeans.",
      },
      {
        question: "What do you wear at school?",
        options: [
          "I wear a white shirt and blue skirt.",
          "I am wearing school.",
          "I want a uniform."
        ],
        answer: "I wear a white shirt and blue skirt.",
      },
    ],
    reorder: [
      { words: ["What", "do", "you", "want?"], answer: "What do you want?" },
      { words: ["I", "want", "a", "shirt"], answer: "I want a shirt." },
      { words: ["I", "want", "some", "socks"], answer: "I want some socks." },
      { words: ["What", "are", "you", "wearing?"], answer: "What are you wearing?" },
      { words: ["I", "am", "wearing", "blue", "jeans."], answer: "I am wearing blue jeans." },
      { words: ["What", "do", "you", "wear", "at", "school?"], answer: "What do you wear at school?" },
      { words: ["I", "wear", "a", "white", "shirt", "and", "blue", "skirt"], answer: "I wear a white shirt and blue skirt." },
    ],
  },
  {
    id: 7,
    title: "Toys",
    vocabulary: [
      { word: "big", meaning: "to" },
      { word: "small", meaning: "nhỏ" },
      { word: "under", meaning: "ở dưới" },
      { word: "on", meaning: "ở trên" },
      { word: "in", meaning: "ở trong" },
      { word: "robot", meaning: "người máy" },
      { word: "doll", meaning: "búp bê" },
      { word: "car", meaning: "ô tô" },
      { word: "ball", meaning: "quả bóng" },
      { word: "toy box", meaning: "hộp đồ chơi" },
      { word: "wardrobe", meaning: "tủ quần áo" },
      { word: "card", meaning: "thẻ" },
      { word: "block", meaning: "khối" },
      { word: "dice", meaning: "xúc xắc" },
      { word: "marble", meaning: "viên bi" },
      { word: "eleven", meaning: "mười một" },
      { word: "twelve", meaning: "mười hai" },
      { word: "thirteen", meaning: "mười ba" },
      { word: "fourteen", meaning: "mười bốn" },
      { word: "fifteen", meaning: "mười lăm" },
      { word: "sixteen", meaning: "mười sáu" },
      { word: "seventeen", meaning: "mười bảy" },
      { word: "eighteen", meaning: "mười tám" },
      { word: "nineteen", meaning: "mười chín" },
      { word: "twenty", meaning: "hai mươi" },
    ],
    missingLetters: [
      { word: "big", display: "bi_", answer: "g" },
      { word: "small", display: "sm_ll", answer: "a" },
      { word: "robot", display: "rob_t", answer: "o" },
      { word: "doll", display: "d_ll", answer: "o" },
      { word: "car", display: "c_r", answer: "a" },
      { word: "ball", display: "bal_", answer: "l" },
      { word: "card", display: "ca_d", answer: "r" },
      { word: "block", display: "bl_ck", answer: "o" },
      { word: "dice", display: "di_e", answer: "c" },
      { word: "marble", display: "marb_e", answer: "l" },
    ],
    multipleChoice: [
      {
        question: "Put the ball on the chair.",
        options: [
          "Correct action",
          "Wrong place",
          "No action"
        ],
        answer: "Correct action",
      },
      {
        question: "How many balls do you have?",
        options: [
          "I have two dolls.",
          "I am two dolls.",
          "I have dolls."
        ],
        answer: "I have two dolls.",
      },
    ],
    reorder: [
      { words: ["Put", "the", "ball", "on", "the", "chair."], answer: "Put the ball on the chair." },
      { words: ["How", "many", "balls", "do", "you", "have?"], answer: "How many balls do you have?" },
      { words: ["I", "have", "two", "dolls."], answer: "I have two dolls." },
      { words: ["Twenty", "minus", "six", "is", "fourteen."], answer: "Twenty minus six is fourteen." },
    ],
  },
];
