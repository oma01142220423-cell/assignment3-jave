//1. What is the Node.js Event Loop? (0.5)
//The Event Loop is the mechanism that manages asynchronous execution in Node.js. It monitors the call stack, and when the stack is empty, it processes callbacks from the queues (callback queue / task queue / microtask queue).


//---

//2. What is Libuv and what role does it play in Node.js? (0.5)
//Libuv is a C/C++ library used in Node.js to provide an asynchronous abstraction layer over the operating system. It manages the event loop, asynchronous I/O, the thread pool for operations that are not natively async in the OS, timers, and more.


//---

3. //How does Node.js handle asynchronous operations under the hood? (0.5)
//It relies on libuv and the event loop. Asynchronous I/O operations are sent to the kernel or to the thread pool (for file system or CPU-bound tasks), and when the operation completes, the result is returned to the event loop to execute callbacks or resolve promises.


//---

//4. What is the difference between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5)

///Call Stack: Where functions are currently executed (synchronous execution).

//Event Queue (Task Queue): A queue of callbacks waiting to be executed once the stack is empty.

//Event Loop: The controller that moves callbacks from the queue to the call stack when the stack becomes empty.



//---

//5. What is the Node.js Thread Pool and how to set its size? (0.5)
//Libuv provides a thread pool (default is 4 threads) to execute operations that are not supported asynchronously by the OS (such as some file system and crypto operations). Its size can be changed using the environment variable UV_THREADPOOL_SIZE before running the application, for example:
//UV_THREADPOOL_SIZE=8 node server.js


//---

6//. How does Node.js handle blocking and non-blocking code execution? (0.5)

//Blocking (synchronous) code stops the event loop until execution is completed, which delays the server response.

//Non-blocking (asynchronous) code uses callbacks, promises, or async/await and offloads the work to the kernel or thread pool, allowing the event loop to handle other requests while waiting.