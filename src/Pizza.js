import "./PizzaApp.css"

const pizzaData = [
    {
        name: "Focaccia",
        ingredients: "Bread with italian olive oil and rosemary",
        price: 6,
        photoName: "pizzas/focaccia.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Margherita",
        ingredients: "Tomato and mozarella",
        price: 10,
        photoName: "pizzas/margherita.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Spinaci",
        ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
        price: 12,
        photoName: "pizzas/spinaci.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Funghi",
        ingredients: "Tomato, mozarella, mushrooms, and onion",
        price: 12,
        photoName: "pizzas/funghi.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Salamino",
        ingredients: "Tomato, mozarella, and pepperoni",
        price: 15,
        photoName: "pizzas/salamino.jpg",
        soldOut: true,
    },
    {
        name: "Pizza Prosciutto",
        ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
        price: 18,
        photoName: "pizzas/prosciutto.jpg",
        soldOut: false,
    },
];

function PizzaApp() {
    return (<div className='container'>
        <Header> </Header>
        <Menu></Menu>
        <Footer></Footer>
    </div>
    )
}
function Menu() {
    const pizzas = pizzaData;
    // const pizzas = [];
    const pizzaNum = pizzas.length;
    return (
        <main className="menu">
            <h2>Our menu:</h2>

            {
                pizzaNum > 0 ? (
                    <>
                        <p>
                            Authentic Italian cuisine. 6 creative dishes to chose from. All from our stone  oven, all organic, all delicious.
                        </p>
                        <ul className="pizzas">{
                            pizzaData.map((pizza) => <Pizza
                                // name={pizza.name} ingredients={pizza.ingredients}
                                // price={pizza.price}
                                // photoName={pizza.photoName} key={pizza.name} soldOut={pizza.soldOut}
                                pizzaObj={pizza}
                            ></Pizza>)
                        }
                        </ul>
                    </>
                ) : (
                    <p>Sorry! We're working on our menu</p>)

            }
        </main>
    )
}

function Pizza({ pizzaObj }) {
    return (
        <div className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
            <img src={pizzaObj.photoName} alt={pizzaObj.name} />
            <div>
                <h3>{pizzaObj.name}</h3>
                <p>{pizzaObj.ingredients}</p>
                <span>{pizzaObj.soldOut ? "Sold Out" : pizzaObj.price}</span>
            </div>
        </div>
    )
}

function Header() {
    const style = {}
    return (
        <header className="header">
            <h1 style={style}>Fast React Pizza Co.</h1>
        </header>
    )
}

function Footer() {
    const hour = new Date().getHours();
    const openHour = 12;
    const closeHour = 22;
    const isOpen = hour >= openHour && hour <= closeHour;
    return (
        <footer className="footer">{
            isOpen ? (
                <div clasName='order'>
                    <p>We're Open until {closeHour}:00. Come visit us or order online.</p>
                    <button className="btn">Order</button>
                </div>
            ) : (
                <p>We're happy to welcome you between {openHour}:00 and {closeHour}:00</p>
            )}
        </footer>
    )
}

export default PizzaApp;