function calculateMarks() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("sub1").value);
    let m2 = Number(document.getElementById("sub2").value);
    let m3 = Number(document.getElementById("sub3").value);
    let m4 = Number(document.getElementById("sub4").value);
    let m5 = Number(document.getElementById("sub5").value);

    if(name=="" || isNaN(m1) || isNaN(m2) || isNaN(m3) || isNaN(m4) || isNaN(m5)){
        alert("Please fill all fields.");
        return;
    }

    if(m1>100 || m2>100 || m3>100 || m4>100 || m5>100 ||
       m1<0 || m2<0 || m3<0 || m4<0 || m5<0){
        alert("Marks should be between 0 and 100");
        return;
    }

    let total = m1+m2+m3+m4+m5;
    let average = total/5;
    let percentage = (total/500)*100;

    let grade;

    if(percentage>=90)
        grade="A+";
    else if(percentage>=80)
        grade="A";
    else if(percentage>=70)
        grade="B";
    else if(percentage>=60)
        grade="C";
    else if(percentage>=50)
        grade="D";
    else
        grade="F";

    document.getElementById("result").innerHTML=
    `
    <h2>Result</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Total:</strong> ${total}/500</p>
    <p><strong>Average:</strong> ${average.toFixed(2)}</p>
    <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
    <p><strong>Grade:</strong> ${grade}</p>
    `;
}