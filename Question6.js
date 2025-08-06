
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  
  if (i > 7) {
    break; 
  }

  if (i === 5) {
    continue;
  }

  console.log(i);
}