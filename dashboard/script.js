
const meterForm = document.getElementById("meterForm");
const invalidCount = document.getElementById("invalidCount");
const historyTable = document.getElementById("historyTable");
const meterIdInput = document.getElementById("meterId");
const kwhInput = document.getElementById("kwh");
const resultBox = document.getElementById("result");

const totalCount = document.getElementById("totalCount");
const validCount = document.getElementById("validCount");

let total = 0;
let valid = 0;
let invalid = 0;

// Demo validation limit (adjust to match Python project's rule)
const MAX_KWH = 1000;

meterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const meterId = meterIdInput.value.trim();
    const rawKwh = kwhInput.value.trim();
    const kwh = Number(rawKwh);

    let isValid = true;
    let message = "";

    // Check meter ID
    if (meterId === "") {
        isValid = false;
        message = "MISSING_METER_ID";
    }

    // Check missing reading
    else if (rawKwh === "") {
        isValid = false;
        message = "MISSING_VALUE";
    }

    // Check numeric format
    else if (!Number.isFinite(kwh)) {
        isValid = false;
        message = "INVALID_FORMAT";
    }

    // Check negative reading
    else if (kwh < 0) {
        isValid = false;
        message = "NEGATIVE_READING";
    }

    // Check reading range
    else if (kwh > MAX_KWH) {
        isValid = false;
        message = "KWH_OUT_OF_RANGE";
    }

    // Valid reading
    else {
        message = "Reading accepted successfully.";
    }

    // Update totals
    total++;

    if (isValid) {
        valid++;
    } else {
        invalid++;
    }

    totalCount.textContent = total;
    validCount.textContent = valid;
    invalidCount.textContent = invalid;

    // Add reading to history table
const row = historyTable.insertRow(0);

const time = new Date().toLocaleTimeString();

row.insertCell(0).textContent = meterId || "N/A";
row.insertCell(1).textContent = rawKwh || "N/A";
row.insertCell(2).textContent = isValid ? "VALID" : "INVALID";
row.insertCell(3).textContent = isValid ? "Accepted" : message;
row.insertCell(4).textContent = time;

row.cells[2].className = isValid
    ? "status-valid"
    : "status-invalid";

    // Display result
    resultBox.style.display = "block";
    resultBox.textContent = isValid
        ? `✓ Valid Reading — Meter ${meterId}: ${kwh} KWH`
        : `✗ Invalid Reading — ${message}`;

    resultBox.style.backgroundColor = isValid ? "#E5F2E7" : "#F8E4DF";
    resultBox.style.color = isValid ? "#356B45" : "#9B3D30";

    // Clear inputs
    meterIdInput.value = "";
    kwhInput.value = "";
});
