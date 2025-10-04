// Ejercicio 2: Motor de Recomendación de Productos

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