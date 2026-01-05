// Array of jobs (data)
const jobs = [
    {
        field: "تنظيف",
        description: "تنظيف مدارس ومراكز إيواء",
        status: "متاح"
    },
    {
        field: "بناء",
        description: "مساعدة في إعادة ترميم منازل",
        status: "مكتمل"
    },
    {
        field: "زراعة",
        description: "زراعة أراضي ومشاتل",
        status: "متاح"
    },
    {
        field: "نقل",
        description: "نقل مواد ومساعدات",
        status: "متاح"
    }
];

// Select table body
const table = document.getElementById("jobsTable");

// Loop to display jobs
jobs.forEach(job => {
    let row = document.createElement("tr");

    // Condition for status color
    let statusClass = job.status === "متاح" ? "text-success" : "text-danger";

    row.innerHTML = `
        <td>${job.field}</td>
        <td>${job.description}</td>
        <td class="${statusClass}">${job.status}</td>
    `;

    table.appendChild(row);
});

// jQuery animation
$(document).ready(function () {
    $("table").hide().fadeIn(1500);
});
// Search filter
document.getElementById("searchInput").addEventListener("keyup", function () {
    let value = this.value.toLowerCase();
    let rows = table.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {
        let field = rows[i].getElementsByTagName("td")[0];
        if (field) {
            let text = field.textContent.toLowerCase();
            rows[i].style.display = text.includes(value) ? "" : "none";
        }
    }
});
// كود إظهار رسالة النجاح عند التسجيل
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault(); // منع الصفحة من إعادة التحميل
    
    // إظهار الرسالة
    alert('تم تسجيل طلبك بنجاح! سنتواصل معك قريباً.');
    
    // مسح البيانات من الخانات
    this.reset();
});