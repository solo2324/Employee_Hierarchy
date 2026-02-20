import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { EmployeeService, Employee } from "../../services/employee.service";

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="space-y-6">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          class="card p-6 border-l-4 border-blue-500 cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-sm">Total Employees</p>
              <p class="text-3xl font-bold text-white mt-1">
                {{ totalEmployees }}
              </p>
            </div>
            <div
              class="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center"
            >
              <svg
                class="w-6 h-6 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>
          <div class="mt-4 flex items-center text-sm">
            <span class="text-green-500 flex items-center">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fill-rule="evenodd"
                  d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                />
              </svg>
              Active
            </span>
            <span class="ml-2 text-gray-500 dark:text-gray-400"
              >Team Members</span
            >
          </div>
        </div>

        <div
          class="card p-6 border-l-4 border-green-500 cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-sm">Top Level</p>
              <p class="text-3xl font-bold text-white mt-1">
                {{ topLevelCount }}
              </p>
            </div>
            <div
              class="w-12 h-12 bg-green-900 rounded-full flex items-center justify-center"
            >
              <svg
                class="w-6 h-6 text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
          </div>
          <div class="mt-4 flex items-center text-sm">
            <span class="text-gray-500 dark:text-gray-400"
              >Managers & Executives</span
            >
          </div>
        </div>

        <div
          class="card p-6 border-l-4 border-purple-500 cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 dark:text-gray-400 text-sm">
                With Subordinates
              </p>
              <p class="text-3xl font-bold text-gray-800 dark:text-white mt-1">
                {{ withSubordinatesCount }}
              </p>
            </div>
            <div
              class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center"
            >
              <svg
                class="w-6 h-6 text-purple-600 dark:text-purple-400"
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
            </div>
          </div>
          <div class="mt-4 flex items-center text-sm">
            <span class="text-gray-500 dark:text-gray-400"
              >Have Direct Reports</span
            >
          </div>
        </div>

        <div
          class="card p-6 border-l-4 border-orange-500 cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 dark:text-gray-400 text-sm">
                Average Depth
              </p>
              <p class="text-3xl font-bold text-gray-800 dark:text-white mt-1">
                {{ averageDepth }}
              </p>
            </div>
            <div
              class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center"
            >
              <svg
                class="w-6 h-6 text-orange-600 dark:text-orange-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
          </div>
          <div class="mt-4 flex items-center text-sm">
            <span class="text-gray-500 dark:text-gray-400"
              >Org Structure Depth</span
            >
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Distribution Chart -->
        <div class="card p-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-6">
            Employee Distribution
          </h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-600 dark:text-gray-400"
                >Top Level (No Parent)</span
              >
              <span class="font-semibold text-gray-800 dark:text-white">{{
                topLevelCount
              }}</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                class="bg-blue-500 h-3 rounded-full transition-all duration-500"
                [style.width.%]="topLevelPercent"
              ></div>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-gray-600 dark:text-gray-400"
                >With Subordinates</span
              >
              <span class="font-semibold text-gray-800 dark:text-white">{{
                withSubordinatesCount
              }}</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                class="bg-green-500 h-3 rounded-full transition-all duration-500"
                [style.width.%]="withSubordinatesPercent"
              ></div>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-gray-400">Leaf Nodes</span>
              <span class="font-semibold text-white">{{ leafNodes }}</span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                class="bg-purple-500 h-3 rounded-full transition-all duration-500"
                [style.width.%]="leafNodesPercent"
              ></div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="card p-6">
          <h3 class="text-lg font-semibold text-white mb-6">Quick Actions</h3>
          <div class="grid grid-cols-2 gap-4">
            <button
              routerLink="/employees"
              class="p-4 bg-blue-900/30 rounded-lg hover:bg-blue-900/50 transition-all duration-300 text-center group hover:scale-105"
            >
              <div
                class="w-12 h-12 mx-auto mb-2 bg-blue-900 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              >
                <svg
                  class="w-6 h-6 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </div>
              <span
                class="text-blue-700 dark:text-blue-400 font-medium group-hover:text-blue-800 dark:group-hover:text-blue-300"
                >Add Employee</span
              >
            </button>
            <button
              routerLink="/hierarchy"
              class="p-4 bg-green-900/30 rounded-lg hover:bg-green-900/50 transition-all duration-300 text-center group hover:scale-105"
            >
              <div
                class="w-12 h-12 mx-auto mb-2 bg-green-900 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              >
                <svg
                  class="w-6 h-6 text-green-400"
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
              </div>
              <span
                class="text-green-700 dark:text-green-400 font-medium group-hover:text-green-800 dark:group-hover:text-green-300"
                >View Hierarchy</span
              >
            </button>
            <button
              routerLink="/charts"
              class="p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-all duration-300 text-center group hover:scale-105"
            >
              <div
                class="w-12 h-12 mx-auto mb-2 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              >
                <svg
                  class="w-6 h-6 text-purple-600 dark:text-purple-400"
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
              </div>
              <span
                class="text-purple-700 dark:text-purple-400 font-medium group-hover:text-purple-800 dark:group-hover:text-purple-300"
                >View Charts</span
              >
            </button>
            <button
              class="p-4 bg-orange-50 dark:bg-orange-900/30 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-all duration-300 text-center group hover:scale-105"
            >
              <div
                class="w-12 h-12 mx-auto mb-2 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              >
                <svg
                  class="w-6 h-6 text-orange-600 dark:text-orange-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                  />
                </svg>
              </div>
              <span
                class="text-orange-700 dark:text-orange-400 font-medium group-hover:text-orange-800 dark:group-hover:text-orange-300"
                >Export Report</span
              >
            </button>
          </div>
        </div>
      </div>

      <!-- Recent Employees -->
      <div class="card p-6 overflow-hidden">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-6">
          Recent Employees
        </h3>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gray-50 dark:bg-gray-700">
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Position
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Description
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Reports To
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr
                *ngFor="let employee of recentEmployees"
                class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
              >
                <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  #{{ employee.id }}
                </td>
                <td
                  class="px-4 py-3 text-sm font-medium text-gray-800 dark:text-white"
                >
                  {{ employee.name }}
                </td>
                <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {{ employee.position || "-" }}
                </td>
                <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  {{ employee.description || "-" }}
                </td>
                <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                  <span *ngIf="employee.parentId"
                    >#{{ employee.parentId }}</span
                  >
                  <span
                    *ngIf="!employee.parentId"
                    class="text-green-600 dark:text-green-400 font-medium"
                    >Top Level</span
                  >
                </td>
              </tr>
            </tbody>
          </table>
          <div
            *ngIf="employees.length === 0"
            class="text-center py-8 text-gray-500 dark:text-gray-400"
          >
            No employees yet. Add your first employee!
          </div>
        </div>
      </div>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  employees: Employee[] = [];
  recentEmployees: Employee[] = [];

  totalEmployees = 0;
  topLevelCount = 0;
  withSubordinatesCount = 0;
  leafNodes = 0;
  averageDepth = 0;

  topLevelPercent = 0;
  withSubordinatesPercent = 0;
  leafNodesPercent = 0;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.calculateStats();
      },
      error: (err) => console.error("Failed to load employees", err),
    });
  }

  calculateStats() {
    this.totalEmployees = this.employees.length;
    this.topLevelCount = this.employees.filter((e) => !e.parentId).length;
    this.withSubordinatesCount = this.employees.filter((e) =>
      this.employees.some((sub) => sub.parentId === e.id),
    ).length;
    this.leafNodes = this.employees.filter(
      (e) => !this.employees.some((sub) => sub.parentId === e.id),
    ).length;

    // Calculate percentages
    this.topLevelPercent =
      this.totalEmployees > 0
        ? (this.topLevelCount / this.totalEmployees) * 100
        : 0;
    this.withSubordinatesPercent =
      this.totalEmployees > 0
        ? (this.withSubordinatesCount / this.totalEmployees) * 100
        : 0;
    this.leafNodesPercent =
      this.totalEmployees > 0
        ? (this.leafNodes / this.totalEmployees) * 100
        : 0;

    // Calculate average depth
    this.averageDepth = this.calculateAverageDepth();

    // Get recent employees (last 5)
    this.recentEmployees = this.employees.slice(-5).reverse();
  }

  calculateAverageDepth(): number {
    if (this.employees.length === 0) return 0;

    let totalDepth = 0;
    for (const employee of this.employees) {
      totalDepth += this.getDepth(employee.id);
    }
    return Math.round((totalDepth / this.employees.length) * 10) / 10;
  }

  getDepth(employeeId: number | undefined, currentDepth = 0): number {
    if (!employeeId) return currentDepth;
    const employee = this.employees.find((e) => e.id === employeeId);
    if (!employee || !employee.parentId) return currentDepth + 1;
    return this.getDepth(employee.parentId, currentDepth + 1);
  }
}
