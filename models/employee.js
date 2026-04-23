const db = require('../db');

class Employee {
  // Get all employees
  static getAll(callback) {
    db.query('SELECT * FROM employees', callback);
  }

  // Get employee by ID
  static getById(id, callback) {
    db.query('SELECT * FROM employees WHERE id = ?', [id], callback);
  }

  // Create new employee
  static create(employee, callback) {
    const { name, email, position } = employee;
    db.query('INSERT INTO employees (name, email, position) VALUES (?, ?, ?)', 
             [name, email, position], callback);
  }

  // Update employee
  static update(id, employee, callback) {
    const { name, email, position } = employee;
    db.query('UPDATE employees SET name = ?, email = ?, position = ? WHERE id = ?', 
             [name, email, position, id], callback);
  }

  // Delete employee
  static delete(id, callback) {
    db.query('DELETE FROM employees WHERE id = ?', [id], callback);
  }
}

module.exports = Employee;