import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterOutlet, RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from "./services/auth.service";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-900 text-gray-100">
      <!-- Sidebar -->
      <aside
        class="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-blue-800 to-blue-900 text-white shadow-lg transform transition-transform duration-300 z-30"
        [class.-translate-x-full]="!sidebarOpen"
        [class.translate-x-0]="sidebarOpen"
      >
        <div class="p-6">
          <div class="flex items-center space-x-3 mb-8">
            <div
              class="w-10 h-10 bg-white rounded-lg flex items-center justify-center"
            >
              <span class="text-blue-800 font-bold text-xl">E</span>
            </div>
            <span class="text-xl font-bold">EmployeeHub</span>
          </div>

          <nav class="space-y-2">
            <a
              routerLink="/dashboard"
              routerLinkActive="bg-blue-700"
              class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span>Dashboard</span>
            </a>

            <a
              routerLink="/employees"
              routerLinkActive="bg-blue-700"
              class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span>Employees</span>
            </a>

            <a
              routerLink="/hierarchy"
              routerLinkActive="bg-blue-700"
              class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
              <span>Hierarchy</span>
            </a>

            <a
              routerLink="/charts"
              routerLinkActive="bg-blue-700"
              class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <span>Charts</span>
            </a>
          </nav>
        </div>

        <div class="absolute bottom-0 left-0 right-0 p-6">
          <button
            (click)="logout()"
            class="w-full flex items-center space-x-3 px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition-colors"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <div class="ml-64 min-h-screen bg-gray-900">
        <!-- Top Header -->
        <header class="bg-gray-800 shadow-sm sticky top-0 z-20">
          <div class="flex items-center justify-between px-6 py-4">
            <div class="flex items-center space-x-4">
              <button
                (click)="toggleSidebar()"
                class="p-2 rounded-lg hover:bg-gray-700 lg:hidden"
              >
                <svg
                  class="w-6 h-6 text-gray-600 dark:text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
              <h1 class="text-2xl font-bold text-white">Employee Hierarchy</h1>
            </div>

            <div class="flex items-center space-x-4">
              <!-- Notifications -->
              <div class="relative">
                <button class="p-2 rounded-full hover:bg-gray-700 relative">
                  <svg
                    class="w-6 h-6 text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                  <span
                    class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
                  ></span>
                </button>
              </div>

              <!-- Profile Section -->
              <div
                class="flex items-center space-x-3 bg-gray-700 rounded-full pr-4 py-1 pl-1"
              >
                <div
                  class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-md"
                >
                  <span class="text-white font-bold text-lg">
                    {{ getUserInitial() }}
                  </span>
                </div>
                <div class="flex flex-col">
                  <span class="text-sm font-semibold text-white">{{
                    getUsername()
                  }}</span>
                  <span class="text-xs text-gray-400">{{ getUserRole() }}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- Page Content -->
        <main class="p-6">
          <router-outlet></router-outlet>
        </main>
      </div>

      <!-- Mobile Overlay -->
      <div
        class="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
        [class.hidden]="!sidebarOpen"
        (click)="toggleSidebar()"
      ></div>
    </div>
  `,
})
export class AppComponent {
  sidebarOpen = true;
  isDarkMode = true;

  constructor(public authService: AuthService) {
    // Dark mode is always on now
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleDarkMode() {
    // Dark mode is always on, toggle functionality disabled
  }

  logout() {
    this.authService.logout();
  }

  getUsername(): string {
    const token = this.authService.getToken();
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.unique_name || "User";
    }
    return "User";
  }

  getUserInitial(): string {
    const username = this.getUsername();
    return username.charAt(0).toUpperCase();
  }

  getUserRole(): string {
    const token = this.authService.getToken();
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role || "Employee";
    }
    return "Employee";
  }
}
