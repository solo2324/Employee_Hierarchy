import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { EmployeeService, Employee } from "../../services/employee.service";

interface HierarchyNode {
  employee: Employee;
  children: HierarchyNode[];
  expanded: boolean;
}

@Component({
  selector: "app-hierarchy",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-900 p-6">
      <!-- Header -->
      <div
        class="bg-gray-800 rounded-xl shadow-md p-6 mb-6 border border-gray-700"
      >
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold text-white">
              Organization Hierarchy
            </h2>
            <p class="text-gray-400 mt-1">
              Visual representation of your employee structure
            </p>
          </div>
          <div class="flex items-center space-x-4">
            <button
              (click)="expandAll()"
              class="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all"
            >
              Expand All
            </button>
            <button
              (click)="collapseAll()"
              class="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      <!-- Hierarchy Tree -->
      <div
        class="bg-gray-800 rounded-xl shadow-md p-6 overflow-x-auto border border-gray-700"
      >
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
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
          <p class="text-lg">No employees found</p>
          <p class="text-sm mt-2">
            Add employees to see the hierarchy structure
          </p>
        </div>

        <div *ngIf="employees.length > 0" class="min-w-max">
          <ng-container *ngFor="let node of hierarchyTree">
            <ng-container
              *ngTemplateOutlet="
                nodeTemplate;
                context: { $implicit: node, level: 0 }
              "
            ></ng-container>
          </ng-container>
        </div>
      </div>

      <!-- Legend -->
      <div
        class="bg-gray-800 rounded-xl shadow-md p-6 mt-6 border border-gray-700"
      >
        <h3 class="text-lg font-semibold text-white mb-4">Legend</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="flex items-center space-x-3">
            <div class="w-4 h-4 bg-blue-500 rounded"></div>
            <span class="text-gray-400">Top Level Manager</span>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-4 h-4 bg-green-500 rounded"></div>
            <span class="text-gray-400">Has Subordinates</span>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-4 h-4 bg-gray-500 rounded"></div>
            <span class="text-gray-400">Leaf Node (No Reports)</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div
      *ngIf="showDeleteModal"
      class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div
        class="bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4 border border-gray-700"
      >
        <h3 class="text-lg font-semibold text-white mb-4">Confirm Delete</h3>
        <p class="text-gray-400 mb-6">
          {{
            deletingNode?.children && deletingNode!.children.length > 0
              ? "This employee has " +
                deletingNode!.children.length +
                " subordinate(s). Are you sure you want to delete this employee and all their subordinates?"
              : "Are you sure you want to delete this employee?"
          }}
        </p>
        <div class="flex justify-end space-x-3">
          <button
            (click)="cancelDelete()"
            class="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            (click)="confirmDeleteWithChildren()"
            *ngIf="deletingNode?.children && deletingNode!.children.length > 0"
            class="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all"
          >
            Delete with Subordinates
          </button>
          <button
            (click)="confirmDelete()"
            *ngIf="
              !deletingNode?.children || deletingNode!.children.length === 0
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

    <!-- Recursive Node Template -->
    <ng-template #nodeTemplate let-node let-level="level">
      <div class="flex flex-col items-center">
        <!-- Node Card -->
        <div class="relative">
          <!-- Connector Line to Children -->
          <div
            *ngIf="node.children.length > 0"
            class="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gray-600"
          ></div>

          <div class="group relative">
            <!-- Node Card -->
            <div
              class="w-48 p-4 rounded-xl border-2 shadow-md transition-all duration-300 hover:shadow-lg cursor-pointer bg-gray-800"
              [ngClass]="{
                'border-blue-500': !node.employee.parentId,
                'border-green-500':
                  node.employee.parentId && node.children.length > 0,
                'border-gray-500':
                  node.employee.parentId && node.children.length === 0,
              }"
              (click)="toggleNode(node)"
            >
              <!-- Expand/Collapse Icon -->
              <div
                *ngIf="node.children.length > 0"
                class="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-700 border border-gray-600 rounded-full flex items-center justify-center shadow-sm"
              >
                <svg
                  class="w-4 h-4 text-gray-300 transition-transform duration-300"
                  [ngClass]="{ 'rotate-180': !node.expanded }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>

              <!-- Delete Button -->
              <button
                (click)="openDeleteModal(node, $event)"
                class="absolute -left-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 z-10"
                title="Delete employee"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div class="text-center">
                <div
                  class="w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center"
                  [ngClass]="{
                    'bg-blue-500': !node.employee.parentId,
                    'bg-green-500':
                      node.employee.parentId && node.children.length > 0,
                    'bg-gray-500':
                      node.employee.parentId && node.children.length === 0,
                  }"
                >
                  <span class="text-white font-bold text-lg">{{
                    node.employee.name.charAt(0).toUpperCase()
                  }}</span>
                </div>
                <h4 class="font-semibold text-white truncate">
                  {{ node.employee.name }}
                </h4>
                <p
                  class="text-sm text-blue-400 truncate mt-1 font-medium"
                  *ngIf="node.employee.position"
                >
                  {{ node.employee.position }}
                </p>
                <p
                  class="text-sm text-gray-400 truncate mt-1"
                  *ngIf="node.employee.description"
                >
                  {{ node.employee.description }}
                </p>
                <div class="mt-2 flex items-center justify-center space-x-2">
                  <span
                    class="text-xs px-2 py-1 rounded-full"
                    [ngClass]="{
                      'bg-blue-900/50 text-blue-300': !node.employee.parentId,
                      'bg-green-900/50 text-green-300':
                        node.employee.parentId && node.children.length > 0,
                      'bg-gray-700 text-gray-300':
                        node.employee.parentId && node.children.length === 0,
                    }"
                  >
                    {{ node.children.length }}
                    {{ node.children.length === 1 ? "report" : "reports" }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Tooltip -->
            <div
              class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-700 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-10"
            >
              ID: #{{ node.employee.id }} | Click to
              {{ node.expanded ? "collapse" : "expand" }}
            </div>
          </div>
        </div>

        <!-- Children Container -->
        <div *ngIf="node.expanded && node.children.length > 0" class="mt-8">
          <!-- Horizontal Connector Line -->
          <div class="flex items-start space-x-8">
            <div
              *ngFor="
                let child of node.children;
                let first = first;
                let last = last
              "
              class="relative"
            >
              <!-- Vertical Connector -->
              <div
                class="absolute -top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gray-600"
              ></div>

              <!-- Horizontal Line (only for middle children) -->
              <div
                *ngIf="!first"
                class="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gray-600"
              ></div>

              <ng-container
                *ngTemplateOutlet="
                  nodeTemplate;
                  context: { $implicit: child, level: level + 1 }
                "
              ></ng-container>
            </div>
          </div>
        </div>
      </div>
    </ng-template>
  `,
})
export class HierarchyComponent implements OnInit {
  employees: Employee[] = [];
  hierarchyTree: HierarchyNode[] = [];
  showDeleteModal = false;
  deletingNode: HierarchyNode | null = null;
  errorMessage = "";

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.buildHierarchyTree();
      },
      error: (err) => console.error("Failed to load employees", err),
    });
  }

  buildHierarchyTree() {
    const nodeMap = new Map<number | undefined, HierarchyNode>();

    // Create nodes for all employees
    this.employees.forEach((emp) => {
      nodeMap.set(emp.id, { employee: emp, children: [], expanded: true });
    });

    // Build relationships
    nodeMap.forEach((node) => {
      if (node.employee.parentId) {
        const parent = nodeMap.get(node.employee.parentId);
        if (parent) {
          parent.children.push(node);
        }
      }
    });

    // Get top-level nodes (no parent)
    this.hierarchyTree = Array.from(nodeMap.values())
      .filter((node) => !node.employee.parentId)
      .sort((a, b) => a.employee.id! - b.employee.id!);
  }

  toggleNode(node: HierarchyNode) {
    if (node.children.length > 0) {
      node.expanded = !node.expanded;
    }
  }

  expandAll() {
    this.setAllExpanded(this.hierarchyTree, true);
  }

  collapseAll() {
    this.setAllExpanded(this.hierarchyTree, false);
  }

  private setAllExpanded(nodes: HierarchyNode[], expanded: boolean) {
    nodes.forEach((node) => {
      node.expanded = expanded;
      this.setAllExpanded(node.children, expanded);
    });
  }

  openDeleteModal(node: HierarchyNode, event: Event) {
    event.stopPropagation();
    this.deletingNode = node;
    this.showDeleteModal = true;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.deletingNode = null;
  }

  confirmDelete() {
    if (!this.deletingNode?.employee.id) return;

    this.employeeService
      .deleteEmployee(this.deletingNode.employee.id)
      .subscribe({
        next: () => {
          this.showDeleteModal = false;
          this.deletingNode = null;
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
    if (!this.deletingNode?.employee.id) return;

    this.employeeService
      .deleteEmployee(this.deletingNode.employee.id, true)
      .subscribe({
        next: () => {
          this.showDeleteModal = false;
          this.deletingNode = null;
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
