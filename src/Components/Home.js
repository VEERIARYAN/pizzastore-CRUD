function Home(){
  const cards = Array(12).fill({
    title: "Placeholder",
    text: "This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.",
    time: "9 mins"
  });
  const cardData = [
    { title: 'Card 1', text: 'Description for Card 1', time: '5 mins', image: 'https://media.istockphoto.com/id/1346334877/photo/pizza-making.jpg?b=1&s=612x612&w=0&k=20&c=E10q6RHvm9_wtcb-9C-uqJGJUFvhSm4AgHmfqj4Cokg=' },
    { title: 'Card 2', text: 'Description for Card 2', time: '10 mins', image: 'https://media.istockphoto.com/id/153444470/photo/pizza.jpg?b=1&s=612x612&w=0&k=20&c=thGXCculzhgVYulZZ8AXS38xGOJVgrYaReCC24Eq158=' },
    { title: 'Card 3', text: 'Description for Card 3', time: '10 mins', image: 'https://images.pexels.com/photos/9685275/pexels-photo-9685275.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Card 4', text: 'Description for Card 4', time: '10 mins', image: 'https://images.pexels.com/photos/14966000/pexels-photo-14966000/free-photo-of-delicious-pizzas-and-a-plate-of-seafood-marinara.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Card 5', text: 'Description for Card 5', time: '10 mins', image: 'https://images.pexels.com/photos/15953050/pexels-photo-15953050/free-photo-of-pizzas-with-agurola.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { title: 'Card 6', text: 'Description for Card 6', time: '10 mins', image: 'https://images.pexels.com/photos/19260729/pexels-photo-19260729/free-photo-of-close-up-of-fresh-tomatoes-and-mozzarella-on-board-near-delicious-pizzas.jpeg?auto=compress&cs=tinysrgb&w=600' },
    // Add more cards as needed
  ];
  const pizzaCards = [
    {
      title: "Margherita Pizza",
      text: "A classic Italian favorite, the Margherita pizza features a simple yet delicious combination of fresh mozzarella, ripe tomatoes, and aromatic basil.",
      time: "10 mins"
    },
    {
      title: "Pepperoni Pizza",
      text: "A crowd-pleaser, the Pepperoni pizza is topped with generous slices of spicy pepperoni that crisp up beautifully in the oven.",
      time: "12 mins"
    },
    {
      title: "Veggie Supreme Pizza",
      text: "Perfect for vegetarians, the Veggie Supreme pizza is loaded with a vibrant assortment of fresh vegetables, including bell peppers, onions, mushrooms, and olives.",
      time: "15 mins"
    },
    {
      title: "BBQ Chicken Pizza",
      text: "The BBQ Chicken pizza offers a smoky twist, featuring tender pieces of grilled chicken, tangy barbecue sauce, red onions, and cilantro.",
      time: "20 mins"
    },
    {
      title: "Hawaiian Pizza",
      text: "A controversial but beloved choice, the Hawaiian pizza combines sweet and savory with its toppings of ham and pineapple.",
      time: "12 mins"
    },
    {
      title: "Four Cheese Pizza",
      text: "For cheese aficionados, the Four Cheese pizza is a dream come true. A melty blend of mozzarella, gorgonzola, parmesan, and goat cheese creates a rich, creamy texture.",
      time: "15 mins"
    }
  ];
    return(
        <>
        <div className="container col-xxl-8 px-4 py-5">
    <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
      <div className="col-10 col-sm-8 col-lg-6">
        <img src="https://images.pexels.com/photos/2233348/pexels-photo-2233348.jpeg?auto=compress&cs=tinysrgb&w=600"  alt="Bootstrap Themes" width="500" height="600" loading="lazy"/>
      </div>
      <div className="col-lg-6">
        <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">Welcome to PIZZA MOZZARELLA</h1>
        <p className="lead">Start by ordering any pizza and be prepared to meet the best out of others.</p>
        <div className="d-grid gap-2 d-md-flex justify-content-md-start">
          <button type="button" class="btn btn-primary btn-lg px-4 me-md-2">Orders</button>
          <button type="button" class="btn btn-outline-secondary btn-lg px-4">PIZZAS</button>
        </div>
      </div>
    </div>
  </div>


  <div className="row row-cols-1 row-cols-md-3 g-4">
    
  <div className="col">
    <div className="card h-100">
      <img src="https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=600" height={300} width={100}  class="card-img-top" alt="..."/>
      <div className="card-body">
        <h5 className="card-title">chicken pizza</h5>
        <p className="card-text">This is a chicken pizza marrinated for hours to make it delicious.</p>
      </div>
      <div className="card-footer">
        <small className="text-body-secondary">Last updated 3 mins ago</small>
      </div>
    </div>
  </div>
  <div className="col">
    <div className="card h-100">
      <img src="https://images.pexels.com/photos/1049626/pexels-photo-1049626.jpeg?auto=compress&cs=tinysrgb&w=600" height={300} width={100} class="card-img-top" alt="..."/>
      <div className="card-body">
        <h5 className="card-title">veg pizza</h5>
        <p className="card-text">This veg pizzas are covered with all fresh vegetables ready to be eaten.</p>
      </div>
      <div className="card-footer">
        <small className="text-body-secondary">Last updated 3 mins ago</small>
      </div>
    </div>
  </div>
  <div className="col">
    <div className="card h-100">
      <img src="https://images.pexels.com/photos/365459/pexels-photo-365459.jpeg?auto=compress&cs=tinysrgb&w=600" height={300} width={100}  class="card-img-top" alt="..."/>
      <div className="card-body">
        <h5 className="card-title">pizza with combos</h5>
        <p className="card-text">who doesnt want offers that come in handy.try the new combos that comes with a pizza</p>
      </div>
      <div className="card-footer">
        <small className="text-body-secondary">Last updated 4 mins ago</small>
      </div>
    </div>
  </div>
</div>

<div>
<div className="container px-4 py-5" id="custom-cards">
      <h2 className="pb-2 border-bottom">More about pizzas</h2>

      <div className="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">
        <div className="col">
          <div
            className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
            style={{ backgroundImage: "url('https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=600')" }}
          >
            <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
              <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">Short title, long jacket</h3>
              <ul className="d-flex list-unstyled mt-auto">
                <li className="me-auto">
                  <img
                    src="https://media.istockphoto.com/id/1205283639/photo/mother-and-daughter-eating-pizza-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=JSQmhnUAisbS8klOg0xy6840UWQIexbFySky2gnnpIw="
                    alt="Bootstrap"
                    width="32"
                    height="32"
                    className="rounded-circle border border-white"
                  />
                </li>
                <li className="d-flex align-items-center me-3">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#geo-fill"></use>
                  </svg>
                  <small>vijayawada</small>
                </li>
                <li className="d-flex align-items-center">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#calendar3"></use>
                  </svg>
                  <small>3d</small>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col">
          <div
            className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
            style={{ backgroundImage: "url('https://images.pexels.com/photos/23962811/pexels-photo-23962811/free-photo-of-boxes-of-pizza.jpeg?auto=compress&cs=tinysrgb&w=600')" }}
          >
            <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
              <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">Much longer title that wraps to multiple lines</h3>
              <ul className="d-flex list-unstyled mt-auto">
                <li className="me-auto">
                  <img
                    src="https://media.istockphoto.com/id/1205283639/photo/mother-and-daughter-eating-pizza-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=JSQmhnUAisbS8klOg0xy6840UWQIexbFySky2gnnpIw="
                    alt="Bootstrap"
                    width="32"
                    height="32"
                    className="rounded-circle border border-white"
                  />
                </li>
                <li className="d-flex align-items-center me-3">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#geo-fill"></use>
                  </svg>
                  <small>baapatla</small>
                </li>
                <li className="d-flex align-items-center">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#calendar3"></use>
                  </svg>
                  <small>4d</small>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col">
          <div
            className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
            style={{ backgroundImage: "url('https://images.pexels.com/photos/7947152/pexels-photo-7947152.jpeg?auto=compress&cs=tinysrgb&w=600')" }}
          >
            <div className="d-flex flex-column h-100 p-5 pb-3 text-shadow-1">
              <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">Another longer title belongs here</h3>
              <ul className="d-flex list-unstyled mt-auto">
                <li className="me-auto">
                  <img
                    src="https://media.istockphoto.com/id/1205283639/photo/mother-and-daughter-eating-pizza-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=JSQmhnUAisbS8klOg0xy6840UWQIexbFySky2gnnpIw="
                    alt="Bootstrap"
                    width="32"
                    height="32"
                    className="rounded-circle border border-white"
                  />
                </li>
                <li className="d-flex align-items-center me-3">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#geo-fill"></use>
                  </svg>
                  <small>California</small>
                </li>
                <li className="d-flex align-items-center">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#calendar3"></use>
                  </svg>
                  <small>5d</small>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div>
    <div className="container px-4 py-5" id="custom-cards">
      <h2 className="pb-2 border-bottom"></h2>

      <div className="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">
        <div className="col">
          <div
            className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
            style={{ backgroundImage: "url('https://images.pexels.com/photos/19968430/pexels-photo-19968430/free-photo-of-pizzas-and-silverware.jpeg?auto=compress&cs=tinysrgb&w=600')" }}
          >
            <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
              <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">Short title, long jacket</h3>
              <ul className="d-flex list-unstyled mt-auto">
                <li className="me-auto">
                  <img
                    src="https://media.istockphoto.com/id/1205283639/photo/mother-and-daughter-eating-pizza-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=JSQmhnUAisbS8klOg0xy6840UWQIexbFySky2gnnpIw="
                    alt="Bootstrap"
                    width="32"
                    height="32"
                    className="rounded-circle border border-white"
                  />
                </li>
                <li className="d-flex align-items-center me-3">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#geo-fill"></use>
                  </svg>
                  <small>guntur</small>
                </li>
                <li className="d-flex align-items-center">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#calendar3"></use>
                  </svg>
                  <small>3d</small>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col">
          <div
            className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
            style={{ backgroundImage: "url('https://images.pexels.com/photos/19602378/pexels-photo-19602378/free-photo-of-hands-holding-pizzas.jpeg?auto=compress&cs=tinysrgb&w=600')" }}
          >
            <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
              <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">Much longer title that wraps to multiple lines</h3>
              <ul className="d-flex list-unstyled mt-auto">
                <li className="me-auto">
                  <img
                    src="https://media.istockphoto.com/id/1205283639/photo/mother-and-daughter-eating-pizza-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=JSQmhnUAisbS8klOg0xy6840UWQIexbFySky2gnnpIw="
                    alt="Bootstrap"
                    width="32"
                    height="32"
                    className="rounded-circle border border-white"
                  />
                </li>
                <li className="d-flex align-items-center me-3">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#geo-fill"></use>
                  </svg>
                  <small>kadapa</small>
                </li>
                <li className="d-flex align-items-center">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#calendar3"></use>
                  </svg>
                  <small>4d</small>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col">
          <div
            className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
            style={{ backgroundImage: "url('https://images.pexels.com/photos/5902971/pexels-photo-5902971.jpeg?auto=compress&cs=tinysrgb&w=600')" }}
          >
            <div className="d-flex flex-column h-100 p-5 pb-3 text-shadow-1">
              <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">Another longer title belongs here</h3>
              <ul className="d-flex list-unstyled mt-auto">
                <li className="me-auto">
                  <img
                    src="https://media.istockphoto.com/id/1205283639/photo/mother-and-daughter-eating-pizza-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=JSQmhnUAisbS8klOg0xy6840UWQIexbFySky2gnnpIw="
                    alt="Bootstrap"
                    width="32"
                    height="32"
                    className="rounded-circle border border-white"
                  />
                </li>
                <li className="d-flex align-items-center me-3">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#geo-fill"></use>
                  </svg>
                  <small>nellor</small>
                </li>
                <li className="d-flex align-items-center">
                  <svg className="bi me-2" width="1em" height="1em">
                    <use xlinkHref="#calendar3"></use>
                  </svg>
                  <small>5d</small>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
</div>
<div>
<div>
  <div 
    className="position-relative overflow-hidden p-3 p-md-5 m-md-3 text-center" 
    style={{
      backgroundImage: 'url(https://media.istockphoto.com/id/187248625/photo/pepperoni-pizza.jpg?b=1&s=612x612&w=0&k=20&c=PiYdpOdMmoJDChL_6FV2yvIff1OYJrETf4tizMsX6Sg=)', /* Update the path to your image */
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}
  >
    <div className="col-md-6 p-lg-5 mx-auto my-5">
      <h1 className="display-3 fw-bold">PIZZA MOZZARELLA</h1>
      <h3 className="fw-normal text-muted mb-3">No starving for pizza when we have one just made for you </h3>
      <div className="d-flex gap-3 justify-content-center lead fw-normal">
        <a className="icon-link" href="#">
          Learn more
          <svg className="bi"><use xlinkHref="#chevron-right"></use></svg>
        </a>
        <a className="icon-link" href="#">
          Buy
          <svg className="bi"><use xlinkHref="#chevron-right"></use></svg>
        </a>
      </div>
    </div>
    <div className="product-device shadow-sm d-none d-md-block"></div>
    <div className="product-device product-device-2 shadow-sm d-none d-md-block"></div>
  </div>
</div>

</div>
<div>
<div className="container">
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
      {cardData.map((pizzaCards, index) => (
        <div className="col" key={index}>
          <div className="card shadow-sm">
            <img 
              src={pizzaCards.image} 
              alt={pizzaCards.title} 
              className="card-img-top" 
              style={{ width: '100%', height: '225px', objectFit: 'cover' }} 
            />
            <div className="card-body">
              <p className="card-text">{pizzaCards.text}</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Buy</button>
                </div>
                <small className="text-body-secondary">{pizzaCards.time}</small>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
</div>



          
        </>
    )
}

export default Home;