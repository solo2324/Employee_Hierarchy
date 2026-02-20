using EmployeeHierarchy.Core.Interfaces;
using EmployeeHierarchy.Core.Models;
using EmployeeHierarchy.Infrastructure.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace EmployeeHierarchy.API.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _employeeRepository;

        public EmployeeService(IEmployeeRepository employeeRepository)
        {
            _employeeRepository = employeeRepository;
        }

        public async Task<Employee> AddEmployeeAsync(Employee employee)
        {
            return await _employeeRepository.AddAsync(employee);
        }


        public async Task<Employee> UpdateEmployeeAsync(int id, Employee employee)
        {
            var existing = await _employeeRepository.GetByIdAsync(id);
            if (existing == null) throw new Exception("Employee not found");
            // Update properties as needed
            existing.Name = employee.Name;
            existing.Description = employee.Description;
            existing.Position = employee.Position;
            existing.ParentId = employee.ParentId;
            return await _employeeRepository.UpdateAsync(existing);
        }

        public async Task<Employee> GetEmployeeByIdAsync(int id)
        {
            return await _employeeRepository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<Employee>> GetAllEmployeesAsync()
        {
            return await _employeeRepository.GetAllAsync();
        }

        public async Task DeleteEmployeeAsync(int id, bool deleteChildren = false)
        {
            var employee = await _employeeRepository.GetByIdAsync(id);
            if (employee == null)
            {
                throw new Exception("Employee not found");
            }

            // Check if employee is the CEO (no parent)
            if (employee.ParentId == null)
            {
                throw new InvalidOperationException("Cannot delete the CEO. The top-level employee cannot be removed from the organization.");
            }

            // Get all subordinates (children)
            var allEmployees = await _employeeRepository.GetAllAsync();
            var subordinates = allEmployees.Where(e => e.ParentId == id).ToList();

            if (subordinates.Any() && !deleteChildren)
            {
                throw new InvalidOperationException("This employee has subordinates. Please confirm if you want to delete them as well.");
            }

            // Delete all subordinates first (recursive)
            foreach (var subordinate in subordinates)
            {
                await DeleteEmployeeAsync(subordinate.Id, true);
            }

            // Finally delete the employee
            await _employeeRepository.DeleteAsync(id);
        }

    }
}