import { Component, inject, signal } from "@angular/core";
import { Router } from "@angular/router";
import { ViewWillEnter } from "@ionic/angular";
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon,
} from "@ionic/angular";
import { addIcons } from "ionicons";
import { logOutOutline } from "ionicons/icons";
import { AuthService } from "../../servicios/auth.service";

@Component({
  selector: "app-home",
  templateUrl: "home.page.html",
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon],
})
export class HomePage implements ViewWillEnter {
  private auth = inject(AuthService);
  private router = inject(Router);
  email = signal("");

  constructor() {
    addIcons({ logOutOutline });
  }

  async ionViewWillEnter() {
    const usuario = await this.auth.usuario();
    this.email.set(usuario?.email ?? "");
  }

  async salir() {
    await this.auth.salir();
    this.router.navigateByUrl("/login", { replaceUrl: true });
  }
}
