function display(){
    let sub1=parseFloat(prompt("Enter sub1 mark"));
    let sub2=parseFloat(prompt("Enter sub2 mark"));
    let sub3=parseFloat(prompt("Enter sub3 mark"));
    let sub4=parseFloat(prompt("Enter sub4 mark"));
    let sub5=parseFloat(prompt("Enter sub5 mark"));

    let total=sub1+sub2+sub3+sub4+sub5
    let average=total/5

    let grade

    if(average >= 90){
        grade="A+"
    }else if(average >= 80){
        grade="A"
    }else if(average >= 70){
        grade="B"
    }else if(average >= 60){
        grade="c"
    }else if(average >= 50){
        grade="D"
    }else{
        grade="Fail"
    }

    alert(
        "total mark : "+total+
        "\naverage : "+average+
        "\nGrade : "+grade
    )

    

}