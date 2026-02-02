function getdata() {
  let name = document.Registration.name.value;
  let mail = document.Registration.mail.value;
  let password = document.Registration.password.value;
  let confirmpassword = document.Registration.confirmpassword.value;
  let city = document.Registration.city.value;
  let postalcode = document.Registration.postalcode.value;

  // ✅ Password check
  if (password === confirmpassword) {
    alert("Password is correct");
  } else {
    alert("Please check the password");
    return; // Stop function if passwords don't match
  }

  // ✅ Combine details
  let result =
    "Entered Details:\n" +
    "Name: " + name + "\n" +
    "Mail: " + mail + "\n" +
    "Password: " + password + "\n" +
    "Confirm Password: " + confirmpassword + "\n" +
    "City: " + city + "\n" +
    "Postal Code: " + postalcode;

  alert(result);
}
