function add() {
    var userNameIn1 = document.getElementById('in1').value;
    var gmailIn2 = document.getElementById('in2').value;
    var passwordIn3 = document.getElementById('in3').value;
    var numberIn4 = document.getElementById('in4').value;

    if (passwordIn3.length < 8) {
        document.getElementById('s1').innerHTML = "Le mot de passe doit contenir au moins 8 caractères";
    } else {
        var user = {};
        user.username = userNameIn1;
        user.email = gmailIn2;
        user.password = passwordIn3;
        user.phone = numberIn4;

        console.log(user);
    }
}
