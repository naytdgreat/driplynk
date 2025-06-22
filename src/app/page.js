import Navigation from "../../components/ui/common/navigation/navigation";
import "../../src/styles/styles.css";
export default function Home() {
  return (
    <div>
      <Navigation />
      <div className="shop-header">
        <h2>New Arrivals (1234)</h2>
        <div>
          <div className="toggle-filter">
            <span>Show filter</span>
            <img src="/images/icons/toggle-on.svg" />
          </div>
          <div className="sorting">
            <div>
              <span>Sort By</span>
              <img src="/images/icons/arrow-down.svg" />
            </div>
            <nav>
              <span>New Arrivals</span>
              <span>Price: High-Low</span>
              <span>Price: Low-High</span>
              <span>Top Sellers</span>
              <span>Discounts</span>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
