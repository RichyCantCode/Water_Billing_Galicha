// Global Counter Variable
let transactionCount = 0;
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbw_rVYY-RyRdjdOrfnF9fk8UsZl85kMkmdqc79VFBB4KAQyKlvjM8ezRVduuGV8m6Bz/exec"; 

function processBilling() {
    // 1. Input Elements Retrieval
    const nameInput = document.getElementById("customerName").value.trim();
    const consumptionInput = document.getElementById("consumption").value;
    const customerType = document.getElementById("customerType").value;

    // 2. Input Validation Control Structure
    if (nameInput === "") {
        alert("Please enter a valid Customer Name.");
        return;
    }
    if (consumptionInput === "" || isNaN(consumptionInput) || parseFloat(consumptionInput) < 0) {
        alert("Please enter a valid, non-negative water consumption value.");
        return;
    }

    const consumption = parseFloat(consumptionInput);

    // 3. Rate Calculation Logic
    let grossAmount = 0;
    if (consumption <= 20) {
        grossAmount = consumption * 25.00;
    } else if (consumption <= 40) {
        grossAmount = consumption * 35.00;
    } else if (consumption <= 60) {
        grossAmount = consumption * 45.00;
    } else {
        grossAmount = consumption * 60.00;
    }

    // 4. Discount Application
    let discountRate = 0;
    if (customerType === "Senior Citizen") {
        discountRate = 0.25;
    } else if (customerType === "Solo Parent") {
        discountRate = 0.15;
    } else {
        discountRate = 0.00;
    }

    const discountAmount = grossAmount * discountRate;
    const totalAmount = grossAmount - discountAmount;
    const timestamp = new Date().toLocaleString();

    // 5. Update UI & Increment Count
    transactionCount++;
    document.getElementById("transactionCount").innerText = transactionCount;

    document.getElementById("stmtDate").innerText = timestamp;
    document.getElementById("stmtName").innerText = nameInput;
    document.getElementById("stmtType").innerText = customerType;
    document.getElementById("stmtConsumption").innerText = consumption.toFixed(2);
    document.getElementById("stmtGross").innerText = grossAmount.toFixed(2);
    document.getElementById("stmtDiscount").innerText = discountAmount.toFixed(2);
    document.getElementById("stmtTotal").innerText = totalAmount.toFixed(2);

    // Show the billing card
    document.getElementById("billingStatement").style.display = "block";
    document.getElementById("syncStatus").innerText = "Saving transaction to cloud...";
    document.getElementById("syncStatus").style.color = "#757575";

    // 6. Submit Data to Google Sheets
    const payload = {
        timestamp: timestamp,
        name: nameInput,
        consumption: consumption,
        type: customerType,
        gross: grossAmount.toFixed(2),
        discount: discountAmount.toFixed(2),
        total: totalAmount.toFixed(2)
    };

    fetch(WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(() => {
        document.getElementById("syncStatus").innerText = "✔ Transaction saved successfully!";
        document.getElementById("syncStatus").style.color = "#2e7d32";
    })
    .catch(error => {
        console.error("Error:", error);
        document.getElementById("syncStatus").innerText = "❌ Failed to save transaction online.";
        document.getElementById("syncStatus").style.color = "#c62828";
    });
}

// Function to clear inputs for the next entry without losing transaction count
function clearForm() {
    document.getElementById("customerName").value = "";
    document.getElementById("consumption").value = "";
    document.getElementById("customerType").selectedIndex = 0;
    document.getElementById("billingStatement").style.display = "none";
}