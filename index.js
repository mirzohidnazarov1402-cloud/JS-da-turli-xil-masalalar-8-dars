// 2-masala 

function lets(arr) {
let count = []
    for (let i = 0; i < arr.length; i++) {
      if(arr[i][0] === "b")  {
        count.push(arr[i])
      }
    }
    return count
}

console.log(lets(["exam", "board", "right", "black"]));
