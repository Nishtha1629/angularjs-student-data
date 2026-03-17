var app = angular.module("studentApp",["ngRoute"]);

app.config(function($routeProvider){

$routeProvider

.when("/home",{
templateUrl:"home.html"
})

.when("/students",{
templateUrl:"students.html",
controller:"StudentController"
})

.when("/about",{
templateUrl:"about.html"
})

.otherwise({
redirectTo:"/home"
});

});


app.controller("StudentController",function($scope){

$scope.students = [
{name:"Param", roll:1, branch:"IT"},
{name:"Rahul", roll:2, branch:"CE"},
{name:"Priya", roll:3, branch:"ME"}
];

$scope.addStudent = function(){

$scope.students.push({
name:$scope.name,
roll:$scope.roll,
branch:$scope.branch
});

$scope.name="";
$scope.roll="";
$scope.branch="";
};

$scope.deleteStudent = function(index){
$scope.students.splice(index,1);
};

});