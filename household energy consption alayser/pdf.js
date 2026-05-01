async function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Energy Consumption Report", 20, 20);

  let y = 40;

  appliances.forEach(a => {
    doc.text(`${a.name} - ${a.energy.toFixed(2)} kWh`, 20, y);
    y += 10;
  });

  doc.text("Total Units: " + totalUnits.innerText, 20, y + 10);
  doc.text("Monthly Cost: " + monthlyCost.innerText, 20, y + 20);

  doc.save("Energy_Report.pdf");
}