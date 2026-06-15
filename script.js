let count = 1;

addRow();

function addRow(){

let row = `
<tr>

<td>${count++}</td>

<td><input type="text"></td>

<td><input type="text"></td>

<td><input type="number" class="qty" value="1"></td>

<td><input type="number" class="price" value="0"></td>

<td class="amount">0</td>

<td>
<button onclick="this.parentElement.parentElement.remove();calculateTotal();">
X
</button>
</td>

</tr>
`;

document.getElementById("tableBody")
.insertAdjacentHTML("beforeend",row);
}

function calculateTotal(){

let subtotal=0;

document.querySelectorAll("#tableBody tr")
.forEach(row=>{

let qty=row.querySelector(".qty").value||0;

let price=row.querySelector(".price").value||0;

let amount=qty*price;

row.querySelector(".amount").innerText=amount.toFixed(2);

subtotal+=amount;

});

let gst=document.getElementById("gst").value||0;

let gstAmount=(subtotal*gst)/100;

let grandTotal=subtotal+gstAmount;

document.getElementById("subtotal").innerText=subtotal.toFixed(2);

document.getElementById("gstAmount").innerText=gstAmount.toFixed(2);

document.getElementById("grandTotal").innerText=grandTotal.toFixed(2);
}