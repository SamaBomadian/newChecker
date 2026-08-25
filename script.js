function checkGrade(){
    let grade =document.getElementById("grade").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    if(grade>=90&& grade<=100)
    {
          document.getElementById("name1").innerHTML = `The Student Name is : ${name}`;
          document.getElementById("agge").innerHTML = `The Student Age is : ${age}`;
          document.getElementById("demo").innerHTML = " The Student Grade is Excellent";
          document.getElementById("demo").style.color = "green";
          document.getElementById("demo").style.fontSize = "30px";
          
    }
    else if(grade>=75&& grade<=89)
        {
            document.getElementById("name1").innerHTML = `The Student Name is : ${name}`;
            document.getElementById("agge").innerHTML = `The Student Age is : ${age}`;
             document.getElementById("demo").innerHTML ="The Student Grade is Very Good";
             document.getElementById("demo").style.color = "blue";
             document.getElementById("demo").style.fontSize = "40px";
        }
    else if(grade>=50&& grade<=74 )
        { 
            document.getElementById("name1").innerHTML = `The Student Name is : ${name}`;
            document.getElementById("agge").innerHTML = `The Student Age is : ${age}`;
            document.getElementById("demo").innerHTML = "The Student Grade is Pass ";
            document.getElementById("demo").style.color = "yellow";
            document.getElementById("demo").style.fontSize = "50px";
        }   
    else if(grade>=0&& grade<=49)
        {
            document.getElementById("name1").innerHTML = `The Student Name is : ${name}`;
           document.getElementById("agge").innerHTML = `The Student Age is : ${age}`;
            document.getElementById("demo").innerHTML= "The Student Grade is Fail ";
            document.getElementById("demo").style.color = "red";
            document.getElementById("demo").style.fontSize = "55px";

        }

    else if(grade>100 || grade<0 )
        {
            document.getElementById("name1").innerHTML =`The Student Name is : ${name}`;
            document.getElementById("agge").innerHTML = `The Student Age is : ${age}`;
            document.getElementById("demo").innerHTML= "Invalid Grade";
            document.getElementById("demo").style.color = "gray";
            document.getElementById("demo").style.fontSize = "30px";
        } 
}


document.getElementById("myButton").addEventListener("click" ,checkGrade);