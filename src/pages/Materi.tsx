import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Materi = () => {
  const [selectedTopic, setSelectedTopic] = useState<string>("penjumlahan");

  const topics = {
    penjumlahan: {
      title: "Penjumlahan ➕",
      icon: "🔢",
      explanation: "Penjumlahan adalah operasi menambahkan dua atau lebih angka untuk mendapatkan hasil yang lebih besar.",
      examples: [
        { problem: "2 + 3", answer: "5", explanation: "Dua ditambah tiga sama dengan lima" },
        { problem: "5 + 4", answer: "9", explanation: "Lima ditambah empat sama dengan sembilan" },
        { problem: "7 + 2", answer: "9", explanation: "Tujuh ditambah dua sama dengan sembilan" },
      ],
      tips: [
        "Gunakan jari untuk menghitung angka kecil",
        "Mulai dari angka yang lebih besar, lalu tambahkan angka yang lebih kecil",
        "Latihan setiap hari akan membuat kamu semakin pintar!"
      ]
    },
    pengurangan: {
      title: "Pengurangan ➖",
      icon: "📉",
      explanation: "Pengurangan adalah operasi mengurangi satu angka dari angka lainnya untuk mendapatkan selisihnya.",
      examples: [
        { problem: "5 - 2", answer: "3", explanation: "Lima dikurangi dua sama dengan tiga" },
        { problem: "8 - 3", answer: "5", explanation: "Delapan dikurangi tiga sama dengan lima" },
        { problem: "9 - 4", answer: "5", explanation: "Sembilan dikurangi empat sama dengan lima" },
      ],
      tips: [
        "Bayangkan kamu memiliki sejumlah permen, lalu dimakan beberapa",
        "Gunakan garis bilangan untuk membantu menghitung mundur",
        "Pengurangan adalah kebalikan dari penjumlahan"
      ]
    }
  };

  const currentTopic = topics[selectedTopic as keyof typeof topics];

  return (
    <div className="min-h-screen bg-gradient-fun">
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 font-fun animate-bounce-in text-yellow-300 drop-shadow-lg">
            📚 Materi Pembelajaran
          </h1>
          <p className="text-lg text-foreground/80">
            Mari pelajari matematika dasar dengan cara yang menyenangkan!
          </p>
        </div>

        {/* Topic Selector */}
        <div className="flex justify-center gap-4 mb-8">
          {Object.entries(topics).map(([key, topic]) => (
            <Button
              key={key}
              onClick={() => setSelectedTopic(key)}
              variant={selectedTopic === key ? "default" : "secondary"}
              size="lg"
              className={`hover:scale-105 transition-transform duration-200 ${
                selectedTopic === key ? "animate-pulse-glow" : ""
              }`}
            >
              {topic.icon} {topic.title}
            </Button>
          ))}
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8 animate-bounce-in">
            <CardHeader className="text-center">
              <div className="text-6xl mb-4">{currentTopic.icon}</div>
              <CardTitle className="text-3xl text-primary font-fun">
                {currentTopic.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-center text-foreground/80 mb-6">
                {currentTopic.explanation}
              </p>
            </CardContent>
          </Card>

          {/* Examples Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-primary font-fun">
                🎯 Contoh Soal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {currentTopic.examples.map((example, index) => (
                  <div
                    key={index}
                    className="bg-gradient-secondary p-6 rounded-lg text-center hover:scale-105 transition-transform duration-200"
                  >
                    <div className="text-2xl font-bold text-secondary-foreground mb-2">
                      {example.problem} = {example.answer}
                    </div>
                    <p className="text-sm text-secondary-foreground/80">
                      {example.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tips Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-primary font-fun">
                💡 Tips Belajar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {currentTopic.tips.map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                  >
                    <span className="text-2xl animate-bounce">{index + 1}️⃣</span>
                    <p className="text-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center">
            <Card className="bg-gradient-primary p-8">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4 font-fun">
                Sudah paham materinya? 🤔
              </h3>
              <p className="text-primary-foreground/90 mb-6">
                Sekarang saatnya menguji kemampuanmu dengan kuis yang seru!
              </p>
              <Button 
                size="lg" 
                variant="secondary"
                className="hover:scale-105 transition-transform duration-200"
                onClick={() => window.location.href = "/kuis"}
              >
                🎮 Coba Kuis Sekarang!
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Materi;
