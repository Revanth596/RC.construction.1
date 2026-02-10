const USERS = {
  "Chandrukar Reddy":"Chandrukar@7",
  "Revanth Reddy":"Revanth@10"
};

function togglePassword(){
  const pass = document.getElementById("pass");
  const eyeIcon = document.querySelector(".eye-icon");
  const eyeIconSlash = document.querySelector(".eye-icon-slash");
  
  if(pass.type === "password"){
    pass.type = "text";
    eyeIcon.style.display = "none";
    eyeIconSlash.style.display = "block";
  } else {
    pass.type = "password";
    eyeIcon.style.display = "block";
    eyeIconSlash.style.display = "none";
  }
}

function login(){
  const u = document.getElementById("user").value.trim();
  const p = document.getElementById("pass").value.trim();
  const err = document.getElementById("err");

  if(USERS[u] === p){
    localStorage.setItem("rcLogin","yes");
    // ✅ auto logout after 5 minutes
    localStorage.setItem("rcLoginExpiry", String(Date.now() + 5 * 60 * 1000));
    // redirect to main project index if present
    window.location.href = "../index.html";
  } else {
    err.textContent = "Invalid username or password!";
  }
}

// ✅ If already logged in and not expired, go to main page
(function(){
  try{
    const ok = localStorage.getItem('rcLogin') === 'yes';
    const exp = parseInt(localStorage.getItem('rcLoginExpiry') || '0',10);
    const now = Date.now();
    if (exp && now > exp){
      localStorage.removeItem('rcLogin');
      localStorage.removeItem('rcLoginExpiry');
      return;
    }
    if (ok && !sessionStorage.getItem('rcLoginRedirected')){
      sessionStorage.setItem('rcLoginRedirected', 'true');
      window.location.href = "../index.html";
    }
  }catch(e){}
})();
