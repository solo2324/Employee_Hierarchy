import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
      <div class="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <h2 class="text-2xl font-bold text-center mb-6 text-gray-800">
          Register
        </h2>

        <div
          *ngIf="error"
          class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4"
        >
          {{ error }}
        </div>

        <div
          *ngIf="success"
          class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4"
        >
          {{ success }}
        </div>

        <form (ngSubmit)="onSubmit()">
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">
              Username
            </label>
            <input
              type="text"
              [(ngModel)]="username"
              name="username"
              class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              [(ngModel)]="email"
              name="email"
              class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div class="mb-6">
            <label class="block text-gray-700 text-sm font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              [(ngModel)]="password"
              name="password"
              class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            [disabled]="loading"
            class="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600 transition duration-200 disabled:opacity-50"
          >
            {{ loading ? "Registering..." : "Register" }}
          </button>
        </form>

        <p class="mt-4 text-center text-gray-600">
          Already have an account?
          <a routerLink="/login" class="text-blue-500 hover:text-blue-600">
            Login
          </a>
        </p>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  username = "";
  email = "";
  password = "";
  error = "";
  success = "";
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit() {
    this.error = "";
    this.success = "";
    this.loading = true;

    this.authService
      .register(this.username, this.password, this.email)
      .subscribe({
        next: () => {
          this.success = "Registration successful! Please login.";
          this.loading = false;
          setTimeout(() => this.router.navigate(["/login"]), 2000);
        },
        error: (err) => {
          this.error = err.error || "Registration failed";
          this.loading = false;
        },
      });
  }
}
