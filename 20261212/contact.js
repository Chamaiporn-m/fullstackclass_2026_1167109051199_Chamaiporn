
function checkForm() {

    // 1. อ่านค่าจากช่องกรอก
    var fullname = document.getElementById("fullname").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var age = document.getElementById("age").value;
    var message = document.getElementById("message").value;

    // 2. ล้างข้อความ Error เก่า
    document.getElementById("err-fullname").innerHTML = "";
    document.getElementById("err-email").innerHTML = "";
    document.getElementById("err-phone").innerHTML = "";
    document.getElementById("err-age").innerHTML = "";
    document.getElementById("err-message").innerHTML = "";

    // 3. ตรวจสอบข้อมูล
    var ok = true;

    // ตรวจชื่อ
    if (fullname.trim() == "") {
        document.getElementById("err-fullname").innerHTML =
            "กรุณากรอกชื่อ-นามสกุล";
        ok = false;
    }

    // ตรวจอีเมล
    if (email.trim() == "") {
        document.getElementById("err-email").innerHTML =
            "กรุณากรอกอีเมล";
        ok = false;
    } else if (email.indexOf("@") == -1) {
        document.getElementById("err-email").innerHTML =
            "อีเมลต้องมีเครื่องหมาย @";
        ok = false;
    }

    // ตรวจเบอร์โทรศัพท์
    if (phone.trim() == "") {
        document.getElementById("err-phone").innerHTML =
            "กรุณากรอกเบอร์โทรศัพท์";
        ok = false;
    } else if (!/^[0-9]{9,10}$/.test(phone)) {
        document.getElementById("err-phone").innerHTML =
            "กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก";
        ok = false;
    }

    // ตรวจอายุ
    if (age == "") {
        document.getElementById("err-age").innerHTML =
            "กรุณากรอกอายุ";
        ok = false;
    } else if (Number(age) < 15) {
        document.getElementById("err-age").innerHTML =
            "อายุต้องไม่ต่ำกว่า 15 ปี";
        ok = false;
    }

    // ตรวจข้อความ
    if (message.trim() == "") {
        document.getElementById("err-message").innerHTML =
            "กรุณากรอกข้อความ";
        ok = false;
    } else if (message.trim().length < 10) {
        document.getElementById("err-message").innerHTML =
            "ข้อความต้องมีอย่างน้อย 10 ตัวอักษร";
        ok = false;
    }

    // 4. ถ้าข้อมูลถูกต้องทั้งหมด
    if (ok == true) {
        alert("ส่งข้อความเสร็จสิ้น ขอบคุณคุณ " + fullname);
        document.getElementById("contactForm").reset();
    }
}
