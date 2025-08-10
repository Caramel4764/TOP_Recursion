function fibs(n){
  let fibArr = [0, 1]
  let i = 2;
  while (i<n) {
    fibArr.push(fibArr[i-1]+fibArr[i-2])
    i++
  }
  return fibArr
}
function fibsRec(n){
  if (n==0) {
    return;
  } else if (n==1) {
    return [0]
  } else if (n==2) {
    return [0, 1]
  }// else {
    //fibArr.push(fibArr[n-3]+fibArr[n-2])
  //}
  let sumOfPast = fibsRec(n-1)
  return sumOfPast.concat(sumOfPast[n-2] + sumOfPast[n-3])
}
//console.log(fibs(8))
console.log(fibsRec(7))
