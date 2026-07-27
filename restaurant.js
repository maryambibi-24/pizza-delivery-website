
function validateField(id)
{
const input=document.getElementById(id);
if(input.value.trim()===""){
    input.classList.add("is-invalid");
    return false;
}
else{
    input.classList.remove("is-invalid");
    return true;
}
}
const placeOrderbtn=document.getElementById("placeOrderbtn");


placeOrderbtn.addEventListener("click",function(){
    
const isnameValid=validateField("customername");
const isphoneValid=validateField("phone");
const isaddressValid=validateField("address");
const ispizzaValid=validatepizza();
const isquantityValid=validatequantity();
if(!isnameValid||!isphoneValid||!isaddressValid||!ispizzaValid||!isquantityValid){
    return;
}
const customerName = document.getElementById("customername").value;
const phone = document.getElementById("phone").value;
const address = document.getElementById("address").value;
const pizza = document.getElementById("pizza");
const pizzaName=pizza.options[pizza.selectedIndex].text;
const price=Number(pizza.value);

const quantity = Number(document.getElementById("quantity").value);
const totalPrice=price*quantity;
const details=`
<b>Customer Nmae: </b>${customerName}<br>
<b>Phone: </b>${phone}<br>
<b>Address: </b>${address}<br>
<b>Pizza: </b>${pizzaName}<br>
<b>Quantity: </b>${quantity}<br>
<b>Total Bill: </b>PKR${totalPrice}<br>`;
document.getElementById("orderdetails").innerHTML=details;
const orderModal = bootstrap.Modal.getInstance(document.getElementById("ordermodal"));
orderModal.hide();
const successmodal=
new bootstrap.Modal(document.getElementById("successmodal"));
successmodal.show();

});
function validatepizza()
{
const pizza=document.getElementById("pizza");
if(pizza.value==="")
{
    pizza.classList.add("is-invalid");
    return false; 
}
    else{
        pizza.classList.remove("is-invalid");
    return true;
    }
}
function validatequantity()
{
const quantity=document.getElementById("quantity");
if(Number(quantity.value)<1)
{
    quantity.classList.add("is-invalid");
    return false; 
}
    else{
        quantity.classList.remove("is-invalid");
    return true;
    }
}
const orderModal=document.getElementById("ordermodal");
const orderForm=document.getElementById("orderform");
orderModal.addEventListener("hidden.bs.modal",function()
{
    orderForm.reset();
    const invalidFields=orderForm.querySelectorAll(".is-invalid");
    invalidFields.forEach(function(field)
{
field.classList.remove("is-invalid")
});
});
