import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-fun flex items-center justify-center p-4">
      <Card className="max-w-md mx-auto animate-bounce-in text-center">
        <CardHeader>
          <div className="text-6xl mb-4 animate-wiggle">🤔</div>
          <CardTitle className="text-4xl text-primary font-fun mb-2">404</CardTitle>
          <p className="text-xl text-foreground/80">
            Oops! Halaman tidak ditemukan
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground/60">
            Sepertinya kamu tersesat! Ayo kembali ke halaman yang benar.
          </p>
          <div className="space-y-2">
            <Link to="/">
              <Button size="lg" className="w-full hover:scale-105 transition-transform duration-200">
                🏠 Kembali ke Beranda
              </Button>
            </Link>
            <Link to="/materi">
              <Button variant="secondary" size="lg" className="w-full hover:scale-105 transition-transform duration-200">
                📚 Lihat Materi
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFound;
