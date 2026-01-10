function dispMessage(){
   // alert("Hello")
  // a=10
  // b=20
   //c=a+b
   //alert(document.getElementById("txtEmail").value)
   //lblMessage.innerHTML = document.getElementById("txtEmail").value
   //passMessage.innerHTML=document.getElementById("txtpass").value
   let email=document.getElementById("txtEmail").value
   let pass=document.getElementById("txtpass").value
   let name=document.getElementById("txtname").value
   if(email=="Akhila@10"&& pass==1234 && name=="Akhila"){
    nameMessage.innerHTML="WELCOME AKHILA";

   }else{
    nameMessage.innerHTML="Access Denied";
   }
}
function showLoginForm(){
  let str= `
    <h3>Login Form</h3>
    <p><label id="lblMessage"></label></p>
    <p><input type="text" id="txtEmail" placeholder="Email-id"></p>
    <p><label id="passMessage" ></label></p>
    <p><input type="password" id="txtpass" placeholder="password"></p>
    <p><button class="Login-btn" onclick="dispMessage()">Log in</button></p>
    <hr>
    <p><button class="create-account">Create Account</button></p>

`

    root.innerHTML=str
}
function registerForm(){
    let str=
   <H3></H3>
    
}
