import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "2 + 3 = ?",
    options: ["4", "5", "6", "7"],
    correctAnswer: 1,
    explanation: "2 + 3 = 5. Dua ditambah tiga sama dengan lima!"
  },
  {
    id: 2,
    question: "8 - 3 = ?",
    options: ["4", "5", "6", "3"],
    correctAnswer: 1,
    explanation: "8 - 3 = 5. Delapan dikurangi tiga sama dengan lima!"
  },
  {
    id: 3,
    question: "7 + 2 = ?",
    options: ["8", "9", "10", "11"],
    correctAnswer: 1,
    explanation: "7 + 2 = 9. Tujuh ditambah dua sama dengan sembilan!"
  },
  {
    id: 4,
    question: "10 - 4 = ?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 1,
    explanation: "10 - 4 = 6. Sepuluh dikurangi empat sama dengan enam!"
  },
  {
    id: 5,
    question: "5 + 4 = ?",
    options: ["8", "9", "10", "11"],
    correctAnswer: 1,
    explanation: "5 + 4 = 9. Lima ditambah empat sama dengan sembilan!"
  }
];

const Kuis = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const { toast } = useToast();

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) {
      toast({
        title: "Pilih jawaban dulu ya! 😊",
        description: "Kamu belum memilih jawaban. Silakan pilih salah satu pilihan.",
        variant: "destructive",
      });
      return;
    }

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
      toast({
        title: "🎉 Benar!",
        description: currentQuestion.explanation,
        className: "bg-success text-success-foreground",
      });
    } else {
      toast({
        title: "❌ Salah",
        description: `${currentQuestion.explanation} Coba lagi ya!`,
        variant: "destructive",
      });
    }

    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsQuizCompleted(false);
  };

  if (isQuizCompleted) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="min-h-screen bg-gradient-fun flex items-center justify-center">
        <Card className="max-w-md mx-auto animate-bounce-in">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">🏆</div>
            <CardTitle className="text-3xl text-primary font-fun">
              Kuis Selesai!
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-2xl font-bold text-primary">
              Skormu: {score}/{questions.length}
            </div>
            <div className="text-lg text-foreground/80">
              ({percentage.toFixed(0)}%)
            </div>
            {percentage >= 80 ? (
              <div className="text-success font-semibold">
                🌟 Hebat! Kamu sangat pintar!
              </div>
            ) : percentage >= 60 ? (
              <div className="text-warning font-semibold">
                👍 Bagus! Terus belajar ya!
              </div>
            ) : (
              <div className="text-destructive font-semibold">
                💪 Jangan menyerah! Coba lagi!
              </div>
            )}
            <div className="space-y-2">
              <Button 
                onClick={handleRestartQuiz} 
                className="w-full hover:scale-105 transition-transform duration-200"
              >
                🔄 Main Lagi
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => window.location.href = "/materi"}
                className="w-full hover:scale-105 transition-transform duration-200"
              >
                📚 Belajar Lagi
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-fun">
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold font-fun text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 animate-pulse mb-4">
             Kuis Matematika
          </h1>
          <div className="text-lg text-foreground/80">
            Soal {currentQuestionIndex + 1} dari {questions.length}
          </div>
          <div className="w-full bg-muted rounded-full h-2 mt-2 max-w-md mx-auto">
            <div 
              className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="animate-bounce-in">
            <CardHeader className="text-center">
              <div className="text-4xl mb-4">🤔</div>
              <CardTitle className="text-2xl text-primary font-fun">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {currentQuestion.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? "default" : "secondary"}
                    size="lg"
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`text-lg p-6 hover:scale-105 transition-all duration-200 ${
                      selectedAnswer === index ? "animate-pulse-glow" : ""
                    } ${
                      showResult && index === currentQuestion.correctAnswer
                        ? "bg-success hover:bg-success text-success-foreground"
                        : showResult && selectedAnswer === index && index !== currentQuestion.correctAnswer
                        ? "bg-destructive hover:bg-destructive text-destructive-foreground"
                        : ""
                    }`}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </Button>
                ))}
              </div>

              <div className="text-center space-y-4 mt-8">
                {!showResult ? (
                  <Button 
                    onClick={handleSubmitAnswer}
                    size="lg"
                    className="hover:scale-105 transition-transform duration-200"
                  >
                    ✅ Jawab
                  </Button>
                ) : (
                  <Button 
                    onClick={handleNextQuestion}
                    size="lg"
                    className="hover:scale-105 transition-transform duration-200"
                  >
                    {currentQuestionIndex < questions.length - 1 ? "➡️ Soal Selanjutnya" : "🏆 Lihat Hasil"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Score Display */}
          <div className="text-center mt-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 inline-block">
              <span className="text-lg font-semibold text-primary">
                Skor: {score}/{questions.length}
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Kuis;
