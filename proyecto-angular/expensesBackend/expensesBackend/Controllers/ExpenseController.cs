using expensesBackend.Service;
using Microsoft.AspNetCore.Mvc;
using expensesBackend.Model;
using expensesBackend.DTOs;
using expensesBackend.Exceptions;

namespace expensesBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ExpenseController : ControllerBase
    {
        private readonly ExpenseService _service;
        public ExpenseController(ExpenseService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            try
            {
                var expenses = _service.GetAll();
                return Ok(expenses);
            }catch(BaseExceptions ex)
            {
                return StatusCode(ex.StatusCode, new { message = ex.Message });
            }catch(Exception ex)
            {
                return StatusCode(500, new { message = "Error interno del servidor" });
            }
            
        }

        [HttpPost]
        public IActionResult CreateExpense([FromBody] Expense expense)
        {
            try
            {
                var createdExpense = _service.CreateExpense(expense);
                return Ok(createdExpense);
            }
            catch (BaseExceptions ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }catch(Exception)
            {
                return StatusCode(500, new { message = "Error interno del servidor" });
            }
        }

        [HttpPut("{id}")] 
        public IActionResult UpdateExpense(int id, [FromBody] UpdateExpenseDto data)
        {
            try
            {
                var updatedExpense = _service.UpdateExpense(id, data);
                return Ok(updatedExpense);
            }
            catch (BaseExceptions ex) { 
                return StatusCode(ex.StatusCode, new {message = ex.Message});
            }catch(Exception)
            {
                return StatusCode(500, new { message = "Error interno del servidor" });
            }
            
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteExpense(int id)
        {
            try
            {
                var removedExpense = _service.DeleteExpense(id);
                return Ok(new
                {
                    message = "Elemento eliminado",
                    content = removedExpense
                });
            }
            catch (BaseExceptions ex) {
                return StatusCode(ex.StatusCode, new { message = ex.Message });
            }
            catch (Exception)
            {
                return StatusCode(500, new { message = "Error interno del servidor" });
            }
            
            
        }
    }
}
