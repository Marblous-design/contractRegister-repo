// A Contract Register
// An array of companies
const companies = [
    { name: 'ASHCAL INVESTMENT', contractDetails: { contractDescription: 'Construction of 14Kilometre road and storm drain at Ward K', contractAmount: 25000000}, contractPayments: { cert1: 5000000, cert2: 7000000, cert3: 9000000}},
    { name: 'DEGROUPT LIMITED', contractDetails: { contractDescription: 'Construction of 20Kilometre road with gutters at Sagnarigu-Kpene', contractAmount: 70000000}, contractPayments: { cert1: 15000000, cert2: 17000000, cert3: 19000000}},
    { name: 'AL-SOFWAN ELECTRICAL COMPANY', contractDetails: { contractDescription: 'Installation of transformers and connecting two rural communities onto the national grid', contractAmount: 80000000}, contractPayments: { cert1: 15000000, cert2: 17000000, cert3: 19000000, cert4: 20000000}},
    // You may include more companies in similar objects 
];

// calculate total paid + percentage
function getPaymentStats (company) {
    let totalPaid = 0;
    let contractSum = company.contractDetails.contractAmount;

    for ( let installment in company.contractPayments) {
        totalPaid += company.contractPayments[installment];
    }
    let percent = (totalPaid / contractSum) * 100;
    return {totalPaid, percent};
}

// Generate a Contract Register
function generateContractRegister (companies) {
    let html = "<div = companies><h1>CONTRACT REGISTER</h1>"

        for ( let i = 0; i < companies.length; i ++) {
            let company = companies[i];
            let stats = getPaymentStats (company);
            let status = stats.percent >= 100 ? "COMPLETEE" : "ONGOING";

            html += `
                <div class = contract-register>
                    <h2>${company.name}</h2>
                    <p>Contract Description: ${company.contractDetails.contractDescription}</p>
                    <p>Contract Sum: GHS${company.contractDetails.contractAmount.toLocaleString()}</p>
                    <p>Total Amount Paid: GHS${stats.totalPaid.toLocaleString()}</p>
                    <p>Percentage Paid: ${stats.percent.toFixed(2)}%</p>
                    <p>Status: ${status}</p>
                </div>`
        }
    html += "</div>"
    return html;
}
document.getElementById('content').innerHTML = generateContractRegister (companies);