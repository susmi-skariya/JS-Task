function num(...a){
    for (let i = 1; i<=10; i++) {
        console.log(a*i);
        
        
    }
}
num(4);

function num(...a){
    for (let i = 1; i<=10; i++) {
        console.log(`${a} * ${i} =${a*i}`);
        
        
    }
}
num(9);
