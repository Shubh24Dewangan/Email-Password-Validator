const emailRegex = /^(?!.*\.\.)[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

const email = document.querySelector("#email");
const passwd = document.querySelector("#password");
const emailWarning = document.querySelector('#Warning-e');
const passwdWarning = document.querySelector('#Warning-p');
const msg = document.querySelector('.msg');
const form = document.querySelector("#form");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  if (!emailRegex.test(email.value)) {
    emailWarning.style.display = "initial";
    email.style.border = "1px solid red";
    msg.style.display = 'none';
  } else {
    email.style.border = "1px solid lightgreen";
    emailWarning.style.display = "none";
    msg.style.display = 'initial';
  }

  if (!passwordRegex.test(passwd.value)) {
    passwdWarning.style.display = "initial";
    passwd.style.border = "1px solid red";
    msg.style.display = 'none';
  } else {
    passwd.style.border = "1px solid lightgreen";
    passwdWarning.style.display = "none";
    msg.style.display = 'initial';
  }
});
