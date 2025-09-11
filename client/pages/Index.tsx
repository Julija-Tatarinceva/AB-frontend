import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, BookOpen, Clock, User, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const genres = ["Все жанры", "Классическая ��итература", "Фантастика", "Юмор", "Детектив", "Биография"];

export default function Index() {
  const [audiobooks, setAudiobooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Все жанры");

  // Fetch data from backend API
  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch("https://audiofun-production.up.railway.app/api/books"); // adjust endpoint if needed

        if (!response.ok) {
          throw new Error("Ошибка при загрузке данных");
        }
        const data = await response.json();
        console.log(data);
        setAudiobooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    return audiobooks.filter((book) => {
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.authorName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesGenre = selectedGenre === "Все жанры" || book.genre === selectedGenre;

      return matchesSearch && matchesGenre;
    });
  }, [audiobooks, searchQuery, selectedGenre]);
  if (loading) return <div className="text-center py-12">Загрузка...</div>;
  if (error)
    return (
      <div className="text-center py-12 text-red-500">
        Ошибка: {error}
      </div>
    );
  return (
    <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
          АудиоКнига
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Откройте мир русской литературы через аудиокниги. Слушайте классику и современную прозу в любое время.
        </p>
      </div>

      {/* Search Section */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Поиск по названию или автору..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-lg"
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Жанр:</span>
            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {genres.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Найдено книг: <span className="font-semibold text-foreground">{filteredBooks.length}</span>
        </p>
      </div>

      {/* Books Grid - Desktop */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks.map((book) => (
          <Link key={book.id} to={`/book/${book.id}`}>
            <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02] bg-card border-border">
              <CardContent className="p-4">
                {/* Book Cover */}
                <div className="aspect-[3/4] mb-4 overflow-hidden rounded-lg bg-muted">
                  <div className="w-full h-full bg-gradient-to-br from-parchment-200 to-parchment-400 flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-parchment-600" />
                    <img src={book.coverImageUrl} alt={"mew"}/>
                  </div>
                </div>

                {/* Book Info */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {book.title}
                  </h3>

                  <div className="flex items-center text-sm text-muted-foreground">
                    <User className="h-3 w-3 mr-1" />
                    <span className="truncate">{book.authorName}</span>
                  </div>

                  <Badge variant="secondary" className="text-xs">
                    {book.genre}
                  </Badge>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      <span>{book.duration}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                    {book.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Books List - Mobile (Compact Table-like) */}
      <div className="sm:hidden space-y-3">
        {filteredBooks.map((book) => (
          <Link key={book.id} to={`/book/${book.id}`}>
            <Card className="group hover:shadow-md transition-all duration-300 bg-card border-border">
              <CardContent className="p-3">
                <div className="flex gap-3">
                  {/* Small Book Cover */}
                  <div className="w-16 h-20 flex-shrink-0 overflow-hidden rounded bg-gradient-to-br from-parchment-200 to-parchment-400 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-parchment-600" />
                    <img src={book.coverImageUrl} alt={"mew"}/>
                  </div>

                  {/* Book Info */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="font-semibold text-base leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {book.title}
                    </h3>

                    <div className="flex items-center text-sm text-muted-foreground">
                      <User className="h-3 w-3 mr-1 flex-shrink-0" />
                      <span className="truncate">{book.authorName}</span>
                    </div>

                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1 flex-shrink-0" />
                      <span>{book.duration}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Книги не найдены</h3>
          <p className="text-muted-foreground">
            Попробуйте изменить параметры поиска или выберите другой жанр.
          </p>
        </div>
      )}
    </div>
  );
}
