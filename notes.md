1. Hot reloading
any changes that we make in our code gets immediatley reflected in website
2. Dev script
 we use that to run our code

Bun runs this whole react project in a server, now what bun tells us is that\
let us say we have a browser,  
Browser to bun server a web socket connection.  

Web socket allow us to do a two way communication.  
You will send a first request to the server, and you will have a unique token with you, which is determined by the browser  
as soon as it goes to the backend, from now on, any reuqest that comes to thsi port shuld become a web scoet connectin
Now this partocular req and res get upgraeded. It is not a new conenction, but it is the same req res cyle that get supdated. Now these two parties can send msgs to each other with a single connection that has been formed  

There is no new connection that is happening. **IT IS A TWO WAY CONNECTION**  
Bun creates a web sokcet connection thr server (3000).

2. Bun -env.d.ts
This file is related to the typescript, most of the time when you write a code in ts, and you build this code, what happens is this ts gets ocnverted to js, and the js runs in browser (or in our backedn)

If we did not use BUN, we need to use a compiler (node compiler for js)  
we use the tsc -b to compile.

for ts, we use to install express using types

d.ts onyly contains the types and no logicc

3. Bun lock - states the deofferen depencies and the current version

4. tsconfig 
it is one of the most improtant (microservr) 

## SRC

## REACT TREE
React creates a root with this element, and our virtual dom contains only a div with an id of root, and nothing else
```jsx
createRoot(elem).render(app);
```

```jsx
app file
import "./index.css";

export function App() {
  return (
    <>
    </>
  );
}

export default App;

```
![alt text](image.png)


```jsx
import "./index.css";

export function App() {
  return (
    <>
    HI
    </>
  );
}

export default App;

```
![alt text](image-1.png)


## COMPONENT
Component is just something tat can be reused  

Profle card component, nav bar component, 
![alt text](image-2.png)  
These small icons are also components.   
I can create a high level boilercode liek this below  
![alt text](image-3.png)

Any file you will create in the furture should contain capital letter 
Navbar.jsx\
It should return a single child
![alt text](image-4.png)

# VIRTUAL DOM
Any time we use document keyword, this dom gets re build (when we use html css and js)
so react created it s own dom, and able to figure out he only chnage that occuered and force applies that change

## HOW DOES REACT FIGURE OUT WHICH EXACT COMPONET GOT CHNAGEDD
DIFFING ALGORITHM
reconcilation

