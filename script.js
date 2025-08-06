// script.js
// NYTimes Article Search API demo
// API docs: https://developer.nytimes.com/docs/articlesearch-product/1/overview

function searchArticles() {
  const query = document.getElementById("searchInput").value.trim();
  const apiKey = "UsErrIllHlMm8Gks75r7ADDc1nhYaakk"; // Replace with your own API key
  const articlesContainer = document.getElementById("articles");
  const loadingIndicator = document.getElementById("loading");
  const searchBtn = document.getElementById("searchBtn");

  if (query === "") {
    alert("Please enter a topic to search.");
    return;
  }

  // Show loading text and disable search button to improve UX
  loadingIndicator.style.display = "block";
  searchBtn.disabled = true;
  articlesContainer.innerHTML = ""; // Clear previous results

  const url = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=${encodeURIComponent(query)}&api-key=${apiKey}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      loadingIndicator.style.display = "none";
      searchBtn.disabled = false;

      const articles = data.response.docs;
      if (articles.length === 0) {
        articlesContainer.innerHTML = "<p>No articles found.</p>";
        return;
      }

      articles.forEach(article => {
        const div = document.createElement("div");
        div.className = "article";

        const headline = article.headline.main;
        const snippet = article.snippet;
        const url = article.web_url;
        const pubDate = new Date(article.pub_date).toLocaleDateString();
        const section = article.section_name || "General";

        div.innerHTML = `
          <h3><a href="${url}" target="_blank" rel="noopener noreferrer">${headline}</a></h3>
          <p><em>${section} | Published: ${pubDate}</em></p>
          <p>${snippet}</p>
        `;

        articlesContainer.appendChild(div);
      });
    })
    .catch(error => {
      console.error("Error fetching articles:", error);
      loadingIndicator.style.display = "none";
      searchBtn.disabled = false;
      articlesContainer.innerHTML = "<p>Error loading articles.</p>";
    });
}
