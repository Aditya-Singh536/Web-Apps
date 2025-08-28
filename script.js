function validateForm() {
  let username = document.getElementById("usr_name").value;
  let password = document.getElementById("usr_pass").value;
  if (username === "" || password === "") {
    alert("Please fill Both the boxes!!");
  }
  else {
      alert("Loged in Successfully!!")
  }
}