import { Link, useLocation } from "react-router-dom";
import { BookOpen, Search, Upload, User, LogIn } from "lucide-react";
import { Button } from "./ui/button";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-primary">АудиоКнига</h1>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === "/" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Главная
              </Link>
              <Link
                to="/upload"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === "/upload" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Загрузить
              </Link>
            </nav>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">
                  <LogIn className="h-4 w-4 mr-2" />
                  Войти
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="md:hidden">
                <Link to="/search">
                  <Search className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-t">
        <div className="flex items-center justify-around py-2">
          <Link
            to="/"
            className={`flex flex-col items-center p-2 text-xs ${
              location.pathname === "/" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Search className="h-5 w-5 mb-1" />
            Поиск
          </Link>
          <Link
            to="/upload"
            className={`flex flex-col items-center p-2 text-xs ${
              location.pathname === "/upload" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Upload className="h-5 w-5 mb-1" />
            Загрузить
          </Link>
          <Link
            to="/profile"
            className={`flex flex-col items-center p-2 text-xs ${
              location.pathname === "/profile" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <User className="h-5 w-5 mb-1" />
            Профиль
          </Link>
        </div>
      </nav>
    </div>
  );
}
