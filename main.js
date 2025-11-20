// Mini Utility Toolkit (Corrected Version)

// 1️⃣ Optional chaining + Nullish coalescing
function getFullName(user) {
  // optional chaining ?. safely checks nested properties
  const first = user?.name?.first ?? "Unknown";
  const last = user?.name?.last ?? "User";
  return `${first} ${last}`;
}

// 2️⃣ Rest/Spread + Destructuring
function sumAll(...numbers) {
  // rest (...) collects all arguments into an array
  let total = 0;
  for (const n of numbers) {
    total += n;
  }

  // spread (...) could be used if we want to copy or expand arrays
  const copy = [...numbers]; // makes a new copy
  return { total, copy }; // returning both using object (destructuring friendly)
}

// 3️⃣ Async/Await + Closure
function createGreeter(name) {
  // closure: inner function "remembers" the name variable
  return async function waitAndGreet() {
    // async function automatically returns a Promise
    await new Promise(resolve => setTimeout(resolve, 1000)); // wait 1 sec
    return `Hello, ${name}!`;
  };
}

// ---- Testing the functions ----
async function runTests() {
  console.log("1) getFullName:");
  const user1 = { name: { first: "Faiza", last: "Ishaq" } };
  const user2 = {}; // missing name
  console.log(getFullName(user1)); // Faiza Ishaq
  console.log(getFullName(user2)); // Unknown User

  console.log("\n2) sumAll:");
  const result = sumAll(2, 3, 5);
  console.log("Total:", result.total);  // 10
  console.log("Copy of numbers:", result.copy); // [2,3,5]

  console.log("\n3) createGreeter:");
  const greetFaiza = createGreeter("Faiza"); // closure remembers "Faiza"
  const msg = await greetFaiza(); // await the async function
  console.log(msg); // after 1 second prints: Hello, Faiza!
}

// Run all tests
runTests();
// Mini Utility Toolkit (Corrected Version)

// 1️⃣ Optional chaining + Nullish coalescing
function getFullName(user) {
  // optional chaining ?. safely checks nested properties
  const first = user?.name?.first ?? "Unknown";
  const last = user?.name?.last ?? "User";
  return `${first} ${last}`;
}

// 2️⃣ Rest/Spread + Destructuring
function sumAll(...numbers) {
  // rest (...) collects all arguments into an array
  let total = 0;
  for (const n of numbers) {
    total += n;
  }

  // spread (...) could be used if we want to copy or expand arrays
  const copy = [...numbers]; // makes a new copy
  return { total, copy }; // returning both using object (destructuring friendly)
}

// 3️⃣ Async/Await + Closure
function createGreeter(name) {
  // closure: inner function "remembers" the name variable
  return async function waitAndGreet() {
    // async function automatically returns a Promise
    await new Promise(resolve => setTimeout(resolve, 1000)); // wait 1 sec
    return `Hello, ${name}!`;
  };
}

// ---- Testing the functions ----
async function runTests() {
  console.log("1) getFullName:");
  const user1 = { name: { first: "Faiza", last: "Ishaq" } };
  const user2 = {}; // missing name
  console.log(getFullName(user1)); // Faiza Ishaq
  console.log(getFullName(user2)); // Unknown User

  console.log("\n2) sumAll:");
  const result = sumAll(2, 3, 5);
  console.log("Total:", result.total);  // 10
  console.log("Copy of numbers:", result.copy); // [2,3,5]

  console.log("\n3) createGreeter:");
  const greetFaiza = createGreeter("Faiza"); // closure remembers "Faiza"
  const msg = await greetFaiza(); // await the async function
  console.log(msg); // after 1 second prints: Hello, Faiza!
}

// Run all tests
runTests();