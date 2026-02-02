function demo(val)
{
	document.getElementById("display").value+=val;
}
function solve()
{
	document.getElementById("display").value=eval(document.getElementById("display").value);
}
function del()
{
	document.getElementById("display").value=document.getElementById("display").value.slice(0,-1);
}
function cleardisplay()
{
	document.getElementById("display").value="";
}