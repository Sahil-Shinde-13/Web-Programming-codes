function checkPrime(n){
    let flag = true;
    if(n <= 1){
        console.log(n + " is not prime");
        return;
    }
    for(let i = 2; i <= n/i; i++){
        
        if(n % i == 0){
            flag = false;
            break;
        }
    }

    if(flag){
        console.log( n + " is prime");
    }
    else{
        console.log(n + " is not prime");
    }
}

checkPrime(1);