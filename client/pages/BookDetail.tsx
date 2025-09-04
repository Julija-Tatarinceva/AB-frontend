import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  ChevronLeft,
  BookOpen,
  Clock,
  User,
  List,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface Chapter {
  id: number;
  title: string;
  filePath: string;
  chapterOrder: number;
  durationSeconds: number;
  createdAt: string;
  bookId: number;
}

interface Book {
  id: number;
  title: string;
  description: string;
  authorName: string;
  coverImageUrl: string;
  chapters: Chapter[];
}

export default function BookDetail() {
  const { id } = useParams();
  const audioRef = useRef<HTMLAudioElement>(null);

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [chapterProgress, setChapterProgress] = useState<Record<number, number>>({});

  // Load book and chapters from backend
  useEffect(() => {
    async function fetchBook() {
      try {
        const res = await fetch(`https://audiofun-production.up.railway.app/api/books/${id}`);
        if (!res.ok) throw new Error("Ошибка при загрузке книги");
        const data: Book = await res.json();
        console.log(data);
        setBook(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBook();
  }, [id]);

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem(`book-progress-${id}`);
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      setCurrentChapter(progress.currentChapter || 0);
      setChapterProgress(progress.chapterProgress || {});
    }
  }, [id]);

  // Save progress to localStorage
  useEffect(() => {
    const progress = {
      currentChapter,
      chapterProgress,
      lastPlayed: Date.now(),
    };
    localStorage.setItem(`book-progress-${id}`, JSON.stringify(progress));
  }, [id, currentChapter, chapterProgress]);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    
    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleNextChapter);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleNextChapter);
    };
  }, [currentChapter]);

  // Update chapter progress
  useEffect(() => {
    if (duration > 0) {
      const progressPercent = (currentTime / duration) * 100;
      setChapterProgress(prev => ({
        ...prev,
        [currentChapter]: progressPercent,
      }));
    }
  }, [currentTime, duration, currentChapter]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleNextChapter = () => {
    if (currentChapter < book.chapters.length - 1) {
      setCurrentChapter(prev => prev + 1);
      setIsPlaying(true);
    }
  };

  const handlePrevChapter = () => {
    if (currentChapter > 0) {
      setCurrentChapter(prev => prev - 1);
      setIsPlaying(true);
    }
  };

  const seekBackward = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = Math.max(0, audio.currentTime - 10);
    }
  };

  const seekForward = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = Math.min(duration, audio.currentTime + 10);
    }
  };

  const selectChapter = (chapterIndex: number) => {
    setCurrentChapter(chapterIndex);
    setIsPlaying(true);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };


  if (!book) return <div className="text-center py-12">Загрузка...</div>;
  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        Ошибка: {error}
      </div>
    );
  }
  const currentChapterData = book.chapters[currentChapter];

  return (
    <div className="container mx-auto px-4 py-8 pb-32 md:pb-8">
      {/* Back Button */}
      <Button variant="ghost" className="mb-6" asChild>
        <Link to="/">
          <ChevronLeft className="h-4 w-4 mr-2" />
          Назад к поиску
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Book Info */}
        <div className="lg:col-span-1 flex-shrink-0">
          <Card>
            <CardContent className="p-6">
              {/* Book Cover */}
              <div className="aspect-[3/4] mb-6 overflow-hidden rounded-lg bg-gradient-to-br from-parchment-200 to-parchment-400 flex items-center justify-center">
                <BookOpen className="h-16 w-16 text-parchment-600" />
              </div>

              {/* Book Details */}
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-bold mb-2">{book.title}</h1>
                  <div className="flex items-center text-muted-foreground mb-2">
                    <User className="h-4 w-4 mr-2" />
                    <span>{book.authorName}</span>
                  </div>
                </div>

                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  {/*<span>{book.totalDuration}</span>*/}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {book.description}
                </p>

                {/*{book.fullTextLink && (*/}
                {/*  <Button variant="outline" size="sm" asChild className="w-full">*/}
                {/*    <a href={book.fullTextLink} target="_blank" rel="noopener noreferrer">*/}
                {/*      <ExternalLink className="h-4 w-4 mr-2" />*/}
                {/*      Полный текст книги*/}
                {/*    </a>*/}
                {/*  </Button>*/}
                {/*)}*/}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Player and Chapters */}
        <div className="lg:col-span-2 space-y-6">
          {/* Audio Player */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Play className="h-5 w-5 mr-2" />
                Сейчас играет
              </CardTitle>
            </CardHeader>
            <CardContent>
              <audio
                ref={audioRef}
                src={currentChapterData?.filePath} // <-- your chapter file path here
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                preload="metadata"
              />
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">
                    Глава {currentChapter + 1}: {currentChapterData.title}
                  </h3>
                  <div className="text-sm text-muted-foreground">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <Slider
                    value={[duration > 0 ? (currentTime / duration) * 100 : 0]}
                    onValueChange={([value]) => {
                      if (audioRef.current && duration > 0) {
                        audioRef.current.currentTime = (value / 100) * duration;
                      }
                    }}
                    max={100}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center space-x-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handlePrevChapter}
                    disabled={currentChapter === 0}
                  >
                    <SkipBack className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={seekBackward}
                  >
                    <span className="text-xs font-semibold">-10s</span>
                  </Button>

                  <Button
                    size="icon"
                    className="h-12 w-12"
                    onClick={togglePlay}
                  >
                    {isPlaying ? (
                      <Pause className="h-6 w-6" />
                    ) : (
                      <Play className="h-6 w-6" />
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={seekForward}
                  >
                    <span className="text-xs font-semibold">+10s</span>
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleNextChapter}
                    disabled={currentChapter === book.chapters.length - 1}
                  >
                    <SkipForward className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chapter List - Scrollable with Fixed Height */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <List className="h-5 w-5 mr-2" />
                Главы ({book.chapters.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-96 lg:h-[500px] overflow-y-auto p-6 space-y-2">
                {book.chapters.map((chapter, index) => {
                  const progress = chapterProgress[index] || 0;
                  const isCurrentChapter = index === currentChapter;

                  return (
                    <div
                      key={chapter.id}
                      className={cn(
                        "p-4 rounded-lg border cursor-pointer transition-all hover:bg-accent",
                        isCurrentChapter && "bg-primary/10 border-primary",
                      )}
                      onClick={() => selectChapter(index)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex-1">
                          <h4 className={cn(
                            "font-medium",
                            isCurrentChapter && "text-primary",
                          )}>
                            Глава {index + 1}: {chapter.title}
                          </h4>
                          <div className="text-sm text-muted-foreground">
                            {Math.round(chapter.durationSeconds/60)}:{chapter.durationSeconds%60}
                          </div>
                        </div>
                        {isCurrentChapter && isPlaying && (
                          <div className="flex items-center text-primary">
                            <Play className="h-4 w-4 mr-1" />
                            <span className="text-xs">Играет</span>
                          </div>
                        )}
                      </div>

                      {progress > 0 && (
                        <div className="space-y-1">
                          <Progress value={progress} className="h-1" />
                          <div className="text-xs text-muted-foreground">
                            Прослушано: {Math.round(progress)}%
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentChapterData.filePath}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        preload="metadata"
      />
    </div>
  );
}
