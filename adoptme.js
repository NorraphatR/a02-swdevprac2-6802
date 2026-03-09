function validationData(){
    var name = document.getElementById("fullname").value;
    var tel = document.getElementById("phone").value;
    if(name == "" || tel == ""){
        alert("Plase check your name and telephone number.");
        return false;
    }
    
    var num = document.getElementById("pets").value;
    if(num == "" || Number(num) < 0 || Number(num) > 100){
        alert("Please check pet numbers (pet number should be between 0-100).");
        return false;
    }

    var agree = document.getElementById("agreement").checked;
    if(!agree){
        alert("Plase check agreement.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}