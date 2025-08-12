
//Now we are are creating Nested HTML Elements
{/* <div id="parent">
    <div id="child">
        <h1>I'm an h1 tag</h1>
    </div>
</div> */}


// const parent = React.createElement(
//     "div",
//     { id: "parent" },
//     React.createElement(
//         "div",
//         { id: "child" },
//         React.createElement("h1", {}, "I'M an h1 tag")
//     )
// );
// console.log(parent);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);


//Now we are creating Nested  HTML elements as siblings
{/* <div id="parent">
    <div id="child">
        <h1>I'm an h1 tag</h1>
        <h2>I' m an h2 tag</h2>
    </div>
</div> */}

const parent = React.createElement(
    "div",
    { id: "parent" },
    React.createElement(
        "div",
        { id: "child" },
        [React.createElement("h1", {}, "I'm an h1 tag"),
        React.createElement("h2", {}, "I'm an h2 tag")
        ]
    )
);

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);





//It is for creating simple HTMl elements
// const heading = React.createElement(
//     "h1",
//     { id: "heading" },
//     "Hello World from React!"
// );
// console.log(heading);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);