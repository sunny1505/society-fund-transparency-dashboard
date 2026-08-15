import jsPDF from "jspdf";

export const generateAuditPDF = ({
  title = "Audit Financial Statement",
  period = "",
  totalIncome = 0,
  totalExpenses = 0,
  balance = 0,
  transactions = [],
}) => {
  const doc = new jsPDF();

  const formatCurrency = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString(
      "en-IN"
    )}`;

  // Header
  doc.setFontSize(20);
  doc.text(title, 20, 20);

  doc.setFontSize(11);
  doc.text(
    `Audit Period: ${period}`,
    20,
    30
  );

  doc.text(
    `Generated: ${new Date().toLocaleDateString(
      "en-IN"
    )}`,
    20,
    38
  );

  // Summary
  doc.setFontSize(14);
  doc.text("Financial Summary", 20, 52);

  doc.setFontSize(11);

  doc.text(
    `Total Income: ${formatCurrency(
      totalIncome
    )}`,
    20,
    62
  );

  doc.text(
    `Total Expenses: ${formatCurrency(
      totalExpenses
    )}`,
    20,
    70
  );

  doc.text(
    `Closing Balance: ${formatCurrency(
      balance
    )}`,
    20,
    78
  );

  // Transactions
  doc.setFontSize(14);
  doc.text(
    "Transaction History",
    20,
    94
  );

  let y = 105;

  doc.setFontSize(9);

  transactions
    .slice(0, 25)
    .forEach((item, index) => {
      const line =
        `${index + 1}. ` +
        `${item.date || "-"} | ` +
        `${item.type} | ` +
        `${item.category} | ` +
        `${item.title} | ` +
        `${formatCurrency(item.amount)}`;

      doc.text(line, 20, y);

      y += 7;

      if (y > 275) {
        doc.addPage();
        y = 20;
      }
    });

  doc.setFontSize(10);

  doc.text(
    "Prepared for audit and financial review.",
    20,
    285
  );

  doc.save(
    `audit-report-${period}.pdf`
  );
};