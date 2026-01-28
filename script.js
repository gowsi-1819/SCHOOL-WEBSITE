let students = [
{id:"101",pass:"p101",name:"Rahul",class:"12",dept:"Science",marks:{math:85,phy:78,chem:80},att:92},
{id:"102",pass:"p102",name:"Anitha",class:"11",dept:"CS",marks:{math:88,phy:82,chem:86},att:94},
{id:"103",pass:"p103",name:"Kumar",class:"12",dept:"Science",marks:{math:70,phy:68,chem:72},att:85},
{id:"104",pass:"p104",name:"Divya",class:"10",dept:"Science",marks:{math:90,phy:91,chem:89},att:96},
{id:"105",pass:"p105",name:"Suresh",class:"11",dept:"Commerce",marks:{math:75,phy:73,chem:70},att:88},
{id:"106",pass:"p106",name:"Priya",class:"12",dept:"Biology",marks:{math:84,phy:79,chem:81},att:91},
{id:"107",pass:"p107",name:"Vijay",class:"10",dept:"Science",marks:{math:69,phy:65,chem:67},att:83},
{id:"108",pass:"p108",name:"Meena",class:"12",dept:"Science",marks:{math:92,phy:90,chem:94},att:97},
{id:"109",pass:"p109",name:"Arun",class:"11",dept:"Commerce",marks:{math:77,phy:74,chem:76},att:89},
{id:"110",pass:"p110",name:"Kavya",class:"10",dept:"Science",marks:{math:86,phy:84,chem:88},att:93}
];

function login(){
let u=username.value, p=password.value;
let s=students.find(x=>x.id===u && x.pass===p);
if(s){localStorage.setItem("student",JSON.stringify(s));location.href="student.html";}
else error.innerHTML="Invalid Login";
}

function logout(){
localStorage.clear();
location.href="login.html";
}
