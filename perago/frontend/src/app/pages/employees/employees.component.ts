import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { EmployeeService, Employee } from "../../services/employee.service";

@Component({
  selector: "app-employees",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-900 p-6">
      <h1 class="text-3xl font-bold text-white mb-6">Employees</h1>

      <div
        *ngIf="error"
        class="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded mb-4"
      >
        {{ error }}
      </div>

      <!-- Add Employee Form -->
      <div
        class="bg-gray-800 rounded-lg shadow-md p-6 mb-6 border border-gray-700"
      >
        <h2 class="text-xl font-semibold mb-4 text-white">Add New Employee</h2>
        <form (ngSubmit)="addEmployee()" class="flex gap-4 flex-wrap">
          <input
            type="text"
            [(ngModel)]="newEmployee.name"
            name="name"
            placeholder="Name"
            class="px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white placeholder-gray-400"
            required
          />
          <input
            type="text"
            [(ngModel)]="newEmployee.position"
            name="position"
            placeholder="Position"
            class="px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white placeholder-gray-400"
          />
          <input
            type="text"
            [(ngModel)]="newEmployee.description"
            name="description"
            placeholder="Description"
            class="px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white placeholder-gray-400"
          />
          <select
            [(ngModel)]="newEmployee.parentId"
            name="parentId"
            class="px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white"
          >
            <option [ngValue]="null">No Parent</option>
            <option *ngFor="let emp of employees" [ngValue]="emp.id">
              {{ emp.name }}
            </option>
          </select>
          <button
            type="submit"
            class="bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-2 px-4 rounded hover:from-green-600 hover:to-green-700 transition-all"
          >
            Add Employee
          </button>
        </form>
      </div>

      <!-- Employees List -->
      <div
        class="bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-700"
      >
        <div class="overflow-x-auto">
          <table class="min-w-full">
            <thead class="bg-gray-900/50">
              <tr>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Position
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Description
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Reports To
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-700">
              <tr
                *ngFor="let employee of employees"
                class="hover:bg-gray-700/50 transition-colors"
              >
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  #{{ employee.id }}
                </td>
                <td
                  class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white"
                >
                  <div class="flex items-center">
                    <div
                      class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-3 shadow-lg"
                    >
                      <span class="text-white font-bold">{{
                        employee.name.charAt(0).toUpperCase()
                      }}</span>
                    </div>
                    {{ employee.name }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {{ employee.position || "-" }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {{ employee.description || "-" }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  <span *ngIf="employee.parentId" class="flex items-center">
                    <span
                      class="w-8 h-8 rounded-full bg-green-900/50 border border-green-700 flex items-center justify-center mr-2 text-xs"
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
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    (click)="editEmployee(employee)"
                    class="text-blue-400 hover:text-blue-300 mr-3 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    (click)="openDeleteModal(employee)"
                    class="text-red-400 hover:text-red-300 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div
          *ngIf="employees.length === 0"
          class="px-6 py-4 text-center text-gray-400"
        >
          No employees found.
        </div>
      </div>

      <!-- Edit Modal -->
      <div
        *ngIf="editingEmployee"
        class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
      >
        <div
          class="bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4 border border-gray-700"
        >
          <h2 class="text-xl font-semibold mb-4 text-white">Edit Employee</h2>
          <form (ngSubmit)="updateEmployee()">
            <div class="mb-4">
              <label class="block text-gray-300 text-sm font-bold mb-2"
                >Name</label
              >
              <input
                type="text"
                [(ngModel)]="editingEmployee.name"
                name="editName"
                class="w-full px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white"
                required
              />
            </div>
            <div class="mb-4">
              <label class="block text-gray-300 text-sm font-bold mb-2"
                >Position</label
              >
              <input
                type="text"
                [(ngModel)]="editingEmployee.position"
                name="editPosition"
                class="w-full px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white"
              />
            </div>
            <div class="mb-4">
              <label class="block text-gray-300 text-sm font-bold mb-2"
                >Description</label
              >
              <input
                type="text"
                [(ngModel)]="editingEmployee.description"
                name="editDescription"
                class="w-full px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white"
              />
            </div>
            <div class="mb-4">
              <label class="block text-gray-300 text-sm font-bold mb-2"
                >Reports To</label
              >
              <select
                [(ngModel)]="editingEmployee.parentId"
                name="editParentId"
                class="w-full px-3 py-2 border border-gray-600 rounded focus:outline-none focus:border-blue-500 bg-gray-700 text-white"
              >
                <option [ngValue]="null">No Parent (Top Level)</option>
                <option
                  *ngFor="let emp of employees"
                  [ngValue]="emp.id"
                  [disabled]="emp.id === editingEmployee.id"
                >
                  {{ emp.name }}
                </option>
              </select>
            </div>
            <div class="flex gap-4">
              <button
                type="submit"
                class="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-2 px-4 rounded hover:from-blue-600 hover:to-blue-700 transition-all"
              >
                Save
              </button>
              <button
                type="button"
                (click)="cancelEdit()"
                class="bg-gradient-to-r from-gray-600 to-gray-700 text-white font-bold py-2 px-4 rounded hover:from-gray-700 hover:to-gray-800 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div
        *ngIf="showDeleteModal"
        class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
      >
        <div
          class="bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4 border border-gray-700"
        >
          <div
            class="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-red-900/50"
          >
            <svg
              class="w-8 h-8 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-white text-center mb-2">
            Confirm Delete
          </h3>
          <p class="text-gray-400 text-center mb-6">
            {{
              deletingEmployee && hasSubordinates(deletingEmployee.id!)
                ? "This employee has subordinate(s). Are you sure you want to delete this employee and all their subordinates?"
                : "Are you sure you want to delete this employee?"
            }}
          </p>
          <div class="flex justify-center space-x-3">
            <button
              (click)="cancelDelete()"
              class="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              (click)="confirmDeleteWithChildren()"
              *ngIf="deletingEmployee && hasSubordinates(deletingEmployee.id!)"
              class="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all"
            >
              Delete with Subordinates
            </button>
            <button
              (click)="confirmDelete()"
              *ngIf="
                !deletingEmployee || !hasSubordinates(deletingEmployee.id!)
              "
              class="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <!-- Error Toast -->
      <div
        *ngIf="errorMessage"
        class="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50"
      >
        {{ errorMessage }}
        <button
          (click)="errorMessage = ''"
          class="ml-4 text-white hover:text-gray-200"
        >
          ✕
        </button>
      </div>
    </div>
  `,
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  error = "";
  newEmployee: Employee = {
    name: "",
    description: "",
    position: "",
    parentId: undefined,
  };
  editingEmployee: Employee | null = null;
  showDeleteModal = false;
  deletingEmployee: Employee | null = null;
  errorMessage = "";

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: () => {
        this.error = "Failed to load employees";
      },
    });
  }

  getManagerName(parentId: number | undefined): string {
    if (!parentId) return "";
    const manager = this.employees.find((e) => e.id === parentId);
    return manager?.name || "";
  }

  getManagerInitial(parentId: number): string {
    const name = this.getManagerName(parentId);
    return name ? name.charAt(0).toUpperCase() : "?";
  }

  hasSubordinates(employeeId: number): boolean {
    return this.employees.some((e) => e.parentId === employeeId);
  }

  addEmployee() {
    if (!this.newEmployee.name?.trim()) {
      this.error = "Name is required";
      return;
    }

    this.employeeService.createEmployee(this.newEmployee).subscribe({
      next: () => {
        this.newEmployee = {
          name: "",
          description: "",
          position: "",
          parentId: undefined,
        };
        this.loadEmployees();
      },
      error: (err) => {
        this.error = err.error?.message || "Failed to add employee";
      },
    });
  }

  editEmployee(employee: Employee) {
    this.editingEmployee = { ...employee };
  }

  updateEmployee() {
    if (!this.editingEmployee?.id) return;

    this.employeeService
      .updateEmployee(this.editingEmployee.id, this.editingEmployee)
      .subscribe({
        next: () => {
          this.editingEmployee = null;
          this.loadEmployees();
        },
        error: (err) => {
          this.error = err.error?.message || "Failed to update employee";
        },
      });
  }

  cancelEdit() {
    this.editingEmployee = null;
  }

  openDeleteModal(employee: Employee) {
    this.deletingEmployee = employee;
    this.showDeleteModal = true;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.deletingEmployee = null;
  }

  confirmDelete() {
    if (!this.deletingEmployee?.id) return;

    this.employeeService.deleteEmployee(this.deletingEmployee.id).subscribe({
      next: () => {
        this.showDeleteModal = false;
        this.deletingEmployee = null;
        this.loadEmployees();
      },
      error: (err) => {
        this.showDeleteModal = false;
        this.errorMessage = err.error?.message || "Failed to delete employee";
        setTimeout(() => (this.errorMessage = ""), 5000);
      },
    });
  }

  confirmDeleteWithChildren() {
    if (!this.deletingEmployee?.id) return;

    this.employeeService
      .deleteEmployee(this.deletingEmployee.id, true)
      .subscribe({
        next: () => {
          this.showDeleteModal = false;
          this.deletingEmployee = null;
          this.loadEmployees();
        },
        error: (err) => {
          this.showDeleteModal = false;
          this.errorMessage = err.error?.message || "Failed to delete employee";
          setTimeout(() => (this.errorMessage = ""), 5000);
        },
      });
  }
}
