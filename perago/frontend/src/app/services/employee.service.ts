import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface Employee {
  id?: number;
  name: string;
  description?: string;
  position?: string;
  parentId?: number;
}

@Injectable({
  providedIn: "root",
})
export class EmployeeService {
  private apiUrl = "/api/employees";

  constructor(private http: HttpClient) {}

  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  createEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  updateEmployee(id: number, employee: Employee): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, employee);
  }

  deleteEmployee(
    id: number,
    deleteChildren: boolean = false,
  ): Observable<void> {
    const url = deleteChildren
      ? `${this.apiUrl}/${id}?deleteChildren=true`
      : `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }
}
