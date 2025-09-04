import { Link } from "react-router-dom";
import { Upload as UploadIcon, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Upload() {
  return (
    <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              <UploadIcon className="h-6 w-6 mr-2" />
              Загрузить аудиокнигу
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center p-8 bg-muted rounded-lg">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Стра��ица загрузки</h3>
              <p className="text-muted-foreground mb-4">
                Эта страница находится в разработке. Здесь будет форма для загрузки новых аудиокниг с полями для:
              </p>
              <ul className="text-left text-muted-foreground mb-4 space-y-1">
                <li>• Название книги</li>
                <li>• Автор</li>
                <li>• Жанр</li>
                <li>• Загрузка папки с главами</li>
                <li>• Обложка книги</li>
                <li>• Ссылка на полный текст</li>
              </ul>
              <Button asChild>
                <Link to="/">Вернуться на главную</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
