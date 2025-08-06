
function greet(Language){
    if(Language=='Chichewa'){
        console.log("Muli bwanji?") ;
    
    }
    else if(Language=='Yao'){
        console.log("Muli uli")
    }
    else if(Language=='Tumbuka'){
        console.log("Muli wuli")
    }

}
  greet(Tumbuka);

function greet(Language){
    switch(Language){
        case 'Chichewa':
            console.log("Muli bwanj")
            break;
        case 'Yao' :
            console.log("Muli uli") 
            break;  
        case 'Tumbuka' :
            console.log("muli wuli")
            break;    
        default:
            console.log("Invalid option")
            break;    

    }
}

