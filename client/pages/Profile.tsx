import { Link } from "react-router-dom";
import { User, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Profile() {
  return (
    <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              <User className="h-6 w-6 mr-2" />
              Профиль пользователя
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center p-8 bg-muted rounded-lg">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Страница профи��я</h3>
              <p className="text-muted-foreground mb-4">
                Эта страница находится в разработке. Здесь будет информация о пользователе и история прослушивания.
              </p>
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
