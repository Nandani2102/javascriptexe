async function Invoice() {
    const { jsPDF } = window.jspdf;  // load jspdf from CDN

    let seller = document.getElementById("v1").value; 
    let mobile = document.getElementById("v2").value ;
    let address = document.getElementById("v3").value ;
    let type = document.getElementById("v4").value ;
    let product = document.getElementById("v5").value;
    let quantity = document.getElementById("v6").value;
    let price = document.getElementById("v7").value;
    let sgst= document.getElementById("v8").value;
    let cgst = document.getElementById("v9").value;

    // Calculations
    let total = quantity * price;
    let sgstAmount = (total * sgst) / 100;
    let cgstAmount = (total * cgst) / 100;
    let grandTotal = total + sgstAmount + cgstAmount;

    // Create PDF
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Invoice", 90, 20);

    doc.setFontSize(12);
    doc.text(`Seller Name: ${seller}`, 20, 40);
    doc.text(`Mobile: ${mobile}`, 20, 50);
    doc.text(`Address: ${address}`, 20, 60);

    doc.text(`Product: ${product}`, 20, 80);
    doc.text(`Type: ${type}`, 20, 90);
    doc.text(`Quantity: ${quantity}`, 20, 100);
    doc.text(`Unit Price: ₹${price}`, 20, 110);

    doc.text(`SGST (${sgst}%): ₹${sgstAmount.toFixed(2)}`, 20, 130);
    doc.text(`CGST (${cgst}%): ₹${cgstAmount.toFixed(2)}`, 20, 140);
    doc.text(`Total: ₹${total.toFixed(2)}`, 20, 150);

    doc.setFontSize(14);
    doc.text(`Grand Total: ₹${grandTotal.toFixed(2)}`, 20, 170);

    // Save PDF
    doc.save("Invoice.pdf");
}
