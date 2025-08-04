import React from "react";
import { useLocation } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import "../styles/ComparisonVisualPage.css";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const ComparisonVisualPage = () => {
  const location = useLocation();
  const products = location.state?.products || []; // ✅ Get products from state

  if (products.length < 2) {
    return <p>Please add at least two products to compare.</p>;
  }

  // ✅ Price Chart Data (Fix for `.replace()` issue)
  const priceChartData = {
    labels: products.map((product) => product.name),
    datasets: [
      {
        label: "Price ($)",
        data: products.map((product) => Number(product.price) || 0), // ✅ Ensure price is a number
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  // ✅ Increase max y-axis range to 100,000
  const priceChartOptions = {
    scales: {
      y: {
        beginAtZero: true,
        max: 200000, // ✅ Increased max range
      },
    },
  };

  // ✅ Quality Chart Data
  const qualityChartData = {
    labels: products.map((product) => product.name),
    datasets: [
      {
        label: "Quality Score",
        data: products.map((product) => product.qualityScore || 0),
        backgroundColor: "rgba(255, 205, 86, 0.6)",
        borderColor: "rgba(255, 205, 86, 1)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="comparison-visual-container">
      <h1>Product Comparison Visualization</h1>

      {/* ✅ Price Comparison */}
      <div className="comparison-charts">
        <h3>Price Comparison</h3>
        <Bar data={priceChartData} options={priceChartOptions} />
      </div>

      {/* ✅ Quality Score Comparison */}
      <div className="comparison-charts">
        <h3>Quality Score Comparison</h3>
        <Bar data={qualityChartData} />
      </div>

      {/* ✅ Features Comparison */}
      <div className="features-comparison">
        <h3>Features Comparison</h3>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              {products.map((product, index) => (
                <th key={`${product.name}-${index}`}>{product.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products[0].features.map((feature, index) => (
              <tr key={`${feature}-${index}`}>
                <td>{feature}</td>
                {products.map((product, pIndex) => (
                  <td key={`${product.name}-${pIndex}`}>
                    {product.features.includes(feature) ? "✔️" : "❌"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Security Comparison */}
      <div className="security-comparison">
        <h3>Security Comparison</h3>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              {products.map((product, index) => (
                <th key={`${product.name}-${index}`}>{product.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Data Encryption</td>
              {products.map((product, index) => (
                <td key={`${product.name}-encryption-${index}`}>
                  {product.security?.encryption ? "✔️" : "❌"}
                </td>
              ))}
            </tr>
            <tr>
              <td>Privacy Settings</td>
              {products.map((product, index) => (
                <td key={`${product.name}-privacy-${index}`}>
                  {product.security?.privacySettings ? "✔️" : "❌"}
                </td>
              ))}
            </tr>
            <tr>
              <td>Locks</td>
              {products.map((product, index) => (
                <td key={`${product.name}-locks-${index}`}>
                  {product.security?.locks ? "✔️" : "❌"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* ✅ Performance Comparison */}
      <div className="performance-comparison">
        <h3>Performance Comparison</h3>
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              {products.map((product, index) => (
                <th key={`${product.name}-${index}`}>{product.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Processing Speed (GHz)</td>
              {products.map((product, index) => (
                <td key={`${product.name}-speed-${index}`}>
                  {product.performance?.speed || "N/A"}
                </td>
              ))}
            </tr>
            <tr>
              <td>Operating Time (Hours)</td>
              {products.map((product, index) => (
                <td key={`${product.name}-operating-${index}`}>
                  {product.performance?.operatingTime || "N/A"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonVisualPage;
