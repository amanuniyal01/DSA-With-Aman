Stack and Queue are linear data structures used to store and manage data efficiently. They differ in the way elements are inserted and removed, making them suitable for different programming scenarios and applications.

Both store elements in a sequential manner.
Stack follows the LIFO (Last In, First Out) principle.
Queue follows the FIFO (First In, First Out) principle.

Stacks
A stack is a linear data structure that follows the Last In, First Out (LIFO) principle. This means that the last element added to the stack is the first one to be removed. It can be visualized as a pile of plates where you can only add or remove the top plate.

Operations on Stack.
Push: Adds an element to the top of the stack.
Pop: Removes and returns the top element of the stack.
Peek (or Top): Returns the top element of the stack without removing it.
IsEmpty: Checks if the stack is empty.
Size: Returns the number of elements in the stack.

Queues
A queue is a linear data structure that follows the First In, First Out (FIFO) principle. This means that the first element added to the queue is the first one to be removed. It can be visualized as a line of people waiting for a service, where the first person in line is the first to be served.

Operations on Queue.
Enqueue: Adds an element to the end (rear) of the queue.
Dequeue: Removes and returns the front element of the queue.
Front (or Peek): Returns the front element of the queue without removing it.
IsEmpty: Checks if the queue is empty.
Size: Returns the number of elements in the queue.

-------REVISION------

1 => Valid Parenthesis

- Use a map to Store opening and Closing Brackets
- Check if the bracket has a pair in map if yes just push the bracket into the stack
- Otherwise pop the element and return false if either the popElement is undefined || the current bracket is not quals to the popElement i.e. map[popElement] popElement = stack.pop()
- return true if stack is empty.

2 => Remove Outermost Parenthesis

- Create a variable(level) Check if the char is "(" increase the level++
- If level length is > 1 add it into ans ans +=s[i].
- else if (level>1) add in ans and dec level-- , return ans.
