# Fast Pizza Cafe

<img width="1920" height="1019" alt="Screenshot (138)" src="https://github.com/user-attachments/assets/0a0a4ec7-6df7-47ef-b838-5f0c2a2c67d9" />
<br />

**Project live at: <a href="https://fast-pizza-cafe.netlify.app/" target="_blank" rel="noopener noreferrer">https://fast-pizza-cafe.netlify.app/</a>**


## Project Overview

It's a simple React-based frontend application for ordering pizzas from a menu. Here, a user can
- Add items, update items quantity in the cart or clear the cart altogether
- Provide details like name, phone no, address before placing their order
- Manually enter their address or use geolocation to provide accurate location
- Prioritize their order before or after placing the order
- Get the order status by searching it using the given ID.

**Kindly note the following:**
1. The app is intended for placing orders and showing their status. No user is created separately.
2. Different APIs available online are used for retrieving the menu, managing orders and for performing reverse geocoding.

### Project Solution Stack
This frontend project is built with [React](https://react.dev/) and bundled using [Vite](https://vite.dev/).  
All application data is managed at the client side using [Redux Toolkit](https://redux-toolkit.js.org/). To provide bindings between the data and the React app itself, [React Redux](https://react-redux.js.org/) is used. Also, page navigations are handled using [React Router](https://reactrouter.com/).  
For styling and making the whole app UI responsive, [TailwindCSS](https://tailwindcss.com/) utility classes are used.


### Project Structure

### [common-ui](src/common-ui)
Contains commonly used barebones component like the whole `AppLayout`, `Header`, `Footer`, `Error`, `Loading` component, etc.

#### [features](src/features)

[cart](src/features/cart): Implements the cart feature of the app
- `Cart` is the page component for each `CartItem` which displays the item and the quantity of each item being ordered.
- `CartOverview` is the `Footer` component that specifies total number of items being added.
- `UpdateItemQuantity` updates item quantity
- `cartSlice` contains the redux-defined state having the following shape:    
  ```
  cart = {
    cart = [
      // each item details
      {
        pizzaId: <id>,
        name: <pizza_name>,
        quantity: <item_quantity>,
        unitPrice: <each_item_price>,
        totalPrice: <each_item_price> * <item_quantity>
      },
      ....
    ]
  }
  ```
- `cartSlice` also defines operations like `addItem`, `deleteItem`, `updateItem`, `clearCart` as **Redux case_reducers**. For **Redux Selectors**, `selectCart`, `selectPizzaQuantity`, `selectTotalQuantity`, `selectOrderPrice` are defined to be used throughout the app.

[menu](src/features/menu): Implements the menu feature of the app
- `Menu` is the page component which contains `MenuItem` displaying each item in a list.
- It uses `menuLoader` passed as `loader` to the router for loading menu data when a user navigates to the menu route, `/menu`. In case, there's some error while loading menu data, it is rendered using `Error` component.

[order](src/features/order): Implements the order feature of the app
- `CreateOrder` is the form where user enter his/her details like name, phone no and address. It also gives an option to prioritize the order. The user data is submitted via an `createOrderAction` action. Upon submission, it clears the cart and redirects the user to `/order/:orderID` page.
- `Order` is the page component displayed at `/order/:orderID` route. Using `orderLoader`, it gets the order details like order ID, status, pricing, etc. and then it renders each `OrderItem`. Also, using `fetcher`, menu data is loaded so to get the ingredients list for each item.
- With `updateOrderPriorityAction` passed as `action` to the router, the given order can be prioritized in case it's not.
- `SearchOrder` is a form displayed on the `Header` section of the app which can be used to search for a specific order with its given ID.

[user](src/features/user): Implements user feature of the app.
- `CreateUser` is a simple form where user enter his/her name. This name populates the name field of the `CreateOrder` form as a default value.
- `Username` simply renders user name at the `Header` section of the app.
- `userSlice` contains redux-defined state in the following form:
  ```
  user = {
    username: <name_of_user>,
    location: { latitude: <lat>, longitude: <lng> } || {}, // In case, user uses geolocation,
    address: <address_of_user_when_using_geolocation>,
    addressError: <error_when_using_geolocation> || "",
    addressLoading: true || false, // `true` when address is being fetched using geolocation; otherwise false
  }
  ```
- `userSlice` contains `updateName` as **case_reducers** and `addressThunk`, which is the **Redux Thunk** used for fetching address using geolocation. Additionally, it defines `selectUsername` and `selectUser` as the **Redux Selectors**.

### [services](src/services)
Has several API endpoints for displaying menu, managing orders in **apiRestaurant** and for using geolocation in **apiGeocoding**.

### [utils](src/utils)
Has general purpose helper functions like for formatting currency, date and calculating time difference.

### [Redux store](src/store.js)
Implements the globally centralized store which encapsulates the `user` and `cart` state slices. The store is provided to the whole app using  `<Provider />` component of `react-redux` within **main** file.

### Routing
Each route is mapped to its page component with different `loader`s and `action`s at different routes as required.
- `"/"` <---> `Home`
- `"/menu"` <---> `Menu`
  - `loader` = `menuLoader`
- `"/cart"` <---> `Cart`
- `"/order/new` <---> `CreateOrder`
  - `action` = `createOrderAction`
- `"/order/:orderID"` <---> `Order`
  - `loader` = `orderLoader`
  - `action` = `updateOrderPriorityAction`

For any error occuring in any route, it's rendered with `Error` component.
