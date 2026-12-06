package expense_tracker.controller;
import org.springframework.web.bind.annotation.RestController;
import expense_tracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import expense_tracker.entity.Expense;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
@CrossOrigin(origins = "http://localhost:3000")
@RestController



public class ExpenseController {
    @Autowired
private ExpenseRepository expenseRepository;
@PostMapping("/api/expenses")
public Expense addExpense(@RequestBody Expense expense) {
    return expenseRepository.save(expense);
}
@GetMapping("/api/expenses")
public List<Expense> getAllExpenses() {
    return expenseRepository.findAll();
}
@PutMapping("/api/expenses/{id}")
public Expense updateExpense(@PathVariable Long id, @RequestBody Expense expense) {

    Expense existingExpense = expenseRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Expense not found"));

    existingExpense.setTitle(expense.getTitle());
    existingExpense.setAmount(expense.getAmount());
    existingExpense.setCategory(expense.getCategory());
    existingExpense.setDate(expense.getDate());
    existingExpense.setDescription(expense.getDescription());

    return expenseRepository.save(existingExpense);
}
@DeleteMapping("/api/expenses/{id}")
public String deleteExpense(@PathVariable Long id) {
    expenseRepository.deleteById(id);
    return "Expense deleted successfully";
}

}