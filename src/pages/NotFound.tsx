import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="min-h-screen flex items-center justify-center px-4 text-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Stránka nenalezena</h1>
          <p className="text-lg text-soft-foreground mb-6">Odkaz je neplatný nebo stránka už neexistuje.</p>
          <Button asChild variant="cta" size="lg">
            <Link to="/">Zpět na úvod</Link>
          </Button>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
