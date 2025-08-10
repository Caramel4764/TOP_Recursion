
function merge_sort(arr) {
  //split in half
  if (arr.length == 1) {
    return arr;
  }
  let arr1 = arr.slice(0, arr.length/2)
  let arr2 = arr.slice(arr.length/2)
  arr1 = merge_sort(arr1)
  arr2 = merge_sort(arr2)
  //sort
  let arr3 = [];
  //while arr1 and arr2 still have element
  while(arr1.length != 0 || arr2.length != 0) {
    //if arr1 is smaller than arr2 or arr2 is empty
    if (arr1[0]<=arr2[0]||arr2[0] == undefined) {
      arr3.push(arr1.shift())
    } else {
      arr3.push(arr2.shift())
    }
  }
  return arr3;
}
console.log(merge_sort([3, 2, 1, 13, 8, 5, 0, 1]))
