import { Routes } from "@angular/router";
import { LoginComponent } from "./pages/login/login.component";
import { RegisterComponent } from "./pages/register/register.component";
import { DashboardComponent } from "./pages/dashboard/dashboard.component";
import { EmployeesComponent } from "./pages/employees/employees.component";
import { HierarchyComponent } from "./pages/hierarchy/hierarchy.component";
import { ChartsComponent } from "./pages/charts/charts.component";
import { authGuard } from "./guards/auth.guard";

export const routes: Routes = [
  { path: "login", component: LoginComponent },
  { path: "register", component: RegisterComponent },
  {
    path: "dashboard",
    component: DashboardComponent,
    canActivate: [authGuard],
  },
  {
    path: "employees",
    component: EmployeesComponent,
    canActivate: [authGuard],
  },
  {
    path: "hierarchy",
    component: HierarchyComponent,
    canActivate: [authGuard],
  },
  {
    path: "charts",
    component: ChartsComponent,
    canActivate: [authGuard],
  },
  { path: "", redirectTo: "/dashboard", pathMatch: "full" },
  { path: "**", redirectTo: "/dashboard" },
];
