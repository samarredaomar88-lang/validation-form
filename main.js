let form = document.getElementById("contactform");
let firstName = document.getElementById("firstname");
let lastName = document.getElementById("lastname");
let fullName = document.getElementById("fullName");
let Email = document.getElementById("Email");
let Password = document.getElementById("password");
let confirmPass = document.getElementById("confirm");
let Phone = document.getElementById("phone");
let Days = document.getElementById('day');
let Months = document.getElementById('month');
let Years = document.getElementById('year');
var birthdate = [Days.value , Months.value , Years.value];


//---- show Error function ---//
function showError(input, message){
    const formControl = input.parentElement;
    formControl.className = "form-control error";
    const span = formControl.querySelector('span');
    span.innerText = message ;
}
//----- success ------//
function success(input){
    let formControl =input.parentElement;
    formControl.className="form-control";
}

form.addEventListener("submit",function(e){
    e.preventDefault();

   // -------first name--------------//
    if(firstName.value.trim()===""){
        showError(firstName,"FirstName is required");
    }else if(firstName.value.trim().length <3){
        showError(firstName,"firstname must be more than 2 characters");
    }else if(/\d/.test(firstName.value)){
        showError(firstName,"name mustnot contain nuumbers");
    }else{
        success(firstName);
    }
    

    //--------last name-----//
    if(lastName.value.trim()===""){
        showError(lastName,"lastName is required");
    }else if(lastName.value.trim().length <3){
        showError(lastName,"firstname must be more than 2 characters");
    }else if(/\d/.test(lastName.value)){
        showError(lastName,"name mustnot contain nuumbers");
    }else{
        success(lastName);
    }

     //---------fullname--------//
    if(fullName.value.trim()===""){
        showError(fullName,"fullname is required");
    }else if(fullName.value.split(" ").length < 2){
        showError(fullName,"you entered wrong name ");
    }else if(fullName.value.trim() !== (firstName.value.trim() +" " + lastName.value.trim())){
        showError(fullName,"fullname must contain same firstname and lastname");
    }
    else{
        success(fullName);
    }

    //------------email---------------//
    if(Email.value.trim()===""){
       showError(Email,"Email is required");
    }else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email.value)){
        showError(Email,"email must have characters,numbers,special characters :example ==> dddd@ggg.ddd");
    }else{
        success(Email);
    }

    //----------------password----------//
    if(Password.value.trim()===""){
        showError(Password,"Password is required");
    }else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(Password.value)){
        showError(Password,"Password must be at least 8 characters, include 1 uppercase letter, 1 number, and 1 special character");
    }else{
        success(Password);
    }
    //------------confirmation--------------//
    if(confirmPass.value.trim()===""){
        showError(confirmPass,"confirm password is required");
    }else if(confirmPass.value.trim() !== Password.value.trim()){
        showError(confirmPass,"password and confirm password not equal");
    }else{
        success(confirmPass);
    }

    //--------------phone--------------//
    if(Phone.value.trim()===""){
        showError(phone,"phone is required");
    }else if(Phone.value.trim().length < 11){
        showError(Phone,"phone number must be 11 number");
    }else{
        success(Phone);
    }

})

//-----------------------------------------------------------year-select----------------------------------------------------------------------//
for(let i=2025; i>=1960 ; i--)
{
   let select = document.getElementById('year');
   let option = document.createElement('Option');
   option.value = i;
   option.textContent = i;
   select.appendChild(option);

}
//-----------------------------------------------------------------month-select------------------------------------------------------------//
let months = [ ,'January', 'February' ,'March', 'April' , 'May' , 'June' , 'July' , 'August' ,'September' ,'Octoper', 'Nouvember', 'December']
for( var i=1 ; i<=12 ; i++)
{
    var select = document.getElementById('month')
    var option = document.createElement('option');
    option.value = months[i] + '       ' + i ;
    option.textContent = months[i] + '       ' + i  ;
    select.appendChild(option);
}
//-------------------------------------------------------------------day-select------------------------------------------------------------//
let daysofmonth = [1,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,29,30,31]
 
let days = [ ,'saturday' , 'sunday' , 'monday' , 'tuesday' , 'wednesday' , 'thursday' , 'friday' ];


  for( i=1 ; i<=31 ; i++)
  {
   var select = document.getElementById('day');
   var option = document.createElement('option');
   option.value = daysofmonth[i] ;
   option.textContent = daysofmonth[i] ;
   select.appendChild(option); 
  }

  //------------------------birthdate-------------------------//

  function validateBirthDate() {
  let span = document.getElementById('selectspan');
  let year = document.getElementById('year').value;
  let month = document.getElementById('month').value;
  let day = document.getElementById('day').value;

  if (!year || !month || !day) {
    span.textContent = "Birthdate is required";
    span.style.color = "red";
    return false;
  }else{
    return true;
  }}