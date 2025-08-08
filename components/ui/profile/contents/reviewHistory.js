// import { setActiveOrder, setActiveReviewPage } from "@/redux/actions/uiActions";
// import { useDispatch } from "react-redux";
// const ReviewHistory = () => {
//   const orders = [
//     {
//       id: 9877655,
//       cartName: "Nike Products",
//       status: "Pending Order",
//       pieces: 2,
//       time: "12:45 PM",
//       date: "10-07-2025",
//     },
//     {
//       id: 9877656,
//       cartName: "Adidas Products",
//       status: "Completed",
//       pieces: 1,
//       time: "10:30 AM",
//       date: "10-07-2025",
//     },
//     {
//       id: 9877657,
//       cartName: "Puma Products",
//       status: "Cancelled",
//       pieces: 3,
//       time: "2:15 PM",
//       date: "09-07-2025",
//     },
//     {
//       id: 9877658,
//       cartName: "Reebok Products",
//       status: "Pending Order",
//       pieces: 4,
//       time: "1:00 PM",
//       date: "09-07-2025",
//     },
//     {
//       id: 9877659,
//       cartName: "Under Armour Products",
//       status: "Completed",
//       pieces: 5,
//       time: "3:45 PM",
//       date: "07-07-2025",
//     },
//   ];

//   // Helper functions to group orders by date
//   const groupOrders = (orders) => {
//     const groups = {};
//     const today = new Date();
//     const yesterday = new Date();
//     yesterday.setDate(today.getDate() - 1);

//     const startOfWeek = new Date(today);
//     startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday

//     const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

//     orders.forEach((order) => {
//       const [day, month, year] = order.date.split("-").map(Number);
//       const orderDate = new Date(year, month - 1, day);

//       let group = "Earlier";

//       if (
//         orderDate.getDate() === today.getDate() &&
//         orderDate.getMonth() === today.getMonth() &&
//         orderDate.getFullYear() === today.getFullYear()
//       ) {
//         group = "Today";
//       } else if (
//         orderDate.getDate() === yesterday.getDate() &&
//         orderDate.getMonth() === yesterday.getMonth() &&
//         orderDate.getFullYear() === yesterday.getFullYear()
//       ) {
//         group = "Yesterday";
//       } else if (
//         orderDate >= startOfWeek &&
//         orderDate < today &&
//         orderDate.getMonth() === today.getMonth() &&
//         orderDate.getFullYear() === today.getFullYear()
//       ) {
//         group = "This Week";
//       } else if (
//         orderDate >= startOfMonth &&
//         orderDate < startOfWeek &&
//         orderDate.getMonth() === today.getMonth() &&
//         orderDate.getFullYear() === today.getFullYear()
//       ) {
//         group = "This Month";
//       }

//       if (!groups[group]) groups[group] = [];
//       groups[group].push(order);
//     });

//     return groups;
//   };

//   const groupedOrders = groupOrders(orders);

//   const groupOrderKeys = [
//     "Today",
//     "Yesterday",
//     "This Week",
//     "This Month",
//     "Earlier",
//   ];

//   const dispatch = useDispatch();
//   const handleCartNameClick = (orderId) => {
//     // Dispatch the action to set the active order
//     dispatch(setActiveReviewPage("orderItemsReview"));
//     dispatch(setActiveOrder(orderId));
//   };

//   return (
//     <>
//       <h4 className="tab-header">Ratings and Reviews</h4>
//       <hr />
//       {groupOrderKeys.map((group) =>
//         groupedOrders[group] && groupedOrders[group].length > 0 ? (
//           <div key={group}>
//             <h4 className="tab-header">{group}</h4>
//             <div className="history">
//               {groupedOrders[group].map((order) => (
//                 <div key={order.id}>
//                   <span>
//                     <img src="/images/icons/star-line.svg" alt="icon" />
//                   </span>
//                   <div>
//                     <span className="status">
//                       <img
//                         src="/images/icons/ellipse-dark-gray.svg"
//                         alt="icon"
//                       />
//                       {order.status}
//                     </span>
//                     <header>
//                       <h4 onClick={() => handleCartNameClick(order.id)}>
//                         {order.cartName}
//                       </h4>
//                       <img src="/images/icons/ellipse-gray.svg" alt="arrow" />
//                       <span>Order {order.id}</span>
//                     </header>
//                     <div className="details">
//                       <div>
//                         <img src="/images/icons/hanger.svg" alt="icon" />
//                         <span>{order.pieces} Pieces</span>
//                       </div>
//                       <img src="/images/icons/ellipse-gray.svg" alt="divider" />
//                       <div>
//                         <img src="/images/icons/clock.svg" alt="icon" />
//                         <span>{order.time}</span>
//                       </div>
//                       <img src="/images/icons/ellipse-gray.svg" alt="divider" />
//                       <div>
//                         <img src="/images/icons/calendar.svg" alt="icon" />
//                         <span>{order.date}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ) : null
//       )}
//     </>
//   );
// };

// export default ReviewHistory;

import api from "@/api/api";
import {
  setActiveOrder,
  setActiveOrderHistoryPage,
} from "@/redux/actions/uiActions";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const fetchOrders = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get("/user/orders");
      const retrievedData = response?.data?.data || [];
      setOrders(retrievedData.orders);
      const paginationData = {
        total: retrievedData.total,
        limit: retrievedData.limit,
        offset: retrievedData.offset,
        total_pages: retrievedData.total_pages,
      };
      setPagination(paginationData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Helper functions to group orders by date
  const groupOrders = (orders) => {
    const groups = {};
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday

    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    orders.forEach((order) => {
      const [day, month, year] = order.date.split("-").map(Number);
      const orderDate = new Date(year, month - 1, day);

      let group = "Earlier";

      if (
        orderDate.getDate() === today.getDate() &&
        orderDate.getMonth() === today.getMonth() &&
        orderDate.getFullYear() === today.getFullYear()
      ) {
        group = "Today";
      } else if (
        orderDate.getDate() === yesterday.getDate() &&
        orderDate.getMonth() === yesterday.getMonth() &&
        orderDate.getFullYear() === yesterday.getFullYear()
      ) {
        group = "Yesterday";
      } else if (
        orderDate >= startOfWeek &&
        orderDate < today &&
        orderDate.getMonth() === today.getMonth() &&
        orderDate.getFullYear() === today.getFullYear()
      ) {
        group = "This Week";
      } else if (
        orderDate >= startOfMonth &&
        orderDate < startOfWeek &&
        orderDate.getMonth() === today.getMonth() &&
        orderDate.getFullYear() === today.getFullYear()
      ) {
        group = "This Month";
      }

      if (!groups[group]) groups[group] = [];
      groups[group].push(order);
    });

    return groups;
  };

  const groupedOrders = groupOrders(orders);

  const groupOrderKeys = [
    "Today",
    "Yesterday",
    "This Week",
    "This Month",
    "Earlier",
  ];

  const dispatch = useDispatch();
  const handleCartNameClick = (orderId) => {
    // Handle the click event for the cart name
    console.log("Cart name clicked for order:", orderId);
    // Dispatch the action to set the active order
    dispatch(setActiveOrderHistoryPage("orderInfo"));
    dispatch(setActiveOrder(orderId));
    router.push("/profile/order-history/order-info");
  };

  return (
    <>
      <h4 className="tab-header">Ratings and Reviews</h4>
      <hr />
      {loading
        ? "Loading..."
        : groupOrderKeys.map((group) =>
            groupedOrders[group] && groupedOrders[group].length > 0 ? (
              <div key={group}>
                <h4 className="tab-header">{group}</h4>
                <div className="history">
                  {groupedOrders[group].map((order) => (
                    <div key={order.id}>
                      <span>
                        <img src="/images/icons/star-line.svg" alt="icon" />
                      </span>
                      <div>
                        <span className="status">
                          <img
                            src="/images/icons/ellipse-dark-gray.svg"
                            alt="icon"
                          />
                          {order.order_status}
                        </span>
                        <header>
                          <Link
                            href={`/profile/ratings-and-reviews/${order.id}`}
                          >
                            Order Details
                          </Link>
                          <img
                            src="/images/icons/ellipse-gray.svg"
                            alt="arrow"
                          />
                          <span>Order {order.id}</span>
                        </header>
                        <div className="details">
                          <div>
                            <img src="/images/icons/hanger.svg" alt="icon" />
                            <span>{order.total_items} Pieces</span>
                          </div>
                          <img
                            src="/images/icons/ellipse-gray.svg"
                            alt="divider"
                          />
                          <div>
                            <img src="/images/icons/clock.svg" alt="icon" />
                            <span>{order.time}</span>
                          </div>
                          <img
                            src="/images/icons/ellipse-gray.svg"
                            alt="divider"
                          />
                          <div>
                            <img src="/images/icons/calendar.svg" alt="icon" />
                            <span>{order.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null
          )}
    </>
  );
};

export default OrderHistory;
