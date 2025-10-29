import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "./lib/auth";
import { ThemeProvider } from "./components/ThemeProvider";

import Landing from "@/pages/landing";
import Login from "@/pages/login";
import Register from "@/pages/register";
import UserDashboard from "@/pages/user-dashboard";
import Scan from "@/pages/scan";
import AdvertiserDashboard from "@/pages/advertiser-dashboard";
import CampaignCreate from "@/pages/campaign-create";
import CampaignDetail from "@/pages/campaign-detail";
import AdminDashboard from "@/pages/admin-dashboard";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component, allowedRoles }: { component: any, allowedRoles?: string[] }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Redirect to="/" />;
  }

  return <Component />;
}

function Router() {
  const { user } = useAuth();

  return (
    <Switch>
      <Route path="/">
        {user ? (
          user.role === "admin" ? <Redirect to="/admin" /> :
          user.role === "advertiser" ? <Redirect to="/advertiser" /> :
          <Redirect to="/dashboard" />
        ) : (
          <Landing />
        )}
      </Route>
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/dashboard">
        <ProtectedRoute component={UserDashboard} allowedRoles={["user"]} />
      </Route>
      <Route path="/scan">
        <ProtectedRoute component={Scan} allowedRoles={["user"]} />
      </Route>
      <Route path="/advertiser">
        <ProtectedRoute component={AdvertiserDashboard} allowedRoles={["advertiser"]} />
      </Route>
      <Route path="/advertiser/campaigns/new">
        <ProtectedRoute component={CampaignCreate} allowedRoles={["advertiser"]} />
      </Route>
      <Route path="/advertiser/campaigns/:id">
        <ProtectedRoute component={CampaignDetail} allowedRoles={["advertiser"]} />
      </Route>
      <Route path="/admin">
        <ProtectedRoute component={AdminDashboard} allowedRoles={["admin"]} />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AuthProvider>
            <Router />
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
