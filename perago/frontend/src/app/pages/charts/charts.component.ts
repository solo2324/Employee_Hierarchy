import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { EmployeeService, Employee } from "../../services/employee.service";

@Component({
  selector: "app-charts",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-900 p-6">
      <!-- Header -->
      <div class="bg-gray-800 rounded-xl shadow-md p-6">
        <h2 class="text-2xl font-bold text-white">Analytics & Charts</h2>
        <p class="text-gray-400 mt-1">
          Visual insights into your employee hierarchy
        </p>
      </div>

      <!-- Charts Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <!-- Bar Chart - Employees by Level -->
        <div
          class="bg-gray-800 rounded-xl shadow-md p-6 border border-gray-700"
        >
          <h3 class="text-lg font-semibold text-white mb-6">
            Organization Levels
          </h3>

          <div
            *ngIf="employees.length === 0"
            class="text-center py-12 text-gray-400"
          >
            <svg
              class="w-16 h-16 mx-auto text-gray-600 mb-4"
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
            <p>No data to display</p>
          </div>

          <div *ngIf="employees.length > 0" class="space-y-4">
            <!-- Level 1 (Top) -->
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-400">Level 1 (Executive)</span>
                <span class="font-semibold text-white">{{
                  topLevelCount
                }}</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-4">
                <div
                  class="bg-blue-500 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                  [style.width.%]="getPercent(topLevelCount)"
                >
                  <span
                    class="text-white text-xs font-medium"
                    *ngIf="topLevelCount > 0"
                    >{{ topLevelCount }}</span
                  >
                </div>
              </div>
            </div>

            <!-- Level 2 -->
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-400">Level 2 (Management)</span>
                <span class="font-semibold text-white">{{ level2Count }}</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-4">
                <div
                  class="bg-green-500 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                  [style.width.%]="getPercent(level2Count)"
                >
                  <span
                    class="text-white text-xs font-medium"
                    *ngIf="level2Count > 0"
                    >{{ level2Count }}</span
                  >
                </div>
              </div>
            </div>

            <!-- Level 3 -->
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-400">Level 3 (Senior)</span>
                <span class="font-semibold text-white">{{ level3Count }}</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-4">
                <div
                  class="bg-purple-500 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                  [style.width.%]="getPercent(level3Count)"
                >
                  <span
                    class="text-white text-xs font-medium"
                    *ngIf="level3Count > 0"
                    >{{ level3Count }}</span
                  >
                </div>
              </div>
            </div>

            <!-- Level 4+ -->
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-400">Level 4+ (Staff)</span>
                <span class="font-semibold text-white">{{
                  level4PlusCount
                }}</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-4">
                <div
                  class="bg-orange-500 h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                  [style.width.%]="getPercent(level4PlusCount)"
                >
                  <span
                    class="text-white text-xs font-medium"
                    *ngIf="level4PlusCount > 0"
                    >{{ level4PlusCount }}</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Pie Chart - Role Distribution -->
        <div
          class="bg-gray-800 rounded-xl shadow-md p-6 border border-gray-700"
        >
          <h3 class="text-lg font-semibold text-white mb-6">
            Role Distribution
          </h3>

          <div class="flex items-center justify-center h-64">
            <div class="relative w-48 h-48">
              <!-- Donut Chart SVG -->
              <svg
                viewBox="0 0 100 100"
                class="w-full h-full transform -rotate-90"
              >
                <!-- Background Circle -->
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#374151"
                  stroke-width="20"
                />

                <!-- Top Level Segment -->
                <circle
                  *ngIf="topLevelCount > 0"
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#3b82f6"
                  stroke-width="20"
                  [attr.stroke-dasharray]="getStrokeDasharray(topLevelPercent)"
                  [attr.stroke-dashoffset]="getStrokeDashoffset(0)"
                  class="transition-all duration-500"
                />

                <!-- Management Segment -->
                <circle
                  *ngIf="level2Count > 0"
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#22c55e"
                  stroke-width="20"
                  [attr.stroke-dasharray]="getStrokeDasharray(level2Percent)"
                  [attr.stroke-dashoffset]="
                    getStrokeDashoffset(topLevelPercent)
                  "
                  class="transition-all duration-500"
                />

                <!-- Senior Segment -->
                <circle
                  *ngIf="level3Count > 0"
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#a855f7"
                  stroke-width="20"
                  [attr.stroke-dasharray]="getStrokeDasharray(level3Percent)"
                  [attr.stroke-dashoffset]="
                    getStrokeDashoffset(topLevelPercent + level2Percent)
                  "
                  class="transition-all duration-500"
                />

                <!-- Staff Segment -->
                <circle
                  *ngIf="level4PlusCount > 0"
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#f97316"
                  stroke-width="20"
                  [attr.stroke-dasharray]="
                    getStrokeDasharray(level4PlusPercent)
                  "
                  [attr.strokeDashoffset]="
                    getStrokeDashoffset(
                      topLevelPercent + level2Percent + level3Percent
                    )
                  "
                  class="transition-all duration-500"
                />
              </svg>

              <!-- Center Text -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center">
                  <p class="text-3xl font-bold text-white">
                    {{ totalEmployees }}
                  </p>
                  <p class="text-sm text-gray-400">Total</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Legend -->
          <div class="flex flex-wrap justify-center gap-4 mt-4">
            <div class="flex items-center space-x-2">
              <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span class="text-sm text-gray-400"
                >Executive ({{ topLevelCount }})</span
              >
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-3 h-3 bg-green-500 rounded-full"></div>
              <span class="text-sm text-gray-400"
                >Management ({{ level2Count }})</span
              >
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span class="text-sm text-gray-400"
                >Senior ({{ level3Count }})</span
              >
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span class="text-sm text-gray-400"
                >Staff ({{ level4PlusCount }})</span
              >
            </div>
          </div>
        </div>

        <!-- Reports Per Manager -->
        <div
          class="bg-gray-800 rounded-xl shadow-md p-6 border border-gray-700"
        >
          <h3 class="text-lg font-semibold text-white mb-6">
            Reports per Manager
          </h3>

          <div
            *ngIf="employees.length === 0"
            class="text-center py-12 text-gray-400"
          >
            <p>No data available</p>
          </div>

          <div *ngIf="employees.length > 0" class="space-y-3">
            <div
              *ngFor="let stat of managerStats"
              class="flex items-center space-x-3"
            >
              <div class="w-32 truncate">
                <span class="text-sm text-gray-400">{{
                  stat.managerName
                }}</span>
              </div>
              <div class="flex-1 bg-gray-700 rounded-full h-3">
                <div
                  class="h-3 rounded-full transition-all duration-500"
                  [ngClass]="{
                    'bg-green-500': stat.count <= 3,
                    'bg-yellow-500': stat.count > 3 && stat.count <= 5,
                    'bg-red-500': stat.count > 5,
                  }"
                  [style.width.%]="getPercent(stat.count)"
                ></div>
              </div>
              <div class="w-8 text-right">
                <span class="text-sm font-semibold text-white">{{
                  stat.count
                }}</span>
              </div>
            </div>
            <div
              *ngIf="managerStats.length === 0"
              class="text-center py-4 text-gray-400"
            >
              No managers with subordinates
            </div>
          </div>
        </div>

        <!-- Hierarchy Depth Analysis -->
        <div
          class="bg-gray-800 rounded-xl shadow-md p-6 border border-gray-700"
        >
          <h3 class="text-lg font-semibold text-white mb-6">
            Hierarchy Analysis
          </h3>

          <div class="grid grid-cols-2 gap-4">
            <div class="bg-gray-700/50 rounded-lg p-4 text-center">
              <p class="text-3xl font-bold text-blue-400">
                {{ totalEmployees }}
              </p>
              <p class="text-sm text-gray-400 mt-1">Total Employees</p>
            </div>
            <div class="bg-gray-700/50 rounded-lg p-4 text-center">
              <p class="text-3xl font-bold text-green-400">{{ maxDepth }}</p>
              <p class="text-sm text-gray-400 mt-1">Max Depth</p>
            </div>
            <div class="bg-gray-700/50 rounded-lg p-4 text-center">
              <p class="text-3xl font-bold text-purple-400">
                {{ managersCount }}
              </p>
              <p class="text-sm text-gray-400 mt-1">Managers</p>
            </div>
            <div class="bg-gray-700/50 rounded-lg p-4 text-center">
              <p class="text-3xl font-bold text-orange-400">
                {{ averageReports }}
              </p>
              <p class="text-sm text-gray-400 mt-1">Avg Reports/Manager</p>
            </div>
          </div>

          <!-- Breadth Analysis -->
          <div class="mt-6">
            <h4 class="text-sm font-semibold text-gray-300 mb-3">
              Breadth at Each Level
            </h4>
            <div class="flex items-end space-x-2 h-24">
              <div
                *ngFor="let breadth of breadthByLevel; let i = index"
                class="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t transition-all duration-500 relative group"
                [style.height.%]="breadth > 0 ? breadth * 10 : 5"
              >
                <div
                  class="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span
                    class="text-xs font-medium bg-gray-700 text-white px-2 py-1 rounded"
                    >{{ breadth }}</span
                  >
                </div>
              </div>
            </div>
            <div class="flex justify-between mt-2 text-xs text-gray-400">
              <span>Level 1</span>
              <span>Level 2</span>
              <span>Level 3</span>
              <span>Level 4</span>
              <span>Level 5</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Employee Reports To Table -->
      <div
        class="bg-gray-800 rounded-xl shadow-md p-6 mt-6 border border-gray-700"
      >
        <h3 class="text-lg font-semibold text-white mb-6">
          Employee Hierarchy
        </h3>

        <div class="overflow-x-auto">
          <table class="min-w-full">
            <thead class="bg-gray-900/50">
              <tr>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                >
                  Employee
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                >
                  Position
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                >
                  Reports To
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                >
                  Level
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                >
                  Direct Reports
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-700">
              <tr
                *ngFor="let employee of employees"
                class="hover:bg-gray-700/50 transition-colors"
              >
                <td class="px-4 py-3 text-sm text-gray-400">
                  #{{ employee.id }}
                </td>
                <td class="px-4 py-3 text-sm font-medium text-white">
                  <div class="flex items-center">
                    <div
                      class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-3"
                    >
                      <span class="text-white text-sm font-bold">{{
                        employee.name.charAt(0).toUpperCase()
                      }}</span>
                    </div>
                    {{ employee.name }}
                  </div>
                </td>
                <td class="px-4 py-3 text-sm text-gray-400">
                  {{ employee.position || "-" }}
                </td>
                <td class="px-4 py-3 text-sm text-gray-400">
                  <span *ngIf="employee.parentId" class="flex items-center">
                    <span
                      class="w-6 h-6 rounded-full bg-green-900/50 border border-green-700 flex items-center justify-center mr-2 text-xs"
                    >
                      {{ getManagerInitial(employee.parentId) }}
                    </span>
                    {{ getManagerName(employee.parentId) }}
                  </span>
                  <span
                    *ngIf="!employee.parentId"
                    class="text-green-400 font-medium"
                  >
                    Top Level
                  </span>
                </td>
                <td class="px-4 py-3 text-sm text-gray-400">
                  Level {{ getDepth(employee) }}
                </td>
                <td class="px-4 py-3 text-sm">
                  <span
                    class="px-2 py-1 rounded-full text-xs font-medium"
                    [ngClass]="{
                      'bg-blue-900/50 text-blue-300':
                        employee.id && getDirectReportsCount(employee.id) > 0,
                      'bg-gray-700 text-gray-300':
                        !employee.id ||
                        getDirectReportsCount(employee.id!) === 0,
                    }"
                  >
                    {{ employee.id ? getDirectReportsCount(employee.id) : 0 }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
          <div
            *ngIf="employees.length === 0"
            class="text-center py-8 text-gray-400"
          >
            No employees found.
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ChartsComponent implements OnInit {
  employees: Employee[] = [];

  totalEmployees = 0;
  topLevelCount = 0;
  level2Count = 0;
  level3Count = 0;
  level4PlusCount = 0;

  topLevelPercent = 0;
  level2Percent = 0;
  level3Percent = 0;
  level4PlusPercent = 0;

  maxDepth = 0;
  managersCount = 0;
  averageReports = 0;
  managerStats: { managerName: string; count: number }[] = [];
  breadthByLevel: number[] = [0, 0, 0, 0, 0];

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

    // Count by level
    this.topLevelCount = this.employees.filter((e) => !e.parentId).length;
    this.level2Count = this.employees.filter(
      (e) => this.getDepth(e) === 2,
    ).length;
    this.level3Count = this.employees.filter(
      (e) => this.getDepth(e) === 3,
    ).length;
    this.level4PlusCount = this.employees.filter(
      (e) => this.getDepth(e) >= 4,
    ).length;

    // Calculate percentages
    this.topLevelPercent =
      this.totalEmployees > 0
        ? (this.topLevelCount / this.totalEmployees) * 100
        : 0;
    this.level2Percent =
      this.totalEmployees > 0
        ? (this.level2Count / this.totalEmployees) * 100
        : 0;
    this.level3Percent =
      this.totalEmployees > 0
        ? (this.level3Count / this.totalEmployees) * 100
        : 0;
    this.level4PlusPercent =
      this.totalEmployees > 0
        ? (this.level4PlusCount / this.totalEmployees) * 100
        : 0;

    // Calculate max depth
    this.maxDepth = this.employees.reduce((max, emp) => {
      const depth = this.getDepth(emp);
      return depth > max ? depth : max;
    }, 0);

    // Calculate managers with subordinates
    this.managersCount = this.employees.filter((e) =>
      this.employees.some((sub) => sub.parentId === e.id),
    ).length;

    // Calculate average reports per manager
    const totalReports = this.employees.filter((e) => e.parentId).length;
    this.averageReports =
      this.managersCount > 0
        ? Math.round((totalReports / this.managersCount) * 10) / 10
        : 0;

    // Manager stats
    const managerMap = new Map<string, number>();
    this.employees.forEach((emp) => {
      if (emp.parentId) {
        const parent = this.employees.find((e) => e.id === emp.parentId);
        if (parent) {
          const current = managerMap.get(parent.name) || 0;
          managerMap.set(parent.name, current + 1);
        }
      }
    });
    this.managerStats = Array.from(managerMap.entries())
      .map(([name, count]) => ({ managerName: name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Calculate breadth by level
    this.employees.forEach((emp) => {
      const depth = this.getDepth(emp);
      if (depth <= 5) {
        this.breadthByLevel[depth - 1]++;
      }
    });
  }

  getManagerName(parentId: number): string {
    const manager = this.employees.find((e) => e.id === parentId);
    return manager?.name || "";
  }

  getManagerInitial(parentId: number): string {
    const name = this.getManagerName(parentId);
    return name ? name.charAt(0).toUpperCase() : "?";
  }

  getDirectReportsCount(employeeId: number): number {
    return this.employees.filter((e) => e.parentId === employeeId).length;
  }

  getDepth(employee: Employee): number {
    let depth = 1;
    let current = employee;
    while (current.parentId) {
      const parent = this.employees.find((e) => e.id === current.parentId);
      if (!parent) break;
      depth++;
      current = parent;
    }
    return depth;
  }

  getPercent(count: number): number {
    return this.totalEmployees > 0 ? (count / this.totalEmployees) * 100 : 0;
  }

  getStrokeDasharray(percent: number): string {
    const circumference = 2 * Math.PI * 40;
    return `${(percent / 100) * circumference} ${circumference}`;
  }

  getStrokeDashoffset(previousPercent: number): number {
    const circumference = 2 * Math.PI * 40;
    return circumference * (previousPercent / 100);
  }
}
