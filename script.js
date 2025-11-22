document.querySelector("#regForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.querySelector("#email").value.trim();
    let password = document.querySelector("#password").value.trim();
    let phone = document.querySelector("#phone").value.trim();
    let result = document.querySelector("#result");

   
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/;
    let phonePattern = /^(050|051|055|070|077|099|010|060)\d{7}$/;

    if (!emailPattern.test(email)) {
        result.textContent = "Email düzgün deyil!";
        result.style.color = "red";
        return;
    }

    if (!passwordPattern.test(password)) {
        result.textContent = "Parol zəifdir! (min 8 simvol, hərf və rəqəm olmalıdır)";
        result.style.color = "red";
        return;
    }

    if (!phonePattern.test(phone)) {
        result.textContent = "Mobil nömrə düzgün deyil! (məs: 0501234567)";
        result.style.color = "red";
        return;
    }

    result.textContent = "Qeydiyyat uğurla tamamlandı!";
    result.style.color = "green";
});
