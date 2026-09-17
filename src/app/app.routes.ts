import { Routes } from "@angular/router";
import { authGuard } from "./guards/auth.guard";

export const routes: Routes = [
  {
    path: "",
    canActivate: [authGuard],
    loadComponent: () => import("./paginas/home/home.page").then((m) => m.HomePage),
  },
  {
    path: "login",
    loadComponent: () => import("./paginas/login/login.page").then((m) => m.LoginPage),
  },
];
