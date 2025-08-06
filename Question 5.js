function trafficLightIfElse(color) {
  if (color === 'red') {
    console.log('STOP');
  } else if (color === 'yellow') {
    console.log('GET READY');
  } else if (color === 'green') {
    console.log('GO');
  } else {
    console.log('Invalid color!');
  }
}

function trafficLightSwitch(color) {
  switch (color) {
    case 'red':
      console.log('STOP');
      break;
    case 'yellow':
      console.log('GET READY');
      break;
    case 'green':
      console.log('GO');
      break;
    default:
      console.log('Invalid color!');
  }
}

trafficLightIfElse('red');    
trafficLightIfElse('yellow'); 
trafficLightIfElse('green');  

trafficLightSwitch('red');    
trafficLightSwitch('yellow'); 
trafficLightSwitch('green');  

