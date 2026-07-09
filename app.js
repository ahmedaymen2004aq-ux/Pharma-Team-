// أول ما الصفحة تفتح.. بنقول للمتصفح هات الحجوزات من قاعدة البيانات واعرضها
document.addEventListener('DOMContentLoaded', loadBookingsFromDB);

document.querySelector('button').addEventListener('click', function(e) {
    e.preventDefault(); 

    let textInputs = document.querySelectorAll('input');
    let patientName = textInputs[0].value;
    let bookingDate = textInputs[1].value;
    let clinicName = document.querySelector('select').value;

    if(patientName === "" || bookingDate === "" || clinicName === "اختر العيادة...") {
        alert("يا غالي املأ البيانات كلها الأول وماتسيبش حاجة فاضية!");
        return;
    }

    // تجهيز البيانات لإرسالها للباك إند
    let formData = new FormData();
    formData.append('patient_name', patientName);
    formData.append('clinic_name', clinicName);
    formData.append('booking_date', bookingDate);

    // إرسال البيانات لملف PHP لحفظها في قاعدة البيانات
    fetch('add_booking.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if(data.success) {
            let newBooking = {
                name: patientName,
                clinic: clinicName,
                date: bookingDate
            };

            // إضافة الصف الجديد في الجدول مباشرة بدون ريفريش
            addBookingToTable(newBooking);

            alert(`🎉 تم الحجز بنجاح وحفظه في قاعدة البيانات! \n المريض: ${patientName}`);
            
            // تنظيف الخانات
            textInputs[0].value = "";
            textInputs[1].value = "";
            document.querySelector('select').selectedIndex = 0;
        } else {
            alert("حدث خطأ أثناء حفظ الحجز: " + data.error);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("مشكلة في الاتصال بالسيرفر!");
    });
});

// دالة لقراءة البيانات من قاعدة البيانات وعرضها أول ما الصفحة تفتح
function loadBookingsFromDB() {
    fetch('get_bookings.php')
        .then(response => response.json())
        .then(bookings => {
            const tableBody = document.getElementById('bookings-table-body');
            if(tableBody) tableBody.innerHTML = ''; // مسح أي بيانات قديمة ثابته

            bookings.forEach(function(booking) {
                let mappedBooking = {
                    name: booking.patient_name,
                    clinic: booking.clinic_name,
                    date: booking.booking_date
                };
                addBookingToTable(mappedBooking);
            });
        })
        .catch(error => console.error('خطأ في جلب الحجوزات:', error));
}

// دالة مسؤولة عن بناء صف جديد جوة جدول الـ HTML
function addBookingToTable(booking) {
    const tableBody = document.getElementById('bookings-table-body');
    
    if(tableBody) {
        const row = document.createElement('tr');
        row.className = "border-b border-white/5 hover:bg-white/5 transition-colors";
        
        row.innerHTML = `
            <td class="p-3 text-sm">${booking.name}</td>
            <td class="p-3 text-sm text-cyan-400">${booking.clinic}</td>
            <td class="p-3 text-sm text-gray-400">${booking.date}</td>
            <td class="p-3 text-sm"><span class="bg-cyan-500/10 text-cyan-400 text-xs px-2 py-1 rounded">مؤكد</span></td>
        `;
        
        tableBody.appendChild(row);
    }
}

// دالة إظهار وإخفاء تفاصيل الدليل الطبي للأدوية
function toggleMedDetails(id) {
  const details = document.getElementById(id);
  if(details.classList.contains('hidden')) {
    details.classList.remove('hidden');
  } else {
    details.classList.add('hidden');
  }
}
