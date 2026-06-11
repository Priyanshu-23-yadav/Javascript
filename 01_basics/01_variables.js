const accountId = 144553
let accountEmail = "priyanshu@google.com"
var accountPassword = "12345"
accountCity = "JAipur"
let accountState;

//accountId = 2  // not allowed

accountEmail = "hc@hc.com"
accountPassword = "211212"
accountCity = "delhi"
 

console.log(accountId);
/*
prefer not to use var 
beacuse of issue in block scope and functional scope*/

console.table([accountId,accountEmail,accountCity,accountPassword,accountState])
