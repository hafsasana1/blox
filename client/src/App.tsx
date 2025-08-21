import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Home from "@/pages/home";
import FruitsValues from "@/pages/fruits-values";
import FruitsCategory from "@/pages/fruits-category";
import IndividualFruit from "@/pages/individual-fruit";
import Blog from "@/pages/blog";
import About from "@/pages/about";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      <Navigation />
      <div className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/fruits-values" component={FruitsValues} />
          <Route path="/fruits-values/:category" component={FruitsCategory} />
          <Route path="/fruit/:slug" component={IndividualFruit} />
          <Route path="/blog" component={Blog} />
          <Route path="/about" component={About} />
          <Route component={NotFound} />
        </Switch>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
