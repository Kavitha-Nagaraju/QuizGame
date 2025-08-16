const quizData = {
  english: [
    { question: "What is the capital of France?", options: ["Paris", "London", "Berlin"], answer: 0 },
    { question: "What is 5 + 3?", options: ["7", "8", "9"], answer: 1 },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter"], answer: 1 },
    { question: "Who wrote Hamlet?", options: ["Shakespeare", "Tolstoy", "Hemingway"], answer: 0 },
    { question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Pacific"], answer: 2 },
    { question: "What is the boiling point of water?", options: ["100°C", "90°C", "110°C"], answer: 0 },
    { question: "Which gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen"], answer: 1 },
    { question: "What is 10 x 10?", options: ["100", "90", "110"], answer: 0 },
    { question: "Which continent is Egypt in?", options: ["Asia", "Africa", "Europe"], answer: 1 },
    { question: "What color is the sky on a clear day?", options: ["Blue", "Green", "Red"], answer: 0 }
  ],
  arabic: [
    { question: "ما هي عاصمة فرنسا؟", options: ["باريس", "لندن", "برلين"], answer: 0 },
    { question: "ما هو 5 + 3؟", options: ["7", "8", "9"], answer: 1 },
    { question: "أي كوكب يعرف بالكوكب الأحمر؟", options: ["الأرض", "المريخ", "المشتري"], answer: 1 },
    { question: "من كتب هاملت؟", options: ["شكسبير", "تولستوي", "هيمنغواي"], answer: 0 },
    { question: "ما هو أكبر محيط؟", options: ["الأطلسي", "الهندي", "الهادي"], answer: 2 },
    { question: "ما هي درجة غليان الماء؟", options: ["100°م", "90°م", "110°م"], answer: 0 },
    { question: "أي غاز تمتصه النباتات؟", options: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين"], answer: 1 },
    { question: "ما هو 10 × 10؟", options: ["100", "90", "110"], answer: 0 },
    { question: "أي قارة تقع فيها مصر؟", options: ["آسيا", "أفريقيا", "أوروبا"], answer: 1 },
    { question: "ما هو لون السماء في يوم صافٍ؟", options: ["أزرق", "أخضر", "أحمر"], answer: 0 }
  ]
};

if (typeof module !== 'undefined') {
  module.exports = quizData;
}
