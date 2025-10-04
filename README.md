<<<<<<< HEAD
# Tarea #1 - Lógica Matemática y Proposicional
**Universidad Galileo**  
**Web Apps, Sección T**  
**Grace Calderón**

## Primera Sección

### Ejercicio 1: Conversión de Decimal a Binario
![Procedimiento](./Images/Binarios1.jpeg)
![Procedimiento](./Images/Binarios2.jpeg)
![Procedimiento](./Images/Tablas1.jpeg)
![Procedimiento](./Images/Tablas2.jpeg)
![Procedimiento](./Images/Tablas3.jpeg)

---

## 🔹 Segunda Sección – Node.js

### Ejercicio 1: Evaluación de Riesgo

```js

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

```


### Ejercicio 2: Motor de Recomendación de Producto

```js

function recommendProduct(age, isMember, purchaseHistory) {
    // Calcular total de productos comprados
    const totalPurchases = purchaseHistory.tech + purchaseHistory.fashion + purchaseHistory.other;
    
    // Condiciones para producto de alta tecnología
    const highTechCondition1 = isMember && purchaseHistory.tech >= 5;
    const highTechCondition2 = (age >= 18 && age <= 30) && purchaseHistory.fashion >= 2;
    
    // Condiciones para producto de moda
    const fashionCondition1 = !isMember && totalPurchases >= 3;
    const fashionCondition2 = (age >= 25 && age <= 40);
    
    // Lógica de recomendación
    if (highTechCondition1 || highTechCondition2) {
        return "High-Tech Product";
    } else if (fashionCondition1 || fashionCondition2) {
        return "Fashion Product";
    } else {
        return "Generic Product";
    }
}

// Ejemplos de prueba
console.log("=== PRUEBAS EJERCICIO 2 ===");
console.log("Caso 1 (22, true, {tech:6, fashion:1, other:2}):", 
    recommendProduct(22, true, {tech:6, fashion:1, other:2})); 

console.log("Caso 2 (25, false, {tech:1, fashion:3, other:1}):", 
    recommendProduct(25, false, {tech:1, fashion:3, other:1}));

console.log("Caso 5 (17, false, {tech:0, fashion:0, other:1}):", 
    recommendProduct(17, false, {tech:0, fashion:0, other:1}));

```
