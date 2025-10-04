// Ejercicio 1: Sistema de Evaluación de Riesgo

// Lógica para evaluar el riesgo crediticio (usamos condicionales if, else if y else para evaluar las reglas dadas.)
function evaluateRisk(income, hasLoans, latePayments, isStudent) {
    if ((income < 20000 && latePayments > 3) || (hasLoans && isStudent)) {
        return "High";
    } else if ((income >= 20000 && income <= 50000 && latePayments <= 2) || 
               (hasLoans && !isStudent)) {
        return "Moderate";
    } else {
        return "Low";
    }
}

// Ejemplos de prueba
console.log("Caso 1 (15000, true, 4, true):", evaluateRisk(15000, true, 4, true));    
console.log("Caso 2 (30000, false, 1, false):", evaluateRisk(30000, false, 1, false)); 
console.log("Caso 3 (60000, true, 0, false):", evaluateRisk(60000, true, 0, false));