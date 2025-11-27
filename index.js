function append(value){
    document.getElementById("display").value+=value;
    cal();
}
function cal(){
    let res=document.getElementById("display").value;
    let ans=eval(res);
    document.getElementById("demo2").innerHTML=ans;
}
function del(){
    document.getElementById("demo2").innerText="";
    document.getElementById("display").value="";
}
function remove(){
   let data= document.getElementById("display").value;
   document.getElementById("display").value=data.slice(0,-1);
}