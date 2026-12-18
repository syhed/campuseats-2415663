# AI usage log

## Week 1
- Tool(s): ChatGPT
- What I asked for: Assistance with environment configuration, component structure setup, and Git troubleshooting for Lab 1.
- What I kept, changed or rejected, and why: Kept component organization and styling logic; modified vendor and item data to reflect actual stalls at my mahallah.
- One thing the AI got wrong and how I fixed it: None.

## Week 2
- Tool(s): None
- What I asked for: None
- What I kept, changed or rejected, and why: None
- One thing the AI got wrong and how I fixed it: None

## Week 3
- Tool(s): Claude
- What I asked for: Help with the whole Week 3 lab: moving the vendors to public/api/vendors.json and fetching them with useEffect (loading, error, Try again, AbortController cleanup); a real cart with quantities lifted into App; CartPage, CartItem and a controlled CheckoutForm with validation; and my personal feature for matric digit 3 (favourites). I also asked for an explanation of every step.
- What I kept, changed or rejected, and why: TODO (write what YOU changed, e.g. your own restaurant data, wording, anything you rewrote after reading the code)
- One thing the AI got wrong and how I fixed it: TODO (e.g. a bug or install problem you hit while testing)

## Week 4
- Tool(s): Claude
- What I asked for: Help with the whole Week 4 lab: custom hooks (useLocalStorage, useVendors, useCart), a CartProvider context for cart, orders and favourites, React Router pages with a Layout and Outlet, useNavigate after checkout, a 404 and an unknown-vendor page, and my personal feature step for matric digit 3 (a /favourites page with favourites moved into the context).
- What I kept, changed or rejected, and why: wording, my restaurant data.
- One thing the AI got wrong and how I fixed it: a bug or install problem hit while testing, such as forgetting npm install react-router

## Week 5
- Tool(s): Claude.
- What I asked for: help with Firebase setup, AuthProvider, login and register pages, protected routes, and the per-user favourites key.
- What I kept, changed or rejected, and why: I typed all the files myself and checked each step in the browser.
- One thing the AI got wrong and how I fixed it: the cart and orders routes were listed twice and the guard didn't work, and the default-versus-named import error for AuthProvider.

## Week 6
- Tool(s): Claude
- What I asked for: Step-by-step help with Lab 6: the Firestore services layer, seeding my shop from vendors.json, live reads with onSnapshot, placing one order per vendor with a batch write, the live Orders page, changing and cancelling orders, and my personal feature (favourites stored in favourites/{uid} with arrayUnion and arrayRemove).
- What I kept, changed or rejected, and why: I kept the services-layer structure and my own Favourites-only toggle on the vendor page, and adapted the VendorPage code to keep it.
- One thing the AI got wrong and how I fixed it: placing an order failed with "Unsupported field value: undefined (vendorId)" because items already in my cart were saved before vendorId existed; I cleared the cart and added items again.