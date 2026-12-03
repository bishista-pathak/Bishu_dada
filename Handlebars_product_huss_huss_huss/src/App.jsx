import React, { useEffect, useState } from "react";
import Handlebars from "handlebars";
import "./App.css";

// Register custom helper
Handlebars.registerHelper("formatCurrency", (value) => {
  return `$${parseFloat(value).toFixed(2)}`;
});

// Create Handlebars template
const productTemplate = Handlebars.compile(`
  <div class="product-card">
    <h2>{{title}}</h2>

    <h3 class="price">
      {{formatCurrency price}}
    </h3>

    <p class="discount">
      Discount: {{discountPercentage}}%
    </p>

    <h4>Tags</h4>

    <div class="tag-container">
      {{#each tags}}
        <span class="tag {{#if @first}}highlight{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>
  </div>
`);

function App() {
  const [productData, setProductData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    async function getProduct() {
      try {
        const result = await fetch(
          "https://dummyjson.com/products/1"
        );

        if (!result.ok) {
          throw new Error("Unable to get product data");
        }

        const product = await result.json();

        setProductData(product);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    getProduct();
  }, []);

  if (isLoading) {
    return <h2 className="message">Please wait, loading...</h2>;
  }

  if (errorMessage) {
    return <h2 className="message">{errorMessage}</h2>;
  }

  return (
    <main className="container">
      <h1>My Product</h1>

      {productData && (
        <div
          dangerouslySetInnerHTML={{
            __html: productTemplate(productData),
          }}
        />
      )}
    </main>
  );
}

export default App;