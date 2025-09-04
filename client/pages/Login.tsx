import { Link } from "react-router-dom";
import { BookOpen, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Login() {
  return (
    <div className="container mx-auto px-4 py-16 pb-20 md:pb-8">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <BookOpen className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl">Вход в АудиоКнига</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="p-8 bg-muted rounded-lg">
              <LogIn className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Страница входа</h3>
              <p className="text-muted-foreground mb-4">
                Эта страница находится в разработке. Здесь будет форма входа в систему.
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
