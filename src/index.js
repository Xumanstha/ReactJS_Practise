import React from "react";
import ReactDOM from "react-dom/client";
// import Tour from "./TourPackComponents/TourPack";
// import PizzaApp from "./Pizza";
import StepsApp from "./StepsApp";



function App() {
    return (<>
        {/* <PizzaApp></PizzaApp> */}
        <StepsApp></StepsApp>
        {/* <Tour></Tour> */}
    </>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<React.StrictMode><App /></React.StrictMode>); 