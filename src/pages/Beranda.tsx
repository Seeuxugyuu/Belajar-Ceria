import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Beranda = () => {
  return (
    <div className="min-h-screen bg-gradient-fun">
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold font-fun text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 animate-pulse mb-4">
            Selamat Datang di Belajar Ceria! 
          </h1>
          <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Website pembelajaran interaktif yang menyenangkan untuk siswa sekolah dasar. 
            Mari belajar sambil bermain!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/materi">
              <Button
                size="lg"
                className="bg-gradient-primary hover:scale-105 transition-transform duration-200 text-lg px-8 py-4"
              >
                🚀 Mulai Belajar
              </Button>
            </Link>
            <Link to="/kuis">
              <Button
                variant="secondary"
                size="lg"
                className="hover:scale-105 transition-transform duration-200 text-lg px-8 py-4"
              >
                🎮 Main Kuis
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <Card className="transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
            <CardHeader className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <CardTitle className="text-primary font-fun">Matematika Dasar</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Pelajari penjumlahan dan pengurangan dengan cara yang menyenangkan dan mudah dipahami.
              </p>
            </CardContent>
          </Card>

          <Card className="transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
            <CardHeader className="text-center">
              <div className="text-4xl mb-2">🎯</div>
              <CardTitle className="text-primary font-fun">Kuis Interaktif</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Uji pemahaman dengan kuis pilihan ganda yang seru dan menantang.
              </p>
            </CardContent>
          </Card>

          <Card className="transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
            <CardHeader className="text-center">
              <div className="text-4xl mb-2">🏆</div>
              <CardTitle className="text-primary font-fun">Belajar Sambil Bermain</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Pembelajaran yang dirancang khusus agar belajar menjadi aktivitas yang menyenangkan.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto shadow-lg">
            <h2 className="text-2xl font-bold text-primary mb-4 font-fun">
              Siap untuk memulai petualangan belajar? 🌈
            </h2>
            <p className="text-foreground/80 mb-6">
              Jelajahi materi pembelajaran dan tantang diri dengan kuis yang seru!
            </p>
            <Link to="/materi">
              <Button className="bg-gradient-secondary hover:scale-105 transition-transform duration-200">
                Ayo Mulai Sekarang! 🎈
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Beranda;
